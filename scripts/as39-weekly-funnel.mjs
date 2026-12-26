// Aggregate-only weekly review. This script has no network, secrets, trackers, or customer-level data.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const fields=['impressions','searchClicks','organicSessions','whatsappClicks','conversations','qualifiedBusinesses','organicQualifiedBusinesses','unknownOriginBusinesses'];
const sources={
 impressions:'searchConsole',searchClicks:'searchConsole',organicSessions:'ga4',whatsappClicks:'ga4',
 conversations:'crm',qualifiedBusinesses:'crm',organicQualifiedBusinesses:'crm',unknownOriginBusinesses:'crm'
};
const sourceTimezone={searchConsole:'America/Los_Angeles',crm:'America/Costa_Rica'};
const date=(x)=>{if(typeof x!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(x))throw Error('Use YYYY-MM-DD');const n=Date.parse(x+'T00:00:00Z');if(!Number.isFinite(n)||new Date(n).toISOString().slice(0,10)!==x)throw Error('Invalid date');return n;};
const count=(v)=>v===null||(Number.isSafeInteger(v)&&v>=0);
const pct=(a,b)=>a===null||b===null||b===0?null:100*a/b;
const key=(r)=>JSON.stringify([r.country,r.product,r.route]);
function verifyPeriod(p){
 const start=date(p.start),end=date(p.end);if(end-start!==6*86400000||new Date(start).getUTCDay()!==1)throw Error('Use complete Monday-Sunday weeks');
 if(!p.sources||!Array.isArray(p.segments))throw Error('Missing source metadata or segments');
 const seen=new Set();
 for(const r of p.segments){
  if(!['country','product','route'].every(k=>typeof r[k]==='string'&&r[k].trim()))throw Error('Missing segment key');
  if(seen.has(key(r)))throw Error('Duplicate aggregate segment');seen.add(key(r));
  for(const f of fields){
   if(!count(r[f]))throw Error('Count must be nonnegative integer or explicit null: '+f);
   if(r[f]===null)continue;
   const s=p.sources[sources[f]];
   if(!s?.authorized||!s.complete||!s.property||!s.timezone||s.start!==p.start||s.end!==p.end||!s.definition)throw Error('Unverified source for '+f);
   if(sourceTimezone[sources[f]]&&s.timezone!==sourceTimezone[sources[f]])throw Error('Incorrect source time zone');
   if(sources[f]==='crm'&&!s.firstQualificationAndDedupVerified)throw Error('CRM first qualification/dedup not verified');
  }
  if(r.impressions!==null&&r.searchClicks!==null&&r.searchClicks>r.impressions)throw Error('Clicks exceed impressions');
  if(r.qualifiedBusinesses!==null&&r.organicQualifiedBusinesses!==null&&r.unknownOriginBusinesses!==null&&r.organicQualifiedBusinesses+r.unknownOriginBusinesses>r.qualifiedBusinesses)throw Error('CRM origin counts exceed qualified businesses');
  if(r.cohort!==null&&r.cohort!==undefined){
   const c=r.cohort;
   if(!c.verified||!c.sameCohort||!c.authorized||!c.deduplicated||!c.definition||c.start!==p.start||c.end!==p.end||!count(c.sessions)||!count(c.qualifiedBusinesses)||c.sessions===null||c.qualifiedBusinesses===null||c.qualifiedBusinesses>c.sessions)throw Error('Unverified matched cohort');
  }
 }
 return {start,end};
}
const delta=(a,b)=>a===null||b===null?{absolute:null,percent:null}:{absolute:b-a,percent:a===0?null:100*(b-a)/a};
const derive=(r)=>({searchCTR:pct(r.searchClicks,r.impressions),organicQualifiedPerDay:r.organicQualifiedBusinesses===null?null:r.organicQualifiedBusinesses/7,unknownOriginShare:pct(r.unknownOriginBusinesses,r.qualifiedBusinesses),verifiedCohortConversion:r.cohort?pct(r.cohort.qualifiedBusinesses,r.cohort.sessions):null});
const unavailable=()=>Object.fromEntries(fields.map(f=>[f,null]));
const comparable=(a,b,source)=>{const x=a.sources[source],y=b.sources[source];return !!x&&!!y&&x.property===y.property&&x.timezone===y.timezone&&x.definition===y.definition&&x.authorized&&y.authorized&&x.complete&&y.complete;};
export function compareWeekly(input){
 if(input?.schemaVersion!==1||!input.previous||!input.current)throw Error('Invalid schema');
 const a=verifyPeriod(input.previous),b=verifyPeriod(input.current);if(b.start-a.start!==7*86400000)throw Error('Weeks must be consecutive');
 const prev=new Map(input.previous.segments.map(r=>[key(r),r])),curr=new Map(input.current.segments.map(r=>[key(r),r]));
 return {schemaVersion:1,previous:{start:input.previous.start,end:input.previous.end},current:{start:input.current.start,end:input.current.end},notes:['null = unavailable or incomparable, never zero','Search Console clicks are not GA4 sessions','WhatsApp clicks are not conversations or leads','No causal inference; cohort conversion only with independently verified matching','Country, product and route segments are not additive; use distinct global aggregate'],
 segments:[...new Set([...prev.keys(),...curr.keys()])].map(k=>{
  const r=prev.get(k)??unavailable(),s=curr.get(k)??unavailable(),d1=derive(r),d2=derive(s);
  const change=Object.fromEntries(fields.map(f=>[f,comparable(input.previous,input.current,sources[f])?delta(r[f],s[f]):{absolute:null,percent:null}]));
  const [country,product,route]=JSON.parse(k);
  return {country,product,route,previous:{...Object.fromEntries(fields.map(f=>[f,r[f]])),...d1},current:{...Object.fromEntries(fields.map(f=>[f,s[f]])),...d2},change};
 })};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 if(process.argv.length!==3){console.error('Usage: node scripts/as39-weekly-funnel.mjs aggregate.json');process.exitCode=1;}
 else {try{console.log(JSON.stringify(compareWeekly(JSON.parse(readFileSync(process.argv[2],'utf8'))),null,2));}catch(e){console.error(e.message);process.exitCode=1;}}
}

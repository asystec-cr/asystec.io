const categories=['reporting','expenses','bankReconciliation','accounting','warehouse','other'];
const count=n=>n===null||(Number.isSafeInteger(n)&&n>=0);
const monetary=n=>n===null||(Number.isFinite(n)&&n>=0);
export function evaluateGap(x){
 const fields=['windowDays','sourceVerified','coverageComplete','dedupVerified','primaryReasonVerified','reviewedLost','unknownReason','primaryGapCounts','gap','pilotRequests','cost12m','incrementalContribution12m','commercialApproved','technicalApproved','privacyApproved','controlsVerified'];
 if(!x||Object.keys(x).some(k=>!fields.includes(k)))throw Error('Only aggregate fields allowed');
 if(x.windowDays!==30||!categories.includes(x.gap))throw Error('Use complete 30-day review and known primary gap');
 for(const k of ['sourceVerified','coverageComplete','dedupVerified','primaryReasonVerified','commercialApproved','technicalApproved','privacyApproved','controlsVerified'])if(typeof x[k]!=='boolean')throw Error('Boolean evidence flag required');
 for(const k of ['reviewedLost','unknownReason','pilotRequests'])if(!count(x[k]))throw Error('Count must be explicit null or nonnegative integer');
 if(!x.primaryGapCounts||Object.keys(x.primaryGapCounts).length!==categories.length||categories.some(k=>!Object.hasOwn(x.primaryGapCounts,k)||!count(x.primaryGapCounts[k])))throw Error('Primary reason bins require explicit aggregate counts or null');
 for(const k of ['cost12m','incrementalContribution12m'])if(!monetary(x[k]))throw Error('Cost/contribution must be nonnegative numbers or null');
 const values=categories.map(k=>x.primaryGapCounts[k]);
 const evidence=x.sourceVerified&&x.coverageComplete&&x.dedupVerified&&x.primaryReasonVerified&&x.reviewedLost!==null&&x.unknownReason!==null&&values.every(v=>v!==null);
 const subtotal=values.filter(v=>v!==null).reduce((a,b)=>a+b,0);
 if(x.reviewedLost!==null&&subtotal>x.reviewedLost)throw Error('Primary gaps exceed distinct reviewed losses');
 const lost=x.primaryGapCounts[x.gap];
 const percent=evidence&&x.reviewedLost>0?100*lost/x.reviewedLost:null;
 const demandMet=evidence&&x.pilotRequests!==null&&lost>=3&&x.pilotRequests>=2;
 const approved=x.commercialApproved&&x.technicalApproved&&x.privacyApproved&&x.controlsVerified;
 const businessCase=x.cost12m!==null&&x.incrementalContribution12m!==null?x.incrementalContribution12m>x.cost12m:null;
 const result={gap:x.gap,lost:evidence?lost:null,unknownReason:evidence?x.unknownReason:null,percent,approved,demandMet:evidence&&x.pilotRequests!==null?demandMet:null,businessCase,status:'no-go'};
 if(!evidence||x.pilotRequests===null||businessCase===null||!approved)return {...result,status:'insufficient-evidence-or-authorization'};
 return demandMet&&businessCase?{...result,status:'consider-separate-design-only'}:result;
}

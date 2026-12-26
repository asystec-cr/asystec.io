// AS-40: simulation contract, evaluation only. No product routes, external dependencies, persistence or transport.
// Each instance is an isolated fictitious workspace, not a tenant or authenticated account.
const fixtures=Object.freeze({
 factura:Object.freeze({status:'empty',total:22600}),
 cobros:Object.freeze({status:'empty',balance:48000,remaining:48000}),
 pos:Object.freeze({status:'empty',total:2200,change:800})
});
export function createEvaluation({now=()=>Date.now(),ttlMs=15*60*1000}={}){
 if(typeof now!=='function'||!Number.isSafeInteger(ttlMs)||ttlMs<=0)throw new Error('Invalid clock or TTL');
 const sessions=new Map();
 let lastTime=-Infinity;
 function readClock(){const t=now();if(!Number.isSafeInteger(t)||t<lastTime)throw new Error('Invalid or regressed clock'); lastTime=t;return t;}
 function sweepAt(t){let removed=0;for(const [token,s] of sessions)if(t>=s.expires){sessions.delete(token);removed++;}return removed;}
 function sweep(){return sweepAt(readClock());}
 function start(kind){const t=readClock();sweepAt(t);if(!Object.hasOwn(fixtures,kind))throw new Error('Unsupported example');const token=Symbol('fictional-session');sessions.set(token,{kind,expires:t+ttlMs,example:{...fixtures[kind]}});return token;}
 function get(token){sweep();const s=sessions.get(token);if(!s)throw new Error('Example expired or ended');return s;}
 function snapshot(token){const s=get(token);return Object.freeze({kind:s.kind,expires:s.expires,example:Object.freeze({...s.example})});}
 function act(token,action){const s=get(token);
  if(action==='reset'){s.example={...fixtures[s.kind]};return snapshot(token);}
  if(action!=='review-example')throw new Error('Only fixed fictional actions are supported');
  // Derive from immutable fixture on each invocation: no writes to product ledger, no accumulation.
  s.example={...fixtures[s.kind],status:'reviewed'};
  if(s.kind==='cobros')s.example.remaining=30000;
  return snapshot(token);
 }
 function end(token){sweep();return sessions.delete(token);}
 function activeCount(){sweep();return sessions.size;}
 return Object.freeze({start,snapshot,act,end,sweep,activeCount});
}

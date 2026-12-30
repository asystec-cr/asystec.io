// Aggregate decision rubric; no source data, contact fields, network, or external side effects.
const countFields=['interested','completed','activeFit','directMinutes','incidents'];
export function evaluatePilot(input){
 if(!input||typeof input!=='object')throw new Error('Aggregate review required');
 const allowed=new Set([...countFields,'coverage','commercialApproved','privacyApproved','isolationVerified','windowComplete']);
 if(Object.keys(input).some(k=>!allowed.has(k)))throw new Error('Only aggregate review fields allowed');
 for(const k of countFields)if(input[k]!==null&&(!Number.isSafeInteger(input[k])||input[k]<0))throw new Error('Use integer or explicit null: '+k);
 for(const k of ['coverage','commercialApproved','privacyApproved','isolationVerified','windowComplete'])if(typeof input[k]!=='boolean')throw new Error('Explicit boolean required: '+k);
 if(input.completed!==null&&input.interested!==null&&input.completed>input.interested)throw new Error('Completed exceeds qualified interest');
 if(input.activeFit!==null&&input.completed!==null&&input.activeFit>input.completed)throw new Error('Active fit exceeds completed firms');
 const missing=countFields.filter(k=>input[k]===null);
 const approved=input.commercialApproved&&input.privacyApproved&&input.isolationVerified;
 const observed=input.coverage&&input.windowComplete&&missing.length===0;
 if(!observed||!approved)return {status:'not-ready',completedEvidence:observed,approved,missing};
 if(input.interested<3||input.completed<3||input.activeFit<2||input.incidents!==0||input.directMinutes>80*input.completed)return {status:'criteria-not-met',completedEvidence:true,approved:true,missing:[]};
 return {status:'consider-next-stage-only',completedEvidence:true,approved:true,missing:[]};
}

export function estimate({agents,requests,days,inputTokens,outputTokens,inputRate,outputRate}) {
 const values=[agents,requests,days,inputTokens,outputTokens,inputRate,outputRate];
 if(values.some(v=>!Number.isFinite(v)||v<0)) throw new RangeError('Use finite, non-negative numbers.');
 const calls=agents*requests*days;
 const total=calls*(inputTokens*inputRate+outputTokens*outputRate)/1e6;
 if(!Number.isFinite(total)||!Number.isFinite(calls))throw new RangeError('Estimate is too large.');
 return {calls,total,inputCost:calls*inputTokens*inputRate/1e6,outputCost:calls*outputTokens*outputRate/1e6};
}

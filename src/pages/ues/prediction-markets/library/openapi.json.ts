export const prerender = true;
export function GET() {
  const document={openapi:'3.1.0',info:{title:'Prediction library private snapshot prototype',version:'0.1.0',description:'Proposed static read-only contract. No venue feed, accounts, keys, orders, upstream queries or registered MCP tool. Publication and scoped code license remain pending.'},paths:{'/ues/prediction-markets/library.json':{get:{operationId:'getPredictionLearningSnapshot',summary:'Dated evidence, credited context and synthetic learning fixture',responses:{'200':{description:'Static research packet; generatedAt does not refresh source observations',content:{'application/json':{schema:{$ref:'/ues/prediction-markets/library.schema.json'}}}}}}}}};
  return new Response(JSON.stringify(document,null,2)+'\n',{headers:{'Content-Type':'application/json; charset=utf-8','X-Content-Type-Options':'nosniff'}});
}

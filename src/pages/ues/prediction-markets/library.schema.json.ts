import schema from '../../../../packages/prediction-data-core/schema.json';
export const prerender = true;
export function GET() {
  return new Response(JSON.stringify(schema,null,2)+'\n',{headers:{'Content-Type':'application/schema+json; charset=utf-8','X-Content-Type-Options':'nosniff'}});
}

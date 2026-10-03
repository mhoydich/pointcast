import tribute from '../../data/public-spaces-ymca.json';
export const GET = () => new Response(JSON.stringify(tribute,null,2),{headers:{'Content-Type':'application/json; charset=utf-8','X-Robots-Tag':'noindex'}});

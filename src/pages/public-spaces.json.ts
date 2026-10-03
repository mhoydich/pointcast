import atlas from '../data/public-spaces.json';
export const GET = () => new Response(JSON.stringify(atlas,null,2),{headers:{'Content-Type':'application/json; charset=utf-8','X-Robots-Tag':'noindex'}});

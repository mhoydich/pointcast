import { getLibrarySnapshot } from '../../../lib/prediction-library.mjs';
export const prerender = true;
export function GET() {
  return new Response(JSON.stringify(getLibrarySnapshot(),null,2)+'\n',{headers:{'Content-Type':'application/json; charset=utf-8','X-Content-Type-Options':'nosniff','Cache-Control':'public, max-age=0, must-revalidate'}});
}

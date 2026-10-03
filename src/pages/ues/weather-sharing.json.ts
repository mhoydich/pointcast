import study from '../../data/ues-weather-sharing.json';
export const GET = () => new Response(JSON.stringify(study, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });

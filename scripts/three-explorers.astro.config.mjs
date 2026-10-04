import pointcast from '../astro.config.mjs';
import {fileURLToPath} from 'node:url';
import {mkdirSync} from 'node:fs';
const root=fileURLToPath(new URL('../',import.meta.url)).replace(/\/$/,'');
mkdirSync('/tmp/pointcast-three-explorers-empty-src',{recursive:true});
const entries=[
 ['/chain/observatory','chain/observatory.astro'],
 ['/chain/observatory.json','chain/observatory.json.ts'],
 ['/chain/observatory/openapi.json','chain/observatory/openapi.json.ts'],
 ['/neighborhood-signals','neighborhood-signals.astro'],
 ['/neighborhood-signals.json','neighborhood-signals.json.ts'],
 ['/neighborhood-signals/sources.json','neighborhood-signals/sources.json.ts'],
 ['/futures-room','futures-room.astro'],
 ['/futures-room.json','futures-room.json.ts'],
 ['/futures-room/cases/[id].json','futures-room/cases/[id].json.ts'],
];
export default {
 ...pointcast,
 srcDir:'/tmp/pointcast-three-explorers-empty-src',
 outDir:'/tmp/pointcast-three-explorers-dist',
 cacheDir:'/tmp/pointcast-three-explorers-cache',
 integrations:[...pointcast.integrations,{
  name:'three-explorers-scoped-validation',
  hooks:{
   'astro:config:setup':({injectRoute})=>{ for(const [pattern,entry] of entries)injectRoute({pattern,entrypoint:`${root}/src/pages/${entry}`,prerender:true}); },
   'astro:build:setup':({vite})=>{vite.build.copyPublicDir=false;for(const env of Object.values(vite.environments??{}))if(env.build)env.build.copyPublicDir=false;},
  },
 }],
};

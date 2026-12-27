/* Which language is this? The letters say it for half of them, a few dozen everyday words for the rest. */
const speaks=(()=>{
const lists=Object.fromEntries(`@LISTS@`.split('\n').map(l=>{const [k,w]=l.split(':');return [k,w.split(' ')]})),where={};
for(const [k,w] of Object.entries(lists))w.forEach((x,i)=>(where[x]??=[]).push([k,1+.6*(i<40)]));
return (text,other='en',phone=[])=>{
 const t=String(text);
 if(/[\uac00-\ud7af\u3131-\u318e]/.test(t))return 'ko';if(/[\u3041-\u30ff]/.test(t))return 'ja';
 if(/[\u4e00-\u9fff]/.test(t))return /[們個說還沒過這樣讓對時間會開關學聽點愛為麼嗎來種從無體長東車馬魚鳥語話請謝誰難電覺壞兒媽爺陪傷緊幫給寫買賣讀總應當經結離幾歲週號處實現發頭]|[唔嘅咗喺佢哋啲嚟冇]/.test(t)?'zh-Hant':'zh-Hans';
 for(const [k,re] of [['th',/[\u0e01-\u0e5b]/],['hi',/[\u0900-\u097f]/],['bn',/[\u0980-\u09ff]/],['pa',/[\u0a00-\u0a7f]/],['ta',/[\u0b80-\u0bff]/],['te',/[\u0c00-\u0c7f]/],['am',/[\u1200-\u137f]/],['he',/[\u05d0-\u05ea]/],['el',/[\u0370-\u03ff\u1f00-\u1fff]/]])if(re.test(t))return k;
 if(/[\u0600-\u06ff]/.test(t))return /[ٹڈڑںےہ]|\bہ/.test(t)?'ur':/[پچژگ]|ی|می\u200c|نمی|خودم|میخوا/.test(t)?'fa':'ar';
 if(/[\u0400-\u04ff]/.test(t))return /[іїєґ]/i.test(t)?'uk':/(^|\s)(съм|искам|да|не искам|се|си|ще|моя|няма|живея|умра|повече|мен|ме)(?=\s|$)/i.test(t)&&!/[ыэё]/i.test(t)&&/[ъщ]|\sда\s|(^|\s)(искам|съм|ще)(\s|$)/i.test(t)?'bg':'ru';
 const s={},w=t.toLowerCase().normalize('NFKD').replace(/\p{M}|['’]/gu,'').replace(/ı/g,'i').replace(/ø/g,'o').replace(/æ/g,'ae').replace(/ł/g,'l').replace(/đ/g,'d').split(/[^\p{L}]+/u);
 for(const x of w)for(const [k,v] of where[x]||[])s[k]=(s[k]||0)+v/where[x].length**.7;
 // letters only a few of them have
 for(const [k,re] of [['de',/ß/],['sv',/å/],['da',/[æø]/],['nb',/[æø]/],['pl',/[ąęłśźż]/],['cs',/[ěřů]/],['sk',/[ľĺŕô]/],['hu',/[őű]/],['ro',/[ășț]/],['tr',/[ığş]/],['es',/[ñ¿¡]/],['pt',/[ãõ]/],['fr',/[œèêëù]/],['vi',/[ơưđạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/]])if(re.test(t.toLowerCase()))s[k]=(s[k]||0)+1.5;
 for(const p of phone)if(s[p])s[p]+=.5;
 const best=Object.entries(s).sort((a,b)=>b[1]-a[1]);return best.length&&best[0][1]>=.8?(best[1]&&best[0][1]-best[1][1]<.15&&(best[0][0]==other||best[1][0]==other)?other:best[0][0]):other;
};
})();

/* Mood Press: the engine behind Mood Money (/nouns-money/mood/) and Froggo Money (/froggos/money/).
   A page supplies a theme object and calls MoodPress.start(theme). Everything is drawn in the browser;
   nothing is sent anywhere. The note design is CC0. */
(function () {
"use strict";
/* qrcode-generator 2.0.4 (trimmed, minified). Copyright (c) 2009 Kazuhiko Arase. MIT licence. */
var qrcode=function(){var r=function(r,t){var n=r,e=a[t],o=null,u=0,i=null,p=[],w={},A=function(r,t){o=function(r){for(var t=new Array(r),n=0;n<r;n+=1){t[n]=new Array(r);for(var e=0;e<r;e+=1)t[n][e]=null}return t}(u=4*n+17),k(0,0),k(u-7,0),k(0,u-7),y(),L(),B(r,t),n>=7&&C(r),null==i&&(i=M(n,e,p)),D(i,t)},k=function(r,t){for(var n=-1;n<=7;n+=1)if(!(r+n<=-1||u<=r+n))for(var e=-1;e<=7;e+=1)t+e<=-1||u<=t+e||(o[r+n][t+e]=0<=n&&n<=6&&(0==e||6==e)||0<=e&&e<=6&&(0==n||6==n)||2<=n&&n<=4&&2<=e&&e<=4)},L=function(){for(var r=8;r<u-8;r+=1)null==o[r][6]&&(o[r][6]=r%2==0);for(var t=8;t<u-8;t+=1)null==o[6][t]&&(o[6][t]=t%2==0)},y=function(){for(var r=f.getPatternPosition(n),t=0;t<r.length;t+=1)for(var e=0;e<r.length;e+=1){var u=r[t],a=r[e];if(null==o[u][a])for(var i=-2;i<=2;i+=1)for(var g=-2;g<=2;g+=1)o[u+i][a+g]=-2==i||2==i||-2==g||2==g||0==i&&0==g}},C=function(r){for(var t=f.getBCHTypeNumber(n),e=0;e<18;e+=1){var a=!r&&1==(t>>e&1);o[Math.floor(e/3)][e%3+u-8-3]=a}for(e=0;e<18;e+=1)a=!r&&1==(t>>e&1),o[e%3+u-8-3][Math.floor(e/3)]=a},B=function(r,t){for(var n=e<<3|t,a=f.getBCHTypeInfo(n),i=0;i<15;i+=1){var g=!r&&1==(a>>i&1);i<6?o[i][8]=g:i<8?o[i+1][8]=g:o[u-15+i][8]=g}for(i=0;i<15;i+=1)g=!r&&1==(a>>i&1),i<8?o[8][u-i-1]=g:i<9?o[8][15-i-1+1]=g:o[8][15-i-1]=g;o[u-8][8]=!r},D=function(r,t){for(var n=-1,e=u-1,a=7,i=0,g=f.getMaskFunction(t),c=u-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var h=0;h<2;h+=1)if(null==o[e][c-h]){var s=!1;i<r.length&&(s=1==(r[i]>>>a&1)),g(e,c-h)&&(s=!s),o[e][c-h]=s,-1==(a-=1)&&(i+=1,a=7)}if((e+=n)<0||u<=e){e-=n,n=-n;break}}},M=function(r,t,n){for(var e=c.getRSBlocks(r,t),o=h(),u=0;u<n.length;u+=1){var a=n[u];o.put(a.getMode(),4),o.put(a.getLength(),f.getLengthInBits(a.getMode(),r)),a.write(o)}var i=0;for(u=0;u<e.length;u+=1)i+=e[u].dataCount;if(o.getLengthInBits()>8*i)throw"code length overflow. ("+o.getLengthInBits()+">"+8*i+")";for(o.getLengthInBits()+4<=8*i&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*i||(o.put(236,8),o.getLengthInBits()>=8*i));)o.put(17,8);return function(r,t){for(var n=0,e=0,o=0,u=new Array(t.length),a=new Array(t.length),i=0;i<t.length;i+=1){var c=t[i].dataCount,h=t[i].totalCount-c;e=Math.max(e,c),o=Math.max(o,h),u[i]=new Array(c);for(var s=0;s<u[i].length;s+=1)u[i][s]=255&r.getBuffer()[s+n];n+=c;var l=f.getErrorCorrectPolynomial(h),v=g(u[i],l.getLength()-1).mod(l);for(a[i]=new Array(l.getLength()-1),s=0;s<a[i].length;s+=1){var d=s+v.getLength()-a[i].length;a[i][s]=d>=0?v.getAt(d):0}}var p=0;for(s=0;s<t.length;s+=1)p+=t[s].totalCount;var w=new Array(p),A=0;for(s=0;s<e;s+=1)for(i=0;i<t.length;i+=1)s<u[i].length&&(w[A]=u[i][s],A+=1);for(s=0;s<o;s+=1)for(i=0;i<t.length;i+=1)s<a[i].length&&(w[A]=a[i][s],A+=1);return w}(o,e)};return w.addData=function(r,t){var n=null;switch(t=t||"Byte"){case"Numeric":n=s(r);break;case"Alphanumeric":n=l(r);break;case"Byte":n=v(r);break;case"Kanji":n=d(r);break;default:throw"mode:"+t}p.push(n),i=null},w.isDark=function(r,t){if(r<0||u<=r||t<0||u<=t)throw r+","+t;return o[r][t]},w.getModuleCount=function(){return u},w.make=function(){if(n<1){for(var r=1;r<40;r++){for(var t=c.getRSBlocks(r,e),o=h(),u=0;u<p.length;u++){var a=p[u];o.put(a.getMode(),4),o.put(a.getLength(),f.getLengthInBits(a.getMode(),r)),a.write(o)}var i=0;for(u=0;u<t.length;u++)i+=t[u].dataCount;if(o.getLengthInBits()<=8*i)break}n=r}A(!1,function(){for(var r=0,t=0,n=0;n<8;n+=1){A(!0,n);var e=f.getLostPoint(w);(0==n||r>e)&&(r=e,t=n)}return t}())},w.renderTo2dContext=function(r,t){t=t||2;for(var n=w.getModuleCount(),e=0;e<n;e++)for(var o=0;o<n;o++)r.fillStyle=w.isDark(e,o)?"black":"white",r.fillRect(o*t,e*t,t,t)},w};r.stringToBytes=(r.stringToBytesFuncs={default:function(r){for(var t=[],n=0;n<r.length;n+=1){var e=r.charCodeAt(n);t.push(255&e)}return t}}).default,r.createStringToBytes=function(r,t){var n=function(){for(var n=p(r),e=function(){var r=n.read();if(-1==r)throw"eof";return r},o=0,u={};;){var a=n.read();if(-1==a)break;var f=e(),i=e()<<8|e();u[String.fromCharCode(a<<8|f)]=i,o+=1}if(o!=t)throw o+" != "+t;return u}(),e="?".charCodeAt(0);return function(r){for(var t=[],o=0;o<r.length;o+=1){var u=r.charCodeAt(o);if(u<128)t.push(u);else{var a=n[r.charAt(o)];"number"==typeof a?(255&a)==a?t.push(a):(t.push(a>>>8),t.push(255&a)):t.push(e)}}return t}};var t,n,e,o,u,a={L:1,M:0,Q:3,H:2},f=(t=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],n=1335,e=7973,u=function(r){for(var t=0;0!=r;)t+=1,r>>>=1;return t},(o={}).getBCHTypeInfo=function(r){for(var t=r<<10;u(t)-u(n)>=0;)t^=n<<u(t)-u(n);return 21522^(r<<10|t)},o.getBCHTypeNumber=function(r){for(var t=r<<12;u(t)-u(e)>=0;)t^=e<<u(t)-u(e);return r<<12|t},o.getPatternPosition=function(r){return t[r-1]},o.getMaskFunction=function(r){switch(r){case 0:return function(r,t){return(r+t)%2==0};case 1:return function(r,t){return r%2==0};case 2:return function(r,t){return t%3==0};case 3:return function(r,t){return(r+t)%3==0};case 4:return function(r,t){return(Math.floor(r/2)+Math.floor(t/3))%2==0};case 5:return function(r,t){return r*t%2+r*t%3==0};case 6:return function(r,t){return(r*t%2+r*t%3)%2==0};case 7:return function(r,t){return(r*t%3+(r+t)%2)%2==0};default:throw"bad maskPattern:"+r}},o.getErrorCorrectPolynomial=function(r){for(var t=g([1],0),n=0;n<r;n+=1)t=t.multiply(g([1,i.gexp(n)],0));return t},o.getLengthInBits=function(r,t){if(1<=t&&t<10)switch(r){case 1:return 10;case 2:return 9;case 4:case 8:return 8;default:throw"mode:"+r}else if(t<27)switch(r){case 1:return 12;case 2:return 11;case 4:return 16;case 8:return 10;default:throw"mode:"+r}else{if(!(t<41))throw"type:"+t;switch(r){case 1:return 14;case 2:return 13;case 4:return 16;case 8:return 12;default:throw"mode:"+r}}},o.getLostPoint=function(r){for(var t=r.getModuleCount(),n=0,e=0;e<t;e+=1)for(var o=0;o<t;o+=1){for(var u=0,a=r.isDark(e,o),f=-1;f<=1;f+=1)if(!(e+f<0||t<=e+f))for(var i=-1;i<=1;i+=1)o+i<0||t<=o+i||0==f&&0==i||a==r.isDark(e+f,o+i)&&(u+=1);u>5&&(n+=3+u-5)}for(e=0;e<t-1;e+=1)for(o=0;o<t-1;o+=1){var g=0;r.isDark(e,o)&&(g+=1),r.isDark(e+1,o)&&(g+=1),r.isDark(e,o+1)&&(g+=1),r.isDark(e+1,o+1)&&(g+=1),0!=g&&4!=g||(n+=3)}for(e=0;e<t;e+=1)for(o=0;o<t-6;o+=1)r.isDark(e,o)&&!r.isDark(e,o+1)&&r.isDark(e,o+2)&&r.isDark(e,o+3)&&r.isDark(e,o+4)&&!r.isDark(e,o+5)&&r.isDark(e,o+6)&&(n+=40);for(o=0;o<t;o+=1)for(e=0;e<t-6;e+=1)r.isDark(e,o)&&!r.isDark(e+1,o)&&r.isDark(e+2,o)&&r.isDark(e+3,o)&&r.isDark(e+4,o)&&!r.isDark(e+5,o)&&r.isDark(e+6,o)&&(n+=40);var c=0;for(o=0;o<t;o+=1)for(e=0;e<t;e+=1)r.isDark(e,o)&&(c+=1);return n+Math.abs(100*c/t/t-50)/5*10},o),i=function(){for(var r=new Array(256),t=new Array(256),n=0;n<8;n+=1)r[n]=1<<n;for(n=8;n<256;n+=1)r[n]=r[n-4]^r[n-5]^r[n-6]^r[n-8];for(n=0;n<255;n+=1)t[r[n]]=n;return{glog:function(r){if(r<1)throw"glog("+r+")";return t[r]},gexp:function(t){for(;t<0;)t+=255;for(;t>=256;)t-=255;return r[t]}}}();function g(r,t){if(void 0===r.length)throw r.length+"/"+t;var n=function(){for(var n=0;n<r.length&&0==r[n];)n+=1;for(var e=new Array(r.length-n+t),o=0;o<r.length-n;o+=1)e[o]=r[o+n];return e}(),e={getAt:function(r){return n[r]},getLength:function(){return n.length},multiply:function(r){for(var t=new Array(e.getLength()+r.getLength()-1),n=0;n<e.getLength();n+=1)for(var o=0;o<r.getLength();o+=1)t[n+o]^=i.gexp(i.glog(e.getAt(n))+i.glog(r.getAt(o)));return g(t,0)},mod:function(r){if(e.getLength()-r.getLength()<0)return e;for(var t=i.glog(e.getAt(0))-i.glog(r.getAt(0)),n=new Array(e.getLength()),o=0;o<e.getLength();o+=1)n[o]=e.getAt(o);for(o=0;o<r.getLength();o+=1)n[o]^=i.gexp(i.glog(r.getAt(o))+t);return g(n,0).mod(r)}};return e}var c=function(){var r=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(r,t){var n={};return n.totalCount=r,n.dataCount=t,n},n={getRSBlocks:function(n,e){var o=function(t,n){switch(n){case a.L:return r[4*(t-1)+0];case a.M:return r[4*(t-1)+1];case a.Q:return r[4*(t-1)+2];case a.H:return r[4*(t-1)+3];default:return}}(n,e);if(void 0===o)throw"bad rs block @ typeNumber:"+n+"/errorCorrectionLevel:"+e;for(var u=o.length/3,f=[],i=0;i<u;i+=1)for(var g=o[3*i+0],c=o[3*i+1],h=o[3*i+2],s=0;s<g;s+=1)f.push(t(c,h));return f}};return n}(),h=function(){var r=[],t=0,n={getBuffer:function(){return r},getAt:function(t){var n=Math.floor(t/8);return 1==(r[n]>>>7-t%8&1)},put:function(r,t){for(var e=0;e<t;e+=1)n.putBit(1==(r>>>t-e-1&1))},getLengthInBits:function(){return t},putBit:function(n){var e=Math.floor(t/8);r.length<=e&&r.push(0),n&&(r[e]|=128>>>t%8),t+=1}};return n},s=function(r){var t=r,n={getMode:function(){return 1},getLength:function(r){return t.length},write:function(r){for(var n=t,o=0;o+2<n.length;)r.put(e(n.substring(o,o+3)),10),o+=3;o<n.length&&(n.length-o==1?r.put(e(n.substring(o,o+1)),4):n.length-o==2&&r.put(e(n.substring(o,o+2)),7))}},e=function(r){for(var t=0,n=0;n<r.length;n+=1)t=10*t+o(r.charAt(n));return t},o=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+r};return n},l=function(r){var t=r,n={getMode:function(){return 2},getLength:function(r){return t.length},write:function(r){for(var n=t,o=0;o+1<n.length;)r.put(45*e(n.charAt(o))+e(n.charAt(o+1)),11),o+=2;o<n.length&&r.put(e(n.charAt(o)),6)}},e=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-"0".charCodeAt(0);if("A"<=r&&r<="Z")return r.charCodeAt(0)-"A".charCodeAt(0)+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},v=function(t){var n=r.stringToBytes(t);return{getMode:function(){return 4},getLength:function(r){return n.length},write:function(r){for(var t=0;t<n.length;t+=1)r.put(n[t],8)}}},d=function(t){var n=r.stringToBytesFuncs.SJIS;if(!n)throw"sjis not supported.";!function(){var r=n("友");if(2!=r.length||38726!=(r[0]<<8|r[1]))throw"sjis not supported."}();var e=n(t),o={getMode:function(){return 8},getLength:function(r){return~~(e.length/2)},write:function(r){for(var t=e,n=0;n+1<t.length;){var o=(255&t[n])<<8|255&t[n+1];if(33088<=o&&o<=40956)o-=33088;else{if(!(57408<=o&&o<=60351))throw"illegal char at "+(n+1)+"/"+o;o-=49472}o=192*(o>>>8&255)+(255&o),r.put(o,13),n+=2}if(n<t.length)throw"illegal char at "+(n+1)}};return o},p=function(r){var t=r,n=0,e=0,o=0,u={read:function(){for(;o<8;){if(n>=t.length){if(0==o)return-1;throw"unexpected end of file./"+o}var r=t.charAt(n);if(n+=1,"="==r)return o=0,-1;r.match(/^\s$/)||(e=e<<6|a(r.charCodeAt(0)),o+=6)}var u=e>>>o-8&255;return o-=8,u}},a=function(r){if(65<=r&&r<=90)return r-65;if(97<=r&&r<=122)return r-97+26;if(48<=r&&r<=57)return r-48+52;if(43==r)return 62;if(47==r)return 63;throw"c:"+r};return u};return r}();qrcode.stringToBytesFuncs["UTF-8"]=function(r){return function(r){for(var t=[],n=0;n<r.length;n++){var e=r.charCodeAt(n);e<128?t.push(e):e<2048?t.push(192|e>>6,128|63&e):e<55296||e>=57344?t.push(224|e>>12,128|e>>6&63,128|63&e):(n++,e=65536+((1023&e)<<10|1023&r.charCodeAt(n)),t.push(240|e>>18,128|e>>12&63,128|e>>6&63,128|63&e))}return t}(r)};


function start(TH) {
var MOODS = TH.moods;
var MICRO = TH.micro;
var FD = "'MM Display', 'Arial Narrow', sans-serif";
var FS = "'MM Serif', Georgia, serif";

/* ---------- colour ---------- */
function hexToRgb(h) { h = h.replace("#", ""); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
function s2l(c) { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
function l2s(v) { v = v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(Math.max(v, 0), 1 / 2.4) - 0.055; return Math.max(0, Math.min(255, Math.round(v * 255))); }
function toLab(hex) {
  var c = hexToRgb(hex), r = s2l(c[0]), g = s2l(c[1]), b = s2l(c[2]);
  var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  var m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  var s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
function labToRgb(L) {
  var l = L[0] + 0.3963377774 * L[1] + 0.2158037573 * L[2], m = L[0] - 0.1055613458 * L[1] - 0.0638541728 * L[2], s = L[0] - 0.0894841775 * L[1] - 1.291485548 * L[2];
  l = l * l * l; m = m * m * m; s = s * s * s;
  return [l2s(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s), l2s(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s), l2s(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)];
}
function rgbHex(c) { return "#" + c.map(function (v) { return (v < 16 ? "0" : "") + v.toString(16); }).join(""); }
function rgba(c, a) { return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; }
function lum(c) { return 0.2126 * s2l(c[0]) + 0.7152 * s2l(c[1]) + 0.0722 * s2l(c[2]); }
function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
function mixRgb(a, b, t) { return [Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t), Math.round(a[2] + (b[2] - a[2]) * t)]; }
MOODS.forEach(function (m) {
  m.gL = toLab(m.g); m.bL = m.b.map(toLab); m.iL = toLab(m.ink);
  m.dark = lum(hexToRgb(m.g)) < 0.2;
  m.inkDark = lum(hexToRgb(m.ink)) < 0.2;
});

function palette(px, py) {
  var ws = [], tot = 0;
  MOODS.forEach(function (m) {
    var dx = (px - m.x) / 100, dy = (py - m.y) / 100, d2 = dx * dx + dy * dy;
    var w = 1 / Math.pow(d2 + 0.0004, 2.2); ws.push(w); tot += w;
  });
  // Dark and light notes are never averaged together (that is where mud comes from):
  // the side with more weight wins and only its moods are mixed.
  var dw = 0; MOODS.forEach(function (m, i) { if (m.dark) dw += ws[i]; });
  var darkSide = dw > tot / 2;
  function mix(get) {
    var acc = [0, 0, 0], t = 0;
    MOODS.forEach(function (m, i) { if (m.dark !== darkSide) return; var v = get(m), w = ws[i]; acc[0] += v[0] * w; acc[1] += v[1] * w; acc[2] += v[2] * w; t += w; });
    return [acc[0] / t, acc[1] / t, acc[2] / t];
  }
  function mixGroup(pred) {
    var acc = [0, 0, 0], t = 0;
    MOODS.forEach(function (m, i) { if (!pred(m)) return; var w = ws[i]; acc[0] += m.iL[0] * w; acc[1] += m.iL[1] * w; acc[2] += m.iL[2] * w; t += w; });
    if (t < 1e-12) return null;
    return labToRgb([acc[0] / t, acc[1] / t, acc[2] / t]);
  }
  var ground = labToRgb(mix(function (m) { return m.gL; }));
  var blobs = [0, 1, 2].map(function (k) { return labToRgb(mix(function (m) { return m.bL[k]; })); });
  var inkD = mixGroup(function (m) { return m.inkDark; }) || [20, 16, 24];
  var inkL = mixGroup(function (m) { return !m.inkDark; }) || [250, 248, 244];
  var ink = contrast(inkD, ground) >= contrast(inkL, ground) ? inkD : inkL;
  // accent: the most saturated blob that still reads against the ground
  var acc = blobs[0], best = -1;
  blobs.forEach(function (b) { var L = toLab(rgbHex(b)); var c = Math.hypot(L[1], L[2]) * Math.min(1.6, contrast(b, ground)); if (c > best) { best = c; acc = b; } });
  var near = 0, nd = 1e9;
  MOODS.forEach(function (m, i) { if (m.dark !== darkSide) return; var d = Math.hypot(px - m.x, py - m.y); if (d < nd) { nd = d; near = i; } });
  return { ground: ground, blobs: blobs, ink: ink, accent: acc, dark: lum(ground) < 0.18, mood: MOODS[near], idx: near };
}

/* ---------- state ---------- */
var state = { x: 90, y: 50, forName: "", fromName: "", seed: "", fmt: "note", back: false, g: 0, look: "" };
function cleanName(v) {
  v = String(v == null ? "" : v);
  var out = "";
  try { out = v.replace(/[^\p{L}\p{M}\p{N} '\-.]/gu, ""); } catch (e) { out = v.replace(/[^A-Za-z0-9\u00C0-\u024F '\-.]/g, ""); }
  out = out.replace(/\s+/g, " ").replace(/^\s+/, "");
  return Array.from(out).slice(0, 18).join("");
}
function cleanSeed(v) { return String(v || "").toLowerCase().replace(/[^0-9a-z]/g, "").slice(0, 10); }
function clampInt(v, d) { var n = parseInt(v, 10); if (!isFinite(n)) n = d; return Math.max(0, Math.min(100, n)); }
function randomSeed() { var a = new Uint32Array(2); crypto.getRandomValues(a); return (a[0].toString(36) + a[1].toString(36)).slice(0, 7); }
function parseHash() {
  var h = location.hash.replace(/^#/, ""), out = {};
  h.split("&").forEach(function (part) {
    var i = part.indexOf("="); if (i < 1) return;
    var k = part.slice(0, i), v = part.slice(i + 1).replace(/\+/g, " ");
    try { v = decodeURIComponent(v); } catch (e) { /* keep raw */ }
    if (k === "m" || k === "for" || k === "from" || k === "s" || k === "f" || k === "b" || (k === "g" && PORT.count) || (k === "k" && LOOKS.length)) out[k] = v;
  });
  var st = { x: 90, y: 50, forName: "", fromName: "", seed: "", fmt: "note", back: false, g: 0, look: "" };
  if (out.k && LOOKS.indexOf(out.k) >= 0) st.look = out.k;
  if (out.g && /^[0-9]{1,3}$/.test(out.g) && +out.g >= 1 && +out.g <= PORT.count) st.g = +out.g;
  if (out.f && ["wide", "square", "tall", "sticker"].indexOf(out.f) >= 0) st.fmt = out.f;
  st.back = out.b === "1" && FORMATS[st.fmt].back;
  if (out.m) { var p = out.m.split(","); st.x = clampInt(p[0], 90); st.y = clampInt(p[1], 50); }
  else { var a = new Uint8Array(2); crypto.getRandomValues(a); var mm = MOODS[a[0] % MOODS.length]; st.x = mm.x; st.y = mm.y; }
  st.forName = cleanName(out["for"]).trim();
  st.fromName = cleanName(out.from).trim();
  st.seed = cleanSeed(out.s) || randomSeed();
  return st;
}
/* ---------- seeded random ---------- */
function rng(str) {
  var h = 2166136261 >>> 0;
  for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  var a = h >>> 0;
  return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function serialFor(seed) {
  var r = rng("serial:" + seed), hx = "";
  for (var i = 0; i < 8; i++) hx += "0123456789ABCDEF"[Math.floor(r() * 16)];
  return TH.serialPrefix + " " + hx.slice(0, 4) + " " + hx.slice(4);
}

/* ---------- portrait providers ---------- */
/* A provider loads its art, picks a portrait for the state, and draws it into a window or seal.
   nouns: the official CC0 Nouns image data, drawn as crisp 32x32 pixels.
   froggos: a numbered set of square SVG portraits plus a catalog, drawn as vectors. */
var portInfo = null, imgFailed = false;
var PORT = makePortrait(TH.portrait);
function portKey() { return portInfo ? portInfo.id + (PORT.drawable(portInfo) ? "+" : "-") + (state.look ? state.look + lookGen : "") : ""; }
function buildPortrait() { portInfo = PORT.isLoaded() ? PORT.select(state) : null; }
function makePortrait(o) { return o.type === "froggos" ? froggoPortrait(o) : nounPortrait(o); }
var BANNED = /\b(bet|wager|win|jackpot|odds|lucky|payout|prize|stake|invest|return|profit|yield|buy|price|value|worth|legal tender|redeem|bill)\b/i;
function prettyName(fn) {
  return String(fn || "").replace(/^(head|body|accessory|glasses)-/, "").split("-").filter(Boolean).map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(" ");
}
function nounAt(ctx, s, canvas, cx, y, kx, centered) {
  var k = Math.max(1, Math.floor(kx * s)), size = 32 * k;
  var dx = Math.round(cx * s - size / 2), dy = Math.round(centered ? y * s - size / 2 : y * s - size);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false;
  ctx.drawImage(canvas, dx, dy, size, size); ctx.restore();
}
function nounPortrait(o) {
  var IMG = null, last = null;
  function decodeInto(px, pal, rle) {
    var hex = rle.slice(2), n = hex.length / 2, b = new Uint8Array(n);
    for (var i = 0; i < n; i++) b[i] = parseInt(hex.substr(i * 2, 2), 16);
    var top = b[1], right = b[2], left = b[4], x = left, y = top;
    for (var j = 5; j < n; j += 2) {
      var len = b[j], ci = b[j + 1];
      for (var k = 0; k < len; k++) {
        if (ci && pal[ci] && x >= 0 && x < 32 && y >= 0 && y < 32) {
          var c = hexToRgb(pal[ci]), o2 = (y * 32 + x) * 4;
          px[o2] = c[0]; px[o2 + 1] = c[1]; px[o2 + 2] = c[2]; px[o2 + 3] = 255;
        }
        x++; if (x >= right) { x = left; y++; }
      }
    }
  }
  return {
    fills: false, count: 0,
    load: function () {
      return fetch(o.data).then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
        .then(function (j) { if (!j || !j.images || !j.palette) throw new Error("bad data"); IMG = j; });
    },
    isLoaded: function () { return !!IMG; },
    select: function (st) {
      if (last && last.seed === st.seed) return last;
      var r = rng("noun:" + st.seed), im = IMG.images;
      var pick = function (arr) { return arr[Math.floor(r() * arr.length)]; };
      var body = pick(im.bodies), acc = pick(im.accessories), head = pick(im.heads), gl = pick(im.glasses);
      var c = document.createElement("canvas"); c.width = 32; c.height = 32;
      var cx = c.getContext("2d"), id = cx.createImageData(32, 32);
      [body, acc, head, gl].forEach(function (p) { decodeInto(id.data, IMG.palette, p.data); });
      cx.putImageData(id, 0, 0);
      last = { id: "n" + st.seed, seed: st.seed, canvas: c, head: prettyName(head.filename), body: prettyName(body.filename), acc: prettyName(acc.filename), glasses: prettyName(gl.filename) };
      return last;
    },
    drawable: function (i) { return !!i; },
    whenDrawable: function () { return Promise.resolve(); },
    drawWindow: function (ctx, s, win, i) { nounAt(ctx, s, i.canvas, win.cx, win.bottom - 6, win.k, false); },
    drawSeal: function (ctx, s, seal, i) { nounAt(ctx, s, i.canvas, seal.cx, seal.cy + 2, seal.k, true); },
    ariaFront: function (i) { return ", with a " + i.head + "-head Noun"; },
    ariaSeal: function (i) { return "the same Noun (" + i.head + " head)"; },
    details: function (el, i, failed) {
      if (i) el.textContent = "The portrait on this note is a Noun with a " + i.head + " head, " + i.body + " body, " + i.acc + " accessory and " + i.glasses + " glasses. The serial picks the Noun, so anyone who opens your link sees the same one.";
      else if (failed) el.textContent = "The portrait could not load this time, so the window is empty.";
    }
  };
}
function froggoPortrait(o) {
  var CAT = null, cache = {};
  var api = {
    fills: true, count: o.count || 100,
    load: function () {
      return fetch(o.catalog).then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
        .then(function (j) { if (!Array.isArray(j) || !j.length) throw new Error("bad catalog"); CAT = j; api.count = Math.min(api.count, j.length); });
    },
    isLoaded: function () { return !!CAT; },
    select: function (st) {
      var n = st.g || (Math.floor(rng("frog:" + st.seed)() * api.count) + 1);
      var row = CAT[n - 1];
      if (!row || !/^[0-9]{3}$/.test(String(row[0]))) return null;
      var c = cache[n];
      if (!c) {
        c = cache[n] = { img: new Image(), ok: false, bad: false };
        c.p = new Promise(function (res, rej) {
          c.img.onload = function () { c.ok = true; res(); if (api.onUpdate) api.onUpdate(true); };
          c.img.onerror = function () { c.bad = true; rej(new Error("art")); if (api.onUpdate) api.onUpdate(false); };
        });
        c.p.catch(function () {});
        c.img.decoding = "async";
        c.img.src = o.art + row[0] + ".svg";
        c.id = "f" + n; c.svgText = function () { if (!c.tp) c.tp = fetch(o.art + row[0] + ".svg").then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.text(); }); return c.tp; };
      }
      return { id: "f" + n + (c.ok ? "" : c.bad ? "x" : "?"), n: n, num: String(row[0]), name: String(row[1]), scene: String(row[2]), hat: String(row[3]), line: String(row[4] || ""), cache: c };
    },
    drawable: function (i) { return !!(i && i.cache.ok); },
    whenDrawable: function (i) { return i ? i.cache.p : Promise.reject(new Error("none")); },
    /* the portrait is a square scene; it covers the window (sides trimmed, never the frog) */
    drawWindow: function (ctx, s, win, i) {
      if (!i.cache.ok) return;
      var b = winBox(win), side = Math.max(b.w, b.h);
      if (state.look && LOOKS.indexOf(state.look) >= 0) { drawLook(ctx, s, i.cache, win.cx - side / 2, b.y + b.h - side, side); return; }
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
      ctx.drawImage(i.cache.img, win.cx - side / 2, b.y + b.h - side, side, side);
    },
    drawSeal: function () {},
    caption: function (i) { return (i.name + " \u00b7 " + i.scene).toUpperCase(); },
    ariaFront: function (i) { return ", with " + i.name + ", Froggo No. " + i.num + ", in the " + i.scene + " scene"; },
    ariaSeal: function (i) { return "the same Froggo, " + i.name; },
    details: function (el, i, failed) {
      if (!i) { if (failed) el.textContent = "The Froggo could not load this time, so the window is empty."; return; }
      var h = i.hat.toLowerCase(), extra = { trucker: " cap", bucket: " hat", straw: " hat", pilot: " cap", "paper boat": " hat" }[h] || "";
      var t = i.name + " is Froggo No. " + i.num + ", wearing " + (/s$/.test(h) ? h : "a " + h + extra) + ", in the " + i.scene + " scene.";
      if (i.line && !BANNED.test(i.line)) t += " " + i.line;
      t += failed && !i.cache.ok ? " The portrait could not load this time, so the window is empty." : " The serial picks the Froggo unless you choose one, and anyone who opens your link sees the same frog.";
      if (LOOKS.length) t += " The looks are drawn in your browser from the original portraits, which are never changed.";
      el.textContent = t;
    }
  };
  return api;
}

/* ---------- looks: render-time restylings of a portrait (theme opt-in) ---------- */
/* Each look is computed once per (portrait, look, device size, palette) and cached.
   The static note layer is the only caller, so nothing here runs per frame.
   While the mood is being dragged the last result is reused; the fresh one is made when the drag ends. */
var LOOKS = (TH.looks || []).filter(function (k) { return ["engraved", "riso", "pixel", "line", "neon"].indexOf(k) >= 0; });
var LOOK_NAMES = { engraved: "Engraved", riso: "Riso", pixel: "Pixel", line: "Line", neon: "Neon" };
var lookCache = {}, lookOrder = [], lookLast = {}, lookGen = 0, lookPending = 0;
var lookStats = { computes: 0, ms: {} };
var NAVY = [16, 36, 59];
function lookColors(p) {
  var tint = paleOf(p);
  var cands = [p.ink, p.ground].concat(p.blobs).slice().sort(function (a, b) { return lum(a) - lum(b); });
  var dark = cands[0], g = 0;
  while (contrast(dark, tint) < 7 && g++ < 8) dark = mixRgb(dark, [8, 10, 18], 0.3);
  var labs = p.blobs.concat([p.accent]).map(function (c) { var L = toLab(rgbHex(c)); return { c: c, L: L, ch: Math.hypot(L[1], L[2]) }; }).sort(function (a, b) { return b.ch - a.ch; });
  var kL = toLab(rgbHex(dark)), kh = Math.atan2(kL[2], kL[1]);
  var riso = labs.filter(function (e) { return e.ch > 0.05; }).sort(function (a, b) {
    function sc(e) { var dh = Math.abs(Math.atan2(Math.sin(Math.atan2(e.L[2], e.L[1]) - kh), Math.cos(Math.atan2(e.L[2], e.L[1]) - kh))); return e.ch * (0.6 + dh); }
    return sc(b) - sc(a);
  });
  var b0 = riso[0] || labs[0], bright = b0.ch < 0.05 ? [255, 72, 176] : labToRgb([0.68, b0.L[1] * 0.17 / b0.ch, b0.L[2] * 0.17 / b0.ch]);
  function neonOf(e, fb) {
    if (!e || e.ch < 0.05) return fb;
    var k = Math.min(1.5, 0.2 / Math.max(0.05, e.ch)); return labToRgb([0.84, e.L[1] * Math.max(1.1, k), e.L[2] * Math.max(1.1, k)]);
  }
  var n1 = neonOf(labs[0], [143, 247, 255]), second = null;
  for (var i = 1; i < labs.length; i++) { var d = Math.hypot(labs[i].L[1] - labs[0].L[1], labs[i].L[2] - labs[0].L[2]); if (d > 0.08) { second = labs[i]; break; } }
  var n2 = neonOf(second, n1[0] > 200 && n1[2] < 200 ? [143, 247, 255] : [255, 211, 107]);
  var night = mixRgb(p.dark ? p.ground : dark, [3, 4, 8], p.dark ? 0.6 : 0.78);
  return { tint: tint, dark: dark, bright: bright, n1: n1, n2: n2, night: night };
}
function lookUsesPalette(look) { return look !== "pixel"; }
function sampleImage(img, N) {
  var c = makeCanvas(N, N), x = c.getContext("2d");
  x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high"; x.drawImage(img, 0, 0, N, N);
  return x.getImageData(0, 0, N, N);
}
function isNavy(d, o) { var r = d[o] - NAVY[0], g = d[o + 1] - NAVY[1], b = d[o + 2] - NAVY[2]; return r * r + g * g + b * b < 3600; }
function lumAt(d, o) { return (0.2126 * d[o] + 0.7152 * d[o + 1] + 0.0722 * d[o + 2]) / 255; }
function frac(v) { return v - Math.floor(v); }
function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function lookEngraved(img, N, C) {
  var src = sampleImage(img, N).data, Lr = new Float32Array(N * N), Lb = new Float32Array(N * N), x, y, o, i;
  for (i = 0; i < N * N; i++) Lr[i] = lumAt(src, i * 4);
  for (y = 0; y < N; y++) for (x = 0; x < N; x++) {
    var s = 0, n = 0;
    for (var yy = y - 1; yy <= y + 1; yy++) for (var xx = x - 1; xx <= x + 1; xx++) if (xx >= 0 && yy >= 0 && xx < N && yy < N) { s += Lr[yy * N + xx]; n++; }
    Lb[y * N + x] = s / n;
  }
  var c = makeCanvas(N, N), ctx = c.getContext("2d"), out = ctx.createImageData(N, N), d = out.data;
  var p = N / 70, t = C.tint, k = C.dark, ca = Math.cos(-0.95), sa = Math.sin(-0.95);
  for (y = 0; y < N; y++) for (x = 0; x < N; x++) {
    i = y * N + x; o = i * 4;
    var a;
    if (isNavy(src, o) || Lr[i] < 0.16) a = 1;
    else {
      var L = Lb[i], D = L > 0.92 ? 0 : Math.min(1, Math.pow(1 - L, 1.35) * 1.08);
      var v = (y + (x - N / 2) * (x - N / 2) / (N * 3.2) + 0.32 * p * Math.sin(x / N * Math.PI * 2.3)) / p;
      a = clamp01((D * 0.48 - Math.abs(frac(v) - 0.5)) * p + 0.5) * (D > 0 ? 1 : 0);
      if (D > 0.6) {
        var u = (x * ca - y * sa + 0.25 * p * Math.sin(y / N * Math.PI * 3)) / (p * 1.2), D2 = (D - 0.6) * 1.6;
        a = Math.max(a, clamp01((D2 * 0.45 - Math.abs(frac(u) - 0.5)) * p * 1.2 + 0.5));
      }
    }
    d[o] = t[0] + (k[0] - t[0]) * a; d[o + 1] = t[1] + (k[1] - t[1]) * a; d[o + 2] = t[2] + (k[2] - t[2]) * a; d[o + 3] = 255;
  }
  ctx.putImageData(out, 0, 0); return c;
}
function lookRiso(img, N, C, seed) {
  var src = sampleImage(img, N).data, c = makeCanvas(N, N), ctx = c.getContext("2d"), out = ctx.createImageData(N, N), d = out.data;
  var cell = Math.max(3.2, N / 58), off = Math.max(2, Math.round(N / 200)), ca = Math.cos(0.26), sa = Math.sin(0.26), r = rng("riso:" + seed);
  var t = C.tint, B = C.bright, K = C.dark;
  for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
    var o = (y * N + x) * 4;
    var ad = isNavy(src, o) ? 1 : clamp01((0.34 - lumAt(src, o)) / 0.2);
    var sx = Math.min(N - 1, Math.max(0, x - off)), sy = Math.min(N - 1, Math.max(0, y - off)), so = (sy * N + sx) * 4;
    var ab = 0;
    if (!isNavy(src, so)) {
      var L = lumAt(src, so), mx = Math.max(src[so], src[so + 1], src[so + 2]), mn = Math.min(src[so], src[so + 1], src[so + 2]);
      var cv = clamp01((1 - L) * 0.7 + (mx - mn) / 255 * 0.7 - 0.1);
      if (cv > 0.66) ab = 1;
      else if (cv > 0.04) {
        var gu = (x * ca + y * sa) / cell, gv = (-x * sa + y * ca) / cell, fu = frac(gu) - 0.5, fv = frac(gv) - 0.5;
        ab = clamp01((Math.sqrt(cv / Math.PI) * 1.05 - Math.hypot(fu, fv)) * cell + 0.5);
      }
    }
    var gr = 1 + (r() - 0.5) * 0.06;
    for (var ch = 0; ch < 3; ch++) d[o + ch] = Math.max(0, Math.min(255, t[ch] * (1 - ab + ab * B[ch] / 255) * (1 - ad + ad * K[ch] / 255) * gr));
    d[o + 3] = 255;
  }
  ctx.putImageData(out, 0, 0); return c;
}
function lookPixel(img) {
  var S = 4, src = sampleImage(img, 32 * S).data, cells = [], i, j;
  for (var cy = 0; cy < 32; cy++) for (var cx = 0; cx < 32; cx++) {
    var nv = 0, buckets = {}, bestB = null;
    for (var yy = 0; yy < S; yy++) for (var xx = 0; xx < S; xx++) {
      var o = ((cy * S + yy) * 32 * S + cx * S + xx) * 4; if (isNavy(src, o) || lumAt(src, o) < 0.16) { nv++; continue; }
      var bk = (src[o] >> 5) + "," + (src[o + 1] >> 5) + "," + (src[o + 2] >> 5), q = buckets[bk] || (buckets[bk] = [0, 0, 0, 0]);
      q[0] += src[o]; q[1] += src[o + 1]; q[2] += src[o + 2]; q[3]++; if (!bestB || q[3] > bestB[3]) bestB = q;
    }
    /* mode, not mean: the most common colour in the cell, so flat areas stay flat and outlines survive */
    var col = nv >= 7 || !bestB ? NAVY.slice() : [bestB[0] / bestB[3], bestB[1] / bestB[3], bestB[2] / bestB[3]];
    if (nv < 7) col = col.map(function (v) { return Math.max(0, Math.min(255, (v - 128) * 1.1 + 128)); });
    cells.push({ c: col, navy: nv >= 7 });
  }
  // k-means to 12 colours (navy fixed), deterministic init from evenly spaced cells
  var cen = [NAVY.slice()], free = cells.filter(function (q) { return !q.navy; });
  for (i = 0; i < 11 && free.length; i++) cen.push(free[Math.floor((i + 0.5) * free.length / 11)].c.slice());
  for (var it = 0; it < 8; it++) {
    var acc = cen.map(function () { return [0, 0, 0, 0]; });
    cells.forEach(function (q) {
      var best = 0, bd = 1e12;
      if (!q.navy) for (j = 1; j < cen.length; j++) { var dr = q.c[0] - cen[j][0], dg = q.c[1] - cen[j][1], db = q.c[2] - cen[j][2], dd = dr * dr + dg * dg + db * db; if (dd < bd) { bd = dd; best = j; } }
      q.k = best; acc[best][0] += q.c[0]; acc[best][1] += q.c[1]; acc[best][2] += q.c[2]; acc[best][3]++;
    });
    for (j = 1; j < cen.length; j++) if (acc[j][3]) cen[j] = [acc[j][0] / acc[j][3], acc[j][1] / acc[j][3], acc[j][2] / acc[j][3]];
  }
  var c = makeCanvas(32, 32), ctx = c.getContext("2d"), out = ctx.createImageData(32, 32);
  cells.forEach(function (q, k) { var col = cen[q.k]; out.data[k * 4] = col[0]; out.data[k * 4 + 1] = col[1]; out.data[k * 4 + 2] = col[2]; out.data[k * 4 + 3] = 255; });
  ctx.putImageData(out, 0, 0); return c;
}
/* Line and Neon edit a parsed copy of the SVG: fills become the tint (Line) or night (Neon), strokes take the ink. */
function svgVariant(text, look, C) {
  var doc = new DOMParser().parseFromString(text, "image/svg+xml"), root = doc.documentElement;
  if (!root || root.nodeName.toLowerCase() !== "svg") return null;
  var fillC = rgbHex(look === "line" ? C.tint : C.night);
  Array.prototype.forEach.call(root.querySelectorAll("path,ellipse,circle,rect,polygon,polyline,line"), function (el) {
    var stroke = (el.getAttribute("stroke") || "#10243b").toLowerCase(), sw = parseFloat(el.getAttribute("stroke-width") || "1"), fill = el.getAttribute("fill");
    var outline = stroke === "#10243b" && sw > 0;
    if (fill && fill !== "none") el.setAttribute("fill", fillC);
    if (look === "line") { el.setAttribute("stroke", rgbHex(C.dark)); el.setAttribute("stroke-width", outline ? "7" : "4"); }
    else { el.setAttribute("stroke", rgbHex(outline ? C.n1 : C.n2)); el.setAttribute("stroke-width", outline ? "5.5" : "3"); }
  });
  return new XMLSerializer().serializeToString(root);
}
function lookNeon(img, N, C) {
  var c = makeCanvas(N, N), x = c.getContext("2d");
  x.fillStyle = rgbHex(C.night); x.fillRect(0, 0, N, N);
  x.drawImage(img, 0, 0, N, N);
  [[6, 0.85], [16, 0.55]].forEach(function (g) {
    var m = Math.max(8, Math.round(N / g[0])), sm = makeCanvas(m, m), sx = sm.getContext("2d");
    sx.imageSmoothingEnabled = true; sx.drawImage(img, 0, 0, m, m);
    x.globalCompositeOperation = "lighter"; x.globalAlpha = g[1]; x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high"; x.drawImage(sm, 0, 0, N, N);
  });
  x.globalAlpha = 0.35; x.drawImage(img, 0, 0, N, N);
  // faint reflection on the bottom edge
  var h = Math.round(N * 0.1); x.globalCompositeOperation = "lighter";
  x.save(); x.beginPath(); x.rect(0, N - h, N, h); x.clip(); x.globalAlpha = 0.16; x.translate(0, 2 * N - 2 * h); x.scale(1, -1); x.drawImage(img, 0, 0, N, N); x.restore();
  x.globalCompositeOperation = "source-over"; x.globalAlpha = 1;
  var fade = x.createLinearGradient(0, N - h, 0, N); fade.addColorStop(0, rgba(C.night, 0)); fade.addColorStop(1, rgba(C.night, 0.55)); x.fillStyle = fade; x.fillRect(0, N - h, N, h);
  return c;
}
function lookStore(key, lastKey, val) {
  lookCache[key] = val; lookLast[lastKey] = val; lookOrder.push(key);
  while (lookOrder.length > 48) { var k = lookOrder.shift(); if (lookOrder.indexOf(k) < 0) delete lookCache[k]; }
  return val;
}
/* returns a canvas (or for pixel a 32x32 canvas) for this portrait in this look, or null */
function lookCanvas(src, look, N) {
  var C = lookColors(pal), pk = lookUsesPalette(look) ? [C.tint, C.dark, C.bright, C.n1, C.n2, C.night].join(";") : "";
  var lastKey = look + "|" + src.id + "|" + (look === "pixel" ? 32 : N), key = lastKey + "|" + pk;
  if (lookCache[key]) return lookCache[key];
  if (dragging && lookLast[lastKey]) return lookLast[lastKey];
  var t0 = performance.now(), out = null;
  if (look === "engraved") out = lookEngraved(src.img, N, C);
  else if (look === "riso") out = lookRiso(src.img, N, C, src.id);
  else if (look === "pixel") out = lookPixel(src.img);
  else {
    var vimg = svgVariantImage(src, look, C, pk);
    if (!vimg) return lookLast[lastKey] || null;
    out = look === "neon" ? lookNeon(vimg, N, C) : (function () { var c = makeCanvas(N, N), x = c.getContext("2d"); x.fillStyle = rgbHex(C.tint); x.fillRect(0, 0, N, N); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high"; x.drawImage(vimg, 0, 0, N, N); return c; })();
  }
  lookStats.computes++; lookStats.ms[look + "@" + N] = Math.round(performance.now() - t0);
  return lookStore(key, lastKey, out);
}
var variantCache = {};
function svgVariantImage(src, look, C, pk) {
  var key = look + "|" + src.id + "|" + pk, v = variantCache[key];
  if (v) return v.ok ? v.img : null;
  if (!src.svgText) return null;
  v = variantCache[key] = { ok: false, img: new Image() };
  lookPending++;
  src.svgText().then(function (text) {
    var s = svgVariant(text, look, C); if (!s) throw new Error("svg");
    var url = URL.createObjectURL(new Blob([s], { type: "image/svg+xml" }));
    v.img.onload = function () { v.ok = true; lookPending--; URL.revokeObjectURL(url); lookGen++; if (PORT.onUpdate) PORT.onUpdate(true); };
    v.img.onerror = function () { lookPending--; URL.revokeObjectURL(url); };
    v.img.src = url;
  }).catch(function () { lookPending--; });
  return null;
}
/* draw a portrait square (export units: x, y, side) through the current look */
function drawLook(ctx, s, src, x, y, side) {
  var dx = Math.round(x * s), dy = Math.round(y * s), N = Math.max(8, Math.round(side * s)), look = state.look;
  var c = lookCanvas(src, look, N); if (!c) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (look === "pixel") { ctx.imageSmoothingEnabled = false; var k = Math.max(1, Math.ceil(N / 32)), sz = 32 * k; ctx.drawImage(c, dx + Math.floor((N - sz) / 2), dy + N - sz, sz, sz); }
  else ctx.drawImage(c, dx, dy, N, N);
  ctx.restore();
}

/* ---------- formats + layouts ---------- */
var FORMATS = {
  note:    { w: 1080, h: 1350, back: true,  label: "Note",    maxw: 560 },
  wide:    { w: 1800, h: 900,  back: true,  label: "Wide",    maxw: 760 },
  square:  { w: 1080, h: 1080, back: false, label: "Square",  maxw: 560 },
  tall:    { w: 1080, h: 1920, back: false, label: "Tall",    maxw: 440 },
  sticker: { w: 900,  h: 900,  back: false, label: "Sticker", maxw: 520, round: true }
};
var FORMAT_KEYS = ["note", "wide", "square", "tall", "sticker"];
var BAND_IN = 34, BAND_OUT = 84;
function corners(fw, fh, r, num, c) { c = c || 112; return [[c, c], [fw - c, c], [fw - c, fh - c], [c, fh - c]].map(function (p) { return { x: p[0], y: p[1], r: r, num: num }; }); }
function layoutBase(fmt, side) {
  var F = FORMATS[fmt], fw = F.w, fh = F.h, L = { fmt: fmt, side: side, fw: fw, fh: fh, round: !!F.round };
  L.clip = F.round ? { circle: [450, 450, 384] } : { rect: [BAND_OUT + 4, BAND_OUT + 4, fw - 2 * (BAND_OUT + 4), fh - 2 * (BAND_OUT + 4)] };
  if (side === "back") {
    L.meds = corners(fw, fh, 76, true);
    if (fmt === "note") {
      L.header = { cx: 540, y1: 158, y2: 196, serial: { y: 158, xl: 206, xr: 874 }, back: true, namesY: 236 };
      L.map = { x: 190, y: 276, w: 700, h: 486 };
      L.ledger = { x: 200, y: 1046, w: 340, gap: 50 };
      L.seal = { cx: 372, cy: 928, r: 74, k: 3 };
      L.qr = { x: 575, y: 846, s: 310, capY: 1202 };
    } else {
      L.header = { cx: 615, y1: 158, y2: 194, serial: { y: 158, xl: 206, xr: 1594 }, back: true, namesY: 228 };
      L.map = { x: 210, y: 262, w: 810, h: 380 };
      L.ledger = { x: 210, y: 748, row: true, start: 470, seg: 178, gap: 30 };
      L.seal = { cx: 1130, cy: 420, r: 70, k: 3 };
      L.qr = { x: 1252, y: 214, s: 400, capY: 668 };
    }
    return L;
  }
  if (fmt === "note") {
    L.meds = corners(fw, fh, 76, true);
    L.header = { cx: 540, y1: 158, y2: 196, serial: { y: 158, xl: 206, xr: 874 } };
    L.ros = { cx: 540, cy: 488, R: 330 };
    L.win = { cx: 540, hw: 200, sideTop: 338, sag: 78, bottom: 704, k: 11 };
    L.word = { cx: 540, top: 738, maxW: 880, maxAsc: 322 };
    L.tail = { mode: "stack", line: 58, forG: 62, fromG: 36, size: 40, maxW: 760 };
  } else if (fmt === "wide") {
    L.meds = corners(fw, fh, 76, true);
    L.header = { cx: 1225, y1: 170, y2: 208, serial: { y: 158, xl: 206, xr: 1594 } };
    L.ros = { cx: 470, cy: 470, R: 252 };
    L.win = { cx: 470, hw: 190, sideTop: 318, sag: 72, bottom: 700, k: 11 };
    L.word = { cx: 1225, top: 254, maxW: 850, maxAsc: 326 };
    L.tail = { mode: "stack", line: 58, forG: 60, fromG: 34, size: 38, maxW: 820 };
  } else if (fmt === "square") {
    L.meds = corners(fw, fh, 76, true);
    L.header = { cx: 540, y1: 154, y2: 190, serial: { y: 154, xl: 206, xr: 874 } };
    L.ros = { cx: 540, cy: 430, R: 272 };
    L.win = { cx: 540, hw: 172, sideTop: 296, sag: 56, bottom: 630, k: 10 };
    L.word = { cx: 540, top: 656, maxW: 820, maxAsc: 214 };
    L.tail = { mode: "compact", line: 56, size: 36, maxW: 760 };
  } else if (fmt === "tall") {
    L.meds = corners(fw, fh, 62, false, 98).concat([{ x: 176, y: 352, r: 76, num: true }, { x: fw - 176, y: 352, r: 76, num: true }]);
    L.header = { cx: 540, y1: 340, y2: 380, serial: { y: 424, center: true } };
    L.ros = { cx: 540, cy: 740, R: 372 };
    L.win = { cx: 540, hw: 236, sideTop: 562, sag: 92, bottom: 1006, k: 13 };
    L.word = { cx: 540, top: 1042, maxW: 900, maxAsc: 356 };
    L.tail = { mode: "stack", line: 68, forG: 72, fromG: 42, size: 46, maxW: 860 };
  } else {
    L.meds = [{ x: 450, y: 788, r: 44, num: true }];
    L.ros = { cx: 450, cy: 430, R: 232 };
    L.win = { cx: 450, hw: 166, sideTop: 272, sag: 50, bottom: 600, k: 10 };
    L.word = { cx: 450, top: 620, maxW: 470, maxAsc: 118 };
  }
  return L;
}

function layoutFor(fmt, side) {
  var L = layoutBase(fmt, side);
  if (L.round && !L.arcs) L.arcs = [{ font: "700 30px", text: TH.noteTitle, r: 332, sp: 8 }, { font: "500 17px", text: TH.noteKind + " \u00b7 {date}", r: 304, sp: 4 }];
  if (TH.layout) TH.layout(L);
  return L;
}

/* ---------- render primitives ---------- */
function makeCanvas(w, h) { var c = document.createElement("canvas"); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; }
var grainTile = null;
function getGrain() {
  if (grainTile) return grainTile;
  grainTile = makeCanvas(160, 160);
  var g = grainTile.getContext("2d"), d = g.createImageData(160, 160), r = rng("grain");
  for (var i = 0; i < d.data.length; i += 4) { var v = r() < 0.5 ? 0 : 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = Math.floor(r() * r() * 70); }
  g.putImageData(d, 0, 0);
  return grainTile;
}
function trackText(ctx, str, x, y, sp, align) {
  var chars = Array.from(str), ws = chars.map(function (ch) { return ctx.measureText(ch).width; });
  var tw = ws.reduce(function (a, b) { return a + b; }, 0) + sp * (chars.length - 1);
  var sx = align === "center" ? x - tw / 2 : align === "right" ? x - tw : x;
  var oa = ctx.textAlign; ctx.textAlign = "left";
  chars.forEach(function (ch, i) { ctx.fillText(ch, sx, y); sx += ws[i] + sp; });
  ctx.textAlign = oa;
  return tw;
}
function trackWidth(ctx, str, sp) { var ch = Array.from(str); return ch.reduce(function (a, c) { return a + ctx.measureText(c).width; }, 0) + sp * (ch.length - 1); }
function arcText(ctx, str, cx, cy, r, ca, sp) {
  var chars = Array.from(str), ws = chars.map(function (c) { return ctx.measureText(c).width; });
  var tw = ws.reduce(function (a, b) { return a + b; }, 0) + sp * (chars.length - 1), acc = 0;
  ctx.textAlign = "left";
  chars.forEach(function (ch, i) {
    var a = ca - tw / r / 2 + (acc + ws[i] / 2) / r;
    ctx.save(); ctx.translate(cx + r * Math.cos(a), cy + r * Math.sin(a)); ctx.rotate(a + Math.PI / 2); ctx.fillText(ch, -ws[i] / 2, 0); ctx.restore();
    acc += ws[i] + sp;
  });
}
function arcTextBottom(ctx, str, cx, cy, r, ca, sp) {
  var chars = Array.from(str), ws = chars.map(function (c) { return ctx.measureText(c).width; });
  var tw = ws.reduce(function (a, b) { return a + b; }, 0) + sp * (chars.length - 1), acc = 0;
  ctx.textAlign = "left";
  chars.forEach(function (ch, i) {
    var a = ca + tw / r / 2 - (acc + ws[i] / 2) / r;
    ctx.save(); ctx.translate(cx + r * Math.cos(a), cy + r * Math.sin(a)); ctx.rotate(a - Math.PI / 2); ctx.fillText(ch, -ws[i] / 2, 0); ctx.restore();
    acc += ws[i] + sp;
  });
}
function fitFont(ctx, text, maxW, size, pre, fam) {
  ctx.font = pre + size + "px " + fam;
  var w = ctx.measureText(text).width;
  if (w > maxW) { size = size * maxW / w; ctx.font = pre + size.toFixed(1) + "px " + fam; }
  return size;
}
function dateStr() {
  var d = new Date(), M = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  return d.getDate() + " " + M[d.getMonth()] + " " + d.getFullYear();
}
function hair(s) { return Math.max(1, s) / s; }
function params(st) {
  var x = st.x / 100, y = st.y / 100;
  return {
    petals: 7 + Math.round(x * 9),
    curves: 14 + Math.round(y * 16),
    amp: 22 + y * 46,
    spread: 0.55 + x * 0.45,
    harm: 0.15 + (1 - x) * 0.35,
    bandWave: 92 - x * 40,
    bandStrands: 6 + Math.round(y * 6),
    weight: Math.round(240 + y * 660),
    denom: [1, 5, 10, 20, 50, 100][Math.min(5, Math.floor(st.y / 16.67))]
  };
}
function drawRosette(ctx, s, P, pal, RR) {
  var ink = pal.ink, n = P.petals, K = P.curves, a = P.amp, del = Math.PI * 2 / K * P.spread, steps = 1440, k, i, t, r;
  ctx.lineWidth = hair(s); ctx.lineJoin = "round";
  for (k = 0; k < K; k++) {
    ctx.beginPath();
    for (i = 0; i <= steps; i++) {
      t = i / steps * Math.PI * 2;
      r = RR + a * Math.sin(n * t + k * del) + a * P.harm * Math.sin(2 * n * t - k * del);
      if (LILY) r *= lilyNotch(t, 0.8);
      if (i) ctx.lineTo(r * Math.cos(t), r * Math.sin(t)); else ctx.moveTo(r * Math.cos(t), r * Math.sin(t));
    }
    ctx.strokeStyle = k % 4 === 0 ? rgba(pal.accent, pal.dark ? 0.7 : 0.62) : rgba(ink, pal.dark ? 0.36 : 0.34);
    ctx.stroke();
  }
  var K2 = 7, n2 = n * 2, R2 = RR * 0.727, a2 = 9 + a * 0.18;
  for (k = 0; k < K2; k++) {
    ctx.beginPath();
    for (i = 0; i <= steps; i++) {
      t = i / steps * Math.PI * 2; r = R2 + a2 * Math.sin(n2 * t + k * Math.PI / K2);
      if (i) ctx.lineTo(r * Math.cos(t), r * Math.sin(t)); else ctx.moveTo(r * Math.cos(t), r * Math.sin(t));
    }
    ctx.strokeStyle = rgba(ink, pal.dark ? 0.32 : 0.3); ctx.stroke();
  }
  [RR + a * 1.3 + 14, RR + a * 1.3 + 22].forEach(function (rr, j) { ctx.beginPath(); ctx.arc(0, 0, rr, 0, Math.PI * 2); ctx.strokeStyle = rgba(ink, j ? 0.22 : 0.4); ctx.stroke(); });
  var beads = n * 6, br = RR + a * 1.3 + 32;
  ctx.fillStyle = rgba(ink, 0.36);
  for (i = 0; i < beads; i++) { t = i / beads * Math.PI * 2; ctx.beginPath(); ctx.arc(br * Math.cos(t), br * Math.sin(t), 2.2, 0, Math.PI * 2); ctx.fill(); }
  if (LILY) for (k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(0, 0, br + 18 + k * 15, 0, Math.PI * 2); ctx.strokeStyle = k === 1 ? rgba(pal.accent, 0.45) : rgba(ink, 0.3 - k * 0.06); ctx.stroke(); }
}
var LILY = TH.rosette === "lily";
function lilyNotch(t, at) { var d = Math.atan2(Math.sin(t - at), Math.cos(t - at)); return 1 - 0.74 * Math.exp(-(d / 0.11) * (d / 0.11)); }
function padPath(ctx, r, at, depth) { var d = (depth || 0) * r, w = depth ? 0.16 : 0.2; ctx.beginPath(); ctx.moveTo(d * Math.cos(at), d * Math.sin(at)); ctx.arc(0, 0, r, at + w, at - w + Math.PI * 2); ctx.closePath(); }
function rosetteExtent(P, R) { return R + P.amp * 1.3 + 40 + (LILY ? 72 : 0); }

function archPath(ctx, win, inset) {
  var hw = win.hw, h = win.sag, R0 = (hw * hw + h * h) / (2 * h), cyc = win.sideTop - h + R0;
  var R1 = R0 + inset, hw1 = hw + inset, st = cyc - Math.sqrt(R1 * R1 - hw1 * hw1), b = win.bottom + inset;
  ctx.beginPath();
  ctx.moveTo(win.cx - hw1, b); ctx.lineTo(win.cx - hw1, st);
  ctx.arc(win.cx, cyc, R1, Math.atan2(st - cyc, -hw1), Math.atan2(st - cyc, hw1));
  ctx.lineTo(win.cx + hw1, b); ctx.closePath();
}
function paleOf(pal) { var l = pal.blobs.slice().sort(function (p, q) { return lum(q) - lum(p); })[0]; return mixRgb(l, [255, 255, 255], pal.dark ? 0.5 : 0.62); }
function winPath(ctx, win, inset) { if (win.round) { ctx.beginPath(); ctx.arc(win.cx, win.cy, win.r + inset, 0, Math.PI * 2); } else archPath(ctx, win, inset); }
function winBox(win) {
  if (win.round) return { x: win.cx - win.r, y: win.cy - win.r, w: 2 * win.r, h: 2 * win.r };
  var top = win.sideTop - win.sag; return { x: win.cx - win.hw, y: top, w: 2 * win.hw, h: win.bottom - top };
}
function drawWindow(ctx, s, pal, win) {
  var bx = winBox(win), top = bx.y, hw = bx.w / 2, bottom = bx.y + bx.h;
  ctx.save(); winPath(ctx, win, 0); ctx.fillStyle = rgba(paleOf(pal), 1); ctx.fill(); ctx.clip();
  ctx.lineWidth = hair(s); ctx.strokeStyle = rgba(pal.blobs[1], 0.22);
  for (var hy = top; hy < bottom; hy += 6) { ctx.beginPath(); ctx.moveTo(win.cx - hw, hy); ctx.lineTo(win.cx + hw, hy); ctx.stroke(); }
  if (portInfo && PORT.fills) PORT.drawWindow(ctx, s, win, portInfo);
  ctx.restore();
  [[0, 0.9, 2], [7, 0.45, 1], [13, 0.3, 1], [19, 0.55, 1]].forEach(function (o) { winPath(ctx, win, o[0]); ctx.strokeStyle = rgba(pal.ink, o[1]); ctx.lineWidth = o[2] * hair(s); ctx.stroke(); });
  if (portInfo && !PORT.fills) PORT.drawWindow(ctx, s, win, portInfo);
}
function drawCaption(ctx, pal, L) {
  var t = portInfo && PORT.caption ? PORT.caption(portInfo) : ""; if (!t) return;
  ctx.fillStyle = rgba(pal.ink, 1);
  var size = 18; ctx.font = "600 " + size + "px " + FD;
  var w = trackWidth(ctx, t, 4), max = Math.max(260, winBox(L.win).w + 60);
  if (w > max) { size = size * max / w; ctx.font = "600 " + size.toFixed(1) + "px " + FD; }
  trackText(ctx, t, L.win.cx, L.caption.y, 4 * size / 18, "center");
}
function drawSeal(ctx, s, pal, seal) {
  ctx.save(); ctx.translate(seal.cx, seal.cy);
  ctx.beginPath(); ctx.arc(0, 0, seal.r, 0, Math.PI * 2); ctx.fillStyle = rgba(paleOf(pal), 1); ctx.fill();
  if (portInfo && PORT.fills) { ctx.save(); ctx.clip(); ctx.translate(-seal.cx, -seal.cy); PORT.drawWindow(ctx, s, { round: true, cx: seal.cx, cy: seal.cy, r: seal.r }, portInfo); ctx.restore(); }
  ctx.lineWidth = hair(s);
  [[0, 0.9], [6, 0.45], [11, 0.3]].forEach(function (o) { ctx.beginPath(); ctx.arc(0, 0, seal.r + o[0], 0, Math.PI * 2); ctx.strokeStyle = rgba(pal.ink, o[1]); ctx.stroke(); });
  ctx.beginPath();
  for (var i = 0; i <= 360; i++) { var t = i / 360 * Math.PI * 2, r = seal.r + 18 + 3 * Math.sin(24 * t); if (i) ctx.lineTo(r * Math.cos(t), r * Math.sin(t)); else ctx.moveTo(r * Math.cos(t), r * Math.sin(t)); }
  ctx.strokeStyle = rgba(pal.accent, 0.7); ctx.stroke();
  ctx.restore();
  if (portInfo && !PORT.fills) PORT.drawSeal(ctx, s, seal, portInfo);
}
function drawMedallion(ctx, s, P, pal, m) {
  if (TH.medallion === "lily") { drawLilyMedallion(ctx, s, P, pal, m); return; }
  var q = m.r / 76;
  ctx.save(); ctx.translate(m.x, m.y); ctx.lineWidth = hair(s);
  ctx.beginPath(); ctx.arc(0, 0, m.r, 0, Math.PI * 2); ctx.fillStyle = rgba(pal.ground, 0.92); ctx.fill();
  ctx.strokeStyle = rgba(pal.ink, 0.7); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, m.r - 5 * q, 0, Math.PI * 2); ctx.strokeStyle = rgba(pal.ink, 0.35); ctx.stroke();
  var pn = P.petals + 4;
  for (var k = 0; k < 6; k++) {
    ctx.beginPath();
    for (var i = 0; i <= 480; i++) {
      var t = i / 480 * Math.PI * 2, r = (57 + 8 * Math.sin(pn * t + k * Math.PI / 6)) * q;
      if (i) ctx.lineTo(r * Math.cos(t), r * Math.sin(t)); else ctx.moveTo(r * Math.cos(t), r * Math.sin(t));
    }
    ctx.strokeStyle = k % 3 === 0 ? rgba(pal.accent, 0.75) : rgba(pal.ink, 0.42); ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(0, 0, 46 * q, 0, Math.PI * 2); ctx.strokeStyle = rgba(pal.ink, 0.5); ctx.stroke();
  if (m.num) {
    var num = String(P.denom), fs = 76 * q, wt = Math.max(500, P.weight);
    ctx.font = wt + " " + fs + "px " + FD;
    var mw = ctx.measureText(num).width; if (mw > 70 * q) { fs = fs * 70 * q / mw; ctx.font = wt + " " + fs.toFixed(1) + "px " + FD; }
    ctx.fillStyle = rgba(pal.ink, 1); ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
    var mm = ctx.measureText(num), asc = mm.actualBoundingBoxAscent || fs * 0.7;
    ctx.fillText(num, 0, asc / 2);
  } else {
    ctx.beginPath(); ctx.arc(0, 0, 10 * q, 0, Math.PI * 2); ctx.fillStyle = rgba(pal.accent, 0.8); ctx.fill();
  }
  ctx.restore(); ctx.textAlign = "left";
}
/* pond variations: lily-pad medallions, water bands, ripple burst */
function drawLilyMedallion(ctx, s, P, pal, m) {
  var q = m.r / 76, at = 0.8, i, k, t, r;
  ctx.save(); ctx.translate(m.x, m.y); ctx.lineWidth = hair(s);
  padPath(ctx, m.r, at, 0.66); ctx.fillStyle = rgba(pal.ground, 0.94); ctx.fill(); ctx.strokeStyle = rgba(pal.ink, 0.75); ctx.stroke();
  padPath(ctx, m.r - 6 * q, at, 0.66); ctx.strokeStyle = rgba(pal.ink, 0.35); ctx.stroke();
  ctx.save(); padPath(ctx, m.r - 6 * q, at, 0.66); ctx.clip();
  for (var v = 0; v < 11; v++) {
    var a = at + 0.45 + v * (Math.PI * 2 - 0.9) / 10;
    ctx.beginPath(); ctx.moveTo(Math.cos(a) * 47 * q, Math.sin(a) * 47 * q); ctx.lineTo(Math.cos(a) * (m.r - 8 * q), Math.sin(a) * (m.r - 8 * q));
    ctx.strokeStyle = v % 3 === 0 ? rgba(pal.accent, 0.75) : rgba(pal.ink, 0.3); ctx.stroke();
  }
  for (k = 0; k < 3; k++) {
    ctx.beginPath();
    for (i = 0; i <= 480; i++) { t = i / 480 * Math.PI * 2; r = (55 + k * 5 + 2.5 * Math.sin((P.petals + 4) * t + k * 2.1)) * q; if (i) ctx.lineTo(r * Math.cos(t), r * Math.sin(t)); else ctx.moveTo(r * Math.cos(t), r * Math.sin(t)); }
    ctx.strokeStyle = k === 1 ? rgba(pal.accent, 0.6) : rgba(pal.ink, 0.32); ctx.stroke();
  }
  ctx.restore();
  ctx.beginPath(); ctx.arc(0, 0, 46 * q, 0, Math.PI * 2); ctx.strokeStyle = rgba(pal.ink, 0.5); ctx.stroke();
  if (m.num) {
    var cap = TH.numeralCaption, num = String(P.denom), fs = (cap ? 62 : 76) * q, wt = Math.max(500, P.weight), mx = (cap ? 64 : 70) * q;
    ctx.font = wt + " " + fs + "px " + FD;
    var mw = ctx.measureText(num).width; if (mw > mx) { fs = fs * mx / mw; ctx.font = wt + " " + fs.toFixed(1) + "px " + FD; }
    ctx.fillStyle = rgba(pal.ink, 1); ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
    var asc = ctx.measureText(num).actualBoundingBoxAscent || fs * 0.7;
    ctx.fillText(num, 0, cap ? asc / 2 - 9 * q : asc / 2);
    if (cap) { ctx.font = "700 " + (12 * q).toFixed(1) + "px " + FD; trackText(ctx, cap, 0, 30 * q, 2.6 * q, "center"); }
  } else {
    ctx.beginPath(); ctx.arc(0, 0, 10 * q, 0, Math.PI * 2); ctx.fillStyle = rgba(pal.accent, 0.8); ctx.fill();
  }
  ctx.restore(); ctx.textAlign = "left";
}
function waterStrands(ctx, s, P, pal, fw, fh) {
  var K = P.bandStrands;
  [{ x0: 0, y0: 0, dx: 1, dy: 0, nx: 0, ny: 1, len: fw }, { x0: fw, y0: 0, dx: 0, dy: 1, nx: -1, ny: 0, len: fh },
   { x0: fw, y0: fh, dx: -1, dy: 0, nx: 0, ny: -1, len: fw }, { x0: 0, y0: fh, dx: 0, dy: -1, nx: 1, ny: 0, len: fh }].forEach(function (sd) {
    for (var k = 0; k < K; k++) {
      var dk = BAND_IN + 4 + k * (BAND_OUT - BAND_IN - 8) / (K - 1), lam = P.bandWave * 1.4 * (1 + (k % 3) * 0.2), amp = 2.5 + (k % 2) * 2.2, ph = k * 1.7;
      ctx.beginPath();
      for (var u = 0; u <= sd.len; u += 4) {
        var d = dk + amp * Math.sin(u / lam * Math.PI * 2 + ph), px = sd.x0 + sd.dx * u + sd.nx * d, py = sd.y0 + sd.dy * u + sd.ny * d;
        if (u) ctx.lineTo(px, py); else ctx.moveTo(px, py);
      }
      ctx.strokeStyle = k % 2 ? rgba(pal.accent, pal.dark ? 0.6 : 0.55) : rgba(pal.ink, 0.42); ctx.stroke();
    }
  });
}
function waterRings(ctx, s, P, pal) {
  var K = P.bandStrands;
  for (var k = 0; k < K; k++) {
    var rk = 388 + k * 36 / (K - 1), lam = P.bandWave * 1.4 * (1 + (k % 3) * 0.2), m = Math.round(2 * Math.PI * rk / lam), amp = 2.5 + (k % 2) * 2, ph = k * 1.7;
    ctx.beginPath();
    for (var i = 0; i <= 1200; i++) { var t = i / 1200 * Math.PI * 2, r = rk + amp * Math.sin(m * t + ph); if (i) ctx.lineTo(450 + r * Math.cos(t), 450 + r * Math.sin(t)); else ctx.moveTo(450 + r * Math.cos(t), 450 + r * Math.sin(t)); }
    ctx.strokeStyle = k % 2 ? rgba(pal.accent, pal.dark ? 0.6 : 0.55) : rgba(pal.ink, 0.42); ctx.stroke();
  }
}
function rippleBurst(ctx, s, pal, px, py) {
  ctx.save(); ctx.translate(px, py);
  ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.fillStyle = rgba(pal.ground, 0.85); ctx.fill();
  ctx.lineWidth = hair(s) * 1.3;
  [7, 14, 21, 28].forEach(function (r, j) { ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.strokeStyle = j % 2 ? rgba(pal.ink, 0.85 - j * 0.12) : rgba(pal.accent, 0.95); ctx.stroke(); });
  ctx.beginPath(); ctx.arc(0, 0, 3.5, 0, Math.PI * 2); ctx.fillStyle = rgba(pal.ink, 1); ctx.fill();
  ctx.restore();
}

function drawBandRect(ctx, s, P, pal, fw, fh) {
  var ink = pal.ink, mid = (BAND_IN + BAND_OUT) / 2, A = (BAND_OUT - BAND_IN) / 2 - 3, lam = P.bandWave, K = P.bandStrands;
  ctx.lineWidth = hair(s);
  if (TH.band === "water") waterStrands(ctx, s, P, pal, fw, fh); else
  [{ x0: 0, y0: 0, dx: 1, dy: 0, nx: 0, ny: 1, len: fw }, { x0: fw, y0: 0, dx: 0, dy: 1, nx: -1, ny: 0, len: fh },
   { x0: fw, y0: fh, dx: -1, dy: 0, nx: 0, ny: -1, len: fw }, { x0: 0, y0: fh, dx: 0, dy: -1, nx: 1, ny: 0, len: fh }].forEach(function (sd) {
    for (var fam = 0; fam < 2; fam++) for (var k = 0; k < K; k++) {
      ctx.beginPath();
      var ph = k * Math.PI * 2 / K + (fam ? Math.PI / K : 0);
      for (var u = 0; u <= sd.len; u += 3) {
        var d = mid + (fam ? A * 0.55 : A) * Math.sin(u / (fam ? lam * 0.5 : lam) * Math.PI * 2 + ph);
        var px = sd.x0 + sd.dx * u + sd.nx * d, py = sd.y0 + sd.dy * u + sd.ny * d;
        if (u) ctx.lineTo(px, py); else ctx.moveTo(px, py);
      }
      ctx.strokeStyle = fam ? rgba(pal.accent, pal.dark ? 0.55 : 0.5) : rgba(ink, 0.4); ctx.stroke();
    }
  });
  ctx.strokeStyle = rgba(ink, 0.55);
  [BAND_IN - 4, BAND_OUT + 4].forEach(function (d) { ctx.strokeRect(d, d, fw - 2 * d, fh - 2 * d); });
  ctx.strokeStyle = rgba(ink, 0.25);
  ctx.strokeRect(BAND_OUT + 30, BAND_OUT + 30, fw - 2 * (BAND_OUT + 30), fh - 2 * (BAND_OUT + 30));
  ctx.fillStyle = rgba(ink, 0.62); ctx.font = "600 12px " + FD; ctx.textBaseline = "middle";
  var tIn = BAND_OUT + 17;
  [[0, tIn, tIn, fw - 2 * tIn], [Math.PI / 2, fw - tIn, tIn, fh - 2 * tIn], [Math.PI, fw - tIn, fh - tIn, fw - 2 * tIn], [-Math.PI / 2, tIn, fh - tIn, fh - 2 * tIn]].forEach(function (e) {
    ctx.save(); ctx.translate(e[1], e[2]); ctx.rotate(e[0]);
    var x = 90, end = e[3] - 90;
    while (x < end) for (var i = 0; i < MICRO.length && x < end; i++) { var w = ctx.measureText(MICRO[i]).width; if (x + w > end) { x = end; break; } ctx.fillText(MICRO[i], x, 0); x += w + 2.2; }
    ctx.restore();
  });
  ctx.textBaseline = "alphabetic";
}
function drawBandRound(ctx, s, P, pal) {
  var ink = pal.ink, cx = 450, cy = 450, mid = 404, A = 17, K = P.bandStrands;
  ctx.lineWidth = hair(s);
  if (TH.band === "water") waterRings(ctx, s, P, pal); else
  for (var fam = 0; fam < 2; fam++) {
    var m = Math.round(2 * Math.PI * mid / (fam ? P.bandWave * 0.5 : P.bandWave));
    for (var k = 0; k < K; k++) {
      ctx.beginPath();
      var ph = k * Math.PI * 2 / K + (fam ? Math.PI / K : 0);
      for (var i = 0; i <= 1200; i++) {
        var t = i / 1200 * Math.PI * 2, r = mid + (fam ? A * 0.55 : A) * Math.sin(m * t + ph);
        if (i) ctx.lineTo(cx + r * Math.cos(t), cy + r * Math.sin(t)); else ctx.moveTo(cx + r * Math.cos(t), cy + r * Math.sin(t));
      }
      ctx.strokeStyle = fam ? rgba(pal.accent, pal.dark ? 0.55 : 0.5) : rgba(ink, 0.4); ctx.stroke();
    }
  }
  ctx.strokeStyle = rgba(ink, 0.55);
  [382, 428].forEach(function (r) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); });
  ctx.fillStyle = rgba(ink, 0.62); ctx.font = "600 12px " + FD; ctx.textBaseline = "alphabetic";
  var r0 = 366, a = -Math.PI / 2, circ = 2 * Math.PI * r0, phrase = trackWidth(ctx, MICRO, 2.2) + 2.2;
  var reps = Math.max(1, Math.floor(circ / phrase)), sp = 2.2 + (circ - reps * phrase) / (reps * MICRO.length);
  for (var i2 = 0; i2 < reps * MICRO.length; i2++) {
    var ch = MICRO[i2 % MICRO.length], w = ctx.measureText(ch).width;
    ctx.save(); ctx.translate(cx + r0 * Math.cos(a), cy + r0 * Math.sin(a)); ctx.rotate(a + Math.PI / 2); ctx.fillText(ch, 0, 0); ctx.restore();
    a += (w + sp) / r0;
  }
}
function drawHeader(ctx, pal, st, h) {
  ctx.fillStyle = rgba(pal.ink, 1); ctx.textBaseline = "alphabetic";
  ctx.font = "700 34px " + FD; trackText(ctx, TH.noteTitle, h.cx, h.y1, 9, "center");
  ctx.font = "500 19px " + FD;
  trackText(ctx, TH.noteKind + "  \u00b7  " + (h.back ? "CC0  \u00b7  " : "") + dateStr(), h.cx, h.y2, 5, "center");
  var serial = serialFor(st.seed);
  ctx.font = "600 20px " + FD; ctx.fillStyle = contrast(pal.accent, pal.ground) < 2.2 ? rgba(pal.ink, 0.9) : rgba(pal.accent, 1);
  if (h.serial.center) trackText(ctx, serial, h.cx, h.serial.y, 4, "center");
  else { trackText(ctx, serial, h.serial.xl, h.serial.y, 3, "left"); trackText(ctx, serial, h.serial.xr, h.serial.y, 3, "right"); }
}
function drawWord(ctx, pal, P, wd) {
  var word = pal.mood.n, wt = P.weight, fs;
  ctx.font = wt + " 100px " + FD;
  fs = Math.min(500, 100 * wd.maxW / ctx.measureText(word).width);
  ctx.font = wt + " " + fs.toFixed(1) + "px " + FD;
  var asc = ctx.measureText(word).actualBoundingBoxAscent || fs * 0.72;
  if (asc > wd.maxAsc) { fs = fs * wd.maxAsc / asc; ctx.font = wt + " " + fs.toFixed(1) + "px " + FD; asc = wd.maxAsc; }
  var base = wd.top + asc, off = Math.max(4, fs * 0.022);
  ctx.textAlign = "center";
  ctx.lineWidth = Math.max(1.4, fs * 0.0055); ctx.strokeStyle = contrast(pal.accent, pal.ground) < 1.5 ? rgba(pal.ink, 0.45) : rgba(pal.accent, 0.95);
  ctx.strokeText(word, wd.cx + off, base + off);
  ctx.fillStyle = rgba(pal.ink, 1); ctx.fillText(word, wd.cx, base);
  ctx.textAlign = "left";
  return base;
}
/* "FOR Name" with optional "FROM X" appended (inline) */
function drawForLine(ctx, pal, cx, y, nm, size, maxW, inlineFrom) {
  ctx.fillStyle = rgba(pal.ink, 1);
  var capSize = Math.round(size * 0.4), fromStr = inlineFrom ? "FROM " + inlineFrom.toUpperCase() : "";
  ctx.font = "700 " + capSize + "px " + FD; var fw = trackWidth(ctx, "FOR", 4);
  var fromW = 0; if (fromStr) { ctx.font = "600 " + capSize + "px " + FD; fromW = trackWidth(ctx, fromStr, 4) + 22; }
  fitFont(ctx, nm, Math.max(120, maxW - fw - 16 - fromW), size, "italic 500 ", FS);
  var nw = ctx.measureText(nm).width, total = fw + 16 + nw + fromW, sx = cx - total / 2;
  ctx.font = "700 " + capSize + "px " + FD; trackText(ctx, "FOR", sx, y - size * 0.08, 4, "left");
  fitFont(ctx, nm, Math.max(120, maxW - fw - 16 - fromW), size, "italic 500 ", FS);
  ctx.textAlign = "left"; ctx.fillText(nm, sx + fw + 16, y);
  if (fromStr) { ctx.font = "600 " + capSize + "px " + FD; trackText(ctx, fromStr, sx + fw + 16 + nw + 22, y - size * 0.08, 4, "left"); }
}
function drawTail(ctx, pal, st, t, base, cx) {
  var fr = st.forName.trim(), fm = st.fromName.trim();
  ctx.fillStyle = rgba(pal.ink, 1); ctx.textAlign = "center";
  if (t.mode === "compact") {
    var y = base + t.line;
    if (fr) drawForLine(ctx, pal, cx, y, fr, t.size + 6, t.maxW, fm);
    else if (fm) { ctx.font = "600 18px " + FD; trackText(ctx, "FROM " + fm.toUpperCase(), cx, y - 6, 4, "center"); }
    else { fitFont(ctx, pal.mood.line, t.maxW, t.size, "italic 400 ", FS); ctx.textAlign = "center"; ctx.fillText(pal.mood.line, cx, y); }
    ctx.textAlign = "left"; return;
  }
  var ly = base + t.line;
  fitFont(ctx, pal.mood.line, t.maxW, t.size, "italic 400 ", FS); ctx.textAlign = "center"; ctx.fillText(pal.mood.line, cx, ly);
  var cap = Math.round(t.size * 0.45);
  if (fr) {
    var fy = ly + t.forG;
    drawForLine(ctx, pal, cx, fy, fr, Math.round(t.size * 1.25), t.maxW * 0.85, "");
    if (fm) { ctx.font = "600 " + cap + "px " + FD; trackText(ctx, "FROM " + fm.toUpperCase(), cx, fy + t.fromG, 4, "center"); }
  } else if (fm) { ctx.font = "600 " + cap + "px " + FD; trackText(ctx, "FROM " + fm.toUpperCase(), cx, ly + t.line * 0.9, 4, "center"); }
  ctx.textAlign = "left";
}
function drawGrain(ctx, pal, round) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  var cw = ctx.canvas.width, ch = ctx.canvas.height;
  ctx.save();
  if (round) { ctx.beginPath(); ctx.arc(cw / 2, ch / 2, cw * 446 / 900, 0, Math.PI * 2); ctx.clip(); }
  ctx.globalAlpha = pal.dark ? 0.55 : 0.4; ctx.fillStyle = ctx.createPattern(getGrain(), "repeat"); ctx.fillRect(0, 0, cw, ch); ctx.globalAlpha = 1;
  var big = Math.max(cw, ch), vg = ctx.createRadialGradient(cw / 2, ch * 0.45, big * 0.3, cw / 2, ch / 2, big * 0.75);
  vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, pal.dark ? "rgba(0,0,0,.35)" : "rgba(40,20,10,.14)");
  ctx.fillStyle = vg; ctx.fillRect(0, 0, cw, ch);
  ctx.restore();
}

/* ---------- QR ---------- */
var qrCache = { text: "", m: null };
function qrModules(text) {
  if (qrCache.text === text) return qrCache.m;
  var m = null;
  try { var q = qrcode(0, "M"); q.addData(text, "Byte"); q.make(); var n = q.getModuleCount(); m = { n: n, dark: function (r, c) { return q.isDark(r, c); } }; } catch (e) { m = null; }
  qrCache = { text: text, m: m }; return m;
}
function drawQR(ctx, s, pal, box, text) {
  var ink = pal.ink;
  ctx.lineWidth = hair(s);
  [[10, 0.75], [16, 0.35]].forEach(function (o) { ctx.strokeStyle = rgba(ink, o[1]); ctx.strokeRect(box.x - o[0], box.y - o[0], box.s + 2 * o[0], box.s + 2 * o[0]); });
  ctx.fillStyle = rgba(ink, 1); ctx.font = "600 16px " + FD;
  trackText(ctx, "SCAN TO OPEN THIS NOTE", box.x + box.s / 2, box.capY, 3.5, "center");
  paintQR(ctx, s, box, text);
}
/* The panel and its modules, on whole device pixels. Painted again after the foil
   pass in Renderer.draw so nothing (foil, grain, vignette) ever sits over the code. */
function paintQR(ctx, s, box, text) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
  var bx = Math.round(box.x * s), by = Math.round(box.y * s), bs = Math.floor(box.s * s);
  ctx.fillStyle = "#fbf9f2"; ctx.fillRect(bx, by, bs, bs);
  var m = qrModules(text), info = null;
  if (m) {
    var N = m.n + 8, mp = Math.max(1, Math.floor(bs / N)), size = mp * N, ox = bx + Math.floor((bs - size) / 2) + 4 * mp, oy = by + Math.floor((bs - size) / 2) + 4 * mp;
    ctx.fillStyle = "#14110f";
    for (var r = 0; r < m.n; r++) for (var c = 0; c < m.n; c++) if (m.dark(r, c)) ctx.fillRect(ox + c * mp, oy + r * mp, mp, mp);
    info = { text: text, modulePx: mp, modules: m.n, panelPx: bs };
    lastQR = info;
  }
  ctx.restore();
  return info;
}
var lastQR = null;

/* ---------- back ---------- */
function drawBack(ctx, s, st, pal, P, L) {
  var ink = pal.ink, mp = L.map, cr = L.clip.rect;
  var px = mp.x + st.x / 100 * mp.w, py = mp.y + (1 - st.y / 100) * mp.h;
  // ghost numeral
  var num = String(P.denom); ctx.font = "900 100px " + FD;
  var fs = Math.min(100 * mp.w * 0.92 / ctx.measureText(num).width, mp.h * 1.25);
  ctx.font = "900 " + fs.toFixed(1) + "px " + FD;
  var asc = ctx.measureText(num).actualBoundingBoxAscent || fs * 0.72;
  if (asc > mp.h * 0.92) { fs *= mp.h * 0.92 / asc; ctx.font = "900 " + fs.toFixed(1) + "px " + FD; asc = mp.h * 0.92; }
  ctx.textAlign = "center"; ctx.fillStyle = rgba(ink, pal.dark ? 0.08 : 0.07); ctx.fillText(num, mp.x + mp.w / 2, mp.y + mp.h / 2 + asc / 2); ctx.textAlign = "left";
  // rings from this note's point
  ctx.save(); ctx.beginPath(); ctx.rect(cr[0], cr[1], cr[2], cr[3]); ctx.clip();
  var far = Math.max(Math.hypot(px - cr[0], py - cr[1]), Math.hypot(px - cr[0] - cr[2], py - cr[1]), Math.hypot(px - cr[0], py - cr[1] - cr[3]), Math.hypot(px - cr[0] - cr[2], py - cr[1] - cr[3]));
  var n = P.petals * 2, amp = 2 + st.y / 100 * 5, step = 15 - st.y / 100 * 4;
  ctx.lineWidth = hair(s);
  for (var k = 0, r0 = 30; r0 < far + 10; k++, r0 += step) {
    var steps = Math.max(64, Math.min(900, Math.round(r0 * 0.9)));
    ctx.beginPath();
    for (var i = 0; i <= steps; i++) { var t = i / steps * Math.PI * 2, r = r0 + amp * Math.sin(n * t + k * 0.5 * P.spread); if (i) ctx.lineTo(px + r * Math.cos(t), py + r * Math.sin(t)); else ctx.moveTo(px + r * Math.cos(t), py + r * Math.sin(t)); }
    ctx.strokeStyle = k % 5 === 0 ? rgba(pal.accent, pal.dark ? 0.42 : 0.36) : rgba(ink, Math.max(0.07, 0.24 - r0 / far * 0.15));
    ctx.stroke();
  }
  // crosshairs out to the frame
  ctx.strokeStyle = rgba(ink, 0.6);
  ctx.beginPath(); ctx.moveTo(cr[0], py); ctx.lineTo(px - 34, py); ctx.moveTo(px + 34, py); ctx.lineTo(cr[0] + cr[2], py);
  ctx.moveTo(px, cr[1]); ctx.lineTo(px, py - 34); ctx.moveTo(px, py + 34); ctx.lineTo(px, cr[1] + cr[3]); ctx.stroke();
  ctx.restore();
  // map grid
  ctx.lineWidth = hair(s);
  for (var g = 0; g <= 10; g++) {
    ctx.strokeStyle = rgba(ink, g === 5 ? 0.3 : 0.12);
    ctx.beginPath(); ctx.moveTo(mp.x + g / 10 * mp.w, mp.y); ctx.lineTo(mp.x + g / 10 * mp.w, mp.y + mp.h); ctx.moveTo(mp.x, mp.y + g / 10 * mp.h); ctx.lineTo(mp.x + mp.w, mp.y + g / 10 * mp.h); ctx.stroke();
  }
  ctx.strokeStyle = rgba(ink, 0.7); ctx.strokeRect(mp.x, mp.y, mp.w, mp.h);
  ctx.strokeStyle = rgba(ink, 0.3); ctx.strokeRect(mp.x - 6, mp.y - 6, mp.w + 12, mp.h + 12);
  // axes
  ctx.fillStyle = rgba(ink, 0.9); ctx.font = "600 16px " + FD;
  trackText(ctx, "COOL", mp.x, mp.y + mp.h + 32, 4, "left"); trackText(ctx, "WARM", mp.x + mp.w, mp.y + mp.h + 32, 4, "right");
  ctx.save(); ctx.translate(mp.x - 22, mp.y + mp.h); ctx.rotate(-Math.PI / 2); trackText(ctx, "QUIET", 0, 0, 4, "left"); trackText(ctx, "LOUD", mp.h, 0, 4, "right"); ctx.restore();
  // this note's point: a small rosette burst (a ripple on the pond)
  if (TH.map === "pond") rippleBurst(ctx, s, pal, px, py); else {
  ctx.save(); ctx.translate(px, py);
  ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.fillStyle = rgba(pal.ground, 0.85); ctx.fill();
  for (var b = 0; b < 4; b++) {
    ctx.beginPath();
    for (var j = 0; j <= 240; j++) { var tt = j / 240 * Math.PI * 2, rr = 19 + 8 * Math.sin((P.petals) * tt + b * Math.PI / 4); if (j) ctx.lineTo(rr * Math.cos(tt), rr * Math.sin(tt)); else ctx.moveTo(rr * Math.cos(tt), rr * Math.sin(tt)); }
    ctx.strokeStyle = b % 2 ? rgba(ink, 0.8) : rgba(pal.accent, 0.95); ctx.lineWidth = hair(s) * 1.2; ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fillStyle = rgba(ink, 1); ctx.fill();
  ctx.restore();
  }
  // moods
  ctx.font = "600 15px " + FD;
  MOODS.forEach(function (m, i) {
    var x = mp.x + m.x / 100 * mp.w, y = mp.y + (1 - m.y / 100) * mp.h, cur = i === pal.idx;
    if (TH.map === "pond") { ctx.save(); ctx.translate(x, y); padPath(ctx, cur ? 11 : 8, 0.8 + i); ctx.fillStyle = rgba(ink, cur ? 1 : 0.75); ctx.fill(); ctx.restore(); }
    else { ctx.beginPath(); ctx.arc(x, y, cur ? 7 : 5, 0, Math.PI * 2); ctx.fillStyle = rgba(ink, cur ? 1 : 0.8); ctx.fill(); }
    if (cur && TH.map !== "pond") { ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.strokeStyle = rgba(ink, 0.8); ctx.stroke(); }
    ctx.fillStyle = rgba(ink, cur ? 1 : 0.82); ctx.font = (cur ? "800" : "600") + " 15px " + FD;
    var right = m.x > 80, near = Math.hypot(x - px, y - py) < 44, off = near ? 40 : 14;
    if (near) { ctx.font = "800 17px " + FD; }
    trackText(ctx, m.n, right ? x - off : x + off, y + 5, 2.5, right ? "right" : "left");
  });
  // ledger
  var lg = L.ledger; ctx.fillStyle = rgba(ink, 1); ctx.font = "700 17px " + FD;
  trackText(ctx, "PASSED ALONG BY", lg.x, lg.y, 4, "left");
  ctx.lineWidth = hair(s);
  if (lg.row) for (var l2 = 0; l2 < 3; l2++) {
    var lx = lg.start + l2 * (lg.seg + lg.gap);
    ctx.font = "italic 500 26px " + FS; ctx.fillStyle = rgba(ink, 0.9); ctx.fillText(String(l2 + 1), lx, lg.y);
    ctx.strokeStyle = rgba(ink, 0.6); ctx.beginPath(); ctx.moveTo(lx + 24, lg.y + 2); ctx.lineTo(lx + lg.seg, lg.y + 2); ctx.stroke();
  }
  else for (var l = 1; l <= 3; l++) {
    var ly = lg.y + l * lg.gap;
    ctx.font = "italic 500 26px " + FS; ctx.fillStyle = rgba(ink, 0.9); ctx.fillText(String(l), lg.x, ly);
    ctx.strokeStyle = rgba(ink, 0.6); ctx.beginPath(); ctx.moveTo(lg.x + 28, ly + 2); ctx.lineTo(lg.x + lg.w, ly + 2); ctx.stroke();
  }
  drawSeal(ctx, s, pal, L.seal);
  drawQR(ctx, s, pal, L.qr, frontLink());
  // names
  var fr = st.forName.trim(), fm = st.fromName.trim();
  if (fr) drawForLine(ctx, pal, L.header.cx, L.header.namesY, fr, 30, 640, fm);
  else if (fm) { ctx.fillStyle = rgba(ink, 1); ctx.font = "600 16px " + FD; trackText(ctx, "FROM " + fm.toUpperCase(), L.header.cx, L.header.namesY - 4, 4, "center"); }
}

function drawStatic(ctx, s, st, pal, P, L) {
  ctx.setTransform(s, 0, 0, s, 0, 0);
  if (L.round) {
    ctx.save(); ctx.beginPath(); ctx.arc(450, 450, 446, 0, Math.PI * 2); ctx.clip();
    drawBandRound(ctx, s, P, pal);
    ctx.fillStyle = rgba(pal.ink, 1);
    L.arcs.forEach(function (a) {
      var tx = a.text.replace("{date}", dateStr()).replace("{caption}", portInfo && PORT.caption ? PORT.caption(portInfo) : "");
      ctx.font = a.font + " " + FD; if (a.bottom) arcTextBottom(ctx, tx, 450, 450, a.r, Math.PI / 2, a.sp); else arcText(ctx, tx, 450, 450, a.r, -Math.PI / 2, a.sp);
    });
    if (L.wordAfterWindow) { drawWindow(ctx, s, pal, L.win); drawWord(ctx, pal, P, L.word); }
    else { drawWord(ctx, pal, P, L.word); drawWindow(ctx, s, pal, L.win); }
    L.meds.forEach(function (m) { drawMedallion(ctx, s, P, pal, m); });
    ctx.restore();
    drawGrain(ctx, pal, true);
    ctx.setTransform(s, 0, 0, s, 0, 0);
    ctx.beginPath(); ctx.arc(450, 450, 446, 0, Math.PI * 2); ctx.arc(450, 450, 433, 0, Math.PI * 2, true); ctx.fillStyle = "#ffffff"; ctx.fill("evenodd");
    ctx.lineWidth = hair(s); ctx.strokeStyle = "rgba(0,0,0,.18)"; ctx.beginPath(); ctx.arc(450, 450, 446, 0, Math.PI * 2); ctx.stroke();
    return;
  }
  drawBandRect(ctx, s, P, pal, L.fw, L.fh);
  if (L.side === "back") { drawHeader(ctx, pal, st, L.header); drawBack(ctx, s, st, pal, P, L); }
  else {
    drawHeader(ctx, pal, st, L.header);
    var base = drawWord(ctx, pal, P, L.word);
    drawWindow(ctx, s, pal, L.win);
    if (L.caption) drawCaption(ctx, pal, L);
    drawTail(ctx, pal, st, L.tail, base, L.word.cx);
  }
  L.meds.forEach(function (m) { drawMedallion(ctx, s, P, pal, m); });
  drawGrain(ctx, pal, false);
}

/* Renderer: caches for one target canvas */
function Renderer(canvas) { this.c = canvas; this.ctx = canvas.getContext("2d"); this.aura = null; this.stat = null; this.ros = null; this.key = ""; this.rkey = ""; }
Renderer.prototype.ensure = function (st, pal, P, L) {
  var c = this.c, s = c.width / L.fw;
  var key = [c.width, c.height, L.fmt, L.side, st.x, st.y, st.forName, st.fromName, st.seed, portKey(), fontsGen, L.side === "back" ? frontLink() : ""].join("|");
  if (L.ros) {
    var rkey = [c.width, L.fmt, P.petals, P.curves, P.amp.toFixed(1), P.spread.toFixed(2), pal.ink.join(), pal.accent.join(), pal.dark].join("|");
    if (rkey !== this.rkey) {
      var size = Math.ceil(2 * rosetteExtent(P, L.ros.R) * s) + 4;
      if (!this.ros || this.ros.width !== size) this.ros = makeCanvas(size, size);
      var rc = this.ros.getContext("2d"); rc.setTransform(1, 0, 0, 1, 0, 0); rc.clearRect(0, 0, size, size);
      rc.setTransform(s, 0, 0, s, size / 2, size / 2); drawRosette(rc, s, P, pal, L.ros.R);
      this.rkey = rkey;
    }
  }
  if (key !== this.key) {
    if (!this.stat || this.stat.width !== c.width || this.stat.height !== c.height) this.stat = makeCanvas(c.width, c.height);
    var sc = this.stat.getContext("2d"); sc.setTransform(1, 0, 0, 1, 0, 0); sc.clearRect(0, 0, c.width, c.height);
    drawStatic(sc, s, st, pal, P, L);
    this.key = key;
  }
};
Renderer.prototype.draw = function (st, pal, P, L, t, foil, marker) {
  this.ensure(st, pal, P, L);
  var ctx = this.ctx, cw = this.c.width, ch = this.c.height, s = cw / L.fw;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
  ctx.clearRect(0, 0, cw, ch);
  ctx.save();
  if (L.round) { ctx.beginPath(); ctx.arc(cw / 2, ch / 2, cw * 446 / 900, 0, Math.PI * 2); ctx.clip(); }
  var aw = Math.round(L.fw / 8), ah = Math.round(L.fh / 8);
  if (!this.aura || this.aura.width !== aw || this.aura.height !== ah) this.aura = makeCanvas(aw, ah);
  var a = this.aura.getContext("2d");
  a.fillStyle = rgbHex(pal.ground); a.fillRect(0, 0, aw, ah);
  var spots = [[0.2, 0.2, 0.7, 1], [0.84, 0.46, 0.62, 0.95], [0.2, 0.98, 0.7, 0.95]], dim = Math.min(aw, ah) * 0.5 + Math.max(aw, ah) * 0.5;
  for (var i = 0; i < 3; i++) {
    var sp = spots[i], ph = i * 2.1;
    var bx = (sp[0] + 0.14 * Math.sin(t * 0.00011 + ph) + 0.06 * Math.sin(t * 0.00023 + ph * 2)) * aw;
    var by = (sp[1] + 0.1 * Math.cos(t * 0.00009 + ph)) * ah;
    var br = sp[2] * dim * (1 + 0.1 * Math.sin(t * 0.00017 + ph));
    var g = a.createRadialGradient(bx, by, 0, bx, by, br);
    g.addColorStop(0, rgba(pal.blobs[i], sp[3])); g.addColorStop(0.55, rgba(pal.blobs[i], sp[3] * 0.45)); g.addColorStop(1, rgba(pal.blobs[i], 0));
    a.fillStyle = g; a.fillRect(0, 0, aw, ah);
  }
  var wy = L.word ? (L.word.top + L.word.maxAsc * 0.6) / L.fh : 0.7, wx = L.word ? L.word.cx / L.fw : 0.5;
  var gw = a.createRadialGradient(aw * wx, ah * wy, 0, aw * wx, ah * wy, Math.max(aw, ah) * 0.5);
  gw.addColorStop(0, rgba(pal.ground, pal.dark ? 0.6 : 0.3)); gw.addColorStop(1, rgba(pal.ground, 0));
  a.fillStyle = gw; a.fillRect(0, 0, aw, ah);
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
  ctx.drawImage(this.aura, 0, 0, cw, ch);
  if (L.ros) {
    var rs = this.ros.width;
    ctx.save(); ctx.beginPath();
    if (L.clip.circle) ctx.arc(L.clip.circle[0] * s, L.clip.circle[1] * s, L.clip.circle[2] * s, 0, Math.PI * 2);
    else ctx.rect(L.clip.rect[0] * s, L.clip.rect[1] * s, L.clip.rect[2] * s, L.clip.rect[3] * s);
    ctx.clip(); ctx.translate(L.ros.cx * s, L.ros.cy * s); ctx.rotate(t * 0.0000105);
    ctx.drawImage(this.ros, -rs / 2, -rs / 2); ctx.restore();
  }
  ctx.drawImage(this.stat, 0, 0);
  if (foil) {
    var ang = -0.62, dx = Math.cos(ang), dy = Math.sin(ang), Ln = cw * Math.abs(dx) + ch * Math.abs(dy);
    var fg = ctx.createLinearGradient(cw / 2 - dx * Ln / 2, ch / 2 - dy * Ln / 2, cw / 2 + dx * Ln / 2, ch / 2 + dy * Ln / 2), p = foil.p, w = foil.w;
    var addStop = function (o, c) { var q = p + o; if (q > 0 && q < 1) fg.addColorStop(q, c); };
    fg.addColorStop(0, "rgba(0,0,0,0)"); fg.addColorStop(1, "rgba(0,0,0,0)");
    addStop(-w, "rgba(120,255,240,0)"); addStop(-w * 0.6, "rgba(120,255,240,.9)"); addStop(-w * 0.2, "rgba(150,140,255,.9)"); addStop(w * 0.2, "rgba(255,120,220,.9)"); addStop(w * 0.6, "rgba(255,240,130,.9)"); addStop(w, "rgba(255,240,130,0)");
    ctx.globalCompositeOperation = "overlay"; ctx.globalAlpha = foil.a; ctx.fillStyle = fg; ctx.fillRect(0, 0, cw, ch);
    ctx.globalCompositeOperation = "screen"; ctx.globalAlpha = (pal.dark ? 0.16 : 0.1) * foil.a / 0.5; ctx.fillRect(0, 0, cw, ch);
    ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
  }
  if (L.side === "back" && L.qr) this.qr = paintQR(ctx, s, L.qr, frontLink());
  ctx.restore();
  if (marker && L.side !== "back") {
    var mx = st.x / 100 * cw, my = (1 - st.y / 100) * ch, rr = 33 * s;
    ctx.lineWidth = Math.max(1.5, 3 * s);
    ctx.strokeStyle = rgba(pal.ink, 0.95); ctx.beginPath(); ctx.arc(mx, my, rr, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = rgba(pal.ground, 0.9); ctx.beginPath(); ctx.arc(mx, my, rr + ctx.lineWidth, 0, Math.PI * 2); ctx.stroke();
  }
};

/* ---------- page ---------- */
var canvas = document.getElementById("note"), card = document.getElementById("card");
var R = new Renderer(canvas);
var fontsGen = 0;
var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
var pal = null, P = null, dragging = false, tilt = { x: 0, y: 0, src: "" }, lastT = 0, t0 = performance.now();
var visible = !document.hidden, inView = true, running = false, dirty = true, flipAnim = null;
var frameTimes = [];
var EXPORT_FOIL = { p: 0.93, w: 0.05, a: 0.3 };

function side() { return state.back && FORMATS[state.fmt].back ? "back" : "front"; }
function curLayout() { return layoutFor(state.fmt, side()); }
function refreshPal() { pal = palette(state.x, state.y); P = params(state); }
function resize() {
  var F = FORMATS[state.fmt], dpr = Math.min(2, window.devicePixelRatio || 1);
  var cssW = card.offsetWidth || card.getBoundingClientRect().width || 360;   /* layout width, not the tilted box */
  var bw = Math.floor(cssW * dpr), bh = Math.floor(bw * F.h / F.w);
  if (canvas.width !== bw || canvas.height !== bh) { canvas.width = bw; canvas.height = bh; dirty = true; }
  /* whole device pixels on screen, so the QR modules are never resampled */
  canvas.style.width = (bw / dpr) + "px"; canvas.style.height = (bh / dpr) + "px";
}
function now() { return reduced ? 0 : performance.now() - t0 + 40000; }
function foilFor(t) {
  if (reduced) return null;
  var p = tilt.src ? 0.5 + tilt.x * 0.55 + tilt.y * 0.25 : ((t * 0.00006) % 1.8) - 0.4;
  return { p: p, w: 0.11, a: 0.5 };
}
function render() {
  var a = performance.now(), t = now(), flipDeg = 0;
  if (flipAnim) {
    var q = (performance.now() - flipAnim.t0) / 520;
    if (q >= 1) { flipAnim = null; }
    else if (q < 0.5) flipDeg = q * 2 * 90 * flipAnim.dir;
    else { if (!flipAnim.swapped) { flipAnim.swapped = true; state.back = flipAnim.to; afterFlip(); } flipDeg = -(1 - (q - 0.5) * 2) * 90 * flipAnim.dir; }
  }
  R.draw(state, pal, P, curLayout(), t, foilFor(t), dragging);
  frameTimes.push(performance.now() - a); if (frameTimes.length > 120) frameTimes.shift();
  dirty = false;
  if (!reduced) {
    var flat = side() === "back" && !flipAnim;   /* the back sits flat so the QR stays on the pixel grid */
    var rx = flat ? 0 : tilt.src ? -tilt.y * 2 : 0.8 * Math.sin(t * 0.0004), ry = flat ? 0 : (tilt.src ? tilt.x * 2 : 1.2 * Math.sin(t * 0.0003)) + flipDeg;
    card.style.transform = flat ? "none" : "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
    card.style.willChange = flat ? "auto" : "transform";
  }
}
function loop(ts) {
  if (!shouldRun()) { running = false; return; }
  requestAnimationFrame(loop);
  if (ts - lastT < 32 && !flipAnim) return;
  lastT = ts; render();
}
function shouldRun() { return !reduced && visible && inView; }
function kick() { if (shouldRun()) { if (!running) { running = true; requestAnimationFrame(loop); } } else { requestAnimationFrame(function () { render(); }); } }
function changed(writeUrl) {
  refreshPal(); updateDom(); if (writeUrl !== false) writeHash();
  dirty = true; if (!running) kick();
  primeShare();
}

/* format + flip */
var fmtBtns = [], fmtRow = document.getElementById("formats"), flipBtn = document.getElementById("flip");
FORMAT_KEYS.forEach(function (k) {
  var b = document.createElement("button"); b.type = "button"; b.className = "seg"; b.textContent = FORMATS[k].label;
  b.setAttribute("aria-pressed", "false");
  b.addEventListener("click", function () { setFormat(k); });
  fmtRow.appendChild(b); fmtBtns.push(b);
});
var lookBtns = [], lookRow = document.getElementById("looks");
if (lookRow && LOOKS.length) [""].concat(LOOKS).forEach(function (k) {
  var b = document.createElement("button"); b.type = "button"; b.className = "seg"; b.textContent = k ? LOOK_NAMES[k] : "Original";
  b.setAttribute("aria-pressed", "false"); b.dataset.look = k;
  b.addEventListener("click", function () { if (state.look !== k) { state.look = k; changed(); } });
  lookRow.appendChild(b); lookBtns.push(b);
});
function applyCard() {
  var F = FORMATS[state.fmt];
  card.style.setProperty("--ar", (F.w / F.h).toFixed(4));
  card.style.setProperty("--maxw", F.maxw + "px");
  card.style.aspectRatio = F.w + " / " + F.h;
  card.classList.toggle("round", !!F.round);
  resize();
}
function setFormat(k) {
  if (!FORMATS[k] || k === state.fmt) return;
  state.fmt = k; if (!FORMATS[k].back) state.back = false;
  flipAnim = null; applyCard(); changed();
}
function afterFlip() { updateDom(); writeHash(); primeShare(); dirty = true; }
function flip() {
  if (!FORMATS[state.fmt].back) return;
  var to = !state.back;
  if (reduced || !shouldRun()) { flipAnim = null; state.back = to; afterFlip(); kick(); return; }
  flipAnim = { t0: performance.now(), to: to, swapped: false, dir: to ? 1 : -1 };
  kick();
}
flipBtn.addEventListener("click", flip);

/* DOM sync */
var chipsEl = document.getElementById("chips"), chipBtns = [];
MOODS.forEach(function (m) {
  var b = document.createElement("button"); b.type = "button"; b.className = "chip";
  var dot = document.createElement("i"); dot.style.background = "linear-gradient(135deg," + m.b[1] + "," + m.b[2] + ")";
  b.appendChild(dot); b.appendChild(document.createTextNode(m.n));
  b.setAttribute("aria-pressed", "false");
  b.addEventListener("click", function () { state.x = m.x; state.y = m.y; changed(); });
  chipsEl.appendChild(b); chipBtns.push(b);
});
var forIn = document.getElementById("for"), fromIn = document.getElementById("from"), hintEl = document.getElementById("hint");
function titleCase(s) { return s.charAt(0) + s.slice(1).toLowerCase(); }
function lookWords() { return state.look ? ", in the " + LOOK_NAMES[state.look] + " look" : ""; }
function describe() {
  var F = FORMATS[state.fmt], mood = titleCase(pal.mood.n), names = "", A = TH.aria;
  if (state.forName.trim()) names += ", for " + state.forName.trim();
  if (state.fromName.trim()) names += ", from " + state.fromName.trim();
  var fmtWord = state.fmt === "note" ? "" : " (" + F.label + ")";
  var drawable = portInfo && PORT.drawable(portInfo);
  if (side() === "back") {
    return A.noun + fmtWord + ", back side: " + A.map + " with " + mood + " marked, the number " + P.denom + " behind it" + names +
      ", a QR code that opens this note, a pass-along ledger with three blank lines, and a round seal with " + (drawable ? PORT.ariaSeal(portInfo) : A.sealEmpty) + lookWords() + ".";
  }
  var l = A.noun + fmtWord + ", front side: " + mood + ", " + A.denom(P.denom) + names;
  if (drawable) l += PORT.ariaFront(portInfo) + lookWords(); else if (imgFailed) l += ", with an empty portrait window";
  return l + ". " + pal.mood.line + (F.back ? " Tap to see the back." : "");
}
function updateDom() {
  chipBtns.forEach(function (b, i) { b.setAttribute("aria-pressed", i === pal.idx ? "true" : "false"); });
  fmtBtns.forEach(function (b, i) { b.setAttribute("aria-pressed", FORMAT_KEYS[i] === state.fmt ? "true" : "false"); });
  lookBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.look === state.look ? "true" : "false"); });
  var hasBack = FORMATS[state.fmt].back;
  flipBtn.hidden = !hasBack; flipBtn.textContent = side() === "back" ? "See front" : "Flip";
  if (hintEl.textContent) hintEl.textContent = hasBack ? "Drag across the note. Tap it to flip." : "Drag across the note.";
  var g = pal.ground, bg = pal.dark ? mixRgb(g, [6, 6, 10], 0.55) : mixRgb(g, [255, 255, 255], 0.55);
  if (!pal.dark && lum(bg) < 0.6) bg = mixRgb(bg, [255, 255, 255], 0.5);
  if (pal.dark && lum(bg) > 0.05) bg = mixRgb(bg, [0, 0, 0], 0.6);
  var fg = contrast([18, 14, 22], bg) >= contrast([248, 246, 250], bg) ? [18, 14, 22] : [248, 246, 250];
  var soft = mixRgb(fg, bg, 0.28); if (contrast(soft, bg) < 4.6) soft = mixRgb(fg, bg, 0.15);
  var root = document.documentElement.style;
  root.setProperty("--bg", rgbHex(bg)); root.setProperty("--fg", rgbHex(fg)); root.setProperty("--soft", rgbHex(soft)); root.setProperty("--line", rgba(fg, 0.35));
  var tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.setAttribute("content", rgbHex(bg));
  canvas.setAttribute("aria-label", describe());
  PORT.details(document.getElementById("nounline"), portInfo, imgFailed);
  if (document.activeElement !== forIn) forIn.value = state.forName;
  if (document.activeElement !== fromIn) fromIn.value = state.fromName;
}

/* names */
function onName(el, key) {
  el.addEventListener("input", function () { var c = cleanName(el.value); if (c !== el.value) el.value = c; state[key] = c; changed(); });
  el.addEventListener("blur", function () { state[key] = cleanName(el.value).trim(); el.value = state[key]; changed(); });
}
onName(forIn, "forName"); onName(fromIn, "fromName");

/* drag on the note; a short still tap flips */
var askedTilt = false, press = null;
function setFromPointer(e) {
  var r = canvas.getBoundingClientRect(), L = curLayout(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
  if (L.map) { fx = (fx * L.fw - L.map.x) / L.map.w; fy = (fy * L.fh - L.map.y) / L.map.h; }
  state.x = Math.max(0, Math.min(100, fx * 100));
  state.y = Math.max(0, Math.min(100, 100 - fy * 100));
  changed();
}
canvas.addEventListener("pointerdown", function (e) {
  askTilt();
  press = { x: e.clientX, y: e.clientY, t: performance.now(), moved: false };
  try { canvas.setPointerCapture(e.pointerId); } catch (x) {}
  if (!FORMATS[state.fmt].back) { dragging = true; setFromPointer(e); }
  e.preventDefault();
});
canvas.addEventListener("pointermove", function (e) {
  if (!press) return;
  if (!press.moved && Math.hypot(e.clientX - press.x, e.clientY - press.y) >= 6) { press.moved = true; dragging = true; }
  if (dragging) setFromPointer(e);
});
function endDrag(e) {
  var p = press; press = null;
  if (!p) return;
  var wasTap = !p.moved && performance.now() - p.t < 300 && FORMATS[state.fmt].back && e && e.type === "pointerup";
  if (dragging) { dragging = false; state.x = Math.round(state.x); state.y = Math.round(state.y); hintEl.textContent = ""; try { localStorage.setItem("mm-hint", "1"); } catch (x) {} changed(); }
  if (wasTap) flip();
}
canvas.addEventListener("pointerup", endDrag); canvas.addEventListener("pointercancel", endDrag);
canvas.addEventListener("lostpointercapture", function () { if (press) endDrag(null); });
canvas.addEventListener("keydown", function (e) {
  var k = e.key, d = e.shiftKey ? 10 : 4;
  if (k === "ArrowLeft") state.x = Math.max(0, state.x - d);
  else if (k === "ArrowRight") state.x = Math.min(100, state.x + d);
  else if (k === "ArrowUp") state.y = Math.min(100, state.y + d);
  else if (k === "ArrowDown") state.y = Math.max(0, state.y - d);
  else if ((k === "Enter" || k === " ") && FORMATS[state.fmt].back) { e.preventDefault(); flip(); return; }
  else return;
  e.preventDefault(); changed();
});
try { if (localStorage.getItem("mm-hint")) hintEl.textContent = ""; } catch (x) {}

/* tilt + pointer for the foil */
function askTilt() {
  if (askedTilt || reduced) return; askedTilt = true;
  try { if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === "function") DeviceOrientationEvent.requestPermission().then(function (r) { if (r === "granted") listenTilt(); }).catch(function () {}); } catch (x) {}
}
function listenTilt() {
  window.addEventListener("deviceorientation", function (e) {
    if (e.gamma == null || e.beta == null) return;
    tilt.x = Math.max(-1, Math.min(1, e.gamma / 30)); tilt.y = Math.max(-1, Math.min(1, (e.beta - 45) / 30)); tilt.src = "tilt";
  });
}
if (!reduced && window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission !== "function") listenTilt();
if (!reduced) window.addEventListener("pointermove", function (e) {
  if (e.pointerType !== "mouse" || tilt.src === "tilt") return;
  var r = card.getBoundingClientRect();
  tilt.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
  tilt.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
  tilt.src = "pointer";
});

/* visibility */
document.addEventListener("visibilitychange", function () { visible = !document.hidden; kick(); });
if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { inView = es[0].isIntersecting; kick(); }).observe(card);
if ("ResizeObserver" in window) new ResizeObserver(function () { resize(); kick(); }).observe(card);
window.addEventListener("resize", function () { resize(); kick(); });

/* export + share */
var toast = document.getElementById("toast"), toastT = 0;
function say(msg) { toast.textContent = msg; clearTimeout(toastT); toastT = setTimeout(function () { toast.textContent = ""; }, 3600); }
function exportCanvas(fmt, sd, width, foil) {
  fmt = fmt || state.fmt; sd = sd || side();
  var F = FORMATS[fmt], w = width || F.w, h = Math.round(w * F.h / F.w);
  var c = makeCanvas(w, h), r = new Renderer(c), t = now();
  r.draw(state, pal, P, layoutFor(fmt, sd), t, foil === undefined ? (reduced ? null : EXPORT_FOIL) : foil, false);
  return c;
}
function isSticker() { return state.fmt === "sticker"; }
function exportBlob(type, q) { return new Promise(function (res) { try { exportCanvas().toBlob(function (b) { res(b); }, type || "image/png", q); } catch (e) { res(null); } }); }
function fileName(ext) { return TH.fileStem + "-" + pal.mood.n.toLowerCase() + (state.look ? "-" + state.look : "") + (state.fmt !== "note" ? "-" + state.fmt : "") + (side() === "back" ? "-back" : "") + "." + (ext || "png"); }
/* The share sheet has to open straight from the tap (Safari drops it after an async gap),
   so a small image of what is showing is made ahead of time, a moment after each change.
   Stickers go as PNG so the transparent corners survive. */
var shareFile = null, shareKey = "", shareT = 0, bootDone = false;
function stateKey() { return Math.round(state.x) + "," + Math.round(state.y) + "|" + state.forName.trim() + "|" + state.fromName.trim() + "|" + state.seed + "|" + state.fmt + "|" + side() + "|" + state.look + "|" + fontsGen + "|" + portKey(); }
function makeShareFile() {
  var k = stateKey(), png = isSticker();
  return exportBlob(png ? "image/png" : "image/jpeg", png ? undefined : 0.9).then(function (b) {
    var f = null;
    try { if (b) f = new File([b], fileName(png ? "png" : "jpg"), { type: png ? "image/png" : "image/jpeg" }); } catch (x) {}
    if (f && k === stateKey()) { shareFile = f; shareKey = k; }
    return f;
  });
}
function primeShare() { if (!bootDone) return; clearTimeout(shareT); shareT = setTimeout(makeShareFile, 450); }
function hashFor(back) {
  var h = "#m=" + Math.round(state.x) + "," + Math.round(state.y);
  if (state.forName.trim()) h += "&for=" + encodeURIComponent(state.forName.trim());
  if (state.fromName.trim()) h += "&from=" + encodeURIComponent(state.fromName.trim());
  h += "&s=" + state.seed;
  if (state.g) h += "&g=" + state.g;
  if (state.look) h += "&k=" + state.look;
  if (state.fmt !== "note") h += "&f=" + state.fmt;
  if (back) h += "&b=1";
  return h;
}
function frontLink() { return location.origin + location.pathname + hashFor(false); }
function writeHashNow() { clearTimeout(hashTimer); try { history.replaceState(null, "", hashFor(side() === "back")); } catch (e) {} }
var hashTimer = 0;
function writeHash() { clearTimeout(hashTimer); hashTimer = setTimeout(writeHashNow, 120); }
function shareUrl() { writeHashNow(); return location.href; }
function download(blob, name) {
  var u = URL.createObjectURL(blob), a = document.createElement("a");
  a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function () { URL.revokeObjectURL(u); }, 8000);
}
window.__moodExport = exportCanvas;
window.__moodFrameTimes = function () { return frameTimes.slice(); };
window.__moodRunning = function () { return running; };
window.__moodShareFile = function () { return shareFile ? { name: shareFile.name, type: shareFile.type, size: shareFile.size, key: shareKey === stateKey() } : null; };
window.__moodFrontLink = frontLink;
window.__moodQR = function () { return lastQR; };
window.__moodQRScreen = function () { return R.qr || null; };

document.getElementById("save").addEventListener("click", function () {
  exportBlob().then(function (b) {
    if (!b) { say("Could not make the image."); return; }
    download(b, fileName()); say("Saved " + fileName());
  });
});
document.getElementById("send").addEventListener("click", function () {
  var url = shareUrl(), nm = state.forName.trim();
  var text = TH.shareText(nm);
  var data = { title: TH.shareTitle, text: text, url: url };
  function copy() {
    var done = function () { say("Link copied"); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, function () { fallbackCopy(url); done(); });
    else { fallbackCopy(url); done(); }
  }
  function quiet(e) { if (e && e.name === "AbortError") return; copy(); }
  function go(file) {
    var ok = false;
    try { ok = !!(file && navigator.canShare && navigator.canShare({ files: [file] })); } catch (x) {}
    if (ok) navigator.share({ files: [file], title: data.title, text: text + " " + url }).catch(quiet);
    else if (navigator.share) navigator.share(data).catch(quiet);
    else copy();
  }
  if (shareFile && shareKey === stateKey()) go(shareFile);
  else if (navigator.share && !navigator.canShare) go(null);
  else makeShareFile().then(go);
});
function fallbackCopy(s) { var ta = document.createElement("textarea"); ta.value = s; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (x) {} ta.remove(); }
document.getElementById("shuffle").addEventListener("click", function () {
  var a = new Uint8Array(3); crypto.getRandomValues(a);
  var m = MOODS[a[0] % MOODS.length];
  state.x = Math.max(0, Math.min(100, m.x + (a[1] % 15) - 7)); state.y = Math.max(0, Math.min(100, m.y + (a[2] % 15) - 7));
  state.seed = randomSeed(); state.g = 0; buildPortrait(); changed();
});

/* ---------- print sheet (PDF) ---------- */
function blobBytes(b) { return b.arrayBuffer().then(function (ab) { return new Uint8Array(ab); }); }
function canvasJpeg(c, q) { return new Promise(function (res, rej) { c.toBlob(function (b) { if (b) res(b); else rej(new Error("jpeg")); }, "image/jpeg", q); }).then(blobBytes); }
function pdfFrom(pageW, pageH, front, back, iw, ih) {
  var enc = new TextEncoder(), parts = [], offs = [], len = 0;
  function push(x) { var b = typeof x === "string" ? enc.encode(x) : x; parts.push(b); len += b.length; }
  function obj(n, body, stream) {
    offs[n] = len; push(n + " 0 obj\n");
    if (stream) { push(body + "\nstream\n"); push(stream); push("\nendstream\nendobj\n"); } else push(body + "\nendobj\n");
  }
  var mm = 72 / 25.4, nw = 150 * mm, nh = 75 * mm, gap = 28, x0 = (pageW - nw) / 2, top = (pageH - (3 * nh + 2 * gap)) / 2;
  var f2 = function (v) { return v.toFixed(3); };
  function content(img) {
    var s = "";
    for (var i = 0; i < 3; i++) {
      var y = pageH - top - nh - i * (nh + gap);
      s += "q " + f2(nw) + " 0 0 " + f2(nh) + " " + f2(x0) + " " + f2(y) + " cm /" + img + " Do Q\n";
      s += "0.3 w 0 0 0 RG\n";
      [[x0, y], [x0 + nw, y], [x0, y + nh], [x0 + nw, y + nh]].forEach(function (c, j) {
        var sx = j % 2 ? 1 : -1, sy = j < 2 ? -1 : 1;
        s += f2(c[0] + sx * 3) + " " + f2(c[1]) + " m " + f2(c[0] + sx * 13) + " " + f2(c[1]) + " l S\n";
        s += f2(c[0]) + " " + f2(c[1] + sy * 3) + " m " + f2(c[0]) + " " + f2(c[1] + sy * 12) + " l S\n";
      });
    }
    s += "BT /F1 8 Tf 0 0 0 rg " + f2(x0) + " " + f2(Math.min(24, top / 2)) + " Td (Print at 100% \\(actual size\\), two-sided, flip on the long edge.) Tj ET\n";
    return s;
  }
  var c1 = enc.encode(content("Im1")), c2 = enc.encode(content("Im2"));
  push("%PDF-1.4\n"); push(new Uint8Array([37, 226, 227, 207, 211, 10]));
  obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
  obj(2, "<< /Type /Pages /Kids [3 0 R 4 0 R] /Count 2 >>");
  var mb = "/MediaBox [0 0 " + f2(pageW) + " " + f2(pageH) + "]";
  obj(3, "<< /Type /Page /Parent 2 0 R " + mb + " /Resources << /XObject << /Im1 5 0 R >> /Font << /F1 7 0 R >> >> /Contents 8 0 R >>");
  obj(4, "<< /Type /Page /Parent 2 0 R " + mb + " /Resources << /XObject << /Im2 6 0 R >> /Font << /F1 7 0 R >> >> /Contents 9 0 R >>");
  var im = "<< /Type /XObject /Subtype /Image /Width " + iw + " /Height " + ih + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ";
  obj(5, im + front.length + " >>", front);
  obj(6, im + back.length + " >>", back);
  obj(7, "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  obj(8, "<< /Length " + c1.length + " >>", c1);
  obj(9, "<< /Length " + c2.length + " >>", c2);
  var xref = len, x = "xref\n0 10\n0000000000 65535 f \n";
  for (var i = 1; i <= 9; i++) x += String(offs[i]).padStart(10, "0") + " 00000 n \n";
  push(x + "trailer\n<< /Size 10 /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF\n");
  return new Blob(parts, { type: "application/pdf" });
}
function makePdf(paper) {
  var size = paper === "a4" ? [595.276, 841.89] : [612, 792];
  var fc = exportCanvas("wide", "front", 1772, null), bc = exportCanvas("wide", "back", 1772, null);
  return Promise.all([canvasJpeg(fc, 0.92), canvasJpeg(bc, 0.92)]).then(function (j) { return pdfFrom(size[0], size[1], j[0], j[1], fc.width, fc.height); });
}
window.__moodPdf = function (paper) { return makePdf(paper).then(function (b) { return b.arrayBuffer(); }).then(function (ab) { var u = new Uint8Array(ab), s = ""; for (var i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); }); };
document.getElementById("pdf").addEventListener("click", function () {
  var paper = document.querySelector('input[name="paper"]:checked'); paper = paper ? paper.value : "letter";
  say("Making the print sheet\u2026");
  makePdf(paper).then(function (b) { download(b, TH.fileStem + "s-" + pal.mood.n.toLowerCase() + "-" + paper + ".pdf"); say("Saved the print sheet."); })
    .catch(function () { say("Could not make the print sheet."); });
});

/* ---------- loop video ---------- */
var videoBtn = document.getElementById("video");
function videoType() {
  if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) return "";
  var list = ["video/mp4;codecs=avc1.42E01E", "video/mp4", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"];
  for (var i = 0; i < list.length; i++) { try { if (MediaRecorder.isTypeSupported(list[i])) return list[i]; } catch (e) {} }
  return "";
}
function makeVideo() {
  return new Promise(function (resolve, reject) {
    var type = videoType(); if (!type) { reject(new Error("no type")); return; }
    var c = makeCanvas(720, 900), x = c.getContext("2d");
    var fc = makeCanvas(720, 900), bc = makeCanvas(720, 900), rf = new Renderer(fc), rb = new Renderer(bc);
    var Lf = layoutFor("note", "front"), Lb = layoutFor("note", "back");
    var bgc = rgbHex(pal.dark ? mixRgb(pal.ground, [0, 0, 0], 0.5) : mixRgb(pal.ground, [255, 255, 255], 0.4));
    var stream = c.captureStream(30), rec, chunks = [], t0v = performance.now(), D = 5000, done = false;
    try { rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 6000000 }); } catch (e) { reject(e); return; }
    rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
    rec.onerror = function (e) { reject(e.error || new Error("rec")); };
    rec.onstop = function () { var b = new Blob(chunks, { type: type.split(";")[0] }); if (b.size) resolve({ blob: b, ext: type.indexOf("mp4") >= 0 ? "mp4" : "webm" }); else reject(new Error("empty")); };
    function frame() {
      if (done) return;
      var e = performance.now() - t0v, t = 40000 + e * 1.6;
      if (e >= D) { done = true; try { rec.stop(); } catch (er) { reject(er); } stream.getTracks().forEach(function (tr) { tr.stop(); }); return; }
      // 0-1.5s front, 1.5-2.0 flip, 2.0-3.3 back, 3.3-3.8 flip, 3.8-5 front
      var showBack = false, sc = 1;
      if (e < 1500) sc = 1; else if (e < 2000) { var q = (e - 1500) / 500; sc = Math.abs(Math.cos(q * Math.PI)); showBack = q >= 0.5; }
      else if (e < 3300) { showBack = true; } else if (e < 3800) { var q2 = (e - 3300) / 500; sc = Math.abs(Math.cos(q2 * Math.PI)); showBack = q2 < 0.5; }
      var foil = { p: ((e / D) * 1.5) - 0.25, w: 0.11, a: 0.5 };
      var src = showBack ? bc : fc;
      (showBack ? rb : rf).draw(state, pal, P, showBack ? Lb : Lf, t, foil, false);
      x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = bgc; x.fillRect(0, 0, 720, 900);
      x.translate(360, 0); x.scale(Math.max(0.002, sc), 1); x.drawImage(src, -360, 0); x.setTransform(1, 0, 0, 1, 0, 0);
      setTimeout(frame, 1000 / 30);
    }
    frame(); rec.start(250);
  });
}
window.__moodVideo = function () { return makeVideo().then(function (r) { return r.blob.arrayBuffer().then(function (ab) { var u = new Uint8Array(ab), s = ""; for (var i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return { ext: r.ext, b64: btoa(s) }; }); }); };
if (videoType()) videoBtn.hidden = false;
videoBtn.addEventListener("click", function () {
  videoBtn.disabled = true; say("Recording five seconds\u2026");
  makeVideo().then(function (r) { download(r.blob, TH.fileStem + "-" + pal.mood.n.toLowerCase() + "." + r.ext); say("Saved the loop."); })
    .catch(function () { say("Could not make the video on this device."); })
    .then(function () { videoBtn.disabled = false; });
});

/* arrival */
var arrival = document.getElementById("arrival"), backBtn = document.getElementById("back");
function showArrival() {
  if (state.forName.trim()) {
    arrival.textContent = "A note for " + state.forName.trim() + (state.fromName.trim() ? " from " + state.fromName.trim() : "");
    arrival.hidden = false; backBtn.hidden = false;
  } else { arrival.hidden = true; backBtn.hidden = true; }
}
backBtn.addEventListener("click", function () {
  var oldFrom = state.fromName.trim();
  state.forName = oldFrom; state.fromName = ""; state.seed = randomSeed(); state.g = 0; state.back = false; buildPortrait();
  arrival.hidden = true; backBtn.hidden = true;
  forIn.value = state.forName; fromIn.value = "";
  changed(); forIn.focus();
});
window.addEventListener("hashchange", function () {
  var st = parseHash();
  var seedChanged = st.seed !== state.seed || st.g !== state.g, fmtChanged = st.fmt !== state.fmt;
  state = st; if (seedChanged) buildPortrait(); if (fmtChanged) applyCard(); changed(false);
});

/* boot */
state = parseHash(); refreshPal(); applyCard(); updateDom(); showArrival();
var statusEl = document.getElementById("status");
var fontsP = Promise.all([
  document.fonts.load("900 100px 'MM Display'"), document.fonts.load("200 100px 'MM Display'"),
  document.fonts.load("italic 400 40px 'MM Serif'")
]).catch(function () {});
function portraitFailed() { imgFailed = true; statusEl.textContent = TH.portraitFail; statusEl.hidden = false; }
PORT.onUpdate = function (ok) {
  if (ok === false) portraitFailed(); else if (ok) { imgFailed = false; statusEl.hidden = true; }
  if (bootDone) changed(false);
};
var dataP = PORT.load().then(function () { buildPortrait(); return PORT.whenDrawable(portInfo); }).catch(portraitFailed);
/* Next / Previous portrait (themes with a numbered set) */
var prevP = document.getElementById("prevPortrait"), nextP = document.getElementById("nextPortrait");
function stepPortrait(d) {
  if (!PORT.count || !portInfo) return;
  var n = portInfo.n || 1; state.g = ((n - 1 + d) % PORT.count + PORT.count) % PORT.count + 1;
  buildPortrait(); changed();
}
[[prevP, -1], [nextP, 1]].forEach(function (pair) {
  if (!pair[0]) return;
  pair[0].addEventListener("click", function () { stepPortrait(pair[1]); });
  pair[0].addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") { e.preventDefault(); stepPortrait(-1); } else if (e.key === "ArrowRight") { e.preventDefault(); stepPortrait(1); } });
});
window.__moodState = function () { return { g: state.g, n: portInfo ? portInfo.n : 0, fmt: state.fmt, back: state.back, look: state.look }; };
window.__moodLooks = function () { return { computes: lookStats.computes, ms: lookStats.ms, pending: lookPending }; };
Promise.all([fontsP, dataP]).then(function () { fontsGen++; bootDone = true; changed(false); writeHash(); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fontsGen++; dirty = true; kick(); });
window.__moodReady = Promise.all([fontsP, dataP]);
}
window.MoodPress = { start: start };
})();

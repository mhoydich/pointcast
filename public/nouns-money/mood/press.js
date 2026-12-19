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
var state = { x: 90, y: 50, forName: "", fromName: "", seed: "", fmt: "note", back: false, g: 0, look: "", style: "" };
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
    if (k === "m" || k === "for" || k === "from" || k === "s" || k === "f" || k === "b" || (k === "g" && PORT.count) || (k === "k" && LOOKS.length) || (k === "y" && STYLES.length)) out[k] = v;
  });
  var st = { x: 90, y: 50, forName: "", fromName: "", seed: "", fmt: "note", back: false, g: 0, look: "", style: "" };
  if (out.k && LOOKS.indexOf(out.k) >= 0) st.look = out.k;
  if (out.y && STYLES.indexOf(out.y) >= 0) { st.style = out.y; st.look = ""; }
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
function portKey() { return portInfo ? portInfo.id + (PORT.drawable(portInfo) ? "+" : "-") + (state.look && !state.style ? state.look + lookGen : "") + (state.style === "mist" || state.style === "atascii" ? "m" + frogOnlyGen : "") : ""; }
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
      if (state.look && !state.style && LOOKS.indexOf(state.look) >= 0) { drawLook(ctx, s, i.cache, win.cx - side / 2, b.y + b.h - side, side); return; }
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
      if (STYLES.length) {
        var sn = ["Classic"].concat(STYLES.map(function (k) { return STYLE_NAMES[k]; }));
        t += " The note itself comes in " + ["", "one", "two", "three", "four", "five", "six", "seven"][sn.length] + " styles: " + sn.slice(0, -1).join(", ") + " and " + sn[sn.length - 1] + ".";
        if (STYLES.indexOf("atascii") >= 0) t += " ATASCII is the character set of the 8-bit Atari home computers; the letters and blocks here were drawn for this page.";
      }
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

/* ---------- styles: whole design languages for the note (theme opt-in) ---------- */
/* Classic is the engraved banknote above. Each other style owns the ground, ornament,
   composition, type and how the portrait is drawn. Heavy pieces (textures, posterised
   panels, glyph portraits, fog) are cached; the per-frame path only blits canvases. */
var STYLES = (TH.styles || []).filter(function (k) { return ["brutalist", "pop", "mist", "atascii"].indexOf(k) >= 0; });
var STYLE_NAMES = { brutalist: "Brutalist", pop: "Pop", mist: "Mist", atascii: "ATASCII" };
var FM = 'ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", "DejaVu Sans Mono", monospace';
var styleCache = {}, styleOrder = [], styleStats = { computes: 0, ms: {} };
function sCache(key, make, tag) {
  if (styleCache[key]) return styleCache[key];
  var t0 = performance.now(), v = make();
  styleStats.computes++; styleStats.ms[tag] = Math.round(performance.now() - t0);
  styleCache[key] = v; styleOrder.push(key);
  while (styleOrder.length > 40) delete styleCache[styleOrder.shift()];
  return v;
}
var styleLastByTag = {};
/* while the mood is being dragged, reuse the last palette-dependent result of the same size */
function sCacheDrag(key, lastKey, make, tag) {
  if (styleCache[key]) return styleCache[key];
  if (dragging && styleLastByTag[lastKey]) return styleLastByTag[lastKey];
  var v = sCache(key, make, tag); styleLastByTag[lastKey] = v; return v;
}
function frogSrc() { return portInfo && portInfo.cache && portInfo.cache.ok ? portInfo.cache : null; }
function oklch(L, C, h) { return labToRgb([L, C * Math.cos(h), C * Math.sin(h)]); }
function hueOf(c) { var l = toLab(rgbHex(c)); return Math.atan2(l[2], l[1]); }
function chromaOf(c) { var l = toLab(rgbHex(c)); return Math.hypot(l[1], l[2]); }
function strongest(p) { return [p.accent].concat(p.blobs, [p.ground]).sort(function (a, b) { return chromaOf(b) - chromaOf(a); })[0]; }
function rgbs(c) { return rgbHex(c.map(function (v) { return Math.round(v); })); }
function devRect(s, x, y, w, h) { var X = Math.round(x * s), Y = Math.round(y * s); return [X, Y, Math.round((x + w) * s) - X, Math.round((y + h) * s) - Y]; }
function blit(ctx, s, cv, x, y, w, h, smooth) {
  var r = devRect(s, x, y, w, h);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = !!smooth; if (smooth) ctx.imageSmoothingQuality = "high";
  ctx.drawImage(cv, r[0], r[1], r[2], r[3]); ctx.restore();
}
/* Fit a word into a box: as large as the height allows, then letter-spaced to fill the width exactly. */
function justifyWord(ctx, word, x, top, w, h, weight, fill) {
  var chars = Array.from(word), fs = 100;
  ctx.font = weight + " 100px " + FD;
  var nat = chars.reduce(function (a, c) { return a + ctx.measureText(c).width; }, 0);
  var asc = ctx.measureText(word).actualBoundingBoxAscent || 72;
  fs = Math.min(100 * w / nat, 100 * h / asc);
  ctx.font = weight + " " + fs.toFixed(1) + "px " + FD;
  var ws = chars.map(function (c) { return ctx.measureText(c).width; }), tot = ws.reduce(function (a, b) { return a + b; }, 0);
  var sp = chars.length > 1 ? (w - tot) / (chars.length - 1) : 0, cx = x;
  if (chars.length === 1) cx = x + (w - tot) / 2;
  var base = top + asc * fs / 100;
  ctx.textAlign = "left"; ctx.fillStyle = fill;
  chars.forEach(function (c, i) { ctx.fillText(c, cx, base); cx += ws[i] + sp; });
  return { base: base, fs: fs };
}
function fitTracked(ctx, text, font, size, maxW, sp) {
  ctx.font = font + " " + size + "px " + FD; var w = trackWidth(ctx, text, sp);
  if (w > maxW) { size = size * maxW / w; sp = sp * maxW / w; ctx.font = font + " " + size.toFixed(1) + "px " + FD; }
  return sp;
}
function namesLine(st) {
  var fr = st.forName.trim(), fm = st.fromName.trim(), t = "";
  if (fr) t += "FOR " + fr.toUpperCase();
  if (fm) t += (t ? "   \u00b7   " : "") + "FROM " + fm.toUpperCase();
  return t;
}
function stickerFinish(ctx, s) {
  ctx.setTransform(s, 0, 0, s, 0, 0);
  ctx.beginPath(); ctx.arc(450, 450, 446, 0, Math.PI * 2); ctx.arc(450, 450, 433, 0, Math.PI * 2, true); ctx.fillStyle = "#ffffff"; ctx.fill("evenodd");
  ctx.lineWidth = hair(s); ctx.strokeStyle = "rgba(0,0,0,.18)"; ctx.beginPath(); ctx.arc(450, 450, 446, 0, Math.PI * 2); ctx.stroke();
}
function clipRound(ctx) { ctx.beginPath(); ctx.arc(450, 450, 446, 0, Math.PI * 2); ctx.clip(); }

/* ===== Brutalist ===== */
function bColors(p) {
  var dark = p.dark, base = dark ? [60, 60, 62] : [186, 184, 178];
  var acc = strongest(p), L = toLab(rgbHex(acc)), C = Math.max(0.13, Math.hypot(L[1], L[2])), h = Math.atan2(L[2], L[1]);
  var accent = oklch(Math.min(0.78, Math.max(0.58, L[0])), Math.min(0.2, C * 1.15), h);
  return { dark: dark, concrete: base, black: [17, 17, 17], off: [242, 240, 232], ink: dark ? [242, 240, 232] : [17, 17, 17], knock: dark ? [242, 240, 232] : base, accent: accent };
}
function concreteTex(W, H, dark) {
  return sCache("conc|" + W + "x" + H + "|" + dark, function () {
    var c = makeCanvas(W, H), x = c.getContext("2d"), d = x.createImageData(W, H), px = d.data, r = rng("concrete" + W);
    var base = dark ? [60, 60, 62] : [186, 184, 178], board = Math.max(8, Math.round(H / 11));
    for (var y = 0; y < H; y++) {
      var bi = Math.floor(y / board), bt = (rng("b" + bi)() - 0.5) * (dark ? 8 : 12), edge = (y % board) < Math.max(1, Math.round(board / 60)) ? (dark ? -10 : -16) : 0;
      for (var xx = 0; xx < W; xx++) {
        var o = (y * W + xx) * 4, n = (r() + r() + r() - 1.5) * (dark ? 14 : 20) + bt + edge;
        if (r() < 0.012) n += (r() < 0.6 ? -1 : 1) * (dark ? 28 : 40);
        px[o] = base[0] + n; px[o + 1] = base[1] + n; px[o + 2] = base[2] + n * 0.95; px[o + 3] = 255;
      }
    }
    x.putImageData(d, 0, 0);
    var pits = Math.round(W * H / 9000);
    for (var i = 0; i < pits; i++) {
      var pxp = r() * W, py = r() * H, rr = 0.6 + r() * r() * W / 260;
      x.fillStyle = dark ? "rgba(0,0,0,.35)" : "rgba(40,38,34,.32)"; x.beginPath(); x.ellipse(pxp, py, rr * 1.3, rr, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = dark ? "rgba(255,255,255,.07)" : "rgba(255,255,255,.18)"; x.beginPath(); x.ellipse(pxp + rr * 0.4, py + rr * 0.5, rr, rr * 0.6, 0, 0, Math.PI * 2); x.fill();
    }
    return c;
  }, "concrete");
}
var BAYER = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21];
function brutalFrog(src, N) {
  return sCache("bf|" + src.id + "|" + N, function () {
    var data = sampleImage(src.img, N).data, c = makeCanvas(N, N), x = c.getContext("2d"), out = x.createImageData(N, N), d = out.data, blk = Math.max(2, Math.round(N / 150));
    for (var y = 0; y < N; y++) for (var xx = 0; xx < N; xx++) {
      var o = (y * N + xx) * 4, L = lumAt(data, o), on;
      if (isNavy(data, o) || L < 0.2) on = 1;
      else if (L > 0.8) on = 0;
      else { var bx = Math.floor(xx / blk) & 7, by = Math.floor(y / blk) & 7; on = (0.8 - L) / 0.6 * 0.75 > (BAYER[by * 8 + bx] + 0.5) / 64 ? 1 : 0; }
      if (on) { d[o] = d[o + 1] = d[o + 2] = 17; d[o + 3] = 255; }
    }
    x.putImageData(out, 0, 0); return c;
  }, "brutal-frog@" + N);
}
function bLayout(fmt) {
  var m = 44, R = 18;
  if (fmt === "note") return { m: m, R: R, head: [m, m, 992, 112], lab: 186, port: [m, 236, 600], num: [674, 236, 362], cap: [674, 690, 362], word: [m, 872, 992, 224], line: 1170, names: 1220, foot: 1276 };
  if (fmt === "wide") return { m: m, R: R, head: [m, m, 1712, 104], lab: 176, port: [m, 216, 560], num: [1476, 556, 280], cap: [650, 590, 780], word: [650, 216, 1106, 230], line: 520, names: 726, foot: 836 };
  if (fmt === "square") return { m: m, R: R, head: [m, m, 992, 100], lab: 172, port: [m, 200, 500], num: [574, 200, 250], cap: [574, 520, 462], word: [m, 734, 992, 176], line: 974, names: 1018, foot: 0 };
  if (fmt === "tall") return { m: m, R: R, head: [m, 252, 992, 112], lab: 402, port: [m, 452, 640], num: [732, 452, 304], cap: [732, 820, 304], word: [m, 1124, 992, 270], line: 1474, names: 1530, foot: 1584 };
  return { round: true, m: 0, R: 16, head: [120, 112, 660, 70], lab: 0, port: [250, 200, 400], num: [670, 380, 112], hopsY: 0, cap: [0, 0, 0], word: [168, 628, 564, 104], line: 0, names: 0, foot: 0 };
}
function bSlab(ctx, C, r) { ctx.fillStyle = rgbs(C.black); ctx.fillRect(r[0], r[1], r[2], r[3]); }
function bLabel(ctx, C, text, x, y, size, align) {
  ctx.font = "800 " + size + "px " + FD; var sp = size * 0.18, w = trackWidth(ctx, text, sp), pad = size * 0.45, h = size * 1.35;
  var x0 = align === "right" ? x - w - 2 * pad : x;
  ctx.lineWidth = Math.max(3, size * 0.16); ctx.strokeStyle = rgbs(C.ink); ctx.strokeRect(x0, y - h + size * 0.32, w + 2 * pad, h);
  ctx.fillStyle = rgbs(C.ink); trackText(ctx, text, x0 + pad, y, sp, "left");
  return w + 2 * pad;
}
function bPortrait(ctx, s, C, box) {
  var x = box[0], y = box[1], S = box[2], R = 18;
  ctx.fillStyle = rgbs(C.accent); ctx.fillRect(x, y, S, S);
  var src = frogSrc();
  if (src) { var N = Math.round((S - 2 * R) * s); blit(ctx, s, brutalFrog(src, N), x + R, y + R, S - 2 * R, S - 2 * R, false); }
  ctx.lineWidth = R; ctx.strokeStyle = rgbs(C.black); ctx.strokeRect(x + R / 2, y + R / 2, S - R, S - R);
}
function bNumeral(ctx, C, P, box, hopsY) {
  var x = box[0], y = box[1], S = box[2];
  ctx.fillStyle = rgbs(C.black); ctx.fillRect(x, y, S, S);
  var num = String(P.denom); ctx.fillStyle = rgbs(C.knock);
  justifyWord(ctx, num, x + S * 0.12, y + S * 0.12, S * 0.76, S * 0.56, 900, rgbs(C.knock));
  ctx.fillStyle = rgbs(C.knock); var sp = fitTracked(ctx, "HOPS", "900", S * 0.15, S * 0.76, S * 0.04); trackText(ctx, "HOPS", x + S / 2, y + S * 0.9, sp, "center");
}
function drawBrutalist(ctx, s, st, pal, P, L) {
  var C = bColors(pal), G = bLayout(L.fmt), fw = L.fw, fh = L.fh;
  ctx.save();
  if (G.round) clipRound(ctx);
  blit(ctx, s, concreteTex(ctx.canvas.width, ctx.canvas.height, C.dark), 0, 0, fw, fh, false);
  ctx.setTransform(s, 0, 0, s, 0, 0);
  if (L.side === "back") { drawStyleBack(ctx, s, st, pal, P, L, "brutalist"); ctx.restore(); return; }
  var serial = serialFor(st.seed), word = pal.mood.n;
  if (G.round) {
    ctx.lineWidth = 34; ctx.strokeStyle = rgbs(C.black); ctx.beginPath(); ctx.arc(450, 450, 412, 0, Math.PI * 2); ctx.stroke();
    bSlab(ctx, C, G.head); ctx.fillStyle = rgbs(C.knock);
    var sp0 = fitTracked(ctx, "FROGGO MONEY", "900", 50, G.head[2] - 60, 6); trackText(ctx, "FROGGO MONEY", 450, G.head[1] + 52, sp0, "center");
    bPortrait(ctx, s, C, G.port);
    justifyWord(ctx, word, G.word[0], G.word[1], G.word[2], G.word[3], 900, rgbs(C.ink));
    ctx.fillStyle = rgbs(C.black); ctx.fillRect(G.num[0], G.num[1], G.num[2], G.num[2]);
    justifyWord(ctx, String(P.denom), G.num[0] + 14, G.num[1] + 22, G.num[2] - 28, G.num[2] * 0.5, 900, rgbs(C.knock));
    ctx.font = "800 15px " + FD; ctx.fillStyle = rgbs(C.knock); trackText(ctx, "HOPS", G.num[0] + G.num[2] / 2, G.num[1] + G.num[2] - 14, 4, "center");
    ctx.font = "800 18px " + FD; ctx.fillStyle = rgbs(C.ink); trackText(ctx, "POND NOTE \u00b7 " + serial, 450, 770, 4, "center");
    if (portInfo && PORT.caption) { var cp = PORT.caption(portInfo); var sp1 = fitTracked(ctx, cp, "800", 16, 440, 3.5); trackText(ctx, cp, 450, 800, sp1, "center"); }
    ctx.restore(); stickerFinish(ctx, s); return;
  }
  // frame
  ctx.lineWidth = G.R; ctx.strokeStyle = rgbs(C.black); ctx.strokeRect(G.m / 2 + 2, G.m / 2 + 2, fw - G.m - 4, fh - G.m - 4);
  // header slab
  bSlab(ctx, C, G.head); ctx.fillStyle = rgbs(C.knock);
  var hs = Math.round(G.head[3] * 0.62);
  ctx.font = "900 " + hs + "px " + FD; trackText(ctx, "FROGGO MONEY", G.head[0] + 24, G.head[1] + G.head[3] * 0.5 + hs * 0.36, 2, "left");
  ctx.font = "900 " + Math.round(hs * 0.5) + "px " + FD; trackText(ctx, "POND NOTE", G.head[0] + G.head[2] - 24, G.head[1] + G.head[3] * 0.5 + hs * 0.18, 5, "right");
  // stencil labels
  var lx = G.head[0]; lx += bLabel(ctx, C, "NO. " + serial, lx, G.lab, 26, "left") + 14; bLabel(ctx, C, dateStr(), lx, G.lab, 26, "left");
  bLabel(ctx, C, "CC0", G.head[0] + G.head[2], G.lab, 26, "right");
  bPortrait(ctx, s, C, G.port);
  bNumeral(ctx, C, P, G.num, G.hopsY);
  if (portInfo && PORT.caption) {
    var parts = [portInfo.name.toUpperCase(), portInfo.scene.toUpperCase()];
    ctx.fillStyle = rgbs(C.ink);
    parts.forEach(function (t, i) { var sp = fitTracked(ctx, t, i ? "700" : "900", i ? 30 : 44, G.cap[2], 3); trackText(ctx, t, G.cap[0], G.cap[1] + (i ? 92 : 44), sp, "left"); });
  }
  // the word
  ctx.fillStyle = rgbs(C.black); ctx.fillRect(G.word[0], G.word[1] - 14, G.word[2], G.R);
  justifyWord(ctx, word, G.word[0], G.word[1] + 22, G.word[2], G.word[3] - 22, 900, rgbs(C.ink));
  ctx.fillStyle = rgbs(C.black); ctx.fillRect(G.word[0], G.word[1] + G.word[3] + 8, G.word[2], G.R);
  var lineTxt = pal.mood.line.toUpperCase(), lw = L.fmt === "wide" ? G.word[2] : G.word[2];
  var lsp = fitTracked(ctx, lineTxt, "800", 34, lw, 4); ctx.fillStyle = rgbs(C.ink);
  trackText(ctx, lineTxt, G.word[0], G.line + (L.fmt === "wide" ? 40 : 0), lsp, "left");
  var nm = namesLine(st);
  if (nm) { var nsp = fitTracked(ctx, nm, "900", 34, L.fmt === "wide" ? 760 : 992, 5); trackText(ctx, nm, L.fmt === "wide" ? G.cap[0] : G.m, G.names + (L.fmt === "wide" ? 0 : 10), nsp, "left"); }
  if (G.foot) { ctx.font = "800 18px " + FD; ctx.fillStyle = rgbs(C.ink); trackText(ctx, "A PICTURE OF A MOOD \u00b7 NOT MONEY \u00b7 PASS IT ON", L.fmt === "wide" ? G.cap[0] : G.m, G.foot, 5, "left"); }
  ctx.restore();
}

/* ===== Pop ===== */
function popColors(p) {
  var acc = strongest(p), h = hueOf(acc), dark = p.dark;
  var field = oklch(dark ? 0.5 : 0.74, 0.19, h);
  var word = contrast([14, 12, 16], field) >= 4.5 ? [14, 12, 16] : [255, 255, 255];
  var shadow = oklch(dark ? 0.82 : 0.6, 0.2, h + Math.PI * 0.85);
  var ways = [0, 1, 2, 3].map(function (k) {
    var hk = h + k * Math.PI / 2 + 0.6;
    return [oklch(0.52, 0.2, hk + Math.PI * 4 / 3), oklch(0.7, 0.21, hk + Math.PI * 2 / 3), oklch(0.9, 0.17, hk)];
  });
  return { field: field, word: word, shadow: shadow, ways: ways, disc: oklch(0.88, 0.17, h + Math.PI), h: h };
}
function popPanel(src, N, inks, way, s) {
  var key = "pp|" + src.id + "|" + N + "|" + way + "|" + inks.map(rgbs).join(""), lk = "pp|" + src.id + "|" + N + "|" + way;
  return sCacheDrag(key, lk, function () {
    var base = sCache("ppsrc|" + src.id + "|" + N, function () {
      var data = sampleImage(src.img, N).data, ls = [], tone = new Uint8Array(N * N), i;
      for (i = 0; i < N * N; i++) { var o = i * 4; if (isNavy(data, o) || lumAt(data, o) < 0.2) tone[i] = 0; else { tone[i] = 255; ls.push(lumAt(data, o)); } }
      ls.sort(function (a, b) { return a - b; });
      var t1 = ls[Math.floor(ls.length * 0.36)] || 0.4, t2 = ls[Math.floor(ls.length * 0.72)] || 0.7;
      for (i = 0; i < N * N; i++) if (tone[i]) { var L = lumAt(data, i * 4); tone[i] = L < t1 ? 1 : L < t2 ? 2 : 3; }
      return tone;
    }, "pop-tones@" + N);
    var c = makeCanvas(N, N), x = c.getContext("2d"), out = x.createImageData(N, N), d = out.data, r = rng("pop" + src.id + way), off = Math.max(2, Math.round(4 * s));
    for (var y = 0; y < N; y++) for (var xx = 0; xx < N; xx++) {
      var i2 = y * N + xx, o2 = i2 * 4, t = base[i2], col = t ? inks[t - 1] : inks[0];
      if (r() < 0.004) col = [250, 248, 240];
      var sx = xx - off, sy = y - off, key2 = sx >= 0 && sy >= 0 && base[sy * N + sx] === 0;
      if (key2 && r() < 0.97) col = [16, 14, 18];
      d[o2] = col[0]; d[o2 + 1] = col[1]; d[o2 + 2] = col[2]; d[o2 + 3] = 255;
    }
    x.putImageData(out, 0, 0); return c;
  }, "pop-panel@" + N);
}
function pLayout(fmt) {
  if (fmt === "note") return { head: 70, names: 112, grid: [110, 138, 860, 2, 2], word: [70, 1018, 800, 190], line: 1262, foot: 1310, disc: [960, 1112, 82] };
  if (fmt === "wide") return { head: 64, names: 104, grid: [82, 124, 1636, 4, 1], word: [82, 560, 1380, 214], line: 832, foot: 0, disc: [1626, 668, 92] };
  if (fmt === "square") return { head: 62, names: 0, grid: [60, 96, 700, 2, 2], word: [60, 830, 960, 160], line: 1040, foot: 0, disc: [920, 240, 100], side: [790, 420, 240] };
  if (fmt === "tall") return { head: 290, names: 332, grid: [60, 362, 960, 2, 2], word: [60, 1352, 800, 210], line: 1604, foot: 0, disc: [962, 1458, 86] };
  return { round: true, grid: [235, 168, 430, 1, 1], word: [180, 620, 540, 108], disc: [706, 560, 66] };
}
function popWord(ctx, Cp, word, b) {
  var off = Math.max(6, b[3] * 0.045);
  justifyWord(ctx, word, b[0] + off, b[1] + off, b[2] - off, b[3], 900, rgbs(Cp.shadow));
  return justifyWord(ctx, word, b[0], b[1], b[2] - off, b[3], 900, rgbs(Cp.word));
}
function popDisc(ctx, Cp, P, d) {
  ctx.fillStyle = rgbs(Cp.disc); ctx.beginPath(); ctx.arc(d[0], d[1], d[2], 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = Math.max(4, d[2] * 0.06); ctx.strokeStyle = "#111"; ctx.stroke();
  var num = String(P.denom); ctx.fillStyle = "#111"; ctx.textAlign = "center";
  var fs = fitFont(ctx, num, d[2] * 1.3, d[2] * 0.95, "900 ", FD); var asc = ctx.measureText(num).actualBoundingBoxAscent || fs * 0.7;
  ctx.fillText(num, d[0], d[1] + asc * 0.36);
  ctx.font = "800 " + Math.round(d[2] * 0.2) + "px " + FD; trackText(ctx, "HOPS", d[0], d[1] + d[2] * 0.66, 3, "center");
  ctx.textAlign = "left";
}
function popGrid(ctx, s, Cp, g) {
  var x0 = g[0], y0 = g[1], W = g[2], cols = g[3], rows = g[4], gut = 12, S = (W - (cols - 1) * gut) / cols, src = frogSrc();
  ctx.fillStyle = "#ffffff"; ctx.fillRect(x0 - gut, y0 - gut, W + 2 * gut, rows * S + (rows - 1) * gut + 2 * gut);
  for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
    var k = (r * cols + c) % 4, x = x0 + c * (S + gut), y = y0 + r * (S + gut);
    ctx.fillStyle = rgbs(Cp.ways[k][2]); ctx.fillRect(x, y, S, S);
    if (src) blit(ctx, s, popPanel(src, Math.round(S * s), Cp.ways[k], k, s), x, y, S, S, false);
  }
  return S;
}
function drawPop(ctx, s, st, pal, P, L) {
  var Cp = popColors(pal), G = pLayout(L.fmt), fw = L.fw, fh = L.fh, serial = serialFor(st.seed);
  ctx.save(); if (G.round) clipRound(ctx);
  ctx.fillStyle = rgbs(Cp.field); ctx.fillRect(0, 0, fw, fh);
  if (L.side === "back") { drawStyleBack(ctx, s, st, pal, P, L, "pop"); ctx.restore(); drawGrainLight(ctx, 0.22, false); return; }
  var hc = rgbs(Cp.word);
  if (G.round) {
    popGrid(ctx, s, Cp, G.grid);
    popWord(ctx, Cp, pal.mood.n, G.word);
    popDisc(ctx, Cp, P, G.disc);
    ctx.fillStyle = hc; ctx.font = "800 22px " + FD; arcText(ctx, "FROGGO MONEY \u00b7 POND NOTE", 450, 450, 380, -Math.PI / 2, 6);
    if (portInfo) { ctx.font = "700 16px " + FD; arcTextBottom(ctx, PORT.caption(portInfo), 450, 450, 384, Math.PI / 2, 3.5); }
    ctx.restore(); drawGrainLight(ctx, 0.2, true); stickerFinish(ctx, s); return;
  }
  ctx.fillStyle = hc; ctx.font = "700 24px " + FD;
  var gx = G.grid[0], gw = G.grid[2];
  trackText(ctx, "FROGGO MONEY \u00b7 POND NOTE", gx, G.head, 6, "left");
  trackText(ctx, serial + "  \u00b7  " + dateStr(), G.side ? fw - 60 : gx + gw, G.head, 4, "right");
  var nm = namesLine(st);
  if (nm && G.names) { var sp = fitTracked(ctx, nm, "800", 26, gw, 5); trackText(ctx, nm, gx, G.names, sp, "left"); }
  var S = popGrid(ctx, s, Cp, G.grid);
  popWord(ctx, Cp, pal.mood.n, G.word);
  ctx.fillStyle = hc; fitFont(ctx, pal.mood.line, G.word[2], 34, "italic 500 ", FS); ctx.textAlign = "left"; ctx.fillText(pal.mood.line, G.word[0], G.line);
  if (portInfo && PORT.caption) {
    var cp = PORT.caption(portInfo);
    if (G.side) { ctx.fillStyle = hc; var parts = [portInfo.name.toUpperCase(), portInfo.scene.toUpperCase()]; parts.forEach(function (t, i) { var sp2 = fitTracked(ctx, t, "800", 30, G.side[2], 3); trackText(ctx, t, G.side[0], G.side[1] + i * 40, sp2, "left"); });
      var fr = st.forName.trim(), fm = st.fromName.trim(), ny = G.side[1] + 110;
      [fr ? "FOR " + fr.toUpperCase() : "", fm ? "FROM " + fm.toUpperCase() : ""].forEach(function (t) { if (!t) return; var sp3 = fitTracked(ctx, t, "800", 24, G.side[2], 3); trackText(ctx, t, G.side[0], ny, sp3, "left"); ny += 34; }); }
    else { var sp4 = fitTracked(ctx, cp, "800", 22, gw * 0.6, 5); ctx.fillStyle = hc; trackText(ctx, cp, L.fmt === "wide" ? G.word[0] + G.word[2] : gx + gw, L.fmt === "wide" ? G.line : G.foot || G.line + 44, sp4, "right"); }
  }
  popDisc(ctx, Cp, P, G.disc);
  ctx.restore(); drawGrainLight(ctx, 0.22, false);
}
function drawGrainLight(ctx, a, round) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (round) { var cw = ctx.canvas.width; ctx.beginPath(); ctx.arc(cw / 2, cw / 2, cw * 446 / 900, 0, Math.PI * 2); ctx.clip(); }
  ctx.globalAlpha = a; ctx.fillStyle = ctx.createPattern(getGrain(), "repeat"); ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height); ctx.restore();
}

/* ===== Mist ===== */
var RAMP = " .\u00b7:-=+*#%@";
function mColors(p) {
  var dark = p.dark, g = toLab(rgbHex(p.ground)), h = hueOf(strongest(p));
  var fog = dark ? oklch(0.24, 0.025, h) : oklch(0.9, 0.018, h), fog2 = dark ? oklch(0.33, 0.035, h + 0.6) : oklch(0.82, 0.03, h + 0.6);
  var edge = dark ? oklch(0.13, 0.02, h) : oklch(0.7, 0.025, h);
  var ink = dark ? oklch(0.93, 0.02, h) : oklch(0.3, 0.03, h);
  return { dark: dark, fog: fog, fog2: fog2, edge: edge, ink: ink, h: h, soft: dark ? oklch(0.75, 0.03, h) : oklch(0.48, 0.03, h) };
}
function mLayout(fmt) {
  if (fmt === "note") return { head: 84, sub: 116, area: [170, 140, 740], cols: 64, cap: 900, word: [100, 930, 880, 250], line: 1226, names: 1268, serial: 1314, ring: [972, 1290, 38] };
  if (fmt === "wide") return { head: 160, sub: 192, hx: 1240, area: [90, 110, 640], cols: 64, cap: 812, capx: 410, word: [780, 300, 920, 250], line: 640, names: 700, serial: 846, ring: [1712, 820, 38] };
  if (fmt === "square") return { head: 76, sub: 106, area: [210, 120, 660], cols: 64, cap: 798, word: [110, 806, 860, 150], line: 1004, names: 1044, serial: 0, ring: [1000, 78, 34] };
  if (fmt === "tall") return { head: 292, sub: 326, area: [110, 360, 860], cols: 64, cap: 1236, word: [90, 1262, 900, 280], line: 1580, names: 1612, serial: 0, ring: [972, 300, 38] };
  return { round: true, area: [200, 112, 500], cols: 60, cap: 0, word: [170, 600, 560, 116], line: 0, ring: [450, 790, 30] };
}
/* Mist portrait: the frog alone (scene removed from a parsed copy of the SVG), seen through fog
   as a soft ghost, with real glyphs set over it by tone. */
var frogOnlyCache = {}, frogOnlyGen = 0;
function frogOnlyImage(src) {
  var v = frogOnlyCache[src.id];
  if (v) return v.ok ? v.img : null;
  if (!src.svgText) return null;
  v = frogOnlyCache[src.id] = { ok: false, img: new Image() };
  lookPending++;
  src.svgText().then(function (text) {
    var doc = new DOMParser().parseFromString(text, "image/svg+xml"), root = doc.documentElement;
    var g = root && root.querySelector("g"); if (!g) throw new Error("svg");
    /* the frog starts at its torso (the same path in all 100 drawings); everything before it is scene */
    var kids = Array.prototype.slice.call(g.children), cut = -1;
    kids.forEach(function (el, i) { if (cut < 0 && /^M54 420Q66 314/.test(el.getAttribute("d") || "")) cut = i; });
    if (cut < 0) throw new Error("no torso");
    for (var i = 0; i < cut; i++) g.removeChild(kids[i]);
    var url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(root)], { type: "image/svg+xml" }));
    v.img.onload = function () { v.ok = true; lookPending--; URL.revokeObjectURL(url); frogOnlyGen++; if (PORT.onUpdate) PORT.onUpdate(true); };
    v.img.onerror = function () { lookPending--; URL.revokeObjectURL(url); };
    v.img.src = url;
  }).catch(function () { lookPending--; });
  return null;
}
function mistGhost(img, N, M, Cm, mask) {
  /* desaturated, blurred, pulled toward the fog, masked */
  var c = makeCanvas(N, M), x = c.getContext("2d"), m = Math.max(8, Math.round(N / 7)), sm = makeCanvas(m, m), sx = sm.getContext("2d");
  sx.imageSmoothingEnabled = true; sx.imageSmoothingQuality = "high"; sx.drawImage(img, 0, 0, m, m);
  var d = sx.getImageData(0, 0, m, m), px = d.data;
  for (var i = 0; i < px.length; i += 4) {
    var L = (px[i] * 0.3 + px[i + 1] * 0.59 + px[i + 2] * 0.11);
    for (var k = 0; k < 3; k++) { var v = px[i + k] + (L - px[i + k]) * 0.45; px[i + k] = v + (Cm.fog[k] - v) * 0.25; }
  }
  sx.putImageData(d, 0, 0);
  x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high"; x.globalAlpha = Cm.dark ? 0.5 : 0.55; x.drawImage(sm, 0, 0, N, N); x.globalAlpha = 1;
  if (mask) mask(x, N, M);
  return c;
}
function mistMask(x, N, M) {
  x.globalCompositeOperation = "destination-out";
  var g = x.createLinearGradient(0, N * 0.62, 0, N * 1.0); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.92)");
  x.fillStyle = g; x.fillRect(0, N * 0.62, N, M);
  x.globalCompositeOperation = "source-over";
}
function glyphFrog(src, A, cols, s, Cm, seedKey) {
  var N = Math.round(A * s), key = "gf2|" + src.id + "|" + N + "|" + cols + "|" + rgbs(Cm.fog) + rgbs(Cm.ink), lk = "gf2|" + src.id + "|" + N + "|" + cols;
  var img = frogOnlyImage(src); if (!img) return null;
  return sCacheDrag(key, lk, function () {
    var M = Math.round(N * 1.22), c = makeCanvas(N, M), x = c.getContext("2d");
    x.drawImage(mistGhost(img, N, M, Cm, mistMask), 0, 0);
    x.font = "100px " + FM; var adv = x.measureText("M").width / 100 || 0.6;
    var cw = N / cols, fsz = cw / adv, chh = fsz * 1.0, rows = Math.floor(N / chh);
    var SS = 4, W2 = cols * SS, H2 = rows * SS, sm = makeCanvas(W2, H2), sx = sm.getContext("2d");
    sx.imageSmoothingEnabled = true; sx.imageSmoothingQuality = "high"; sx.drawImage(img, 0, 0, W2, H2);
    var d = sx.getImageData(0, 0, W2, H2).data, r = rng("glyph" + seedKey), fogL = toLab(rgbHex(Cm.fog)), inkC = Cm.ink;
    var cells = new Array(rows * cols);
    for (var gy = 0; gy < rows; gy++) for (var gx = 0; gx < cols; gx++) {
      var R = 0, G = 0, B = 0, A2 = 0, nv = 0, cream = 0, n = SS * SS;
      for (var yy = 0; yy < SS; yy++) for (var xx = 0; xx < SS; xx++) {
        var o = ((gy * SS + yy) * W2 + gx * SS + xx) * 4, a = d[o + 3] / 255; if (a < 0.5) continue;
        A2++; if (isNavy(d, o)) { nv++; continue; }
        if (d[o] > 230 && d[o + 1] > 220 && d[o + 2] > 185) cream++;
        R += d[o]; G += d[o + 1]; B += d[o + 2];
      }
      var fill = A2 - nv;
      cells[gy * cols + gx] = { cov: A2 / n, nav: nv / n, cream: fill ? cream / fill : 0, c: fill ? [R / fill, G / fill, B / fill] : null };
    }
    function navAt(gx, gy) { var q = gx >= 0 && gy >= 0 && gx < cols && gy < rows ? cells[gy * cols + gx] : null; return q ? q.nav : 0; }
    x.font = fsz.toFixed(2) + "px " + FM; x.textBaseline = "top";
    var DR = " .:-=+*#%@";
    for (gy = 0; gy < rows; gy++) for (gx = 0; gx < cols; gx++) {
      var q = cells[gy * cols + gx]; if (!q || q.cov < 0.25) continue;
      var v = gy / (rows - 1), keep = v > 0.62 ? 1 - (v - 0.62) / 0.38 * 0.95 : 1, dy = 0;
      if (r() > keep) { if (r() < 0.3) dy = 1 + Math.floor(r() * 4); else continue; }
      var ch, col, al;
      if (q.nav >= 0.4) {
        /* pupils, mouth and the outline: blobs densest, lines a continuous run */
        var solid = navAt(gx - 1, gy) >= 0.4 && navAt(gx + 1, gy) >= 0.4 && navAt(gx, gy - 1) >= 0.4 && navAt(gx, gy + 1) >= 0.4;
        if (Cm.dark) { if (solid) continue; ch = "+"; col = mixRgb(inkC, Cm.fog, 0.55); al = 0.6; }   /* on night fog the dark parts stay dark */
        else { ch = solid ? "@" : "#"; col = inkC; al = 0.95; }
      } else if (q.cream > 0.6) {
        /* eye whites and cream: kept clear (the palest mark at most on dark fog) */
        if (!Cm.dark) continue; ch = "%"; col = inkC; al = 0.9;
      } else if (q.c) {
        var lab = toLab(rgbHex(q.c.map(Math.round))), diff = Math.hypot(lab[0] - fogL[0], (lab[1] - fogL[1]) * 1.6, (lab[2] - fogL[2]) * 1.6);
        var dens = clamp01(diff / 0.42) * Math.min(1, q.cov * 1.4);
        var ci = Math.max(1, Math.min(7, Math.round(dens * 7))); ch = DR[ci];
        /* the frog's own colour, kept saturated, pushed away from the fog's lightness */
        var Lt = Cm.dark ? Math.max(lab[0], fogL[0] + 0.32) : Math.min(lab[0] * 0.72, fogL[0] - 0.36);
        col = labToRgb([Lt, lab[1] * 0.85, lab[2] * 0.85]); al = 0.62 + 0.3 * dens;
      } else continue;
      x.globalAlpha = dy ? al * 0.5 : al * Math.max(0.35, keep);
      x.fillStyle = rgbs(col); x.fillText(ch, gx * cw, (gy + dy) * chh);
    }
    x.globalAlpha = 1; return c;
  }, "mist-glyphs@" + N);
}
function mistSeal(src, D, s, Cm, seedKey) {
  var N = Math.round(D * s), key = "ms|" + src.id + "|" + N + "|" + rgbs(Cm.fog) + rgbs(Cm.ink);
  var img = frogOnlyImage(src); if (!img) return null;
  return sCacheDrag(key, "ms|" + src.id + "|" + N, function () {
    var c = makeCanvas(N, N), x = c.getContext("2d");
    var gh = mistGhost(img, N, N, { fog: Cm.fog, dark: Cm.dark }, null);
    x.globalAlpha = 1; x.drawImage(gh, 0, 0); x.drawImage(gh, 0, 0);
    x.font = (N / 22).toFixed(1) + "px " + FM; x.textBaseline = "middle"; x.textAlign = "center"; x.fillStyle = rgbs(Cm.ink);
    var r = rng("seal" + seedKey), R0 = N * 0.455, n = 54;
    for (var i = 0; i < n; i++) { var t = i / n * Math.PI * 2; x.globalAlpha = 0.45 + r() * 0.4; x.fillText(RAMP[3 + Math.floor(r() * 7)], N / 2 + R0 * Math.cos(t), N / 2 + R0 * Math.sin(t)); }
    x.globalAlpha = 1; return c;
  }, "mist-seal@" + N);
}
function fogLayer(W, H, Cm, seed, which) {
  var key = "fog|" + W + "x" + H + "|" + rgbs(Cm.fog) + rgbs(Cm.fog2) + "|" + seed + "|" + which;
  return sCacheDrag(key, "fog|" + W + "x" + H + "|" + which, function () {
    var w = Math.max(8, Math.round(W / 6)), h = Math.max(8, Math.round(H / 6)), c = makeCanvas(w, h), x = c.getContext("2d"), r = rng("fog" + seed + which);
    if (!which) { x.fillStyle = rgbs(Cm.fog); x.fillRect(0, 0, w, h); }
    var n = which ? 14 : 22;
    for (var i = 0; i < n; i++) {
      var px = r() * w, py = r() * h, rr = (0.18 + r() * 0.35) * Math.max(w, h), col = r() < 0.55 ? Cm.fog2 : (Cm.dark ? mixRgb(Cm.fog, [0, 0, 0], 0.3) : mixRgb(Cm.fog, [255, 255, 255], 0.6));
      var g = x.createRadialGradient(px, py, 0, px, py, rr); g.addColorStop(0, rgba(col, which ? 0.32 : 0.45)); g.addColorStop(1, rgba(col, 0));
      x.fillStyle = g; x.fillRect(0, 0, w, h);
    }
    if (!which) {
      var vg = x.createRadialGradient(w / 2, h * 0.45, Math.min(w, h) * 0.25, w / 2, h / 2, Math.max(w, h) * 0.75);
      vg.addColorStop(0, rgba(Cm.edge, 0)); vg.addColorStop(1, rgba(Cm.edge, 0.75)); x.fillStyle = vg; x.fillRect(0, 0, w, h);
    }
    return c;
  }, "fog");
}
function mistLayer(W, H, Cm, seed, which, fsz) {
  var key = "ml|" + W + "x" + H + "|" + rgbs(Cm.ink) + "|" + seed + "|" + which;
  return sCacheDrag(key, "ml|" + W + "x" + H + "|" + which, function () {
    var c = makeCanvas(W, H), x = c.getContext("2d"), r = rng("mist" + seed + which), n = Math.round(W * H / (fsz * fsz * 26));
    x.font = fsz.toFixed(1) + "px " + FM; x.textBaseline = "top"; x.fillStyle = rgbs(Cm.ink);
    for (var i = 0; i < n; i++) { x.globalAlpha = 0.12 + r() * (which ? 0.25 : 0.35); x.fillText(RAMP[1 + Math.floor(r() * 6)], r() * W, r() * H); }
    return c;
  }, "mist-layer");
}
function veiledWord(ctx, s, Cm, P, word, b) {
  var wt = 200 + Math.round(P.weight / 900 * 100), N = Math.round(b[2] * s), M = Math.round(b[3] * s * 1.15);
  var c = makeCanvas(N, M), x = c.getContext("2d");
  x.setTransform(s, 0, 0, s, 0, 0); x.fillStyle = rgbs(Cm.ink);
  x.font = wt + " 100px " + FD; var chars = Array.from(word), sp0 = 16;
  var nat = trackWidth(x, word, sp0), asc = x.measureText(word).actualBoundingBoxAscent || 72, fs = Math.min(100 * b[2] / nat, 100 * b[3] / asc);
  x.font = wt + " " + fs.toFixed(1) + "px " + FD; trackText(x, word, b[2] / 2, asc * fs / 100, sp0 * fs / 100, "center");
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = "destination-out";
  var g = x.createLinearGradient(0, M * 0.25, 0, M * 0.9); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.82)");
  x.fillStyle = g; x.fillRect(0, 0, N, M);
  var g2 = x.createLinearGradient(N * 0.7, 0, N, 0); g2.addColorStop(0, "rgba(0,0,0,0)"); g2.addColorStop(1, "rgba(0,0,0,.45)"); x.fillStyle = g2; x.fillRect(0, 0, N, M);
  blit(ctx, s, c, b[0], b[1], b[2], b[3] * 1.15, true);
  return b[1] + asc * fs / 100;
}
function mRing(ctx, Cm, P, r) {
  ctx.lineWidth = 1.5; ctx.strokeStyle = rgbs(Cm.soft); ctx.beginPath(); ctx.arc(r[0], r[1], r[2], 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = rgbs(Cm.ink); ctx.textAlign = "center"; fitFont(ctx, String(P.denom), r[2] * 1.3, r[2] * 0.8, "300 ", FD);
  var asc = ctx.measureText("0").actualBoundingBoxAscent || r[2] * 0.5; ctx.fillText(String(P.denom), r[0], r[1] + asc * 0.36);
  ctx.font = "300 12px " + FD; trackText(ctx, "HOPS", r[0], r[1] + r[2] + 18, 4, "center"); ctx.textAlign = "left";
}
function drawMist(ctx, s, st, pal, P, L) {
  var Cm = mColors(pal), G = mLayout(L.fmt), serial = serialFor(st.seed);
  ctx.save(); if (G.round) clipRound(ctx);
  ctx.setTransform(s, 0, 0, s, 0, 0);
  if (L.side === "back") { drawStyleBack(ctx, s, st, pal, P, L, "mist"); ctx.restore(); drawGrainLight(ctx, Cm.dark ? 0.4 : 0.28, false); return; }
  var src = frogSrc(), A = G.area;
  var gfc = src && glyphFrog(src, A[2], G.cols, s, Cm, st.seed); if (gfc) blit(ctx, s, gfc, A[0], A[1], A[2], A[2] * 1.22, true);
  ctx.fillStyle = rgbs(Cm.ink);
  if (G.round) {
    veiledWord(ctx, s, Cm, P, pal.mood.n, G.word);
    ctx.font = "300 18px " + FD; arcText(ctx, "FROGGO MONEY \u00b7 POND NOTE", 450, 450, 396, -Math.PI / 2, 9);
    if (portInfo) { ctx.font = "300 15px " + FD; arcTextBottom(ctx, PORT.caption(portInfo), 450, 450, 396, Math.PI / 2, 5); }
    mRing(ctx, Cm, P, [450, 780, 26]);
    ctx.restore(); drawGrainLight(ctx, Cm.dark ? 0.4 : 0.28, true); stickerFinish(ctx, s); return;
  }
  var hx = G.hx || L.fw / 2;
  ctx.font = "300 22px " + FD; trackText(ctx, "FROGGO MONEY", hx, G.head, 9, "center");
  ctx.font = "300 15px " + FD; ctx.fillStyle = rgbs(Cm.soft); trackText(ctx, "POND NOTE  \u00b7  " + dateStr(), hx, G.sub, 6, "center");
  if (portInfo && G.cap) { ctx.font = "300 15px " + FD; var cp = PORT.caption(portInfo), sp0 = fitTracked(ctx, cp, "300", 15, 600, 6); trackText(ctx, cp, G.capx || L.fw / 2, G.cap, sp0, "center"); }
  veiledWord(ctx, s, Cm, P, pal.mood.n, G.word);
  var cx = G.word[0] + G.word[2] / 2;
  ctx.fillStyle = rgbs(Cm.ink); fitFont(ctx, pal.mood.line, G.word[2] * 0.8, 30, "italic 300 ", FS); ctx.textAlign = "center"; ctx.fillText(pal.mood.line, cx, G.line); ctx.textAlign = "left";
  var nm = namesLine(st);
  if (nm) { ctx.fillStyle = rgbs(Cm.soft); var sp = fitTracked(ctx, nm, "300", 18, G.word[2], 6); trackText(ctx, nm, cx, G.names, sp, "center"); }
  if (G.serial) { ctx.font = "300 14px " + FD; ctx.fillStyle = rgbs(Cm.soft); trackText(ctx, serial, L.fmt === "wide" ? G.word[0] : 100, G.serial, 6, "left"); }
  mRing(ctx, Cm, P, G.ring);
  ctx.restore(); drawGrainLight(ctx, Cm.dark ? 0.4 : 0.28, false);
}
/* per-frame mist: fog under the static layer, glyph mist over it; only drawImage here */
function mistUnder(R, ctx, s, pal, L, t, st) {
  var Cm = mColors(pal), cw = R.c.width, ch = R.c.height;
  var a = fogLayer(cw, ch, Cm, st.seed, 0), b = fogLayer(cw, ch, Cm, st.seed, 1);
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
  ctx.drawImage(a, 0, 0, cw, ch);
  var dx = Math.sin(t * 0.00006) * cw * 0.05, dy = Math.cos(t * 0.00004) * ch * 0.02;
  ctx.globalAlpha = 0.7 + 0.3 * Math.sin(t * 0.0002); ctx.drawImage(b, dx - cw * 0.06, dy - ch * 0.03, cw * 1.12, ch * 1.06); ctx.globalAlpha = 1;
}
function mistOver(R, ctx, s, pal, L, t, st) {
  var Cm = mColors(pal), cw = R.c.width, ch = R.c.height, G = mLayout(L.fmt), fsz = G.area[2] / G.cols / 0.6 * s;
  var m1 = mistLayer(cw, ch, Cm, st.seed, 0, fsz), m2 = mistLayer(cw, ch, Cm, st.seed, 1, fsz * 1.3);
  var y1 = (t * 0.004 * s) % ch, x2 = Math.sin(t * 0.00012) * 14 * s;
  ctx.globalAlpha = 0.75 + 0.25 * Math.sin(t * 0.0005); ctx.drawImage(m1, 0, -y1); ctx.drawImage(m1, 0, ch - y1);
  ctx.globalAlpha = 0.6 + 0.3 * Math.sin(t * 0.00031 + 1); ctx.drawImage(m2, x2, 0);
  ctx.globalAlpha = 1;
}

/* ===== backs, shared by the three styles ===== */
function backGeo(fmt) {
  if (fmt === "wide") return { head: [44, 44, 1712, 100], names: 196, map: [150, 236, 840, 440], seal: [1130, 330, 92], qr: { x: 1290, y: 196, s: 400, capY: 640 }, led: [1060, 700, 680, 46] };
  return { head: [44, 44, 992, 104], names: 206, map: [150, 260, 800, 470], seal: [250, 950, 104], qr: { x: 610, y: 812, s: 340, capY: 1196 }, led: [90, 1120, 440, 52] };
}
function styleBackLayout(L) {
  var g = backGeo(L.fmt);
  L.map = { x: g.map[0], y: g.map[1], w: g.map[2], h: g.map[3] };
  L.qr = g.qr; L.geo = g;
}
function drawStyleBack(ctx, s, st, pal, P, L, style) {
  var g = L.geo, mp = L.map, B = style === "brutalist" ? bColors(pal) : null, Cp = style === "pop" ? popColors(pal) : null, Cm = style === "mist" ? mColors(pal) : null;
  var ink = B ? B.ink : Cp ? Cp.word : Cm.ink, inkS = rgbs(ink), serial = serialFor(st.seed), fw = L.fw;
  ctx.setTransform(s, 0, 0, s, 0, 0);
  // header
  if (B) {
    ctx.lineWidth = 18; ctx.strokeStyle = rgbs(B.black); ctx.strokeRect(24, 24, fw - 48, L.fh - 48);
    bSlab(ctx, B, g.head); ctx.fillStyle = rgbs(B.knock); ctx.font = "900 62px " + FD; trackText(ctx, "FROGGO MONEY", g.head[0] + 24, g.head[1] + 74, 2, "left");
    ctx.font = "900 30px " + FD; trackText(ctx, "POND NOTE \u00b7 CC0 \u00b7 " + serial, g.head[0] + g.head[2] - 24, g.head[1] + 64, 4, "right");
  } else {
    ctx.fillStyle = inkS; ctx.font = (Cm ? "300 " : "800 ") + (Cm ? 22 : 26) + "px " + FD;
    trackText(ctx, "FROGGO MONEY \u00b7 POND NOTE \u00b7 CC0", fw / 2, g.head[1] + 46, Cm ? 9 : 6, "center");
    ctx.font = (Cm ? "300 " : "700 ") + "16px " + FD; trackText(ctx, serial + "  \u00b7  " + dateStr(), fw / 2, g.head[1] + 80, 5, "center");
  }
  var nm = namesLine(st);
  if (nm) { ctx.fillStyle = inkS; var sp = fitTracked(ctx, nm, B ? "900" : Cm ? "300" : "800", B ? 30 : 24, mp.w + 120, 5); trackText(ctx, nm, mp.x + mp.w / 2, g.names, sp, "center"); }
  // map
  var px = mp.x + st.x / 100 * mp.w, py = mp.y + (1 - st.y / 100) * mp.h;
  if (Cp) { ctx.fillStyle = "#ffffff"; ctx.fillRect(mp.x - 16, mp.y - 16, mp.w + 32, mp.h + 32); }
  var lineCol = Cp ? "#111" : inkS;
  ctx.globalAlpha = Cm ? 0.35 : 1;
  ctx.lineWidth = B ? 3 : Cm ? 1 : 2; ctx.strokeStyle = lineCol;
  for (var i = 1; i < 10; i++) { ctx.globalAlpha = Cm ? 0.18 : B ? (i === 5 ? 1 : 0.5) : 0.25; ctx.beginPath(); ctx.moveTo(mp.x + i / 10 * mp.w, mp.y); ctx.lineTo(mp.x + i / 10 * mp.w, mp.y + mp.h); ctx.moveTo(mp.x, mp.y + i / 10 * mp.h); ctx.lineTo(mp.x + mp.w, mp.y + i / 10 * mp.h); ctx.stroke(); }
  ctx.globalAlpha = 1; ctx.lineWidth = B ? 18 : Cm ? 1.5 : 6; ctx.strokeRect(mp.x, mp.y, mp.w, mp.h);
  // crosshair
  ctx.lineWidth = B ? 8 : Cm ? 1 : 4; ctx.strokeStyle = B ? rgbs(B.black) : Cp ? rgbs(Cp.shadow) : rgbs(Cm.soft);
  ctx.beginPath(); ctx.moveTo(mp.x, py); ctx.lineTo(mp.x + mp.w, py); ctx.moveTo(px, mp.y); ctx.lineTo(px, mp.y + mp.h); ctx.stroke();
  // axes
  ctx.fillStyle = inkS; ctx.font = (B ? "900 " : Cm ? "300 " : "800 ") + "18px " + FD;
  trackText(ctx, "COOL", mp.x, mp.y + mp.h + (B ? 40 : 34), 5, "left"); trackText(ctx, "WARM", mp.x + mp.w, mp.y + mp.h + (B ? 40 : 34), 5, "right");
  ctx.save(); ctx.translate(mp.x - (B ? 26 : 22), mp.y + mp.h); ctx.rotate(-Math.PI / 2); trackText(ctx, "QUIET", 0, 0, 5, "left"); trackText(ctx, "LOUD", mp.h, 0, 5, "right"); ctx.restore();
  // moods
  MOODS.forEach(function (m, k) {
    var x = mp.x + m.x / 100 * mp.w, y = mp.y + (1 - m.y / 100) * mp.h, cur = k === pal.idx, right = m.x > 80;
    if (B) { var q = cur ? 30 : 16; ctx.fillStyle = cur ? rgbs(B.accent) : rgbs(B.black); ctx.fillRect(x - q / 2, y - q / 2, q, q); if (cur) { ctx.lineWidth = 6; ctx.strokeStyle = rgbs(B.black); ctx.strokeRect(x - q / 2, y - q / 2, q, q); } }
    else if (Cp) { ctx.fillStyle = cur ? rgbs(Cp.shadow) : rgbs(Cp.ways[k % 4][1]); ctx.beginPath(); ctx.arc(x, y, cur ? 18 : 10, 0, Math.PI * 2); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = "#111"; ctx.stroke(); }
    else { ctx.strokeStyle = inkS; ctx.lineWidth = 1.2; [cur ? 6 : 3, cur ? 13 : 0, cur ? 21 : 0].forEach(function (rr) { if (rr) { ctx.beginPath(); ctx.arc(x, y, rr, 0, Math.PI * 2); ctx.stroke(); } }); }
    ctx.fillStyle = Cp ? "#111" : inkS; ctx.font = (cur ? (Cm ? "500 " : "900 ") : (Cm ? "300 " : B ? "800 " : "700 ")) + (cur ? 20 : 16) + "px " + FD;
    var off = cur ? 30 : 18; trackText(ctx, m.n, right ? x - off : x + off, y + 6, 3, right ? "right" : "left");
  });
  // seal
  var se = g.seal, src = frogSrc();
  if (B) { var S = se[2] * 2; bPortrait(ctx, s, B, [se[0] - se[2], se[1] - se[2], S]); }
  else {
    ctx.save(); ctx.beginPath(); ctx.arc(se[0], se[1], se[2], 0, Math.PI * 2);
    if (Cp) { ctx.fillStyle = rgbs(Cp.ways[0][2]); ctx.fill(); ctx.clip(); if (src) blit(ctx, s, popPanel(src, Math.round(se[2] * 2 * s), Cp.ways[0], 0, s), se[0] - se[2], se[1] - se[2], se[2] * 2, se[2] * 2, false); }
    else { ctx.clip(); var msc = src && mistSeal(src, se[2] * 2, s, Cm, st.seed); if (msc) blit(ctx, s, msc, se[0] - se[2], se[1] - se[2], se[2] * 2, se[2] * 2, true); }
    ctx.restore();
    ctx.lineWidth = Cp ? 6 : 1.2; ctx.strokeStyle = Cp ? "#111" : rgbs(Cm.soft); ctx.beginPath(); ctx.arc(se[0], se[1], se[2], 0, Math.PI * 2); ctx.stroke();
    if (Cm) { ctx.beginPath(); ctx.arc(se[0], se[1], se[2] + 8, 0, Math.PI * 2); ctx.globalAlpha = 0.5; ctx.stroke(); ctx.globalAlpha = 1; }
  }
  // ledger
  var lg = g.led; ctx.fillStyle = inkS;
  if (B) { bSlab(ctx, B, [lg[0], lg[1] - 30, 300, 40]); ctx.fillStyle = rgbs(B.knock); ctx.font = "900 26px " + FD; trackText(ctx, "PASSED ALONG BY", lg[0] + 12, lg[1], 4, "left"); }
  else { ctx.font = (Cm ? "300 " : "800 ") + "18px " + FD; trackText(ctx, "PASSED ALONG BY", lg[0], lg[1], 5, "left"); }
  for (var l = 1; l <= 3; l++) {
    var ly = lg[1] + l * lg[3] + (B ? 6 : 0);
    ctx.fillStyle = inkS; ctx.font = (B ? "900 28px " : Cm ? "300 24px " : "800 26px ") + FD; ctx.fillText(String(l), lg[0], ly);
    if (Cp) { ctx.fillStyle = "#ffffff"; ctx.fillRect(lg[0] + 30, ly - 28, lg[2] - 30, 34); ctx.lineWidth = 3; ctx.strokeStyle = "#111"; ctx.strokeRect(lg[0] + 30, ly - 28, lg[2] - 30, 34); }
    else { ctx.fillStyle = inkS; ctx.fillRect(lg[0] + 30, ly + 2, lg[2] - 30, B ? 8 : 1.2); }
  }
  // QR frame (the panel itself is painted after everything else)
  var qb = L.qr;
  if (B) { ctx.fillStyle = rgbs(B.black); ctx.fillRect(qb.x - 22, qb.y - 22, qb.s + 44, qb.s + 44); bSlab(ctx, B, [qb.x - 22, qb.capY - 34, qb.s + 44, 48]); ctx.fillStyle = rgbs(B.knock); ctx.font = "900 24px " + FD; trackText(ctx, "SCAN TO OPEN THIS NOTE", qb.x + qb.s / 2, qb.capY, 4, "center"); }
  else if (Cp) { ctx.fillStyle = rgbs(Cp.shadow); ctx.fillRect(qb.x - 6, qb.y - 6, qb.s + 24, qb.s + 24); ctx.fillStyle = "#111"; ctx.fillRect(qb.x - 10, qb.y - 10, qb.s + 20, qb.s + 20); ctx.fillStyle = Cp ? rgbs(Cp.word) : inkS; ctx.font = "800 20px " + FD; trackText(ctx, "SCAN TO OPEN THIS NOTE", qb.x + qb.s / 2, qb.capY, 4, "center"); }
  else { ctx.lineWidth = 1.2; ctx.strokeStyle = rgbs(Cm.soft); ctx.strokeRect(qb.x - 12, qb.y - 12, qb.s + 24, qb.s + 24); ctx.fillStyle = inkS; ctx.font = "300 17px " + FD; trackText(ctx, "SCAN TO OPEN THIS NOTE", qb.x + qb.s / 2, qb.capY, 6, "center"); }
  // numeral
  var num = String(P.denom);
  if (B) bNumeral(ctx, B, P, L.fmt === "wide" ? [1038, 452, 130] : [400, 820, 130], 0);
  else if (Cp) popDisc(ctx, Cp, P, L.fmt === "wide" ? [1110, 530, 62] : [520, 860, 64]);
  else mRing(ctx, Cm, P, L.fmt === "wide" ? [1110, 520, 34] : [520, 890, 34]);
}

/* ===== ATASCII: the note as an 8-bit home computer text screen ===== */
/* The 8x8 letters below were drawn for this page (not copied from any ROM); the block
   graphics are plain geometry. Everything sits on a hard character grid at a whole-number
   pixel scale, in two tones of one hue. */
var AT_FONT = {"A":"183c66667e666600","B":"7c66667c66667c00","C":"3c66606060663c00","D":"786c6666666c7800","E":"7e60607c60607e00","F":"7e60607c60606000","G":"3c66606e66663e00","H":"6666667e66666600","I":"3c18181818183c00","J":"0e06060606663c00","K":"666c7870786c6600","L":"6060606060607e00","M":"63777f6b63636300","N":"66767e7e6e666600","O":"3c66666666663c00","P":"7c66667c60606000","Q":"3c6666666e3c0600","R":"7c66667c786c6600","S":"3c66603c06663c00","T":"7e18181818181800","U":"6666666666663c00","V":"66666666663c1800","W":"6363636b7f776300","X":"66663c183c666600","Y":"6666663c18181800","Z":"7e060c1830607e00","0":"3c666e7e76663c00","1":"1838181818187e00","2":"3c66060c18307e00","3":"7e0c180c06663c00","4":"0c1c3c6c7e0c0c00","5":"7e607c0606663c00","6":"3c60607c66663c00","7":"7e060c1830303000","8":"3c66663c66663c00","9":"3c66663e060c3800"," ":"0000000000000000",".":"0000000000181800",",":"0000000000181830","'":"1818300000000000","-":"0000007e00000000",":":"0018180018180000","\u00b7":"0000001818000000","/":"060c0c1830306000","?":"3c66060c18001800","!":"1818181818001800","#":"24247e247e242400","\"":"6666660000000000","(":"0c18303030180c00",")":"30180c0c0c183000","[":"3c30303030303c00","]":"3c0c0c0c0c0c3c00","=":"00007e007e000000","+":"0018187e18180000","&":"386c38766c663b00"};
var AT_ROWS = { note: 50, wide: 20, square: 40, tall: 71, sticker: 40 };
var atGlyphs = null, atCands = null;
function atInit() {
  if (atGlyphs) return;
  atGlyphs = {};
  Object.keys(AT_FONT).forEach(function (k) {
    var h = AT_FONT[k], b = new Uint8Array(64);
    for (var y = 0; y < 8; y++) { var v = parseInt(h.substr(y * 2, 2), 16); for (var x = 0; x < 8; x++) b[y * 8 + x] = (v >> (7 - x)) & 1; }
    atGlyphs[k] = b;
  });
  var L = function (v) { return v === 3 || v === 4; };
  var shapes = {
    full: function () { return 1; }, lh: function (x) { return x < 4; }, bh: function (x, y) { return y >= 4; },
    q1: function (x, y) { return x < 4 && y < 4; }, q2: function (x, y) { return x >= 4 && y < 4; },
    q3: function (x, y) { return x < 4 && y >= 4; }, q4: function (x, y) { return x >= 4 && y >= 4; },
    tl: function (x, y) { return y >= x; }, tr: function (x, y) { return y >= 7 - x; },
    d1: function (x, y) { return Math.abs(x - y) <= 1; }, d2: function (x, y) { return Math.abs(x - (7 - y)) <= 1; },
    ball: function (x, y) { return (x - 3.5) * (x - 3.5) + (y - 3.5) * (y - 3.5) <= 10; },
    hl: function (x, y) { return L(y); }, vl: function (x) { return L(x); },
    ctl: function (x, y) { return (L(y) && x >= 3) || (L(x) && y >= 3); }, ctr: function (x, y) { return (L(y) && x <= 4) || (L(x) && y >= 3); },
    cbl: function (x, y) { return (L(y) && x >= 3) || (L(x) && y <= 4); }, cbr: function (x, y) { return (L(y) && x <= 4) || (L(x) && y <= 4); }
  };
  Object.keys(shapes).forEach(function (k) { var b = new Uint8Array(64); for (var y = 0; y < 8; y++) for (var x = 0; x < 8; x++) b[y * 8 + x] = shapes[k](x, y) ? 1 : 0; atGlyphs["B:" + k] = b; });
  /* the mosaic palette: space and the block shapes, each in normal and inverse video */
  atCands = []; var seen = {};
  [" ", "B:lh", "B:bh", "B:q1", "B:q2", "B:q3", "B:q4", "B:tl", "B:tr", "B:d1", "B:d2", "B:ball", "B:hl", "B:vl"].forEach(function (k) {
    [0, 1].forEach(function (inv) {
      var b = atGlyphs[k], m = "";
      for (var i = 0; i < 64; i++) m += b[i] ^ inv;
      if (seen[m]) return; seen[m] = 1; atCands.push({ k: k, inv: inv, bits: b });
    });
  });
}
function atChar(c) {
  c = String(c).toUpperCase();
  if (AT_FONT[c]) return c;
  var d = c.normalize ? c.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : c;
  return AT_FONT[d] ? d : "?";
}
/* Atari-style palette: 16 hues x 8 luminances from a small YIQ model */
function atRGB(h, l) {
  var Y = 0.05 + l * 0.13, I = 0, Q = 0;
  if (h > 0) { var a = ((h - 1) / 15) * Math.PI * 2 - 58 * Math.PI / 180, sat = 0.13 + 0.03 * Math.min(l, 7 - l); I = sat * Math.cos(a); Q = sat * Math.sin(a); }
  return [Y + 0.956 * I + 0.621 * Q, Y - 0.272 * I - 0.647 * Q, Y - 1.106 * I + 1.703 * Q].map(function (v) { return Math.max(0, Math.min(255, Math.round(v * 255))); });
}
function atColors(p, st) {
  var c = strongest(p), r = c[0] / 255, g = c[1] / 255, b = c[2] / 255;
  var I = 0.596 * r - 0.274 * g - 0.322 * b, Q = 0.211 * r - 0.523 * g + 0.312 * b, hue = 0;
  if (Math.hypot(I, Q) > 0.04) { var a = Math.atan2(Q, I) + 58 * Math.PI / 180; hue = 1 + ((Math.round(a / (Math.PI * 2) * 15) % 15) + 15) % 15; }
  var y = st.y, bgL, fgL, rev = false;
  if (p.dark) { bgL = 1; fgL = y > 60 ? 7 : 6; }
  else if (y < 30) { bgL = 6; fgL = 1; rev = true; }
  else if (y > 70) { bgL = 1; fgL = 7; }
  else { bgL = 2; fgL = 6; }
  var bg = atRGB(hue, bgL), fg = atRGB(hue, fgL), t = 0;
  while (contrast(bg, fg) < 4.5 && t++ < 3) { if (rev) { bgL = Math.min(7, bgL + 1); fgL = Math.max(0, fgL - 1); } else { bgL = Math.max(0, bgL - 1); fgL = Math.min(7, fgL + 1); } bg = atRGB(hue, bgL); fg = atRGB(hue, fgL); }
  return { hue: hue, bgL: bgL, fgL: fgL, bg: bg, fg: fg, border: atRGB(hue, rev ? Math.max(0, bgL - 2) : Math.max(0, bgL - 1)) };
}
var atGeoCache = {};
function atGeo(cw, ch, fmt) {
  var key = cw + "x" + ch + fmt; if (atGeoCache[key]) return atGeoCache[key];
  var cols = 40, rows = AT_ROWS[fmt], k = Math.max(1, Math.floor(Math.min(cw * 0.94 / (cols * 8), ch * 0.94 / (rows * 8))));
  var g = { cols: cols, rows: rows, k: k, ox: Math.floor((cw - cols * 8 * k) / 2), oy: Math.floor((ch - rows * 8 * k) / 2) };
  atGeoCache[key] = g; return g;
}
/* a text screen buffer */
function AtScreen(cols, rows) { this.c = cols; this.r = rows; this.g = []; this.inv = new Uint8Array(cols * rows); this.big = []; for (var i = 0; i < cols * rows; i++) this.g.push(" "); }
AtScreen.prototype.put = function (x, y, str, inv) {
  if (y < 0 || y >= this.r) return;
  var ch = Array.from(String(str));
  for (var i = 0; i < ch.length; i++) { var xx = x + i; if (xx < 0 || xx >= this.c) continue; this.g[y * this.c + xx] = atChar(ch[i]); this.inv[y * this.c + xx] = inv ? 1 : 0; }
};
AtScreen.prototype.cell = function (x, y, key, inv) { if (x < 0 || y < 0 || x >= this.c || y >= this.r) return; this.g[y * this.c + x] = key; this.inv[y * this.c + x] = inv ? 1 : 0; };
AtScreen.prototype.center = function (y, str, inv, x0, w) { x0 = x0 || 0; w = w || this.c; var n = Array.from(str).length; this.put(x0 + Math.floor((w - n) / 2), y, str, inv); };
AtScreen.prototype.right = function (xr, y, str, inv) { this.put(xr - Array.from(str).length + 1, y, str, inv); };
AtScreen.prototype.bar = function (y, inv) { for (var x = 0; x < this.c; x++) this.cell(x, y, " ", inv); };
AtScreen.prototype.bigText = function (x, y, str, k) { var self = this; Array.from(str).forEach(function (c, i) { self.big.push({ x: x + i * k, y: y, ch: atChar(c), k: k }); }); };
AtScreen.prototype.render = function (bg, fg) {
  atInit();
  var W = this.c * 8, H = this.r * 8, cv = makeCanvas(W, H), x = cv.getContext("2d"), id = x.createImageData(W, H), d = id.data, self = this;
  function px(X, Y, on) { var o = (Y * W + X) * 4, c = on ? fg : bg; d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255; }
  for (var cy = 0; cy < this.r; cy++) for (var cx = 0; cx < this.c; cx++) {
    var b = atGlyphs[this.g[cy * this.c + cx]] || atGlyphs["?"], inv = this.inv[cy * this.c + cx];
    for (var yy = 0; yy < 8; yy++) for (var xx = 0; xx < 8; xx++) px(cx * 8 + xx, cy * 8 + yy, b[yy * 8 + xx] ^ inv);
  }
  this.big.forEach(function (q) {
    var b = atGlyphs[q.ch] || atGlyphs["?"];
    for (var yy = 0; yy < 8; yy++) for (var xx = 0; xx < 8; xx++) if (b[yy * 8 + xx])
      for (var a = 0; a < q.k; a++) for (var c = 0; c < q.k; c++) { var X = q.x * 8 + xx * q.k + c, Y = q.y * 8 + yy * q.k + a; if (X < W && Y < H) px(X, Y, 1); }
  });
  x.putImageData(id, 0, 0); return cv;
};
/* frog mosaic: 1-bit sample (outlines and dark details on), best block character per cell */
function atMosaic(n) {
  var src = frogSrc(); if (!src) return null;
  var img = frogOnlyImage(src); if (!img) return null;
  return sCache("atm|" + src.id + "|" + n, function () {
    atInit();
    var W = n * 8, c = makeCanvas(W, W), x = c.getContext("2d");
    x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high"; x.drawImage(img, 0, 0, W, W);
    var d = x.getImageData(0, 0, W, W).data, bit = new Uint8Array(W * W), i;
    for (i = 0; i < W * W; i++) { var o = i * 4; bit[i] = d[o + 3] > 110 && (isNavy(d, o) || lumAt(d, o) < 0.24) ? 1 : 0; }
    if (n < 24) { /* small mosaics: thicken the lines one pixel so they survive the 8x8 cells */
      var t = bit.slice();
      for (var yy = 1; yy < W - 1; yy++) for (var xx = 1; xx < W - 1; xx++) if (t[yy * W + xx]) { bit[yy * W + xx + 1] = 1; bit[(yy + 1) * W + xx] = 1; }
    }
    var out = [];
    for (var cy = 0; cy < n; cy++) for (var cx = 0; cx < n; cx++) {
      var best = null, be = 99;
      for (var k = 0; k < atCands.length; k++) {
        var cd = atCands[k], e = 0;
        for (var p = 0; p < 64 && e < be; p++) if ((cd.bits[p] ^ cd.inv) !== bit[(cy * 8 + (p >> 3)) * W + cx * 8 + (p & 7)]) e++;
        if (e < be) { be = e; best = cd; }
      }
      out.push(best);
    }
    return out;
  }, "atascii-mosaic@" + n);
}
function atPortrait(sc, x0, y0, n) {
  var m = atMosaic(n);
  if (!m) { if (!frogSrc() && imgFailed) sc.center(y0 + Math.floor(n / 2), "ERROR- 170", false, x0, n); return; }
  for (var i = 0; i < m.length; i++) if (m[i].k !== " " || m[i].inv) sc.cell(x0 + (i % n), y0 + Math.floor(i / n), m[i].k, m[i].inv);
}
function atWrap(str, w) {
  var words = String(str).split(" "), lines = [], cur = "";
  words.forEach(function (wd) {
    while (wd.length > w) { if (cur) { lines.push(cur); cur = ""; } lines.push(wd.slice(0, w)); wd = wd.slice(w); }
    if (!cur) cur = wd; else if ((cur + " " + wd).length <= w) cur += " " + wd; else { lines.push(cur); cur = wd; }
  });
  if (cur || !lines.length) lines.push(cur);
  return lines;
}
/* the bottom block, as a list of items that can be dropped by priority when space is short */
function atItems(st, pal, P, w, opt) {
  var line = pal.mood.line.toUpperCase(), it = [], fr = st.forName.trim(), fm = st.fromName.trim();
  var cap = portInfo ? (portInfo.name + " \u00b7 " + portInfo.scene).toUpperCase() : "";
  if (cap && !opt.noCaption) { if (cap.length <= w) it.push({ rows: [cap], pri: 1, center: true }); else { it.push({ rows: [portInfo.name.toUpperCase()], pri: 1, center: true }); it.push({ rows: [portInfo.scene.toUpperCase()], pri: 2, center: true }); } }
  it.push({ gap: 1, pri: 5 });
  it.push({ word: true, pri: 0 });
  it.push({ gap: 1, pri: 5 });
  it.push({ rows: [P.denom + (+P.denom === 1 ? " HOP" : " HOPS")], pri: 0 });
  if (fr) it.push({ rows: atWrap("FOR: " + fr.toUpperCase(), w), pri: 0 });
  if (fm) it.push({ rows: atWrap("FROM: " + fm.toUpperCase(), w), pri: 0 });
  it.push({ gap: 1, pri: 6 });
  it.push({ rows: ["10 REM POND NOTE"], pri: 4 });
  it.push({ rows: atWrap('20 PRINT "' + line + '"', w), pri: 0 });
  it.push({ rows: ["RUN"], pri: 3 });
  it.push({ rows: atWrap(line, w), pri: 0 });
  it.push({ rows: ["READY"], pri: 0 });
  it.push({ cursor: true, pri: 0 });
  return it;
}
function atItemRows(q, wk) { return q.gap ? q.gap : q.word ? wk : q.cursor ? 1 : q.rows.length; }
function atFit(items, budget, wk) {
  var tot = function () { return items.reduce(function (a, q) { return a + atItemRows(q, wk); }, 0); };
  while (tot() > budget) { var idx = -1, hp = 0; items.forEach(function (q, i) { if (q.pri >= hp && q.pri > 0) { hp = q.pri; idx = i; } }); if (idx < 0) break; items.splice(idx, 1); }
  return items;
}
function atWordK(word, w, maxK) { for (var k = maxK; k >= 1; k--) if (Array.from(word).length * k <= w) return k; return 1; }
function atLayItems(sc, items, x0, y0, w, word, wk, center) {
  var y = y0, cur = null;
  items.forEach(function (q) {
    if (q.gap) { y += q.gap; return; }
    if (q.word) { var n = Array.from(word).length * wk; sc.bigText(x0 + Math.floor((w - n) / 2), y, word, wk); y += wk; return; }
    if (q.cursor) { sc.cell(x0, y, " ", true); cur = [x0, y]; y += 1; return; }
    q.rows.forEach(function (r) { if (q.center && center) sc.center(y, r, false, x0, w); else sc.put(x0, y, r); y++; });
  });
  return y;
}
function atHeader(sc, y, right) { sc.bar(y, true); sc.put(1, y, "FROGGO MONEY", true); sc.right(sc.c - 2, y, right || "POND NOTE", true); }
function atFront(st, pal, P, fmt) {
  var rows = AT_ROWS[fmt], sc = new AtScreen(40, rows), word = pal.mood.n, serial = serialFor(st.seed), date = dateStr();
  if (fmt === "wide") {
    atHeader(sc, 0); sc.put(1, 1, serial); sc.right(38, 1, date);
    atPortrait(sc, 0, 2, 18);
    var wk = atWordK(word, 21, 3), items = atFit(atItems(st, pal, P, 21, {}), 18, wk);
    atLayItems(sc, items, 19, 2, 21, word, wk, false);
    return sc;
  }
  if (fmt === "sticker") {
    sc.bar(1, true); sc.center(1, "FROGGO MONEY", true);
    atPortrait(sc, 7, 3, 26);
    if (portInfo) { var cp = (portInfo.name + " \u00b7 " + portInfo.scene).toUpperCase(); sc.center(29, cp.length <= 34 ? cp : portInfo.name.toUpperCase()); }
    var k2 = atWordK(word, 30, 4); sc.bigText(Math.floor((40 - Array.from(word).length * k2) / 2), 31, word, k2);
    sc.center(31 + k2 + 1, P.denom + (+P.denom === 1 ? " HOP" : " HOPS")); sc.put(15, 31 + k2 + 3, "READY"); sc.cell(15, 31 + k2 + 4, " ", true);
    return sc;
  }
  var top = fmt === "tall" ? 6 : 0, end = fmt === "tall" ? 62 : fmt === "note" ? 48 : 38;
  var minP = { note: 26, square: 22, tall: 30 }[fmt], maxP = { note: 30, square: 24, tall: 34 }[fmt];
  atHeader(sc, top); sc.put(1, top + 1, serial); sc.right(38, top + 1, date);
  var wk2 = atWordK(word, 36, 4), budget = end - (top + 3) - minP;
  var its = atFit(atItems(st, pal, P, 38, {}), budget, wk2);
  var h = its.reduce(function (a, q) { return a + atItemRows(q, wk2); }, 0), yb = end - h + 1;
  var n = Math.max(minP, Math.min(maxP, yb - 1 - (top + 3)));
  var py = top + 3 + Math.max(0, Math.floor((yb - 1 - (top + 3) - n) / 2));
  atPortrait(sc, Math.floor((40 - n) / 2), py, n);
  atLayItems(sc, its, 1, yb, 38, word, wk2, true);
  if (fmt === "tall") { for (var x = 0; x < 40; x++) { sc.cell(x, 2, x % 2 ? "B:tr" : "B:tl", false); sc.cell(x, 67, x % 2 ? "B:tr" : "B:tl", false); } }
  return sc;
}
function atMap(sc, st, pal, x0, y0, w, h, labels) {
  /* frame */
  sc.cell(x0, y0, "B:ctl"); sc.cell(x0 + w - 1, y0, "B:ctr"); sc.cell(x0, y0 + h - 1, "B:cbl"); sc.cell(x0 + w - 1, y0 + h - 1, "B:cbr");
  for (var x = x0 + 1; x < x0 + w - 1; x++) { sc.cell(x, y0, "B:hl"); sc.cell(x, y0 + h - 1, "B:hl"); }
  for (var y = y0 + 1; y < y0 + h - 1; y++) { sc.cell(x0, y, "B:vl"); sc.cell(x0 + w - 1, y, "B:vl"); }
  var iw = w - 2, ih = h - 2, used = {};
  for (y = 0; y < ih; y += 3) for (x = 0; x < iw; x += 6) sc.cell(x0 + 1 + x, y0 + 1 + y, "\u00b7");
  function pos(mx, my) { return [x0 + 1 + Math.round(mx / 100 * (iw - 1)), y0 + 1 + Math.round((1 - my / 100) * (ih - 1))]; }
  var me = pos(st.x, st.y);
  MOODS.forEach(function (m) { var q = pos(m.x, m.y); sc.cell(q[0], q[1], "B:ball"); used[q[0] + "," + q[1]] = 1; });
  used[me[0] + "," + me[1]] = 1;
  MOODS.forEach(function (m, i) {
    var q = pos(m.x, m.y), cur = i === pal.idx;
    if (!labels && !cur) return;
    var nm = m.n, L = nm.length, tries = [[q[0] + 1, q[1]], [q[0] - L, q[1]], [q[0] + 1, q[1] - 1], [q[0] - L, q[1] + 1], [q[0] + 1, q[1] + 1]];
    for (var t = 0; t < tries.length; t++) {
      var tx = tries[t][0], ty = tries[t][1], ok = tx > x0 && tx + L - 1 < x0 + w - 1 && ty > y0 && ty < y0 + h - 1;
      for (var j = 0; ok && j < L; j++) if (used[(tx + j) + "," + ty]) ok = false;
      if (!ok) continue;
      sc.put(tx, ty, nm, cur); for (j = 0; j < L; j++) used[(tx + j) + "," + ty] = 1; break;
    }
  });
  sc.cell(me[0], me[1], " ", true);
}
function atBox(sc, x0, y0, w, h) {
  sc.cell(x0, y0, "B:ctl"); sc.cell(x0 + w - 1, y0, "B:ctr"); sc.cell(x0, y0 + h - 1, "B:cbl"); sc.cell(x0 + w - 1, y0 + h - 1, "B:cbr");
  for (var x = x0 + 1; x < x0 + w - 1; x++) { sc.cell(x, y0, "B:hl"); sc.cell(x, y0 + h - 1, "B:hl"); }
  for (var y = y0 + 1; y < y0 + h - 1; y++) { sc.cell(x0, y, "B:vl"); sc.cell(x0 + w - 1, y, "B:vl"); }
}
var AT_QR = { note: { c: 21, r: 26, n: 18 }, wide: { c: 26, r: 2, n: 14 } };
function atBack(st, pal, P, fmt) {
  var sc = new AtScreen(40, AT_ROWS[fmt]), fr = st.forName.trim(), fm = st.fromName.trim(), serial = serialFor(st.seed), date = dateStr();
  atHeader(sc, 0, "POND NOTE \u00b7 CC0"); sc.put(1, 1, serial); sc.right(38, 1, date);
  if (fmt === "note") {
    if (fr) sc.put(1, 2, ("FOR: " + fr).toUpperCase()); if (fm) sc.put(1, 3, ("FROM: " + fm).toUpperCase());
    sc.put(1, 4, "LOUD"); atMap(sc, st, pal, 1, 5, 38, 18, true); sc.put(1, 23, "QUIET"); sc.put(1, 24, "COOL"); sc.right(38, 24, "WARM");
    atBox(sc, 1, 26, 16, 16); atPortrait(sc, 2, 27, 14);
    sc.put(1, 42, P.denom + (+P.denom === 1 ? " HOP" : " HOPS")); sc.put(1, 43, "PASSED ALONG BY");
    [45, 47, 49].forEach(function (y, i) { sc.put(1, y, String(i + 1)); for (var x = 3; x <= 16; x++) sc.cell(x, y, "B:hl"); });
    sc.right(38, 44, "SCAN TO OPEN THIS NOTE");
  } else {
    sc.center(1, P.denom + (+P.denom === 1 ? " HOP" : " HOPS"));
    sc.put(0, 2, "LOUD"); atMap(sc, st, pal, 0, 3, 16, 12, false); sc.put(0, 15, "QUIET"); sc.put(0, 16, "COOL"); sc.right(15, 16, "WARM");
    atBox(sc, 16, 3, 10, 10); atPortrait(sc, 17, 4, 8);
    sc.put(26, 16, "SCAN TO OPEN"); sc.put(26, 17, "THIS NOTE");
    if (fr) sc.put(0, 17, ("FOR: " + fr).toUpperCase().slice(0, 25)); if (fm) sc.put(0, 18, ("FROM: " + fm).toUpperCase().slice(0, 25));
    sc.put(0, 19, "PASSED ALONG BY"); [0, 1, 2].forEach(function (i) { var x = 17 + i * 8; sc.put(x, 19, String(i + 1)); for (var j = 2; j <= 6; j++) sc.cell(x + j, 19, "B:hl"); });
  }
  return sc;
}
function drawAtascii(ctx, s, st, pal, P, L) {
  var cw = ctx.canvas.width, ch = ctx.canvas.height, g = atGeo(cw, ch, L.fmt), C = atColors(pal, st);
  var sc = sCache("ats|" + [L.fmt, L.side, st.x, st.y, st.forName, st.fromName, st.seed, portKey(), fontsGen, dateStr()].join("|"), function () {
    return (L.side === "back" ? atBack : atFront)(st, pal, P, L.fmt).render(C.bg, C.fg);
  }, "atascii-screen");
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (L.round) { ctx.beginPath(); ctx.arc(cw / 2, ch / 2, cw * 446 / 900, 0, Math.PI * 2); ctx.clip(); }
  ctx.fillStyle = rgbs(C.border); ctx.fillRect(0, 0, cw, ch);
  ctx.imageSmoothingEnabled = false; ctx.drawImage(sc, g.ox, g.oy, g.cols * 8 * g.k, g.rows * 8 * g.k);
  ctx.restore();
  if (L.round) stickerFinish(ctx, s);
}
function atBlank(R, L, pal, st) {
  var cw = R.c.width, ch = R.c.height, g = atGeo(cw, ch, L.fmt), C = atColors(pal, st), key = cw + "x" + ch + L.fmt + rgbs(C.bg) + rgbs(C.border) + L.round;
  if (R.atBlankKey !== key) {
    var c = makeCanvas(cw, ch), x = c.getContext("2d");
    if (L.round) { x.beginPath(); x.arc(cw / 2, ch / 2, cw * 446 / 900, 0, Math.PI * 2); x.clip(); }
    x.fillStyle = rgbs(C.border); x.fillRect(0, 0, cw, ch); x.fillStyle = rgbs(C.bg); x.fillRect(g.ox, g.oy, g.cols * 8 * g.k, g.rows * 8 * g.k);
    if (L.round) { x.setTransform(1, 0, 0, 1, 0, 0); stickerFinish(x, cw / 900); }
    R.atBlankC = c; R.atBlankKey = key;
  }
  return { g: g, C: C };
}
/* the break movie: reveal the finished screen through a moving clip, cursor leading */
function atReveal(R, ctx, L, now) {
  var rv = R.reveal; if (!rv) return -1;
  var q = (now - rv.t0) / 1200; if (q >= 1) { R.reveal = null; return -1; }
  var g = rv.g, n = Math.floor(q * g.cols * g.rows), row = Math.floor(n / g.cols), col = n % g.cols, c8 = 8 * g.k;
  ctx.drawImage(R.atBlankC, 0, 0);
  ctx.save(); ctx.beginPath();
  if (row > 0) ctx.rect(g.ox, g.oy, g.cols * c8, row * c8);
  if (col > 0) ctx.rect(g.ox, g.oy + row * c8, col * c8, c8);
  ctx.clip(); ctx.drawImage(R.stat, 0, 0); ctx.restore();
  ctx.fillStyle = rgbs(rv.fg); ctx.fillRect(g.ox + col * c8, g.oy + row * c8, c8, c8);
  return row;
}
function atQrBox(R, L, s, revealRow) {
  var g = atGeo(R.c.width, R.c.height, L.fmt), q = AT_QR[L.fmt]; if (!q) return null;
  if (revealRow >= 0 && revealRow < q.r + q.n) return null;   /* not yet printed: absent, never half drawn */
  var c8 = 8 * g.k;
  return { x: (g.ox + q.c * c8) / s, y: (g.oy + q.r * c8) / s, s: (q.n * c8) / s + 1e-6 };
}
function atMapRect(L) {
  var g = atGeo(L.fw, L.fh, L.fmt), c8 = 8 * g.k, m = L.fmt === "wide" ? [1, 4, 14, 10] : [2, 6, 36, 16];
  return { x: g.ox + m[0] * c8, y: g.oy + m[1] * c8, w: m[2] * c8, h: m[3] * c8 };
}
var lastDragEnd = 0;
function atRevealOK() { return !reduced && !dragging && performance.now() - lastDragEnd > 700; }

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
  if (state.style && STYLES.indexOf(state.style) >= 0) { L.style = state.style; L.ros = null; if (side === "back") { styleBackLayout(L); if (L.style === "atascii") L.map = atMapRect(L); } }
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
  if (L.style) { (L.style === "atascii" ? drawAtascii : L.style === "brutalist" ? drawBrutalist : L.style === "pop" ? drawPop : drawMist)(ctx, s, st, pal, P, L); return; }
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
  var key = [c.width, c.height, L.fmt, L.side, st.x, st.y, st.forName, st.fromName, st.seed, portKey(), fontsGen, L.side === "back" ? frontLink() : "", L.style || ""].join("|");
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
    if (L.style === "atascii" && this.live && !this.reveal && atRevealOK()) { var ab = atBlank(this, L, pal, st); this.reveal = { t0: performance.now(), g: ab.g, fg: ab.C.fg }; }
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
  if (L.style) {
    if (L.style === "mist") mistUnder(this, ctx, s, pal, L, t, st);
    var atRow = -1;
    if (L.style === "atascii" && this.reveal) { atBlank(this, L, pal, st); atRow = atReveal(this, ctx, L, performance.now()); }
    if (atRow < 0) ctx.drawImage(this.stat, 0, 0);
    if (L.style === "mist") mistOver(this, ctx, s, pal, L, t, st);
  } else {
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
  }
  if (L.side === "back" && L.qr) { var qbx = L.style === "atascii" ? atQrBox(this, L, s, atRow) : L.qr; this.qr = qbx ? paintQR(ctx, s, qbx, frontLink()) : null; }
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
var R = new Renderer(canvas); R.live = true;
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
    var flat = (side() === "back" || state.style === "atascii") && !flipAnim;   /* the back sits flat so the QR stays on the pixel grid */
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
var styleBtns = [], styleRow = document.getElementById("styles");
if (styleRow && STYLES.length) [""].concat(STYLES).forEach(function (k) {
  var b = document.createElement("button"); b.type = "button"; b.className = "seg"; b.textContent = k ? STYLE_NAMES[k] : "Classic";
  b.setAttribute("aria-pressed", "false"); b.dataset.style = k;
  b.addEventListener("click", function () { if (state.style !== k) { state.style = k; changed(); } });
  styleRow.appendChild(b); styleBtns.push(b);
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
function lookWords() { return state.style ? ", in the " + STYLE_NAMES[state.style] + " style" : state.look ? ", in the " + LOOK_NAMES[state.look] + " look" : ""; }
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
  styleBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.style === state.style ? "true" : "false"); });
  if (lookRow && LOOKS.length) lookRow.hidden = !!state.style;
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
  if (dragging) { dragging = false; lastDragEnd = performance.now(); state.x = Math.round(state.x); state.y = Math.round(state.y); hintEl.textContent = ""; try { localStorage.setItem("mm-hint", "1"); } catch (x) {} changed(); }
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
function fileName(ext) { return TH.fileStem + "-" + pal.mood.n.toLowerCase() + (state.style ? "-" + state.style : state.look ? "-" + state.look : "") + (state.fmt !== "note" ? "-" + state.fmt : "") + (side() === "back" ? "-back" : "") + "." + (ext || "png"); }
/* The share sheet has to open straight from the tap (Safari drops it after an async gap),
   so a small image of what is showing is made ahead of time, a moment after each change.
   Stickers go as PNG so the transparent corners survive. */
var shareFile = null, shareKey = "", shareT = 0, bootDone = false;
function stateKey() { return Math.round(state.x) + "," + Math.round(state.y) + "|" + state.forName.trim() + "|" + state.fromName.trim() + "|" + state.seed + "|" + state.fmt + "|" + side() + "|" + state.look + "|" + state.style + "|" + fontsGen + "|" + portKey(); }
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
  if (state.look && !state.style) h += "&k=" + state.look;
  if (state.style) h += "&y=" + state.style;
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
window.__moodReveal = function () { return R.reveal ? 1 : 0; };
window.__moodStyles = function () { return { computes: styleStats.computes, ms: styleStats.ms }; };
window.__moodLooks = function () { return { computes: lookStats.computes, ms: lookStats.ms, pending: lookPending }; };
Promise.all([fontsP, dataP]).then(function () { fontsGen++; bootDone = true; changed(false); writeHash(); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fontsGen++; dirty = true; kick(); });
window.__moodReady = Promise.all([fontsP, dataP]);
}
window.MoodPress = { start: start };
})();

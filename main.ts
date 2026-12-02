import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const V={e:'#VALUE!'},A={e:'#N/A'},R={e:'#REF!'},U={e:'#NUM!'},D={e:'#DIV/0!'},M={e:'#NAME?'},G={e:'#CIRC!'},ER=v=>v&&v.e,FIN=x=>isFinite(x)?x:U,FL=Math.floor,EP=-2209161600000;
const TK=/\s*(?:(\d+\.?\d*)|("[^"]*")|([A-Z$]+\d+(?::[A-Z$]+\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|.))/gy;
const cv=s=>[s.charCodeAt(0)&31,+s.slice(1)];
let NM;
function parse(s){NM=[];const t=[...s.matchAll(TK)];let i=0;const op=v=>t[i]&&t[i][5]===v,LV='=<><><=>=|&|+-|*/|^'.split('|'),lv=d=>{const nx=()=>d===4?pc():lv(d+1);let a=nx();while(t[i]&&LV[d].includes(t[i][5]))a=[7,t[i++][5],a,nx()];return a},pr=()=>{const x=t[i++];if(x[1]||x[2])return[0,x[1]?+x[1]:x[2].slice(1,-1)];if(x[3]){const y=x[3].replaceAll('$','').split(':'),a=cv(y[0]),b=cv(y[1]||y[0]),n=y[1]?[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:[1,a[0],a[1]];if(y[1])for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)NM.push(r*32+c);else NM.push(a[1]*32+a[0]);return n}if(x[4]){const w=x[4].toUpperCase();if(op('(')){i++;const B=[];for(;!op(')');B.push(lv(0)))B.length&&i++;i++;return[4,w,B]}return w==='TRUE'||w==='FALSE'?[0,w==='TRUE']:[3,w]}const e=lv(0);i++;return e},un=()=>op('-')||op('+')?[5,t[i++][5],un()]:pr(),pc=()=>{let a=un();for(;op('%');i++)a=[6,a];return a};return lv(0)}
function wb(t){
 const C=[],fs=[],cy=new Set();
 for(const l of t.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),x={ref:f,c:f.charCodeAt(0)&31,r:+f.slice(1)};if(s[0]==='='){x.a=parse(s.slice(1));x.nm=NM;x.f=1;fs.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;C[x.r*32+x.c]=x}
 for(const f of fs){const s=new Set([f]),q=[f];while(q.length){const v=q.pop();for(const n of v.nm){const g=C[n];if(g?.f){if(g===f)cy.add(f);else if(!s.has(g))s.add(g),q.push(g)}}}}
 const get=(c,r)=>{const x=C[r*32+c];if(!x||!x.f)return x?x.v:null;if(cy.has(x))return G;if(!('v'in x)){if((x.v=ev(x.a))===null)x.v=0}return x.v};
 const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
 const num=v=>{if(typeof v==='boolean')return+v;if(typeof v!=='string')return v==null?0:v;const m=NT.exec(v);return m===null?V:+m[1]/(m[2]?100:1)};
 const txt=v=>typeof v==='string'?v:v===null?'':ER(v)?v:v===true?'TRUE':v===false?'FALSE':v===0?'0':''+ +v.toPrecision(15);
 const bln=v=>{if(typeof v==='string'){const u=v.toUpperCase();return u==='TRUE'||u==='FALSE'?u==='TRUE':V}return ER(v)?v:+v!==0};
 const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
 const df=v=>typeof v==='number'?0:typeof v==='string'?'':false;
 const ord=(a,b)=>{a=a??df(b);b=b??df(a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
 const rect=n=>n[0]===2?n.slice(1):n[0]-1?null:[n[1],n[2],n[1],n[2]];
 const all=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
 const nums=a=>{const o=[];for(const x of a){const q=rect(x);for(const v of q?all(q):[num(ev(x))]){if(ER(v))return v;if(typeof v==='number')o.push(v)}}return o};
 const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||ER(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
 const wh=v=>ER(v)?v:Math.trunc(v),ac=(a,l,h)=>a.length<l||a.length>h,gi=a=>wh(num(ev(a)));
 const ag=(a,m)=>{const x=nums(a);if(ER(x))return x;let s=0;for(const v of x)s+=v;if(m<2)return m?x.length?FIN(s/x.length):D:FIN(s);let r=x.length?x[0]:0;for(const v of x)if(m===2?v<r:v>r)r=v;return r};
 const side=(a,l)=>{if(ac(a,1,2))return V;const t=txt(ev(a[0]));if(ER(t))return t;const n=a.length===2?gi(a[1]):1;if(ER(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
 const part=(a,k)=>{if(ac(a,1,1))return V;const n=gi(a[0]);if(ER(n))return n;if(n<61||n>2958465)return U;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
 const FN={
  SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
  COUNT:a=>{let n=0;for(const x of a){const q=rect(x);if(q){for(const v of all(q))if(typeof v==='number')n++}else{const v=ev(x);if(v!==null&&!ER(num(v)))n++}}return n},
  IF:a=>{if(ac(a,2,3))return V;const c=bln(ev(a[0]));if(ER(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
  VLOOKUP:a=>{if(ac(a,3,4))return V;const v=ev(a[0]);if(ER(v))return v;if(v===null)return A;const q=rect(a[1]);if(!q)return V;const c=gi(a[2]);if(ER(c))return c;const p=a.length===4?bln(ev(a[3])):true;if(ER(p))return p;if(c<1||c>q[2]-q[0]+1)return c<1?V:R;const k=look(v,all([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return A;return get(q[0]+c-1,q[1]+k)},
  INDEX:a=>{if(ac(a,2,3))return V;const q=rect(a[0]);if(!q)return V;let r=gi(a[1]);if(ER(r))return r;let c=1;if(a.length===3){c=gi(a[2]);if(ER(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return r<1||c<1?V:R;return get(q[0]+c-1,q[1]+r-1)},
  MATCH:a=>{if(ac(a,2,3))return V;const v=ev(a[0]);if(ER(v))return v;if(v===null)return A;const q=rect(a[1]);if(!q)return V;let t=a.length===3?gi(a[2]):1;if(ER(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return A;const k=look(v,all(q),t);return k<0?A:k+1},
  CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?all(q):[ev(x)]){const t=txt(v);if(ER(t))return t;s+=t}}return s},
  LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
  LEN:a=>{if(ac(a,1,1))return V;const t=txt(ev(a[0]));return ER(t)?t:t.length},
  DATE:a=>{if(ac(a,3,3))return V;const p=a.map(gi);const e=p.find(ER);if(e)return e;if(p[0]<1900||p[0]>9999)return U;const mo=p[0]*12+p[1]-1,yy=FL(mo/12),s=(Date.UTC(yy+400,mo-yy*12,p[2])-EP)/864e5-146097;return s<61||s>2958465?U:s},
  YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2),
 };
 function bin(op,a,b){if(op==='&'){const s=txt(a);if(ER(s))return s;const t=txt(b);return ER(t)?t:s+t}if('+-*/^'.includes(op)){const x=num(a);if(ER(x))return x;const y=num(b);if(ER(y))return y;if(op==='/')return y===0?D:FIN(x/y);if(op==='^'&&x===0)return y===0?U:y<0?D:0;const p={'+':x+y,'-':x-y,'*':x*y,'^':Math.pow(x,y)}[op];return p!==p?U:FIN(p)}if(ER(a))return a;if(ER(b))return b;const o=ord(a,b);return o===0?op==='='||op==='<='||op==='>=':o<0?op==='<>'||op==='<'||op==='<=':op==='<>'||op==='>'||op==='>='}
 function ev(n){switch(n[0]){case 0:return n[1];case 1:return get(n[1],n[2]);case 2:return V;case 3:return M;case 4:{const f=FN[n[1]];return f?f(n[2]):M}case 5:{const v=ev(n[2]);return n[1]==='+'?v:(x=>ER(x)?x:-x||0)(num(v))}case 6:{const x=num(ev(n[1]));return ER(x)?x:x/100}default:return bin(n[1],ev(n[2]),ev(n[3]))}}
 const fmt=v=>ER(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v==='string'?JSON.stringify(v):''+(v||0);
 return fs.map(x=>x.ref+'\t'+fmt(get(x.c,x.r))+'\n').join('');
}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});try{fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}catch(e){}}

import{readFileSync as R,writeFileSync as W,existsSync as X,readdirSync as D,mkdirSync as E}from"node:fs";
const V={e:"#VALUE!"},A={e:"#N/A"},G={e:"#REF!"},M={e:"#NAME?"},U={e:"#NUM!"},H={e:"#DIV/0!"},C={e:"#CIRC!"};
const I=v=>v&&typeof v==="object",isN=v=>typeof v==="number",isB=v=>typeof v==="boolean",isS=v=>typeof v==="string";
const F=n=>n===0?"0":""+ +n.toPrecision(15);
const Q=s=>{let m=s.match(/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/);return m?m[2]?+m[1]/100:+m[1]:V;};
const N=v=>I(v)?v:v===null?0:isN(v)?v:isB(v)?v?1:0:Q(v);
const T=v=>I(v)?v:v===null?"":isN(v)?F(v):isB(v)?v?"TRUE":"FALSE":v;
const B=v=>{if(I(v))return v;if(v===null)return false;if(isB(v))return v;return isN(v)?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??V;};
const Z=(v,o)=>v===null?isS(o)?"":isB(o)?false:0:v;
const RK=v=>isN(v)?0:isS(v)?1:2;
const Y=(a,b)=>{if(I(a))return a;if(I(b))return b;a=Z(a,b);b=Z(b,a);let x=RK(a),y=RK(b);if(x!==y)return x<y?-1:1;if(isN(a))return a<b?-1:a>b?1:0;if(isS(a)){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0;}return a===b?0:a?1:-1;};
function J(o,a,b){a=N(a);if(I(a))return a;b=N(b);if(I(b))return b;let r={"+":a+b,"-":a-b,"*":a*b,"/":b===0?H:a/b,"^":a===0?(b===0?U:b<0?H:0):a**b}[o];if(I(r))return r;if(r!==r)return U;return isFinite(r)?r:U;}
function ds(y,m,d){let s=Math.round((Date.UTC(y,m-1,d)+2209075200000)/864e5);return s+(s>=60?1:0);}
function sd(s){let d=new Date(-2209075200000+(s-1)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()];}
let CL={},MM={},ST={};
const SC=(n,r,c)=>n[0]==="g"?r>=n[1]&&r<=n[3]&&c>=n[2]&&c<=n[4]:n.some(x=>Array.isArray(x)&&SC(x,r,c));
function gv(r,c){let k=r+","+c;if(k in MM)return MM[k];let x=CL[k];if(!x)return null;if(!x.f)return x.v;if(ST[k])return C;ST[k]=1;let v;try{v=SC(x.f,r,c)?C:ev(x.f);}catch(_){v=V;}delete ST[k];return MM[k]=v;}
function rv(n){let o=[];for(let r=n[1];r<=n[3];r++)for(let c=n[2];c<=n[4];c++)o.push(gv(r,c));return o;}
function ag(a,m){let s=0,c=0,l=1/0,u=-1/0;for(const x of a){let y=x[0]==="g",vs=y?rv(x):[ev(x)];for(const v of vs){if(m===1){if(y?isN(v):isN(v)||isB(v)||isS(v)&&!I(Q(v)))c++;continue;}if(I(v))return v;if(y){if(!isN(v))continue;}let n=y?v:N(v);if(I(n))return n;s+=n;c++;if(n<l)l=n;if(n>u)u=n;}}return[s,c,c?s/c:H,c?l:0,c?u:0][m];}
const rg=a=>a[0]==="g"?a:null;
function vl(a){if(!a[2]||a[4])return V;let k=ev(a[0]);if(I(k))return k;if(k===null)return A;let q=rg(a[1]);if(!q)return V;let c=N(ev(a[2]));if(I(c))return c;c|=0;let p=a[3]?B(ev(a[3])):true;if(I(p))return p;if(c<1||c>q[4]-q[2]+1)return c<1?V:G;let f=-1;for(let r=q[1];r<=q[3];r++){let v=gv(r,q[2]);if(v===null||I(v)||RK(v)!==RK(k))continue;let d=Y(v,k);if(p){if(d<=0)f=r;else break;}else if(!d){f=r;break;}}if(f<0)return A;return gv(f,q[2]+c-1);}
function mf(a){if(!a[1]||a[3])return V;let k=ev(a[0]);if(I(k))return k;if(k===null)return A;let q=rg(a[1]);if(!q)return V;let t=1;if(a[2]){t=N(ev(a[2]));if(I(t))return t;t=Math.sign(t|0);}if(q[1]!==q[3]&&q[2]!==q[4])return A;let L=rv(q),f=-1;for(let i=0;i<L.length;i++){let v=L[i];if(v===null||I(v)||RK(v)!==RK(k))continue;let d=Y(v,k);if(t===0){if(!d)return i+1;}else if(d*t<=0)f=i;else break;}return f<0?A:f+1;}
const vc=(v,m)=>{let n=N(v);if(I(n))return n;n|=0;return n<1?V:n>m?G:n;};
function ix(a){if(!a[1]||a[3])return V;let q=rg(a[0]);if(!q)return V;let h=q[3]-q[1]+1,w=q[4]-q[2]+1,r=vc(ev(a[1]),h);if(I(r))return r;let c;if(a[2]){c=vc(ev(a[2]),w);if(I(c))return c;}else if(h===1&&w>1){c=r;r=1;}else c=1;return gv(q[1]+r-1,q[2]+c-1);}
const LR=(n,a)=>{if(!a[0]||a[2])return V;let s=T(ev(a[0]));if(I(s))return s;let m=a[1]?N(ev(a[1])):1;if(I(m))return m;m|=0;if(m<0)return V;return n==="LEFT"?s.slice(0,m):m?s.slice(-m):"";};
const YMD=(n,a)=>{if(!a[0]||a[1])return V;let s=N(ev(a[0]));if(I(s))return s;s|=0;if(s<61||s>2958465)return U;let t=sd(s);return t[{YEAR:0,MONTH:1,DAY:2}[n]];};
const DT=a=>{if(!a[2]||a[3])return V;let v=[];for(let i=0;i<3;i++){let n=N(ev(a[i]));if(I(n))return n;v.push(n|0);}let[y,m,d]=v;if(y<1900||y>9999)return U;let s=ds(y,m,d);return s<61||s>2958465?U:s;};
const FN={SUM:a=>ag(a,0),AVERAGE:a=>ag(a,2),MIN:a=>ag(a,3),MAX:a=>ag(a,4),COUNT:a=>ag(a,1),IF:a=>{if(!a[1]||a[3])return V;let c=B(ev(a[0]));if(I(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false;},CONCAT:a=>{let s="";for(const x of a){let vs=x[0]==="g"?rv(x):[ev(x)];for(const v of vs){if(I(v))return v;let t=T(v);if(I(t))return t;s+=t;}}return s;},LEFT:a=>LR("LEFT",a),RIGHT:a=>LR("RIGHT",a),LEN:a=>{if(!a[0]||a[1])return V;let s=T(ev(a[0]));if(I(s))return s;return s.length;},DATE:DT,YEAR:a=>YMD("YEAR",a),MONTH:a=>YMD("MONTH",a),DAY:a=>YMD("DAY",a),VLOOKUP:vl,INDEX:ix,MATCH:mf};
function cf(n,a){let f=FN[n];return f?f(a):M;}
function ev(n){
switch(n[0]){
case"n":case"s":case"b":case"x":return n[1];
case"g":return n[1]===n[3]&&n[2]===n[4]?gv(n[1],n[2]):V;
case"u":{let a=N(ev(n[2]));if(I(a))return a;return n[1]==="-"?-a:a;}
case"p":{let a=N(ev(n[1]));if(I(a))return a;return a/100;}
case"o":{
let o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o==="&"){a=T(a);if(I(a))return a;b=T(b);if(I(b))return b;return a+b;}
if("+-*/^".includes(o))return J(o,a,b);
let c=Y(a,b);if(I(c))return c;return[c===0,c!==0,c<0,c<=0,c>0,c>=0][["=","<>","<","<=",">",">="].indexOf(o)];
}
case"f":return cf(n[1],n[2]);
}
return V;
}
let K=[],P=0;
const BP={"=":1,"<>":1,"<":1,"<=":1,">":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
const at=o=>{let t=K[P];return t&&t[0]==="o"&&t[1]===o;};
function tk(s){
K=[];P=0;
const re=/\s+|(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?|"(?:[^"]|"")*"|<=|>=|<>|[A-Za-z_$][\w.$]*|[+\-*/^%&,():<>=]/y;
let m,p=0;
while(m=re.exec(s)){
p=re.lastIndex;
let w=m[0],t;
if(!w.trim())continue;
if(w[0]==='"')t=["s",w.slice(1,-1).replace(/""/g,'"')];
else if(!isNaN(+w))t=["n",+w];
else if(w.length===1&&"+-*/^%&,():<=>".includes(w)||w==="<="||w===">="||w==="<>")t=["o",w];
else{
let j=re.lastIndex;
if(s[j]==="!"){re.lastIndex=j+1;m=re.exec(s);if(!m)throw 0;w=m[0];j=re.lastIndex;p=j;}
let q=rc(w);
if(q)t=["r",q[0],q[1]];
else{let u=w.toUpperCase();t=u==="TRUE"?["b",true]:u==="FALSE"?["b",false]:["a",u];}
}
K.push(t);
}
if(p!==s.length)throw 0;
K.push(["e"]);
}
function pr(m){
let a,t=K[P];
if(t&&t[0]==="o"&&"+-".includes(t[1])){P++;a=["u",t[1],pr(6)];}
else{a=pa();while(at("%")){P++;a=["p",a];}}
while(true){
let u=K[P],b=BP[u?.[1]]??-1;
if(b<m)break;
P++;
a=["o",u[1],a,pr(b+1)];
}
return a;
}
function pa(){
let t=K[P++];
if(t[0]==="n"||t[0]==="s"||t[0]==="b")return t;
if(t[0]==="r"){
if(at(":")){P++;let u=K[P++];if(u?.[0]!=="r")throw 0;return["g",Math.min(t[1],u[1]),Math.min(t[2],u[2]),Math.max(t[1],u[1]),Math.max(t[2],u[2])];}
return["g",t[1],t[2],t[1],t[2]];
}
if(t[0]==="o"&&t[1]==="("){let a=pr(0);if(!at(")"))throw 0;P++;return a;}
if(t[0]==="a"){
if(at("(")){
P++;
let a=[];
while(!at(")")){a.push(pr(0));if(at(","))P++;else break;}
if(!at(")"))throw 0;
P++;
return["f",t[1],a];
}
return["x",M];
}
throw 0;
}
function parse(s){tk(s);let a=pr(0);if(K[P]?.[0]!=="e")throw 0;return a;}
function rc(s){
s=s.split("!").pop();
let m=/^\$?([A-Za-z]+)\$?(\d+)$/.exec(s);
if(!m)return null;
let c=0;
for(let ch of m[1].toUpperCase())c=c*26+ch.charCodeAt(0)-64;
return[+m[2],c];
}
const tv=s=>!s?"":s[0]==="'"?s.slice(1):s==="TRUE"?true:s==="FALSE"?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
function rd(d,o2){
let f=R(d+"/workbook.txt","utf8").split(/\r?\n/),fm=[];
CL={};MM={};ST={};
for(let l of f){
let i=l.indexOf("\t");
if(i<0)continue;
let r=l.slice(0,i),q=rc(r);
if(!q)continue;
let k=q[0]+","+q[1],v=l.slice(i+1);
if(v[0]==="="){
let a;
try{a=parse(v.slice(1));}catch(_){a=["x",M];}
CL[k]={f:a};
fm.push([r,q]);
}else CL[k]={v:tv(v)};
}
let o="";
for(let [r,q] of fm){let v=gv(q[0],q[1]);o+=r+"\t"+(I(v)?v.e:v===null?"0":isN(v)?isFinite(v)?F(v):U.e:isB(v)?v?"TRUE":"FALSE":JSON.stringify(v))+"\n";}
E(o2,{recursive:true});W(o2+"/values.txt",o);
}
let z=process.argv[2];
if(z){let d=z.endsWith(".txt")?z.slice(0,z.lastIndexOf("/")+1)||".":X(z)?z:"/input/"+z;if(X(d+"/workbook.txt"))rd(d,d);}
else{let p=process.env.MAKEFUN_INPUT_DIR||"/input",q=process.env.MAKEFUN_OUTPUT_DIR||"/output";if(X(p))for(let i of D(p).sort()){let d=p+"/"+i;if(X(d+"/workbook.txt"))rd(d,q+"/"+i);}}

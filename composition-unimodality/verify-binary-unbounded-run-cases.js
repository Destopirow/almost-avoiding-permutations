"use strict";
const assert=(c,tag)=>{if(!c)throw Error(tag);};
const factors=a=>Array.from({length:a+1},(_,i)=>i===a-1?2n:1n);
function productC(Q,a){
 const out=Array(Q.length+a).fill(0n);let w=0n;
 for(let i=0;i<out.length;i++){
  w+=(Q[i]||0n)-(Q[i-a-1]||0n);
  out[i]=w+(Q[i-a+1]||0n);
 }
 return out;
}
function lc(Q){for(let i=1;i+1<Q.length;i++)if(Q[i]*Q[i]<Q[i-1]*Q[i+1])return false;return true;}
function uniQ(Q){let down=false;for(let i=1;i<Q.length;i++)if(Q[i]<Q[i-1])down=true;else if(down&&Q[i]>Q[i-1])return false;return true;}
function checkShape(Q,a){
 let down=false;
 for(let i=0;i<=Q.length+a;i++){
  const d=(Q[i]||0n)+(Q[i-a+1]||0n)-(Q[i-a]||0n)-(Q[i-a-1]||0n);
  if(d<0n)down=true;
  else if(d>0n&&down)return false;
 }
 return true;
}
function checkFib(Q){
 let down=false;
 for(let i=1;i<=Q.length+1;i++){
  const d=(Q[i]||0n)-(Q[i-1]||0n)-(Q[i-2]||0n);
  if(d<0n)down=true;
  else if(d>0n&&down)return false;
 }
 return true;
}

function runTwo(A){
 const M=a=>a===3?3:4;
 let counts=0,lcCount=0,cases=0,checks=0,bad=null;
 for(let a=3;a<=A;a++){
  let q=[1n];for(let i=0;i<M(a);i++)q=productC(q,a);assert(lc(q),"power");
 }
 function signedPrefix(Q,m){
  const L=Q.length+m.length-1,r=Array(L).fill(0n);let p=0n;
  for(let i=0;i<L;i++){for(let j=0;j<m.length;j++)if(i>=j&&i-j<Q.length)p+=m[j]*Q[i-j];r[i]=p;}
  return r;
 }
 function all(Q,prof){
  counts++;if(lc(Q)){lcCount++;return;}
  cases++;
  const d=Q.length-1,cap=Math.max(d+5,A);
  const X=signedPrefix(Q,[1n]),Y=signedPrefix(Q,[1n,-1n,-1n]),Z=signedPrefix(Q,[1n,-2n,-1n,2n,1n]);
  function at(a,i){return i<0?0n:i>=a.length?a.at(-1):a[i];}
  for(let h=A;h<=cap;h++)for(let delta=0;delta<=d+5;delta++){
   const H=h+1,K=h+delta+1;
   checks++;let down=false;
   for(let i=0;i<=2*h+delta+d+4;i++){
    const w=at(X,i)+at(Y,i-h)+at(Y,i-h-delta)+at(Z,i-2*h-delta);
    if(w<0n)down=true;else if(w>0n&&down)throw Error(JSON.stringify({A,prof,H,K,i}));
   }
  }
 }
 function go(a,Q,prof){if(a>A){all(Q,prof);return;}for(let i=0;i<M(a);i++){go(a+1,Q,[...prof,i]);Q=productC(Q,a);}}
 go(3,[1n],[]);return {A,counts,lcCount,cases,checks,bad};
}

const cs=[[1n],[1n,-1n,-1n],[1n,-2n,-1n,2n,1n],[1n,-3n,0n,5n,0n,-3n,-1n]];
function double(Q,V,k){
 let G=Array(Q.length+V.length-1).fill(0n);
 for(let i=0;i<Q.length;i++)for(let j=0;j<V.length;j++)G[i+j]+=Q[i]*V[j]*BigInt(k);
 let first=0n,second=0n;
 for(let i=0;i<G.length;i++){first+=G[i];second+=first;G[i]=second;}
 return {G,first};
}
function at(R,i){if(i<0)return 0n;const {G,first}=R;if(i<G.length)return G[i];return G.at(-1)+BigInt(i-G.length+1)*first;}
function delta(K,h,n){let s=0n;for(let j=0;j<=3;j++)s+=at(K[j],n-j*h);return s;}
function divFloor(n,d){assert(d!==0n,"divide");if(d<0n){n=-n;d=-d;}let q=n/d;return q*d>n?q-1n:q;}
function testTriple(Q,A){
 const d=Q.length-1,K=cs.map((v,i)=>double(Q,v,[1,3,3,1][i])),B=Math.max(A,d+7);
 let small=0,large=0;
 function signs(seq,label){let down=false;for(const t of seq)if(t<0n)down=true;else if(t>0n&&down)throw Error("triple nonunimodal "+label);}
 for(let h=A;h<B;h++){
  small++;let dt=[];for(let n=0;n<=3*h+d+6;n++)dt.push(delta(K,h,n));signs(dt,"small "+h);
 }
 // Breakpoints n = j h + t - 1, including redundant integer endpoints.
 const affine=[];
 for(let j=0;j<=3;j++)for(let t=0;t<=d+2*j;t++){
  const e=delta(K,B,j*B+t-1),f=delta(K,B+1,j*(B+1)+t-1);
  affine.push([f-e,e-BigInt(B)*(f-e)]);
 }
 const checks=new Set([BigInt(B)]);
 for(const [a,b] of affine)if(a){
  const rt=divFloor(-b,a);for(const v of [rt-1n,rt,rt+1n])if(v>=B)checks.add(v);
 }
 for(const h of checks){signs(affine.map(([a,b])=>a*h+b),"large "+h);large++;}
 return {small,large};
}
function runTriple(A){
 const M=a=>a===3?3:4;let total=0,lcCount=0,small=0,large=0,cases=0;
 const base=testTriple([1n],A);small+=base.small;large+=base.large;
 function scan(a,Q){if(a>A){total++;if(!lc(Q)){cases++;const e=testTriple(Q,A);small+=e.small;large+=e.large;}else lcCount++;return;}
  for(let i=0;i<M(a);i++){scan(a+1,Q);Q=productC(Q,a);}
 }
 scan(3,[1n]);return {A,total,lcCount,cases,small,large};
}const add=(P,Q,k=1n)=>{const a=new Map(P);for(const [i,v] of Q){const t=(a.get(i)||0n)+k*v;if(t)a.set(i,t);else a.delete(i);}return a;};
const poly=(c,u=0,v=0)=>new Map([[0,BigInt(c)],[32,BigInt(u)],[1,BigInt(v)]].filter(x=>x[1]));
function mul(P,Q){let a=new Map();for(const [i,u] of P)for(const [j,v] of Q){const t=(a.get(i+j)||0n)+u*v;if(t)a.set(i+j,t);else a.delete(i+j);}return a;}
const fact=[1n];for(let i=1;i<=14;i++)fact.push(fact.at(-1)*BigInt(i));
const choose=(n,j)=>fact[n]/fact[j]/fact[n-j];

function cpow(K,a,n,active,δ,delta){
 let acc=new Map();
 for(let j=0;j<K;j++)for(let l=0;l<=K-j;l++)if(active(j,l,δ)){
  const r=K-j-1,shift=j+l,k=l-j-δ;
  let h=add(add(n,a,-BigInt(shift)),poly(-k)),p=poly(1);
  for(let i=1;i<=r;i++)p=mul(p,add(h,poly(i)));
  let coef=fact[K-1]/fact[r]*choose(K,j)*choose(K-j,l)*(l%2?-1n:1n);
  acc=add(acc,p,coef);
 }
 if(delta(δ))acc=add(acc,poly(fact[K-1]));
 return acc;
}
function diff(K,a,n,active,delta){
 let p=cpow(K,a,n,active,0,delta),l=cpow(K,a,n,active,-1,delta),r=cpow(K,a,n,active,1,delta);
 return add(mul(p,p),mul(l,r),-1n);
}
const b=(D)=>[...D].filter(([i,v])=>v<0n).map(([i,v])=>[i,String(v)]);
function test(K,margin=K+1){
 const bad=[],e=[];
 for(let q=0;q<K;q++){
  const a=poly(2*margin,1,1),n=poly(2*margin*q+margin,q+1,q),A=(j,l,δ)=>j+l<=q;
  const D=diff(K,a,n,A,()=>false);if(b(D).length)bad.push({q,interior:b(D)});
 }
 for(let q=0;q<=K;q++)for(let s=1-margin;s<margin;s++){
  if(q===0&&s<0||q===K&&s>0)continue;
  const a=poly(2*margin,1,0),n=poly(2*margin*q+s,q,0),A=(j,l,δ)=>j+l<q||j+l===q&&s+δ>=l-j;
  const D=diff(K,a,n,A,δ=>q===K&&s+δ===-K),bad=b(D);if(bad.length)e.push({q,s,edge:bad});
 }
 return {K,margin,bad,e};
}
const sliceExpected=[33840n,14785920n,8405337600n,6588960940800n];
for(let K=4;K<=7;K++){
 const s=test(K);assert(!s.bad.length&&!s.e.length,"negative symbolic coefficient: "+JSON.stringify(s));
 // Last interior strip v=0: n=K*a-K-1, and n+1 is the all-spike term.
 const m=K+1,sa=poly(2*m,1,0),sn=poly((2*K-1)*m,K,0);
 const sd=diff(K,sa,sn,(j,l)=>j+l<K,delta=>delta===1);
 assert(sd.size===1&&sd.get(0)===sliceExpected[K-4],"last-interior all-spike slice");
 s.finalInteriorSlice=String(sd.get(0));
 for(let t=3;t<2*(K+1);t++){
  let Q=[1n];for(let i=0;i<K;i++)Q=productC(Q,t);assert(lc(Q),"small power "+K+" "+t);
 }
 console.log(JSON.stringify(s));
}
const A=process.argv[2]?Number(process.argv[2]):10;
if(!Number.isInteger(A)||A<3||A>10)throw Error("expected a bound from 3 to 10");
console.log(JSON.stringify({two:runTwo(A)}));
console.log(JSON.stringify({same:runTriple(A)}));


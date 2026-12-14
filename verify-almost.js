'use strict';
// Literal replay: permutations, bounded witnesses, marked tree profiles,
// and the t=1 321 hook-sum formula. No assumed generating grammar.
const pc=m=>{let t=0;for(;m;m&=m-1)t++;return t;};
const bits=m=>{let out=[];for(let i=0;m;m>>=1,i++)if(m&1)out.push(i);return out;};
function* perms(n){if(n===0){yield [];return;}for(let p of perms(n-1))for(let i=0;i<n;i++)yield [...p.slice(0,i),n,...p.slice(i)];}
const norm=p=>p.map(x=>1+p.reduce((s,y)=>s+(y<x),0));
function edges(p,typ){
 const A=[];for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)for(let k=j+1;k<p.length;k++)
    if(typ===321?p[i]>p[j]&&p[j]>p[k]:p[j]>p[i]&&p[i]>p[k])
     A.push((1<<i)|(1<<j)|(1<<k));
 return A;
}
function* comb(n,k,i=0,m=0){if(!k){yield m;return;}for(let j=i;j<=n-k;j++)yield*comb(n,k-1,j+1,m|(1<<j));}
const hit=(H,D)=>H.every(e=>e&D);
function bruteSpecial(H,U,I,k){
 if(!I)return false;
 for(let X=U;;X=(X-1)&U){if((X&I)&&pc(X)<=k&&hit(H,X))return true;if(!X)break;}
 return false;
}
function decide(H,U,I,k){
 const F=new Set();
 if(!I)return {ok:false,F};
 function dfs(D,left){
  const e=H.find(e=>!(e&D));
  if(e===undefined)return !!(D&I)||left>0;
  F.add(e);
  return left>0&&bits(e&U).some(i=>dfs(D|(1<<i),left-1));
 }
 return {ok:dfs(0,k),F};
}
function decoded(p,D){
 const n=p.length,ds=bits(D),base=[],v=[];
 const pGap=[],vGap=[],labels=[];
 let r=0;for(let i=0;i<n;i++)if(D>>i&1)pGap.push(r);else{r++;base.push(i);v.push(p[i]);labels.push(0);}
 const q=norm(v),s=ds.map(i=>p[i]),sv=norm(s);
 for(let i=0;i<ds.length;i++)vGap.push(v.filter(x=>x<s[i]).length);
 const ids=ds.map((_,i)=>-i-1);
 function merge(order,gap,j){
   let out=[];
   for(let a=0;a<=order.length;a++){
     out.push(...ds.map((_,i)=>i).filter(i=>gap[i]===a).sort(j).map(i=>ids[i]));
     if(a<order.length)out.push(order[a]);
   }
   return out;
 }
 const pos=merge(base,pGap,(i,j)=>i-j);
 const val=merge([...base].sort((i,j)=>p[i]-p[j]),vGap,(i,j)=>sv[i]-sv[j]);
 const rev=pos.map(i=>1+val.indexOf(i));
 if(rev.join()!=p.join())throw Error("gap round trip");
 for(let i=0;i<ds.length;i++){
   if(pGap[i])labels[pGap[i]-1]|=1<<i;
   if(vGap[i])labels[q.indexOf(vGap[i])]|=1<<(i+ds.length);
 }
 return [q,labels];
}
const enc=(p,l)=>p.join(".")+"|"+l.join(".");
const dec=s=>s.split("|").map(v=>v.length?v.split(".").map(Number):[]);
function prof(p,l,K){
 const out=new Set();
 for(let m=0;m<1<<p.length;m++)if(pc(m)<=K){
   let a=bits(m);out.add(enc(norm(a.map(i=>p[i])),a.map(i=>l[i])));
 }
 return out;
}
function joinProf(L,R,label,K){
 let ans=new Set();
 for(let s of L)for(let t of R){
   let [p,l]=dec(s),[q,r]=dec(t),len=p.length+q.length,Q=q.map(i=>i+p.length);
   if(len<=K)ans.add(enc([...p,...Q],[...l,...r]));
   if(len+1<=K)ans.add(enc([...p,len+1,...Q],[...l,label,...r]));
 }
 return ans;
}
const eq=(a,b)=>a.size===b.size&&[...a].every(x=>b.has(x));
function checkProf(p,l,K){
 if(!p.length)return true;
 let j=p.indexOf(p.length),L=prof(p.slice(0,j),l.slice(0,j),K),
  R=prof(norm(p.slice(j+1)),l.slice(j+1),K);
 return eq(joinProf(L,R,l[j],K),prof(p,l,K));
}
function C(n,k){let s=1n;for(let i=1;i<=k;i++)s=s*BigInt(n-i+1)/BigInt(i);return s;}
const cb=n=>n<0?0n:C(2*n,n);
const fact=n=>{let f=1n;for(let i=2;i<=n;i++)f*=BigInt(i);return f;};
function* parts(n,max=n){if(!n){yield [];return;}for(let a=Math.min(n,max);a>0;a--)for(let v of parts(n-a,a))yield [a,...v];}
function hook(P){
 let H=1n;for(let i=0;i<P.length;i++)for(let j=0;j<P[i];j++)
  H*=BigInt(P[i]-j+P.slice(i+1).filter(x=>x>j).length);
 return fact(P.reduce((a,b)=>a+b,0))/H;
}
let profileCount=0,certCount=0;const result=[];
for(let n=0;n<=7;n++){
 const S=Array.from({length:3},()=>[0n,0n]);
 for(let p of perms(n)){
   let H=edges(p,231),J=edges(p,321),U=(1<<n)-1;
   for(let t=0;t<=Math.min(2,n);t++){
    let proper=[...comb(n,t)],first=proper.find(D=>hit(H,D));
    if(first!==undefined)S[t][0]++;
    if(proper.some(D=>hit(J,D)))S[t][1]++;
    for(let D of proper){
      if(!hit(H,D))continue;
      let [b,l]=decoded(p,D);
      if(!checkProf(b,l,3))throw Error("profile composition");
      profileCount++;
      let ok=true,q=-1,used=0,ix=0;
      for(let j of bits(D)){
        let I=0,A=0;for(let a=q+1;a<n;a++){A|=1<<a;if(a<j)I|=1<<a;}
        const live=H.filter(e=>!(e&used)),k=t-ix;
        const test=decide(live,A,I,k);
        if(test.ok!==bruteSpecial(live,A,I,k))throw Error("bounded witness decision");
        if(!test.ok&&I){
          certCount++;
          if(test.F.size>(3**(k+1)-1)/2||bruteSpecial([...test.F],A,I,k))
            throw Error("certificate not finite or sufficient");
        }
        if(test.ok)ok=false;
        used|=1<<j;q=j;ix++;
      }
      if(ok!==(D===first))throw Error("canonical deletion mismatch");
    }
   }
 }
 for(let t=0;t<=Math.min(2,n);t++){
   let sum=0n;for(let L of parts(n))if(n-(L[0]??0)-(L[1]??0)<=t)sum+=hook(L)**2n;
   if(sum!==S[t][1])throw Error("Greene/hook enumeration");
 }
 if(n>=1){
   let N=n+2;
   let formula=((BigInt(N)-32n)*cb(N)+62n*cb(N-1)+120n*cb(N-2)+32n*cb(N-3))/64n-1n+cb(n)/BigInt(n+1);
   if(formula!==S[1][1])throw Error("t=1 formula");
 }
 result.push([n,S.map(x=>x.map(v=>String(v)))]);
}
console.log(JSON.stringify({profileCount,certCount,result}));

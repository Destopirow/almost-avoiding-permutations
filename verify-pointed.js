"use strict";
const assert=require("node:assert/strict");
const trees=[[{n:0}]];
for(let n=1;n<=9;n++){
 const arr=[];
 for(let k=0;k<n;k++)for(const l of trees[k])for(const r of trees[n-1-k])arr.push({n,l,r});
 trees.push(arr);
}
function path(T,p,loP=0,loV=0){
 if(!T.n)return [];
 const before=T.l.n,rootPos=loP+before,rootVal=loV+T.n;
 if(p<=before)return [{d:"L",rootPos,rootVal,loP,loV,m:T.n},...path(T.l,p,loP,loV)];
 return [{d:"R",rootPos,rootVal,loP,loV,m:T.n},...path(T.r,p-1-before,loP+before+1,loV+before)];
}
const bin=(n,k)=>{let a=1;for(let j=1;j<=k;j++)a=(a*(n+1-j))/j;return Math.round(a);};
function expected(a,k){
 if(k===0)return a===0?1:0;
 if(k>a)return 0;
 return Math.round(2**k*k/(2*a-k)*bin(2*a-k,a-k));
}
let pointed=0,witnesses=0,depthBins=0,subtreeBins=0,conditionalProfiles=0;
for(let n=0;n<=9;n++){
 const depth=new Map(), sub=new Map(), arrivals=new Map();
 for(const T of trees[n])for(let p=0;p<=n;p++){
  pointed++;
  const P=path(T,p),D=P.length;
  depth.set(D,(depth.get(D)||0)+1);
  const cells=arrivals.get(P.map(x=>x.m).join(","))??new Map();
  const dir=P.map(x=>x.d).join("");
  arrivals.set(P.map(x=>x.m).join(","),cells);
  cells.set(dir,(cells.get(dir)||0)+1);
  for(let k=1;k<=D;k++){const m=P[D-k].m,key=[k,m].join(",");sub.set(key,(sub.get(key)||0)+1);}
  for(const r of [1,2,3]){
   const low=[],high=[];
   for(const x of P.slice().reverse()){
    if(low.length<r){if(x.d==="L")low.push(x);}
    else if(x.d==="R"){high.push(x);if(high.length===r){
     const m=x.m;
     for(let j=0;j<r;j++){
      assert(high[j].rootPos<p && low[j].rootPos>=p);
      assert(high[j].rootVal>low[j].rootVal);
      assert(high[j].rootVal<=p+m && low[j].rootVal<=p+m);
     }
     assert.equal(new Set([...high,...low].map(y=>y.rootPos)).size,2*r);
     witnesses++;
     break;
    }}
   }
  }
 }
 for(let k=0;k<=n;k++){assert.equal(depth.get(k)||0,expected(n,k));depthBins++;}
 for(let k=1;k<=n;k++)for(let a=k;a<=n;a++){
  assert.equal(sub.get([k,a].join(","))||0,expected(a,k)*(n-a+1)*trees[n-a].length);
  subtreeBins++;
 }
 for(const [sizes,v] of arrivals){
  const d=sizes?sizes.split(",").length:0;
  assert.equal(v.size,2**d);
  assert.equal(new Set(v.values()).size,1);
  conditionalProfiles++;
 }
}
console.log(JSON.stringify({pointed,depthBins,subtreeBins,conditionalProfiles,witnesses}));

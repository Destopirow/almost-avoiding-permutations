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
function run(A,L){
 const M=a=>a===3?3:4;
 let powers=0,products=0,lifted=0,maxd=0,hub=null;
 for(let a=3;a<=A;a++){
  let Q=[1n];
  for(let k=1;k<=2*M(a)-1;k++){
   Q=productC(Q,a);if(k>=M(a)){powers++;assert(lc(Q),"LC "+a+" "+k);}
  }
 }
 function go(a,Q,prof){
  if(a>A){
   products++;const d=Q.length-1;maxd=Math.max(maxd,d);
   assert(uniQ(Q),"uni "+prof);
   if(L&&hub===null){
    if(!checkFib(Q)){hub={prof,d,type:"long",coef:Q.map(String)};return;}
    for(let h=A+1;h<=d+1;h++){
     lifted++;
     if(!checkShape(Q,h)){hub={prof,d,type:"small",h,coef:Q.map(String)};return;}
    }
   }
   return;
  }
  for(let j=0;j<M(a);j++){go(a+1,Q,[...prof,j]);Q=productC(Q,a);}
 }
 go(3,[1n],[]);
 return {A,powers,products,maxd,lifted,hub};
}

const A=process.argv[2]?Number(process.argv[2]):8;
if(!Number.isInteger(A)||A<3||A>10)throw Error("expected a bound from 3 to 10");
const result=run(A,true);console.log(JSON.stringify(result));
if(result.hub!==null)throw Error("exception in lifting");


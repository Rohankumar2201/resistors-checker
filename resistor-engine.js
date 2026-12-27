const R=(()=>{
const C='black brown red orange yellow green blue violet grey white gold silver'.split(' ');
const TOL={brown:1,red:2,green:.5,blue:.25,violet:.1,grey:.05,gold:5,silver:10};
const PPM={black:250,brown:100,red:50,orange:15,yellow:25,blue:10,violet:5};
const exp=c=>c==='gold'?-1:c==='silver'?-2:C.indexOf(c);
const roles=n=>{if(![3,4,5,6].includes(n))throw Error('Choose 3, 4, 5 or 6 bands');
 const r=Array(n<5?2:3).fill('digit');r.push('multiplier');if(n>3)r.push('tolerance');if(n===6)r.push('tempco');return r};
const allowed=(n,i)=>{const r=roles(n)[i];return r==='digit'?C.slice(i?0:1,10):r==='multiplier'?C:Object.keys(r==='tolerance'?TOL:PPM)};
const clean=x=>+x.toPrecision(12);
const scale=(a,e)=>clean(e<0?a/10**-e:a*10**e);
function decode(b){
 const n=b.length,r=roles(n);
 b.forEach((c,i)=>{if(!allowed(n,i).includes(c))throw Error(`Band ${i+1}: ${c||'nothing'} is not a valid ${r[i]} colour`)});
 const d=n<5?2:3,sig=+b.slice(0,d).map(c=>C.indexOf(c)).join(''),ohms=scale(sig,exp(b[d])),tol=n===3?20:TOL[b[d+1]];
 return{bands:b,sig,exp:exp(b[d]),ohms,tol,min:clean(ohms*(1-tol/100)),max:clean(ohms*(1+tol/100)),ppm:n===6?PPM[b[5]]:null};
}
const fmt=x=>{const v=+x.toPrecision(9);const[k,u]=v>=1e9?[1e9,'GΩ']:v>=1e6?[1e6,'MΩ']:v>=1e3?[1e3,'kΩ']:[1,'Ω'];return +(v/k).toPrecision(9)+' '+u};
const E24=[10,11,12,13,15,16,18,20,22,24,27,30,33,36,39,43,47,51,56,62,68,75,82,91].map(x=>x/10);
const E=n=>Array.from({length:n},(_,i)=>+(10**(i/n)).toFixed(2));
const series=t=>t<2?['E96',E(96)]:t===2?['E48',E(48)]:t===5?['E24',E24]:t===10?['E12',E24.filter((_,i)=>!(i%2))]:['E6',E24.filter((_,i)=>!(i%4))];
function nearest(v,t){const[name,s]=series(t),p=Math.floor(Math.log10(v));
 const value=[p-1,p,p+1].flatMap(e=>s.map(m=>scale(m,e))).reduce((a,x)=>Math.abs(x-v)<Math.abs(a-v)-v*1e-12?x:a);return{name,value}}
function encode(v,n,tol,ppm='brown'){
 roles(n);
 if(!(v>0&&isFinite(v)))throw Error('Enter a resistance above 0');
 const tc=n===3?null:Object.keys(TOL).find(c=>TOL[c]===tol);
 if(n===3?tol!==20:!tc)throw Error(n===3?'3-band resistors are always ±20%':`±${tol}% has no colour for ${n} bands`);
 const d=n<5?2:3;let e=Math.floor(Math.log10(v))-d+1,s=Math.round(scale(v,-e));
 if(s===10**d){s/=10;e++}
 if(e<-2||e>9)throw Error(`${fmt(v)} is outside what ${n} bands can show`);
 const b=[...String(s)].map(x=>C[x]);b.push(e===-1?'gold':e===-2?'silver':C[e]);
 if(tc)b.push(tc);if(n===6)b.push(ppm);
 const out=decode(b),std=nearest(v,tol);
 return{...out,exact:Math.abs(out.ohms-v)<=v*1e-12,diff:clean(out.ohms-v),isStd:Math.abs(std.value-out.ohms)<=out.ohms*1e-12,std};
}
return{C,TOL,PPM,series,roles,allowed,decode,encode,nearest,fmt};
})();
if(typeof module!=='undefined')module.exports=R;

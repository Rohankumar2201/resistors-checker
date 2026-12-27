const Calc=(()=>{
const M={'':1,u:1e-6,'µ':1e-6,m:1e-3,k:1e3,K:1e3,M:1e6,G:1e9};
function parse(s){
 const x=String(s).trim().match(/^(\d+\.?\d*|\.\d+)\s*([uµmkKMG]?)$/),v=x&&+x[1]*M[x[2]];
 if(!(v>0))throw Error(`"${s}" is not a value above 0. Examples: 220, 4.7k, 1M, 20m`);
 return v}
function si(v,unit){
 const n=+v.toPrecision(6),[k,p]=[[1e9,'G'],[1e6,'M'],[1e3,'k'],[1,''],[1e-3,'m'],[1e-6,'µ']].find(([k])=>n>=k)||[1e-6,'µ'];
 return +(n/k).toPrecision(6)+' '+p+unit}
const need=a=>{if(a.length<2)throw Error('Enter at least two resistors');return a};
const series=a=>need(a).reduce((s,r)=>s+r,0);
const parallel=a=>1/need(a).reduce((s,r)=>s+1/r,0);
function ohm(v,i,r){
 if([v,i,r].filter(x=>x!==null).length!==2)throw Error('Fill in exactly two of voltage, current and resistance');
 if(v===null)v=i*r;else if(i===null)i=v/r;else r=v/i;
 return{v,i,r,p:v*i}}
return{parse,si,series,parallel,ohm};
})();
if(typeof module!=='undefined')module.exports=Calc;

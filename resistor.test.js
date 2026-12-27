const test=require('node:test'),a=require('node:assert/strict'),R=require('./resistor-engine');
const d=s=>R.decode(s.split(' '));
test('required decodes',()=>{
 for(const[s,o,t]of[['brown black red gold',1000,5],['yellow violet orange gold',47000,5],['brown black black red brown',10000,1],['brown black black red brown blue',10000,1],['brown black red',1000,20]]){a.equal(d(s).ohms,o);a.equal(d(s).tol,t)}
 a.equal(d('brown black black red brown blue').ppm,10)});
test('limits, fractions and extremes',()=>{
 const r=d('brown black red gold');a.deepEqual([r.min,r.max],[950,1050]);
 a.equal(d('yellow violet gold gold').ohms,4.7);a.equal(d('brown black silver').ohms,.1);
 a.equal(d('white white white white brown').ohms,999e9)});
test('invalid input',()=>{
 for(const s of['gold black red gold','black brown red gold','brown black red white','brown black','brown black black red brown gold'])a.throws(()=>d(s))});
test('reverse',()=>{
 a.deepEqual(R.encode(47000,4,5).bands,['yellow','violet','orange','gold']);
 a.equal(R.encode(4.7,4,5).exact,true);
 const x=R.encode(1234,4,5);a.equal(x.exact,false);a.equal(x.ohms,1200);a.equal(x.std.value,1200);
 a.equal(R.encode(999.9,4,5).ohms,1000);
 for(const[v,n,t]of[[.01,4,5],[1e13,4,5],[0,4,5],[100,3,5]])a.throws(()=>R.encode(v,n,t))});
const w=s=>s.split(' '),n=s=>w(s).map(Number);
test('every multiplier, tolerance and tempco',()=>{
 w('black brown red orange yellow green blue violet grey white gold silver').forEach((c,i)=>a.equal(d(`brown black ${c} gold`).ohms,n('10 100 1000 10000 100000 1000000 10000000 100000000 1000000000 10000000000 1 0.1')[i],c));
 for(const[c,t]of Object.entries({brown:1,red:2,green:.5,blue:.25,violet:.1,grey:.05,gold:5,silver:10}))a.equal(d(`brown black red ${c}`).tol,t);
 for(const[c,p]of Object.entries({black:250,brown:100,red:50,orange:15,yellow:25,blue:10,violet:5}))a.equal(d(`brown black black red brown ${c}`).ppm,p);
 const x=d('white white white white grey');a.deepEqual([x.min,x.max],[998500500000,999499500000])});
test('series against published tables',()=>{
 const e48=n('100 105 110 115 121 127 133 140 147 154 162 169 178 187 196 205 215 226 237 249 261 274 287 301 316 332 348 365 383 402 422 442 464 487 511 536 562 590 619 649 681 715 750 787 825 866 909 953');
 const odd=n('102 107 113 118 124 130 137 143 150 158 165 174 182 191 200 210 221 232 243 255 267 280 294 309 324 340 357 374 392 412 432 453 475 499 523 549 576 604 634 665 698 732 768 806 845 887 931 976');
 const got=t=>R.series(t)[1].map(x=>Math.round(x*100));
 a.deepEqual(got(2),e48);a.deepEqual(got(1),e48.flatMap((v,i)=>[v,odd[i]]));
 for(const[t,v]of[[20,4700],[10,4700],[5,5100],[2,5110],[1,4990]])a.equal(R.nearest(5000,t).value,v);
 a.equal(R.nearest(1.05,5).value,1);a.equal(R.nearest(9.6,5).value,10);a.equal(R.nearest(9.6,20).value,10)});
test('reverse: decades, boundaries, exactness',()=>{
 for(let e=0;e<=9;e++)a.equal(R.encode(+`47e${e}`,4,5).ohms,+`47e${e}`);
 a.equal(R.encode(1.005,5,1).ohms,1.01);a.equal(R.encode(99.5,4,5).ohms,100);a.equal(R.encode(99.4,4,5).ohms,99);
 a.equal(R.encode(1000.0000001,4,5).exact,false);a.equal(R.encode(1234,4,5).diff,-34);
 a.equal(R.encode(1000,6,1,'violet').ppm,5);a.equal(R.encode(1010,5,1).isStd,false);
 a.equal(R.encode(.1,4,5).ohms,.1);a.equal(R.encode(99e9,4,5).ohms,99e9);a.throws(()=>R.encode(99.5e9,4,5));a.throws(()=>R.encode(.5,5,1));
 a.equal(R.fmt(999.9999999999),'1 kΩ')});

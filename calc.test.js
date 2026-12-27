const test=require('node:test'),a=require('node:assert/strict'),C=require('./calc-engine');
test('parse and format',()=>{
 a.equal(C.parse('4.7k'),4700);a.equal(C.parse('1M'),1e6);a.equal(C.parse('20m'),.02);
 for(const s of['','0','-5','abc','1x'])a.throws(()=>C.parse(s));
 a.equal(C.si(4700,'Ω'),'4.7 kΩ');a.equal(C.si(.02,'A'),'20 mA');a.equal(C.si(999.9999999,'Ω'),'1 kΩ')});
test('series and parallel',()=>{
 a.equal(C.series([100,220,330]),650);a.equal(C.parallel([100,100]),50);
 a.ok(Math.abs(C.parallel([100,200,300])-600/11)<1e-9);a.throws(()=>C.series([5]))});
test("Ohm's law",()=>{
 a.deepEqual(C.ohm(10,null,500),{v:10,i:.02,r:500,p:.2});
 a.equal(C.ohm(null,2,5).v,10);a.equal(C.ohm(12,3,null).r,4);
 a.throws(()=>C.ohm(1,2,3));a.throws(()=>C.ohm(1,null,null))});

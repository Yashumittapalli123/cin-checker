const {test}=require("node:test")
const assert=require("node:assert/strict")
const {check,parseList}=require("./checker")
const cin="L17110MH1973PLC019786"
test("example and normalization",()=>{
 assert.deepEqual(parseList("  "+cin.toLowerCase()+" ")[0],{id:cin,line:1,entity:"Company",year:"1973",listing:"Listed",state:"Maharashtra",type:"Public limited",errors:[]})
})
test("line numbers and duplicates",()=>{
 const rows=parseList("\n aaa-1234\r\n\r\nAAA-1234")
 assert.deepEqual(rows.map(r=>r.line),[2,4])
 assert.equal(rows[0].state,"Not encoded")
 assert.equal(rows[1].entity,"LLP")
})
for(const id of ["AAA1234","AA1-1234","ABC-12345","ABC-12X4","AAA–1234","ABC-１２３４",cin+"0",cin.slice(1),"L17110MH2030PLC019786","A".repeat(50000)])
 test("reject "+id.slice(0,22),()=>assert.ok(check(id,1,2026).errors.length))
test("all six errors",()=>assert.equal(check("X17A10ZZ0000XYZ01978Z",1,2026).errors.length,6))
for(const code of ["OPC","PTC","GOI","SGC","NPL","FTC","GAP","GAT","ULL","ULT","FLC"])
 test(code,()=>assert.equal(check("U12345TG2020"+code+"000001",1,2026).listing,"Unlisted"))
test("large batch",()=>assert.equal(parseList("AAA-1234\n".repeat(10000)).length,10000))

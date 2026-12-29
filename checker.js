const states = {
 AN:"Andaman and Nicobar Islands", AP:"Andhra Pradesh", AR:"Arunachal Pradesh", AS:"Assam",
 BR:"Bihar", CH:"Chandigarh", CT:"Chhattisgarh", CG:"Chhattisgarh", DD:"Daman and Diu",
 DN:"Dadra and Nagar Haveli", DH:"Dadra and Nagar Haveli and Daman and Diu", DL:"Delhi",
 GA:"Goa", GJ:"Gujarat", HR:"Haryana", HP:"Himachal Pradesh", JK:"Jammu and Kashmir",
 JH:"Jharkhand", KA:"Karnataka", KL:"Kerala", LA:"Ladakh", LD:"Lakshadweep",
 MP:"Madhya Pradesh", MH:"Maharashtra", MN:"Manipur", ML:"Meghalaya", MZ:"Mizoram",
 NL:"Nagaland", OR:"Odisha", OD:"Odisha", PY:"Puducherry", PB:"Punjab", RJ:"Rajasthan",
 SK:"Sikkim", TN:"Tamil Nadu", TG:"Telangana", TS:"Telangana", TR:"Tripura",
 UP:"Uttar Pradesh", UR:"Uttarakhand", UK:"Uttarakhand", UA:"Uttarakhand", WB:"West Bengal"
}
const types = {
 PLC:"Public limited", PTC:"Private limited", OPC:"One-person company",
 GOI:"Central government company", SGC:"State government company", NPL:"Non-profit company",
 FTC:"Private foreign subsidiary", FLC:"Public financial leasing company",
 GAP:"General association (public)", GAT:"General association (private)",
 ULL:"Public unlimited", ULT:"Private unlimited"
}
function check(raw, line, now) {
 const id = raw.trim().replace(/[a-z]/g,c=>c.toUpperCase())
 const errors = []
 const warnings = []
 const row = {line,id,errors,warnings}
 if (/\s/.test(id)) errors.push("Remove internal whitespace.")
 if (id.length <= 12 && (id.includes("-") || /^[A-Z]{3}/.test(id) || id.length===8 && !/^[LU]\d/.test(id))) {
   if (!/^[A-Z]{3}/.test(id)) errors.push("LLPIN must start with three letters A–Z.")
   if (id[3]!=="-") errors.push("Place a hyphen after the third letter.")
   if (!/^\d{4}$/.test(id.slice(id.includes("-")?id.indexOf("-")+1:3))) errors.push("End the LLPIN with exactly four digits.")
   if (!errors.length) Object.assign(row,{entity:"LLP",type:"Limited liability partnership",listing:"N/A",state:"Not encoded",year:"Not encoded"})
   return row
 }
 if (id.length!==21) {
   errors.push(`Got ${id.length} characters. A CIN needs 21 and an LLPIN needs AAA-1234 format.`)
   return row
 }
 const industry=id.slice(1,6), state=id.slice(6,8), year=id.slice(8,12), type=id.slice(12,15)
 if (!/^[LU]/.test(id)) errors.push("Position 1 must be L (listed) or U (unlisted).")
 if (!/^\d{5}$/.test(industry)) errors.push("Industry (2–6) must be five digits.")
 if (!/^[A-Z]{2}$/.test(state)) errors.push("State (7–8) must be two letters.")
 else if (!states[state]) warnings.push(`Unknown state code “${state}” (7–8).`)
 if (!/^\d{4}$/.test(year)||+year<1850||+year>now) errors.push(`Year (9–12) must be four digits from 1850 to ${now}.`)
 if (!/^[A-Z]{3}$/.test(type)) errors.push("Company type (13–15) must be three letters.")
 else if (!types[type]) warnings.push(`Unknown company type “${type}” (13–15).`)
 if (!/^\d{6}$/.test(id.slice(15))) errors.push("Registration (16–21) must be six digits.")
 if (!errors.length) Object.assign(row,{entity:"Company",listing:id[0]==="L"?"Listed":"Unlisted",state:states[state]??state,year,type:types[type]??type})
 return row
}
function statusOf(row) {
 return row.errors.length ? "Invalid" : row.warnings.length ? "Warning" : "Valid"
}
function parseList(value, {reviewUnknown=false}={}) {
 const now = +new Intl.DateTimeFormat("en",{year:"numeric",timeZone:"Asia/Kolkata"}).format(new Date())
 const firstSeen = new Map()
 const rows = []
 value.split(/\r\n?|\n/).forEach((s,i)=>{
   if (!s.trim()) return
   const row = check(s,i+1,now)
   if(!reviewUnknown && row.warnings.length){
     row.errors.push(...row.warnings)
     row.warnings=[]
   }
   if(firstSeen.has(row.id)) row.duplicateOf=firstSeen.get(row.id)
   else firstSeen.set(row.id,row.line)
   rows.push(row)
 })
 return rows
}
if(typeof module!=="undefined") module.exports={check,parseList,statusOf}

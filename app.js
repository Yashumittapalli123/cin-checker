const $ = id=>document.getElementById(id)
const input=$("input")
input.onpaste=event=>{
 const text=event.clipboardData?.getData("text/plain")
 if(!text||text.length<5000)return
 event.preventDefault()
 input.setRangeText(text,input.selectionStart,input.selectionEnd,"end")
 input.oninput()
}
let rows=[], filtered=[], page=0
const size=25
$("help").onclick=()=>document.querySelector("dialog").showModal()
input.onscroll=()=> $("lines").scrollTop=input.scrollTop
input.oninput=()=>{
 const lines=input.value.split(/\r?\n/)
 const count=lines.length
 const filled=lines.filter(s=>s.trim()).length
 $("lines").textContent=Array.from({length:count},(_,i)=>i+1).join("\n")
 input.onscroll()
 $("clear").hidden=!input.value
 $("data").hidden=$("download").disabled=true
 $("empty").hidden=false
 $("hint").textContent=filled ? filled+" identifier"+(filled===1?"":"s") : "One CIN or LLPIN per line"
 $("status").textContent=""
 rows=filtered=[]
}
$("clear").onclick=()=>{input.value="";input.oninput();input.focus()}
$("sample").onclick=()=>{
 input.value="L17110MH1973PLC019786\nAAA-1234\nU72900KA2021PTC123456\nU12345ZZ2020OPC000123\nABC-12X4"
 input.oninput()
 input.focus()
}
$("run").onclick=()=>{
 const reviewUnknown=$("reviewUnknown").checked
 rows=parseList(input.value,{reviewUnknown})
 if(!rows.length){
   $("status").textContent=$("hint").textContent="Enter at least one CIN or LLPIN."
   input.focus()
   return
 }
 const bad=rows.filter(r=>statusOf(r)==="Invalid")
 const warnings=rows.filter(r=>statusOf(r)==="Warning")
 const valid=rows.filter(r=>statusOf(r)==="Valid")
 const duplicates=rows.filter(r=>r.duplicateOf).length
 $("data").hidden=$("download").disabled=false
 $("empty").hidden=true
 $("status").textContent=rows.length+" checked, "+valid.length+" valid, "+warnings.length+" warnings, "+bad.length+" invalid."
 $("summary").textContent=[
   warnings.length?"Check unfamiliar codes against MCA records.":"",
   duplicates?duplicates+" duplicate"+(duplicates===1?"":"s")+" included in totals.":""
 ].filter(Boolean).join(" ")
 $("filters").replaceChildren()
 const groups=[["All",rows],["Valid",valid]]
 if(reviewUnknown) groups.push(["Warnings",warnings])
 groups.push(["Invalid",bad])
 for(const [label,list] of groups){
   const btn=document.createElement("button")
   btn.textContent=label+" ("+list.length+")"
   btn.disabled=!list.length
   btn.onclick=()=>{
     for(const other of $("filters").children)other.setAttribute("aria-pressed",String(other===btn))
     filtered=list
     page=0
     render()
   }
   $("filters").append(btn)
 }
 $("filters").firstChild.click()
 showResults()
}
$("reviewUnknown").onchange=()=>{
 if(rows.length) $("run").click()
}
function showResults(){
 $("results").focus({preventScroll:true})
 $("results").scrollIntoView()
}
function render(){
 const box=$("rows")
 box.replaceChildren()
 for(const r of filtered.slice(page*size,(page+1)*size)){
   const item=document.createElement("article")
   function add(tag,value,name){
     const el=document.createElement(tag)
     el.textContent=value
     if(name)el.dataset.name=name
     item.append(el)
     return el
   }
   const cell=add("span","","Line "+r.line)
   const code=document.createElement("code")
   code.textContent=r.id
   cell.append(code)
   if(r.errors.length){
     item.className="bad"
     add("b","× Invalid")
     add("div",[...r.errors,...r.warnings].join(" "))
   }else{
     if(r.warnings.length) item.className="warn"
     add("b",r.warnings.length?"! Warning":"✓ Valid")
     add("span",r.entity,"Entity")
     add("span",r.state,"State / UT")
     add("span",r.year,"Year")
     add("span",r.type,"Type")
     cell.append(document.createElement("br"),r.listing==="N/A"?"Listing N/A":r.listing)
     if(r.warnings.length) add("div",r.warnings.join(" "))
   }
   if(r.duplicateOf){
     const note=document.createElement("strong")
     note.className="duplicate"
     note.textContent="Duplicate of line "+r.duplicateOf
     cell.append(note)
   }
   box.append(item)
 }
 $("pager").hidden=filtered.length<=size
 $("page").textContent=(page+1)+" / "+Math.ceil(filtered.length/size)
 $("back").disabled=!page
 $("next").disabled=(page+1)*size>=filtered.length
}
$("back").onclick=()=>{page--;render();showResults()}
$("next").onclick=()=>{page++;render();showResults()}
$("download").onclick=()=>{
 const quote=v=>'"'+String(v??"").replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"'
 const csv=["Line,Identifier,Format,Entity,Listing,State,Year,Type,Errors,Warnings,Duplicate of line",...filtered.map(r=>
   [r.line,r.id,statusOf(r),r.entity,r.listing,r.state,r.year,r.type,r.errors.join(" "),r.warnings.join(" "),r.duplicateOf].map(quote).join(",")
 )].join("\r\n")
 const a=document.createElement("a")
 a.href=URL.createObjectURL(new Blob(["\ufeff",csv],{type:"text/csv;charset=utf-8"}))
 a.download="identifier-check.csv"
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}

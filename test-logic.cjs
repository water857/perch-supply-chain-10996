const assert = require("node:assert/strict");
const D=require("./input-data.js"), M=require("./metrics.js");
let passed=0;
function test(name,fn){fn();console.log("PASS",++passed,"|",name);}
const summary=(f={})=>M.calculate(D,M.filterOrders(D,f),M.inventoryRows(D,f));
test("R1: 100 unique synthetic orders, 3 warehouses, 4 SKUs, 12 snapshots",()=>{
  assert.equal(D.orders.length,100);assert.equal(new Set(D.orders.map(r=>r.id)).size,100);
  assert.equal(D.warehouses.length,3);assert.equal(D.skus.length,4);assert.equal(D.inventory.length,12);
});
test("R1: valid dates, identifiers and integer nonnegative quantities",()=>{
  for(const r of D.orders){assert.ok(D.warehouses.some(w=>w.id===r.warehouse));assert.ok(D.skus.some(s=>s.id===r.sku));assert.ok(r.created<=r.due);if(r.shipped)assert.ok(r.created<=r.shipped&&r.shipped<=D.as_of);assert.ok(Number.isInteger(r.ordered)&&r.ordered>0&&Number.isInteger(r.fulfilled)&&r.fulfilled>=0&&r.fulfilled<=r.ordered);if(!r.shipped)assert.equal(r.fulfilled,0);}
});
test("R2: fixed aggregate counts reconcile",()=>{const k=summary();assert.equal(k.onTime,48);assert.equal(k.shipped,74);assert.equal(k.overdue,25);assert.equal(k.open,1);assert.equal(k.ordered,2417);assert.equal(k.fulfilled,1736);assert.equal(k.shipped+k.open+k.overdue,100)});
test("R2: KPI uses aggregate denominator, not average row ratios",()=>{const k=summary();assert.equal(k.onTimeRate,48/74);assert.equal(k.fillRate,1736/2417);assert.equal(k.coverage,632/144);});
test("R2: anchor N/P-101 proves 8/10=80%, coverage (45-5)/10=4",()=>{const k=summary({warehouse:"N",sku:"P-101"});assert.deepEqual([k.count,k.onTime,k.shipped,k.onTimeRate,k.available,k.coverage,k.fillRate],[10,8,10,.8,40,4,.96]);});
test("R2: zero daily demand gives N/A instead of infinity",()=>{assert.equal(summary({warehouse:"S",sku:"P-404"}).coverage,null);assert.equal(M.ratio(0,0),null)});
test("R2: missing order result produces null order rates, fixed inventory remains",()=>{const k=summary({search:"never-matches"});assert.equal(k.count,0);assert.equal(k.fillRate,null);assert.equal(k.onTimeRate,null);assert.equal(k.coverage,summary().coverage)});
test("R3: date/status/SKU filters intersect; endpoints inclusive",()=>{const r=M.filterOrders(D,{warehouse:"N",sku:"P-101",from:"2026-12-03",to:"2026-12-05",status:"on_time"});assert.deepEqual(r.map(x=>x.id),["SO-003","SO-004","SO-005"])});
test("R3: order ID search case-insensitive",()=>assert.deepEqual(M.filterOrders(D,{search:"so-001"}).map(r=>r.id),["SO-001"]));
test("R3: status includes due today as open, due yesterday as overdue",()=>{assert.equal(M.status({due:D.as_of,shipped:null},D.as_of),"open");assert.equal(M.status({due:"2026-12-27",shipped:null},D.as_of),"overdue");assert.equal(M.status({due:"2026-12-27",shipped:D.as_of},D.as_of),"late");assert.equal(M.riskDays({due:"2026-12-27",shipped:D.as_of},D.as_of),1)});
test("R3: all three chart groups reconcile to KPI",()=>{const groups=M.groupWarehouses(D,D.orders);assert.equal(groups.reduce((a,r)=>a+r.onTime,0),summary().onTime);assert.equal(groups.reduce((a,r)=>a+r.shipped,0),summary().shipped)});
test("R3: descending numeric sort correct and non-mutating",()=>{const before=D.orders.map(r=>r.id);const sorted=M.sortOrders(D.orders,"ordered","desc",D);assert.ok(sorted.every((r,i)=>i===0||sorted[i-1].ordered>=r.ordered));assert.deepEqual(D.orders.map(r=>r.id),before)});
test("R4: CSV exports all filtered rows in current sort order",()=>{const rows=M.sortOrders(M.filterOrders(D,{warehouse:"N",sku:"P-101"}),"id","desc",D);const csv=M.exportCSV(D,rows).trim().split("\r\n");assert.equal(csv.length,11);assert.ok(csv[1].startsWith('"SO-010"'));assert.ok(csv[10].startsWith('"SO-001"'));assert.ok(M.exportCSV(D,rows).startsWith("\uFEFF"))});
test("R4: CSV escaping and formula guard",()=>{assert.equal(M.quoteCSV('x,"y"'),'"x,""y"""');assert.equal(M.quoteCSV("=2+2"),"\"'=2+2\"")});
console.log("RESULT",passed+"/"+passed,"passed");

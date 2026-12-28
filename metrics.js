/* Original offline business logic; all dates are ISO UTC calendar strings. */
(function (root) {
  "use strict";
  const DAYS = 86400000;
  const DAY = /^\d{4}-\d{2}-\d{2}$/;
  const asDay = (value) => DAY.test(value || "") ? Date.parse(value + "T00:00:00Z") / DAYS : NaN;
  const ratio = (num, den) => den > 0 ? num / den : null;
  function status(order, asOf) {
    return order.shipped ? (order.shipped <= order.due ? "on_time" : "late")
      : (order.due < asOf ? "overdue" : "open");
  }
  function filterOrders(data, filters) {
    const q = String(filters.search || "").trim().toLowerCase();
    return data.orders.filter(row => (
      (!filters.warehouse || row.warehouse === filters.warehouse) &&
      (!filters.sku || row.sku === filters.sku) &&
      (!filters.from || row.created >= filters.from) &&
      (!filters.to || row.created <= filters.to) &&
      (!filters.status || status(row,data.as_of)===filters.status) &&
      (!q || row.id.toLowerCase().includes(q) ||
       (data.skus.find(s => s.id===row.sku)?.name || "").toLowerCase().includes(q) ||
       row.sku.toLowerCase().includes(q))
    ));
  }
  function inventoryRows(data, filters) {
    return data.inventory.filter(row =>
      (!filters.warehouse || row.warehouse===filters.warehouse) &&
      (!filters.sku || row.sku===filters.sku)
    ).map(row => {
      const available = Math.max(0,row.on_hand-row.reserved);
      return {...row,available,coverage:ratio(available,row.daily_demand)};
    });
  }
  function calculate(data, rows, inventory) {
    let onTime=0, shipped=0, overdue=0, open=0, ordered=0, fulfilled=0;
    for (const row of rows) {
      const s=status(row,data.as_of);
      if(s==="on_time")onTime++;
      if(row.shipped)shipped++;
      if(s==="overdue")overdue++;
      if(s==="open")open++;
      ordered+=row.ordered;fulfilled+=row.fulfilled;
    }
    const available=inventory.reduce((a,r)=>a+r.available,0);
    const daily=inventory.reduce((a,r)=>a+r.daily_demand,0);
    return {count:rows.length,onTime,shipped,overdue,open,ordered,fulfilled,available,daily,
      onTimeRate:ratio(onTime,shipped),fillRate:ratio(fulfilled,ordered),coverage:ratio(available,daily)};
  }
  function groupWarehouses(data, rows) {
    return data.warehouses.map(w => {
      const r=rows.filter(x=>x.warehouse===w.id);
      return {warehouse:w,...calculate(data,r,[])};
    });
  }
  function riskDays(r,asOf){
    return Math.max(0,asDay(r.shipped||asOf)-asDay(r.due));
  }
  function sortOrders(rows,key,dir,data){
    const get = r => key==="status" ? status(r,data.as_of)
      : key==="delay" ? riskDays(r,data.as_of) : r[key] ?? "";
    return [...rows].sort((a,b) => {
      const av=get(a),bv=get(b),c=typeof av==="number"&&typeof bv==="number" ? av-bv : String(av).localeCompare(String(bv),"en");
      return (dir==="desc"?-c:c) || a.id.localeCompare(b.id);
    });
  }
  function quoteCSV(value){
    let v=String(value??"");
    // Prevent spreadsheet evaluation of unexpected text beginning with a formula marker.
    if (/^[=+\-@\t\r]/.test(v)) v="'"+v;
    return '"'+v.replace(/"/g,'""')+'"';
  }
  function exportCSV(data, rows){
    const header=["订单号","仓库","SKU","创建日期","承诺发运日","实际发运日","订购量","已发量","状态","延误天数"];
    const lines=[header,...rows.map(r=>[r.id,r.warehouse,r.sku,r.created,r.due,r.shipped||"",r.ordered,r.fulfilled,status(r,data.as_of),riskDays(r,data.as_of)])];
    return "\uFEFF"+lines.map(line=>line.map(quoteCSV).join(",")).join("\r\n")+"\r\n";
  }
  const api={ratio,status,filterOrders,inventoryRows,calculate,groupWarehouses,riskDays,sortOrders,exportCSV,quoteCSV};
  if(typeof module!=="undefined" && module.exports)module.exports=api;else root.PerchMetrics=api;
})(globalThis);

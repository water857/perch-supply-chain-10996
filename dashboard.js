"use strict";
(() => {
  const D=window.PerchData,M=window.PerchMetrics;
  const el=id=>document.getElementById(id);
  const STATUS={on_time:"准时发运",late:"延期发运",overdue:"未发逾期",open:"待发未逾期"};
  const fields=["warehouse","sku","from","to","status","search"];
  const state={sort:"id",dir:"asc",page:1,allInventory:false,rows:[]};
  const pageSize=10;
  const pct=v=>v===null?"N/A":(v*100).toFixed(1)+"%";
  const n=v=>Number(v).toLocaleString("en-US");
  const coverage=v=>v===null?"N/A":v.toFixed(1)+" 天";
  const name=(list,id)=>list.find(x=>x.id===id)?.name||id;
  const make=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x};
  const filters=()=>Object.fromEntries(fields.map(id=>[id,el(id).value]));
  function initSelect(id,list,all){el(id).append(new Option(all,""));for(const row of list)el(id).append(new Option(row.name+" · "+row.id,row.id))}
  initSelect("warehouse",D.warehouses,"全部仓库");
  initSelect("sku",D.skus,"全部商品");
  function setBar(id,value){el(id).style.width=(Math.max(0,Math.min(1,value??0))*100)+"%"}
  function drawChart(rows,f){
    const chart=el("warehouse-chart");chart.replaceChildren();
    for(const g of M.groupWarehouses(D,rows)){
      const button=make("button","chart-row"+(f.warehouse===g.warehouse.id?" active":""),"");
      button.type="button";button.dataset.warehouse=g.warehouse.id;
      button.setAttribute("aria-label",g.warehouse.name+" 准时发运率 "+pct(g.onTimeRate)+"，筛选仓库");
      button.setAttribute("aria-pressed",String(f.warehouse===g.warehouse.id));
      const label=make("span","warehouse-label",g.warehouse.name);
      label.append(make("small","",g.warehouse.region));
      const stack=make("span","stack");
      if(g.shipped){const a=make("i","ontime");a.style.width=(100*g.onTime/g.shipped)+"%";const b=make("i","late");b.style.width=(100*(g.shipped-g.onTime)/g.shipped)+"%";stack.append(a,b);}
      const value=make("span","chart-value",pct(g.onTimeRate));value.append(make("small","",g.onTime+"/"+g.shipped+" 单"));
      button.append(label,stack,value);button.addEventListener("click",()=>{el("warehouse").value=f.warehouse===g.warehouse.id?"":g.warehouse.id;state.page=1;render()});
      chart.append(button);
    }
  }
  function drawInventory(inventory){
    const sorted=[...inventory].sort((a,b)=>(a.coverage??Infinity)-(b.coverage??Infinity)||a.warehouse.localeCompare(b.warehouse)||a.sku.localeCompare(b.sku));
    const risky=sorted.filter(r=>r.coverage!==null&&r.coverage<3);
    el("risk-count").textContent=risky.length+" 项低库存";
    const visible=state.allInventory?sorted:sorted.slice(0,4);
    const list=el("risk-list");list.replaceChildren();
    for(const r of visible){
      const line=make("div","risk-line "+(r.coverage===null?"na":r.coverage<3?"low":""));
      const nameCell=make("div");nameCell.append(make("strong","",name(D.skus,r.sku)),make("small","",name(D.warehouses,r.warehouse)+" · "+r.sku));
      const available=make("div","",n(r.available)+" 件");available.append(make("small","","可用库存"));
      const value=make("b","",coverage(r.coverage));line.append(nameCell,available,value);list.append(line);
    }
    if(!visible.length)list.append(make("p","empty","没有匹配的库存快照"));
    el("risk-toggle").hidden=sorted.length<=4;
    el("risk-toggle").textContent=state.allInventory?"收起库存":"查看全部库存";
    el("risk-toggle").setAttribute("aria-expanded",String(state.allInventory));
  }
  function drawRows(rows){
    const count=rows.length, maxPage=Math.max(1,Math.ceil(count/pageSize));state.page=Math.min(state.page,maxPage);
    const start=(state.page-1)*pageSize,entries=rows.slice(start,start+pageSize);
    const body=el("rows");body.replaceChildren();
    for(const r of entries){
      const tr=make("tr");tr.dataset.orderId=r.id;
      const cell=(text)=>make("td","",text);
      const details=make("td");details.append(make("strong","",name(D.warehouses,r.warehouse)),make("small","",r.sku+" · "+name(D.skus,r.sku)));
      const qty=make("td");qty.append(make("strong","",r.fulfilled+" / "+r.ordered),make("small","","已发 / 订购"));
      const status=make("td"),s=M.status(r,D.as_of);status.append(make("span","badge "+s,STATUS[s]));
      tr.append(cell(r.id),details,cell(r.created),cell(r.due),cell(r.shipped||"—"),qty,status,cell(M.riskDays(r,D.as_of)+" 天"));body.append(tr);
    }
    if(!entries.length){const tr=make("tr"),td=make("td","empty","无匹配订单，请调整筛选条件。");td.colSpan=8;tr.append(td);body.append(tr)}
    el("row-count").textContent=count+" 条订单";
    el("page-info").textContent=count? "显示 "+(start+1)+"–"+Math.min(start+pageSize,count)+" / "+count+" 条（第 "+state.page+"/"+maxPage+" 页）":"显示 0 / 0 条";
    el("prev").disabled=state.page<=1;el("next").disabled=state.page>=maxPage;
    document.querySelectorAll("[data-sort]").forEach(b=>{const th=b.closest("th");if(b.dataset.sort===state.sort)th.setAttribute("aria-sort",state.dir==="asc"?"ascending":"descending");else th.removeAttribute("aria-sort")});
  }
  function render(){
    const f=filters(),invalid=!!(f.from&&f.to&&f.from>f.to);
    el("date-error").hidden=!invalid;
    const rows=invalid?[]:M.filterOrders(D,f);
    const inventory=M.inventoryRows(D,f);
    const k=M.calculate(D,rows,inventory);
    el("filter-summary").textContent=rows.length+" / "+D.orders.length+" 条订单";
    el("on-time").textContent=pct(k.onTimeRate);el("on-time-sub").textContent=k.onTime+" / "+k.shipped+" 单已发准时";setBar("on-time-bar",k.onTimeRate);
    el("overdue").textContent=n(k.overdue)+" 单";el("overdue-sub").textContent="未发未逾期 "+k.open+" 单";setBar("overdue-bar",M.ratio(k.overdue,k.count));
    el("fill").textContent=pct(k.fillRate);el("fill-sub").textContent=n(k.fulfilled)+" / "+n(k.ordered)+" 件";setBar("fill-bar",k.fillRate);
    el("coverage").textContent=coverage(k.coverage);el("coverage-sub").textContent="可用 "+n(k.available)+" 件 / 日均需求 "+n(k.daily)+" 件";
    drawChart(rows,f);drawInventory(inventory);
    state.rows=M.sortOrders(rows,state.sort,state.dir,D);drawRows(state.rows);
    el("export").disabled=invalid||!rows.length;
  }
  fields.forEach(id=>el(id).addEventListener(id==="search"?"input":"change",()=>{state.page=1;render()}));
  el("reset").addEventListener("click",()=>{fields.forEach(id=>el(id).value="");state.page=1;state.sort="id";state.dir="asc";state.allInventory=false;render()});
  document.querySelectorAll("[data-sort]").forEach(button=>button.addEventListener("click",()=>{
    const key=button.dataset.sort;if(state.sort===key)state.dir=state.dir==="asc"?"desc":"asc";else{state.sort=key;state.dir="asc"}state.page=1;render();
  }));
  el("prev").addEventListener("click",()=>{state.page=Math.max(1,state.page-1);drawRows(state.rows)});
  el("next").addEventListener("click",()=>{state.page++;drawRows(state.rows)});
  el("risk-toggle").addEventListener("click",()=>{state.allInventory=!state.allInventory;drawInventory(M.inventoryRows(D,filters()))});
  el("export").addEventListener("click",()=>{
    const blob=new Blob([M.exportCSV(D,state.rows)],{type:"text/csv;charset=utf-8"});
    const href=URL.createObjectURL(blob),a=make("a");a.href=href;a.download="perch-shipments-2026-12-28.csv";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),1000);
  });
  render();
})();

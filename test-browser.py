"""Optional UI verification, requires Python Playwright and Chromium installed.
Run: python test-browser.py --chromium /path/to/chromium --output evidence-dir
Only local file URLs are loaded. The app itself needs no test dependencies."""
from pathlib import Path
import argparse,csv,io,json
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser()
parser.add_argument("--chromium",required=True)
parser.add_argument("--output",default="browser-evidence")
args=parser.parse_args()
root=Path(__file__).resolve().parent
out=Path(args.output).resolve();out.mkdir(parents=True,exist_ok=True)
uri=(root/"index.html").as_uri()
checks=0
def check(value,description):
    global checks
    assert value,description
    checks+=1
    print(f"PASS {checks:02d} | {description}",flush=True)

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=args.chromium,headless=True,args=["--no-sandbox","--disable-dev-shm-usage","--disable-gpu"])
    print("Chromium",browser.version,flush=True)
    context=browser.new_context(viewport={"width":1440,"height":1000},accept_downloads=True)
    external=[];errors=[]
    def guard(route):
        if not route.request.url.startswith(("file:","blob:","data:")):
            external.append(route.request.url);route.abort()
        else: route.continue_()
    context.route("**/*",guard)
    page=context.new_page()
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.goto(uri)
    page.wait_for_selector("#on-time")
    def text(sel):return page.locator(sel).inner_text().strip()
    check(text("#row-count")=="100 条订单" and text("#on-time")=="64.9%" and text("#overdue")=="25 单" and text("#fill")=="71.8%" and text("#coverage")=="4.4 天","R1/R2 initial 100 rows and exact four display KPIs")
    check(page.locator("tbody tr[data-order-id]").count()==10 and text("#page-info")=="显示 1–10 / 100 条（第 1/10 页）","R3 first page displays ten orders")
    check(page.evaluate("document.documentElement.scrollWidth <= innerWidth"),"R5 desktop viewport has no page horizontal overflow")
    page.screenshot(path=str(out/"desktop.png"),full_page=True)
    page.select_option("#warehouse","N");page.select_option("#sku","P-101")
    check(text("#row-count")=="10 条订单" and text("#on-time")=="80.0%" and text("#coverage")=="4.0 天" and text("#fill")=="96.0%","R2 anchor 8/10 on-time, 40 available /10 daily, 96/100 fulfilled")
    check(text("#coverage-sub")=="可用 40 件 / 日均需求 10 件" and page.locator(".chart-row.active").get_attribute("data-warehouse")=="N","R3 chart selection and inventory KPI linked")
    page.screenshot(path=str(out/"filtered.png"),full_page=True)
    page.select_option("#status","late")
    check(text("#row-count")=="2 条订单" and text("#on-time")=="0.0%" and text("#coverage")=="4.0 天","R2/R3 status filter changes orders not inventory snapshot")
    page.click("#reset")
    page.locator(".chart-row[data-warehouse='E']").click()
    check(page.input_value("#warehouse")=="E" and "100 条" not in text("#row-count"),"R3 chart click filters warehouse")
    page.select_option("#warehouse","S");page.select_option("#sku","P-404")
    check(text("#coverage")=="N/A","R2 zero demand visible as N/A")
    page.click("#reset")
    page.fill("#from","2026-12-20");page.fill("#to","2026-12-01")
    check(page.locator("#date-error").is_visible() and page.locator("#export").is_disabled() and text("#row-count")=="0 条订单","R3 invalid range error and disabled export")
    page.click("#reset")
    page.fill("#search","so-001")
    check(text("#row-count")=="1 条订单" and page.locator("tbody tr").get_attribute("data-order-id")=="SO-001","R3 case-insensitive search")
    page.fill("#search","no-such-id")
    check(text("#on-time")=="N/A" and text("#fill")=="N/A" and page.locator("#export").is_disabled(),"R2/R3 empty result rates N/A")
    page.click("#reset")
    page.click("#next");check(page.locator("tbody tr").first.get_attribute("data-order-id")=="SO-011","R3 next page")
    page.locator("[data-sort=id]").click()
    check(page.locator("tbody tr").first.get_attribute("data-order-id")=="SO-100","R3 descending sort resets page")
    page.select_option("#warehouse","N");page.select_option("#sku","P-101")
    with page.expect_download() as d:page.click("#export")
    download=d.value;download.save_as(out/"filtered.csv")
    content=(out/"filtered.csv").read_bytes()
    rows=list(csv.reader(io.StringIO(content.decode("utf-8-sig"))))
    check(len(rows)==11 and rows[1][0]=="SO-010" and rows[-1][0]=="SO-001","R4 real downloaded CSV matches all ten filtered sorted orders")
    page.click("#reset");page.click("#risk-toggle")
    check(page.locator(".risk-line").count()==12 and page.locator("#risk-toggle").get_attribute("aria-expanded")=="true","R3 expanded inventory list contains twelve snapshots")
    page.click("#risk-toggle");check(page.locator(".risk-line").count()==4,"R3 collapse inventory list")
    page.set_viewport_size({"width":390,"height":844});page.wait_for_timeout(150)
    check(page.evaluate("document.documentElement.scrollWidth <= innerWidth"),"R5 390px mobile no page horizontal overflow")
    check(page.locator(".table-wrap").evaluate("(x)=>x.scrollWidth>x.clientWidth"),"R5 detail table horizontal overflow contained inside its own scroll region")
    check(page.locator("#export").is_visible() and page.locator("#warehouse").is_visible(),"R5 mobile filters and export visible")
    page.screenshot(path=str(out/"mobile.png"),full_page=True)
    check(not errors,"R5 no uncaught page errors")
    check(not external,"R5 no requested external resources")
    browser.close()
print(f"RESULT {checks}/{checks} passed")

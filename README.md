# 栖木工坊 | Perch Workshop Supply Chain
原创合成 Visual Coding 供应链数据看板 · ClawHunt #10996。100笔虚构订单、三个仓、四个SKU。无需后端、联网、注册、真实业务数据或付费服务。

## 直接运行
将仓库下载/克隆后，双击 index.html（所有依赖为同目录静态文件）；也可以：

```sh
python -m http.server 8000
# open http://127.0.0.1:8000/
```

## 交付文件
- brief.md：原始需求、业务验收、模拟需求演进
- input-spec.md / input-data.js：输入数据、字段字典、固定测试锚点及原始视觉规格
- index.html / style.css / metrics.js / dashboard.js：完整可运行参考成品
- rubric.md：明确的视觉、功能、数值二元验收标准及人工验收步骤
- test-logic.cjs / test-browser.py：可复现的自动化逻辑及真实浏览器交互测试
- test-results.txt：实际清洁环境运行日志
- desktop.png / filtered.png / mobile.png：实际 Chromium截图
- filtered.csv：真实界面导出的排序后筛选明细
- LICENSE.md：原创AI合成材料来源和允许训练、评测、改写的授权说明

## 验证
仅运行项目无需安装任何依赖。逻辑测试需要 Node.js；浏览器测试需要 Python Playwright 与 Chromium（不随本项目分发）。

```sh
node test-logic.cjs
python test-browser.py --chromium /absolute/path/to/chromium --output ./new-evidence
```

实测 Linux x86_64、Node24.24.0、Chromium158.0.8127.0（本地文件访问，无外部网络资源）。逻辑14/14，真实浏览器21/21，截图1440px桌面及390px手机。CSV真实下载，核对10条固定筛选记录。固定日2026-12-28，不读取系统当前时间，以确保可复现。

## 设计说明
订单期间过滤仅用于订单；库存是固定观察日快照，只按仓库及SKU筛选。准时发运率为已发订单子集中的准时单数比；数量履约为汇总已发件数除汇总订购件数。零分母N/A。完整口径详见 input-spec.md。品牌、输入和所有代码均新建原创，并非真人客户作品。

// ===== i18n Translation System =====
const i18n = {
  zh: {
    // Nav
    'nav.brand': '⚙ 坦途咨询',
    'nav.pain': '企业痛点',
    'nav.service': '我们的服务',
    'nav.products': '覆盖品种',
    'nav.about': '关于我们',
    'nav.contact': '立即咨询',
    // Hero
    'hero.tag': '🔩 螺纹钢 · 铜 · 铝 · 白糖 — 现货采购策略专家',
    'hero.title1': '用数据驱动的采购策略',
    'hero.title2': '让每一吨原材料都买在低点',
    'hero.subtitle': '专注大宗原材料价格趋势分析，帮助企业建立科学的采购决策体系，降低 5%-15% 原材料采购成本',
    'hero.cta1': '免费获取采购建议 →',
    'hero.cta2': '了解我们的服务',
    // Cases
    'cases.label': '合作案例',
    'cases.title': '用实际效果说话',
    'cases.desc': '以下案例均已脱敏处理，效果数据经企业确认',
    'cases.c1.label': '案例一 · 螺纹钢',
    'cases.c1.bg': '客户背景',
    'cases.c1.bgText': '华东某紧固件制造企业，年采购螺纹钢约 8000 吨，采购决策依赖老板经验判断。',
    'cases.c1.problem': '面临问题',
    'cases.c1.problemText': '2023 年螺纹钢价格波动剧烈，企业两次在高位大量囤货，导致库存成本超支 230 万元。',
    'cases.c1.solution': '我们的方案',
    'cases.c1.solutionText': '建立螺纹钢季节性分析 + 库存周期模型，为采购部提供月度采购窗口建议和安全库存区间。',
    'cases.c1.result': '📊 合作成果',
    'cases.c1.resultText': '合作首年采购成本同比下降 8.7%，节省约 312 万元',
    'cases.c2.label': '案例二 · 电解铜',
    'cases.c2.bgText': '华南某电线电缆厂，年用铜量约 3000 吨，铜材成本占总成本 70% 以上。',
    'cases.c2.problemText': '铜价受国际宏观影响大，企业采购节奏完全被动，某季度因铜价暴涨导致订单亏损。',
    'cases.c2.solutionText': '搭建铜价宏观-产业双因子模型，结合 TC/RC 加工费变化，提前 2-4 周发出采购预警。',
    'cases.c2.resultText': '采购成本较行业均值低 5.4%，年节省约 186 万元',
    'cases.c3.label': '案例三 · 电解铝',
    'cases.c3.bgText': '西南某铝型材加工企业，年用铝棒约 5000 吨，受云南限电政策影响巨大。',
    'cases.c3.problemText': '每年枯水期铝价跳涨，企业无提前备货方案，频繁在价格高位被迫采购。',
    'cases.c3.solutionText': '跟踪云南电力政策 + 电解铝运行产能变化，制定枯水期/丰水期的差异化采购节奏。',
    'cases.c3.resultText': '高位采购量减少 62%，年节省约 148 万元',
    'cases.disclaimer': '* 以上案例均已脱敏处理，效果因企业情况、市场环境而异，不构成业绩承诺',
    // Pain
    'pain.label': '企业痛点',
    'pain.title': '你是否正在被这些问题困扰？',
    'pain.desc': '原材料成本占金属加工企业总成本的 60% 以上，采购时机的选择直接决定利润空间',
    'pain.p1.title': '凭经验采购，总是错过低点',
    'pain.p1.text': '市场波动快、信息不对称，单凭经验判断往往"买涨不买跌"，每次采购多花 3%-8% 的成本而不自知。',
    'pain.p2.title': '库存策略失误，资金被套牢',
    'pain.p2.text': '担心涨价而大量囤货，结果价格下跌库存贬值；不敢囤货时偏偏价格暴涨，生产成本失控。',
    'pain.p3.title': '价格波动吃掉全部利润',
    'pain.p3.text': '加工利润本就微薄，一次采购失误就可能让整个季度的利润归零，企业抗风险能力越来越弱。',
    'pain.chart.title': '传统采购 vs 策略采购 — 成本对比',
    'pain.chart.bar1': '传统经验采购',
    'pain.chart.bar1cost': '+8.2% 超额成本',
    'pain.chart.bar2': '行业平均水平',
    'pain.chart.bar2cost': '+3.5% 超额成本',
    'pain.chart.bar3': '坦途策略采购',
    'pain.chart.bar3cost': '基准成本',
    'pain.chart.note': '* 基于近三年螺纹钢现货采购数据模拟，指数化对比',
    // Service
    'service.label': '解决方案',
    'service.title': '数据驱动的采购决策体系',
    'service.desc': '我们不是做期货投机，而是基于产业基本面和历史数据，为现货采购提供科学依据',
    'service.flow1': '📡 市场数据采集监控',
    'service.flow2': '🔍 多维度趋势分析',
    'service.flow3': '🎯 采购时机策略建议',
    'service.flow4': '✅ 成本优化利润提升',
    'service.s1.title': '价格走势分析报告',
    'service.s1.text': '周报 + 月报双覆盖，涵盖螺纹钢、铜、铝、白糖四大品种的供需基本面、库存变化、季节性规律和技术面分析，让您对市场脉络一目了然。',
    'service.s2.title': '采购时机策略建议',
    'service.s2.text': '根据价格周期模型，给出具体的采购窗口期建议——什么时候该出手、什么时候该等待、每次采购多少量，把决策从"拍脑袋"变成"看数据"。',
    'service.s3.title': '风险预警与库存管理',
    'service.s3.text': '当市场出现异常波动信号时第一时间预警，帮助企业动态调整安全库存水平，避免高位套牢或低位踏空。',
    'service.s4.title': '定制化企业采购方案',
    'service.s4.text': '结合您的生产节奏、资金状况和库存容量，量身定制年度采购计划，做到"一企一策"，让采购策略真正落地执行。',
    // Products
    'products.label': '覆盖品种',
    'products.title': '四大核心品种深度覆盖',
    'products.desc': '覆盖金属与农产品两大板块，每个品种都有独立的价格分析模型',
    'products.rebar.name': '螺纹钢',
    'products.rebar.text': '建筑工业的脊梁。螺纹钢价格受房地产、基建、环保限产、铁矿石成本等多重因素影响，季节性规律明显。我们建立了覆盖宏观—产业—库存—基差的多维度分析框架。',
    'products.rebar.tag1': '季节性分析',
    'products.rebar.tag2': '库存周期',
    'products.rebar.tag3': '基差跟踪',
    'products.cu.name': '电解铜',
    'products.cu.text': '工业经济的晴雨表。铜价受全球宏观、矿端供应、冶炼产能、新能源需求等多维度驱动，波动剧烈。我们追踪 TC/RC 加工费、全球显性库存、下游开工率等核心指标。',
    'products.cu.tag1': '宏观驱动',
    'products.cu.tag2': '供需平衡表',
    'products.cu.tag3': 'TC/RC 跟踪',
    'products.al.name': '电解铝',
    'products.al.text': '高能耗品种的代表。铝价核心看电力成本和氧化铝价格，同时受产能天花板、云南季节性限电、新能源汽车轻量化需求等因素驱动。',
    'products.al.tag1': '成本曲线',
    'products.al.tag2': '产能跟踪',
    'products.al.tag3': '电力政策',
    'products.sugar.name': '白糖',
    'products.sugar.text': '农产品周期的标杆品种。糖价受甘蔗种植面积、主产国天气（巴西/印度/泰国）、原油-乙醇比价、进出口政策等多重因素驱动，周期性特征显著。',
    'products.sugar.tag1': '天气模型',
    'products.sugar.tag2': '种植周期',
    'products.sugar.tag3': '政策跟踪',
    'products.chart.title': '— 近12个月价格区间',
    'products.chart.index': '指数化',
    'products.chart.m12': '12个月前',
    'products.chart.m6': '6个月前',
    'products.chart.now': '当前',
    'products.chart.note': '虚线：策略采购均价趋势',
    // About
    'about.label': '关于我们',
    'about.title': '深耕大宗商品行业，专注现货采购策略',
    'about.text1': '我们是一支专注于大宗商品现货采购策略的咨询团队。与期货投机的思路完全不同——我们的核心逻辑是：基于产业基本面、历史价格规律和供需结构，帮助实体企业在采购端做出最优决策。',
    'about.text2': '团队核心成员深耕黑色金属、有色金属和农产品行业超过十年，积累了大量的现货价格数据、产业调研经验和采购实操案例。我们不做金融投机，只做一件事：让制造企业的采购部门从"成本中心"变成"利润中心"。',
    'about.stat1': '10+',
    'about.stat1Label': '年行业研究经验',
    'about.stat2': '200+',
    'about.stat2Label': '家企业采购咨询案例',
    'about.stat3': '4',
    'about.stat3Label': '大核心品种全覆盖',
    'about.why.title': '为什么选择我们？',
    'about.why.1': '现货实战 — 不搞期货投机，只专注企业真实采购场景',
    'about.why.2': '数据驱动 — 基于十年以上的产业数据库和量化模型',
    'about.why.3': '一企一策 — 每个企业情况不同，方案完全定制化',
    'about.why.4': '效果可量化 — 用采购成本的实际降幅来检验服务价值',
    // Contact
    'contact.label': '联系我们',
    'contact.title': '迈出降本增效的第一步',
    'contact.desc': '留下您的信息，我们会在 24 小时内与您联系，提供一次免费的采购策略诊断',
    'contact.name': '姓名 *',
    'contact.namePH': '您的姓名',
    'contact.company': '公司名称 *',
    'contact.companyPH': '您所在的企业',
    'contact.phone': '手机号 / 微信 *',
    'contact.phonePH': '方便我们联系您',
    'contact.product': '主要采购品种',
    'contact.productOpt1': '请选择',
    'contact.productOpt2': '螺纹钢',
    'contact.productOpt3': '铜',
    'contact.productOpt4': '铝',
    'contact.productOpt5': '白糖',
    'contact.productOpt6': '多种/其他',
    'contact.message': '需求简述',
    'contact.messagePH': '请简要描述您的采购规模和遇到的困难（可选）',
    'contact.submit': '提交咨询请求 →',
    'contact.submitting': '提交中...',
    'contact.success': '✅ 提交成功！我们会在 24 小时内与您联系。',
    'contact.fail': '表单暂时无法提交，请直接通过微信或邮件联系我们。',
    'contact.direct': '直接联系',
    'contact.wechat': '微信扫码添加',
    'contact.process': '服务流程',
    'contact.step1': '提交咨询 → 免费初步诊断',
    'contact.step2': '深度沟通 → 定制服务方案',
    'contact.step3': '签约合作 → 正式交付服务',
    'contact.step4': '持续跟踪 → 动态优化策略',
    // Footer
    'footer.tagline': '大宗原材料采购策略专家 — 让数据为您的采购决策保驾护航',
    'footer.copyright': '© 2026 坦途咨询. 本站内容仅供信息参考，不构成投资建议。',
    // Weekly
    'weekly.label': '每周价格观察',
    'weekly.title': '市场脉搏，每周把脉',
    'weekly.desc': '每周更新四大品种价格动态与采购策略建议，关注我们不迷路',
    'weekly.e1.date': '6月25日 · 第26周',
    'weekly.e1.author': '坦途咨询',
    'weekly.e1.verdict': '⚠️ 螺纹钢：观望，不宜追涨',
    'weekly.e1.text': '本周螺纹钢期货主力合约小幅反弹，现货市场成交一般。华东地区库存仍在累积，下游需求未见明显放量。铁矿石价格高位回落，成本支撑减弱。建议当前价位不宜大量囤货，维持低库存运行，等待 7 月初更明确的信号。',
    'weekly.e1.tag1': '螺纹钢：观望',
    'weekly.e1.tag2': '铜：逢低可少量补库',
    'weekly.e1.tag3': '铝：正常节奏',
    'weekly.e2.date': '6月18日 · 第25周',
    'weekly.e2.author': '坦途咨询',
    'weekly.e2.verdict': '✅ 铜：窗口期已到，建议补库',
    'weekly.e2.text': '铜价本周回落到近两个月低点，TC/RC 加工费持续走低预示矿端供应偏紧，全球显性库存下降趋势未变。我们认为当前价位是较好的补库窗口，建议将库存补充至 30-40 天正常水平。如果铜价进一步下跌 2%-3%，可再加大力度。',
    'weekly.e2.tag1': '螺纹钢：观望',
    'weekly.e2.tag2': '铜：建议补库',
    'weekly.e2.tag3': '白糖：关注巴西天气',
    'weekly.e3.date': '6月11日 · 第24周',
    'weekly.e3.author': '坦途咨询',
    'weekly.e3.verdict': '🔶 铝：枯水期前提前布局',
    'weekly.e3.text': '云南即将进入丰水期，电解铝运行产能有望逐步恢复，短期铝价有回调压力。但考虑到全年产能天花板不变，三季度新能源车和光伏需求旺季，建议在丰水期价格回调时逐步建仓，为下半年备货。当前位置不宜清仓，保持 20-25 天库存即可。',
    'weekly.e3.tag1': '螺纹钢：可择机补库',
    'weekly.e3.tag2': '铜：正常节奏',
    'weekly.e3.tag3': '铝：提前布局',
    'weekly.cta': '订阅每周分析，不错过采购时机 →',
  },

  en: {
    'nav.brand': '⚙ Tantu Advisory',
    'nav.pain': 'Challenges',
    'nav.service': 'Services',
    'nav.products': 'Coverage',
    'nav.about': 'About',
    'nav.contact': 'Contact Us',
    // Hero
    'hero.tag': '🔩 Rebar · Copper · Aluminum · Sugar — Procurement Strategy Expert',
    'hero.title1': 'Data-Driven Procurement Strategies',
    'hero.title2': 'Buy Every Ton at the Lowest Price',
    'hero.subtitle': 'Specializing in commodity price trend analysis, helping enterprises build scientific procurement systems to reduce raw material costs by 5%-15%',
    'hero.cta1': 'Get Free Consultation →',
    'hero.cta2': 'Learn More',
    // Cases
    'cases.label': 'Case Studies',
    'cases.title': 'Proven Results',
    'cases.desc': 'All cases anonymized. Results verified by client companies.',
    'cases.c1.label': 'Case 1 · Steel Rebar',
    'cases.c1.bg': 'Client Background',
    'cases.c1.bgText': 'A fastener manufacturer in East China, purchasing ~8,000 tons of rebar annually. Procurement decisions relied solely on the owner\'s intuition.',
    'cases.c1.problem': 'Challenge',
    'cases.c1.problemText': 'Severe rebar price volatility in 2023. The company stockpiled heavily at peak prices twice, resulting in ¥2.3M in excess inventory costs.',
    'cases.c1.solution': 'Our Solution',
    'cases.c1.solutionText': 'Built a seasonal analysis + inventory cycle model for rebar, providing the procurement team with monthly buying windows and optimal safety stock levels.',
    'cases.c1.result': '📊 Results',
    'cases.c1.resultText': 'Year-one procurement cost down 8.7%, saving approximately ¥3.12M',
    'cases.c2.label': 'Case 2 · Copper',
    'cases.c2.bgText': 'A wire & cable factory in South China, consuming ~3,000 tons of copper annually. Copper accounts for 70%+ of total costs.',
    'cases.c2.problemText': 'Copper prices are heavily macro-driven. The company was entirely passive on timing — a quarterly copper spike caused a major order loss.',
    'cases.c2.solutionText': 'Developed a macro-industry dual-factor model, incorporating TC/RC fee changes to issue procurement alerts 2-4 weeks in advance.',
    'cases.c2.resultText': 'Procurement cost 5.4% below industry average, saving ~¥1.86M annually',
    'cases.c3.label': 'Case 3 · Aluminum',
    'cases.c3.bgText': 'An aluminum profile plant in Southwest China, using ~5,000 tons of billets per year, heavily impacted by Yunnan\'s hydro power curtailment policies.',
    'cases.c3.problemText': 'Aluminum prices surge every dry season. The company had no pre-stocking strategy and was forced to buy at price peaks repeatedly.',
    'cases.c3.solutionText': 'Tracked Yunnan power policies + smelter capacity changes, designed a differentiated procurement cadence for dry vs. wet seasons.',
    'cases.c3.resultText': 'Peak-price purchases reduced by 62%, saving ~¥1.48M annually',
    'cases.disclaimer': '* Cases have been anonymized. Results vary by enterprise and market conditions. No performance guarantees.',
    // Pain
    'pain.label': 'Challenges',
    'pain.title': 'Do These Problems Sound Familiar?',
    'pain.desc': 'Raw materials account for over 60% of total costs for metal processing companies. Procurement timing directly determines profit margins.',
    'pain.p1.title': 'Experience-Based Buying Misses the Lows',
    'pain.p1.text': 'Markets move fast and information is asymmetric. Relying on intuition often means "buying high and missing low," overpaying 3%-8% without realizing it.',
    'pain.p2.title': 'Poor Inventory Strategy Traps Capital',
    'pain.p2.text': 'Stockpiling on fear of price hikes leads to inventory depreciation when prices fall. Conversely, holding off when prices are about to surge causes runaway costs.',
    'pain.p3.title': 'Price Volatility Erodes All Profits',
    'pain.p3.text': 'Processing margins are already thin. A single procurement mistake can wipe out an entire quarter\'s profit, weakening the company\'s resilience.',
    'pain.chart.title': 'Traditional vs. Strategic Procurement — Cost Comparison',
    'pain.chart.bar1': 'Experience-Based',
    'pain.chart.bar1cost': '+8.2% Excess Cost',
    'pain.chart.bar2': 'Industry Average',
    'pain.chart.bar2cost': '+3.5% Excess Cost',
    'pain.chart.bar3': 'Tantu Strategic',
    'pain.chart.bar3cost': 'Baseline Cost',
    'pain.chart.note': '* Simulated from 3-year rebar spot procurement data, indexed comparison',
    // Service
    'service.label': 'Solution',
    'service.title': 'Data-Driven Procurement Decision System',
    'service.desc': 'We don\'t speculate on futures. We provide scientific rationale for physical procurement based on industry fundamentals and historical data.',
    'service.flow1': '📡 Market Data Collection & Monitoring',
    'service.flow2': '🔍 Multi-Dimensional Trend Analysis',
    'service.flow3': '🎯 Procurement Timing Strategy',
    'service.flow4': '✅ Cost Optimization & Profit Growth',
    'service.s1.title': 'Price Trend Analysis Reports',
    'service.s1.text': 'Weekly and monthly reports covering supply-demand fundamentals, inventory changes, seasonal patterns, and technical analysis for rebar, copper, aluminum, and sugar — giving you a clear view of the market.',
    'service.s2.title': 'Procurement Timing Advisory',
    'service.s2.text': 'Based on price cycle models, we provide specific buying window recommendations — when to act, when to wait, and how much to buy — turning gut-feel decisions into data-driven ones.',
    'service.s3.title': 'Risk Alerts & Inventory Management',
    'service.s3.text': 'First-alert system for abnormal market signals, helping enterprises dynamically adjust safety stock levels to avoid being trapped at peaks or missing the troughs.',
    'service.s4.title': 'Customized Procurement Plans',
    'service.s4.text': 'Tailored annual procurement plans aligned with your production rhythm, cash flow, and storage capacity — one enterprise, one strategy, ensuring real-world execution.',
    // Products
    'products.label': 'Coverage',
    'products.title': 'Four Core Commodities Under Deep Coverage',
    'products.desc': 'Spanning metals and agricultural commodities — each with its own independent analytical model',
    'products.rebar.name': 'Steel Rebar',
    'products.rebar.text': 'The backbone of construction. Rebar prices are driven by real estate, infrastructure, environmental production cuts, and iron ore costs — with clear seasonal patterns. Our framework covers macro, industry, inventory, and basis analysis.',
    'products.rebar.tag1': 'Seasonality',
    'products.rebar.tag2': 'Inventory Cycle',
    'products.rebar.tag3': 'Basis Tracking',
    'products.cu.name': 'Copper Cathode',
    'products.cu.text': 'The barometer of the industrial economy. Copper prices are driven by global macro trends, mine supply, smelter capacity, and new energy demand. We track TC/RC fees, global visible inventory, and downstream utilization rates.',
    'products.cu.tag1': 'Macro Drivers',
    'products.cu.tag2': 'S/D Balance',
    'products.cu.tag3': 'TC/RC Tracking',
    'products.al.name': 'Primary Aluminum',
    'products.al.text': 'The poster child of energy-intensive commodities. Aluminum prices hinge on power costs and alumina prices, plus capacity ceilings, Yunnan seasonal power curbs, and automotive lightweighting demand.',
    'products.al.tag1': 'Cost Curve',
    'products.al.tag2': 'Capacity Tracking',
    'products.al.tag3': 'Power Policy',
    'products.sugar.name': 'White Sugar',
    'products.sugar.text': 'The benchmark of agricultural commodity cycles. Sugar prices are driven by cane planting area, weather in key origins (Brazil/India/Thailand), the crude oil-ethanol price ratio, and trade policies — with pronounced cyclicality.',
    'products.sugar.tag1': 'Weather Models',
    'products.sugar.tag2': 'Planting Cycles',
    'products.sugar.tag3': 'Policy Tracking',
    'products.chart.title': ' — 12-Month Price Range',
    'products.chart.index': 'Indexed',
    'products.chart.m12': '12M Ago',
    'products.chart.m6': '6M Ago',
    'products.chart.now': 'Current',
    'products.chart.note': 'Dashed line: strategic procurement average trend',
    // About
    'about.label': 'About Us',
    'about.title': 'Deep Commodity Expertise, Focused on Physical Procurement Strategy',
    'about.text1': 'We are a consulting team specializing in physical commodity procurement strategy. Our approach is fundamentally different from futures speculation — our core philosophy: use industry fundamentals, historical price patterns, and supply-demand structures to help physical enterprises make optimal procurement decisions.',
    'about.text2': 'Our core team has over a decade of deep experience across ferrous metals, non-ferrous metals, and agricultural commodities. We\'ve amassed extensive spot price data, industry research, and practical procurement cases. We don\'t engage in financial speculation — we do one thing: transform procurement departments from "cost centers" into "profit centers".',
    'about.stat1': '10+',
    'about.stat1Label': 'Years Industry Research',
    'about.stat2': '200+',
    'about.stat2Label': 'Enterprise Clients Advised',
    'about.stat3': '4',
    'about.stat3Label': 'Core Commodities Covered',
    'about.why.title': 'Why Choose Us?',
    'about.why.1': 'Physical Focus — No futures speculation, only real enterprise procurement scenarios',
    'about.why.2': 'Data-Driven — Powered by 10+ years of industry databases and quantitative models',
    'about.why.3': 'Fully Customized — Every enterprise is different, every solution is bespoke',
    'about.why.4': 'Measurable Results — Service value validated by actual procurement cost reductions',
    // Contact
    'contact.label': 'Contact Us',
    'contact.title': 'Take the First Step Toward Lower Costs',
    'contact.desc': 'Leave your details and we\'ll reach out within 24 hours with a free procurement strategy assessment.',
    'contact.name': 'Name *',
    'contact.namePH': 'Your name',
    'contact.company': 'Company *',
    'contact.companyPH': 'Your company',
    'contact.phone': 'Phone / WhatsApp *',
    'contact.phonePH': 'How to reach you',
    'contact.product': 'Primary Commodity',
    'contact.productOpt1': 'Select',
    'contact.productOpt2': 'Steel Rebar',
    'contact.productOpt3': 'Copper',
    'contact.productOpt4': 'Aluminum',
    'contact.productOpt5': 'Sugar',
    'contact.productOpt6': 'Multiple / Other',
    'contact.message': 'Brief Description',
    'contact.messagePH': 'Describe your procurement scale and challenges (optional)',
    'contact.submit': 'Submit Inquiry →',
    'contact.submitting': 'Submitting...',
    'contact.success': '✅ Submitted! We\'ll get back to you within 24 hours.',
    'contact.fail': 'Form temporarily unavailable. Please contact us via WhatsApp or email directly.',
    'contact.direct': 'Direct Contact',
    'contact.wechat': 'Scan to Add on WeChat',
    'contact.process': 'Our Process',
    'contact.step1': 'Submit inquiry → Free initial assessment',
    'contact.step2': 'Deep-dive discussion → Custom proposal',
    'contact.step3': 'Partnership → Service delivery begins',
    'contact.step4': 'Ongoing tracking → Dynamic strategy optimization',
    // Footer
    'footer.tagline': 'Commodity Procurement Strategy Expert — Let Data Guide Your Purchasing Decisions',
    'footer.copyright': '© 2026 Tantu Advisory. Content is for informational purposes only and does not constitute investment advice.',
    // Weekly
    'weekly.label': 'Weekly Price Watch',
    'weekly.title': 'Market Pulse, Every Week',
    'weekly.desc': 'Weekly updates on four commodity price trends and procurement strategy recommendations.',
    'weekly.e1.date': 'Jun 25 · Week 26',
    'weekly.e1.author': 'Tantu Advisory',
    'weekly.e1.verdict': '⚠️ Rebar: Hold off, don\'t chase the rally',
    'weekly.e1.text': 'Rebar futures staged a modest rebound this week, while spot market trading remains subdued. East China inventories are still accumulating and downstream demand shows no significant uptick. Iron ore prices are retreating from highs, weakening cost support. We recommend against aggressive stockpiling at current levels — maintain low inventory and wait for clearer signals in early July.',
    'weekly.e1.tag1': 'Rebar: Hold',
    'weekly.e1.tag2': 'Copper: Light restocking OK',
    'weekly.e1.tag3': 'Aluminum: Normal pace',
    'weekly.e2.date': 'Jun 18 · Week 25',
    'weekly.e2.author': 'Tantu Advisory',
    'weekly.e2.verdict': '✅ Copper: Buying window open, restock now',
    'weekly.e2.text': 'Copper prices retreated to a two-month low this week. Declining TC/RC fees signal tightening mine supply, and the global visible inventory downtrend remains intact. We view current price levels as a favorable restocking window — recommend building inventory to 30-40 days of normal levels. If copper drops another 2-3%, increase buying further.',
    'weekly.e2.tag1': 'Rebar: Hold',
    'weekly.e2.tag2': 'Copper: Restock advised',
    'weekly.e2.tag3': 'Sugar: Watch Brazil weather',
    'weekly.e3.date': 'Jun 11 · Week 24',
    'weekly.e3.author': 'Tantu Advisory',
    'weekly.e3.verdict': '🔶 Aluminum: Position ahead of wet season',
    'weekly.e3.text': 'Yunnan is entering its wet season, with aluminum smelter capacity expected to gradually recover. Short-term pressure on aluminum prices. However, given the full-year capacity cap and Q3 demand from EVs and solar, we recommend building positions gradually during wet season price pullbacks to prepare for H2. Maintain 20-25 days of inventory for now.',
    'weekly.e3.tag1': 'Rebar: Can restock selectively',
    'weekly.e3.tag2': 'Copper: Normal pace',
    'weekly.e3.tag3': 'Aluminum: Position early',
    'weekly.cta': 'Subscribe to Weekly Analysis →',
  }
};

let currentLang = 'zh';

function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

  // Update all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const text = i18n[lang][key];
    if (text !== undefined) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = text;
      } else if (el.tagName === 'OPTION') {
        el.textContent = text;
      } else if (el.tagName === 'SELECT') {
        // select handled via option elements
      } else {
        el.textContent = text;
      }
    }
  });

  // Update HTML-rich elements (data-i18n-html)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    const text = i18n[lang][key];
    if (text !== undefined) {
      el.innerHTML = text;
    }
  });

  // Update language toggle buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const btnLang = btn.getAttribute('data-lang');
    if (btnLang === lang) {
      btn.classList.add('text-gold', 'font-bold');
      btn.classList.remove('text-gray-400');
    } else {
      btn.classList.remove('text-gold', 'font-bold');
      btn.classList.add('text-gray-400');
    }
  });

  // Re-trigger scroll animations for new language
  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    el.classList.remove('visible');
  });
  setTimeout(() => {
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        el.classList.add('visible');
      }
    });
  }, 100);

  localStorage.setItem('lang', lang);
}

// Initialize language from localStorage or browser
const savedLang = localStorage.getItem('lang');
if (savedLang && i18n[savedLang]) {
  setLang(savedLang);
} else {
  // Default to Chinese
  setLang('zh');
}

// ===== Mobile Menu Toggle =====
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('show');
  menuBtn.textContent = mobileMenu.classList.contains('show') ? '✕' : '☰';
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('show');
    menuBtn.textContent = '☰';
  });
});

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== Scroll Animation =====
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

document.querySelectorAll('.hover\\:shadow-xl, .trend-chart, .bg-gray-50.rounded-2xl').forEach(el => {
  el.classList.add('animate-on-scroll');
  observer.observe(el);
});

// ===== Form Submission =====
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const submitBtn = form.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = i18n[currentLang]['contact.submitting'];
  submitBtn.disabled = true;

  const formData = new FormData(form);
  const data = {};
  formData.forEach((value, key) => {
    data[key] = value;
  });

  const FORMSPREE_ID = 'YOUR_FORM_ID';

  try {
    const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      formMsg.textContent = i18n[currentLang]['contact.success'];
      formMsg.className = 'text-center text-sm text-green-600 font-semibold mt-3';
      form.reset();
    } else {
      throw new Error('Submission failed');
    }
  } catch (err) {
    formMsg.innerHTML = i18n[currentLang]['contact.fail'];
    formMsg.className = 'text-center text-sm text-orange-600 font-semibold mt-3';
  }

  formMsg.classList.remove('hidden');
  submitBtn.textContent = originalText;
  submitBtn.disabled = false;
});

/* data-analysis:start */
"use strict";var TinyPinyin=(()=>{var U=(N,u)=>()=>(u||N((u={exports:{}}).exports,u),u.exports);var o=U((_,i)=>{"use strict";var K=["\u963F","\u54CE","\u5B89","\u80AE","\u51F9","\u516B","\u6300","\u6273","\u90A6","\u52F9","\u9642","\u5954","\u4F3B","\u5C44","\u8FB9","\u706C","\u618B","\u6C43","\u51AB","\u7676","\u5CEC","\u5693","\u5072","\u53C2","\u4ED3","\u64A1","\u518A","\u5D7E","\u66FD","\u53C9","\u8286","\u8FBF","\u4F25","\u6284","\u8F66","\u62BB","\u9637","\u5403","\u5145","\u62BD","\u51FA","\u6B3B","\u63E3","\u5DDB","\u5205","\u5439","\u65FE","\u9034","\u5472","\u5306","\u51D1","\u7C97","\u6C46","\u5D14","\u90A8","\u6413","\u5491","\u5446","\u4E39","\u5F53","\u5200","\u561A","\u6265","\u706F","\u6C10","\u7538","\u5201","\u7239","\u4E01","\u4E1F","\u4E1C","\u543A","\u53BE","\u8011","\u5796","\u5428","\u591A","\u59B8","\u8BF6","\u5940","\u97A5","\u513F","\u53D1","\u5E06","\u531A","\u98DE","\u5206","\u4E30","\u8985","\u4ECF","\u7D11","\u592B","\u65EE","\u4F85","\u7518","\u5188","\u768B","\u6208","\u7ED9","\u6839","\u522F","\u5DE5","\u52FE","\u4F30","\u74DC","\u4E56","\u5173","\u5149","\u5F52","\u4E28","\u5459","\u54C8","\u548D","\u4F44","\u592F","\u8320","\u8BC3","\u9ED2","\u62EB","\u4EA8","\u5677","\u53FF","\u9F41","\u4E4E","\u82B1","\u6000","\u6B22","\u5DDF","\u7070","\u660F","\u5419","\u4E0C","\u52A0","\u620B","\u6C5F","\u827D","\u9636","\u5DFE","\u5755","\u5182","\u4E29","\u51E5","\u59E2","\u5658","\u519B","\u5494","\u5F00","\u520A","\u5FFC","\u5C3B","\u533C","\u808E","\u52A5","\u7A7A","\u62A0","\u625D","\u5938","\u84AF","\u5BBD","\u5321","\u4E8F","\u5764","\u6269","\u5783","\u6765","\u5170","\u5577","\u635E","\u808B","\u52D2","\u5D1A","\u54E9","\u4FE9","\u5941","\u826F","\u64A9","\u6BDF","\u62CE","\u4F36","\u6E9C","\u56D6","\u9F99","\u779C","\u565C","\u9A74","\u5A08","\u63A0","\u62A1","\u7F57","\u5463","\u5988","\u57CB","\u5ADA","\u7264","\u732B","\u4E48","\u5445","\u95E8","\u753F","\u54AA","\u5B80","\u55B5","\u4E5C","\u6C11","\u540D","\u8C2C","\u6478","\u54DE","\u6BEA","\u55EF","\u62CF","\u8149","\u56E1","\u56D4","\u5B6C","\u7592","\u5A1E","\u6041","\u80FD","\u59AE","\u62C8","\u5A18","\u9E1F","\u634F","\u56DC","\u5B81","\u599E","\u519C","\u7FBA","\u5974","\u5973","\u597B","\u759F","\u9EC1","\u632A","\u5594","\u8BB4","\u5991","\u62CD","\u7705","\u4E53","\u629B","\u5478","\u55B7","\u5309","\u4E15","\u56E8","\u527D","\u6C15","\u59D8","\u4E52","\u948B","\u5256","\u4EC6","\u4E03","\u6390","\u5343","\u545B","\u6084","\u767F","\u4EB2","\u9751","\u536D","\u4E18","\u533A","\u5CD1","\u7F3A","\u590B","\u5465","\u7A63","\u5A06","\u60F9","\u4EBA","\u6254","\u65E5","\u8338","\u53B9","\u909A","\u633C","\u5827","\u5A51","\u77A4","\u637C","\u4EE8","\u6BE2","\u4E09","\u6852","\u63BB","\u95AA","\u68EE","\u50E7","\u6740","\u7B5B","\u5C71","\u4F24","\u5F30","\u5962","\u7533","\u5347","\u5C38","\u53CE","\u4E66","\u5237","\u8870","\u95E9","\u53CC","\u813D","\u542E","\u8BF4","\u53B6","\u5FEA","\u635C","\u82CF","\u72FB","\u590A","\u5B59","\u5506","\u4ED6","\u56FC","\u574D","\u6C64","\u5932","\u5FD1","\u71A5","\u5254","\u5929","\u65EB","\u5E16","\u5385","\u56F2","\u5077","\u51F8","\u6E4D","\u63A8","\u541E","\u4E47","\u7A75","\u6B6A","\u5F2F","\u5C23","\u5371","\u6637","\u7FC1","\u631D","\u4E4C","\u5915","\u8672","\u4ED9","\u4E61","\u7071","\u4E9B","\u5FC3","\u661F","\u51F6","\u4F11","\u5401","\u5405","\u524A","\u5743","\u4E2B","\u6079","\u592E","\u5E7A","\u503B","\u4E00","\u56D9","\u5E94","\u54DF","\u4F63","\u4F18","\u625C","\u56E6","\u66F0","\u6655","\u5E00","\u707D","\u5142","\u5328","\u50AE","\u5219","\u8D3C","\u600E","\u5897","\u624E","\u635A","\u6CBE","\u5F20","\u4F4B","\u8707","\u8D1E","\u4E89","\u4E4B","\u4E2D","\u5DDE","\u6731","\u6293","\u62FD","\u4E13","\u5986","\u96B9","\u5B92","\u5353","\u4E72","\u5B97","\u90B9","\u79DF","\u94BB","\u539C","\u5C0A","\u6628","\u5159"],Y=["A","AI","AN","ANG","AO","BA","BAI","BAN","BANG","BAO","BEI","BEN","BENG","BI","BIAN","BIAO","BIE","BIN","BING","BO","BU","CA","CAI","CAN","CANG","CAO","CE","CEN","CENG","CHA","CHAI","CHAN","CHANG","CHAO","CHE","CHEN","CHENG","CHI","CHONG","CHOU","CHU","CHUA","CHUAI","CHUAN","CHUANG","CHUI","CHUN","CHUO","CI","CONG","COU","CU","CUAN","CUI","CUN","CUO","DA","DAI","DAN","DANG","DAO","DE","DEN","DENG","DI","DIAN","DIAO","DIE","DING","DIU","DONG","DOU","DU","DUAN","DUI","DUN","DUO","E","EI","EN","ENG","ER","FA","FAN","FANG","FEI","FEN","FENG","FIAO","FO","FOU","FU","GA","GAI","GAN","GANG","GAO","GE","GEI","GEN","GENG","GONG","GOU","GU","GUA","GUAI","GUAN","GUANG","GUI","GUN","GUO","HA","HAI","HAN","HANG","HAO","HE","HEI","HEN","HENG","HM","HONG","HOU","HU","HUA","HUAI","HUAN","HUANG","HUI","HUN","HUO","JI","JIA","JIAN","JIANG","JIAO","JIE","JIN","JING","JIONG","JIU","JU","JUAN","JUE","JUN","KA","KAI","KAN","KANG","KAO","KE","KEN","KENG","KONG","KOU","KU","KUA","KUAI","KUAN","KUANG","KUI","KUN","KUO","LA","LAI","LAN","LANG","LAO","LE","LEI","LENG","LI","LIA","LIAN","LIANG","LIAO","LIE","LIN","LING","LIU","LO","LONG","LOU","LU","LV","LUAN","LVE","LUN","LUO","M","MA","MAI","MAN","MANG","MAO","ME","MEI","MEN","MENG","MI","MIAN","MIAO","MIE","MIN","MING","MIU","MO","MOU","MU","N","NA","NAI","NAN","NANG","NAO","NE","NEI","NEN","NENG","NI","NIAN","NIANG","NIAO","NIE","NIN","NING","NIU","NONG","NOU","NU","NV","NUAN","NVE","NUN","NUO","O","OU","PA","PAI","PAN","PANG","PAO","PEI","PEN","PENG","PI","PIAN","PIAO","PIE","PIN","PING","PO","POU","PU","QI","QIA","QIAN","QIANG","QIAO","QIE","QIN","QING","QIONG","QIU","QU","QUAN","QUE","QUN","RAN","RANG","RAO","RE","REN","RENG","RI","RONG","ROU","RU","RUA","RUAN","RUI","RUN","RUO","SA","SAI","SAN","SANG","SAO","SE","SEN","SENG","SHA","SHAI","SHAN","SHANG","SHAO","SHE","SHEN","SHENG","SHI","SHOU","SHU","SHUA","SHUAI","SHUAN","SHUANG","SHUI","SHUN","SHUO","SI","SONG","SOU","SU","SUAN","SUI","SUN","SUO","TA","TAI","TAN","TANG","TAO","TE","TENG","TI","TIAN","TIAO","TIE","TING","TONG","TOU","TU","TUAN","TUI","TUN","TUO","WA","WAI","WAN","WANG","WEI","WEN","WENG","WO","WU","XI","XIA","XIAN","XIANG","XIAO","XIE","XIN","XING","XIONG","XIU","XU","XUAN","XUE","XUN","YA","YAN","YANG","YAO","YE","YI","YIN","YING","YO","YONG","YOU","YU","YUAN","YUE","YUN","ZA","ZAI","ZAN","ZANG","ZAO","ZE","ZEI","ZEN","ZENG","ZHA","ZHAI","ZHAN","ZHANG","ZHAO","ZHE","ZHEN","ZHENG","ZHI","ZHONG","ZHOU","ZHU","ZHUA","ZHUAI","ZHUAN","ZHUANG","ZHUI","ZHUN","ZHUO","ZI","ZONG","ZOU","ZU","ZUAN","ZUI","ZUN","ZUO",""],m={\u66FE:"ZENG",\u6C88:"SHEN",\u55F2:"DIA",\u78A1:"ZHOU",\u8052:"GUO",\u7094:"QUE",\u86B5:"KE",\u7809:"HUA",\u5B24:"MO",\u5B37:"MO",\u8E52:"PAN",\u8E4A:"XI",\u4E2C:"PAN",\u9730:"XIAN",\u8398:"XIN",\u8C49:"CHI",\u9967:"XING",\u7B60:"JUN",\u957F:"CHANG",\u5E27:"ZHEN",\u5CD9:"SHI",\u90CD:"NA",\u828E:"XIONG",\u8C01:"SHUI"};i.exports={PINYINS:Y,UNIHANS:K,EXCEPTIONS:m}});var s=U((q,p)=>{"use strict";var d=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(N){return typeof N}:function(N){return N&&typeof Symbol=="function"&&N.constructor===Symbol&&N!==Symbol.prototype?"symbol":typeof N},H=o(),R="\u963F",Q="\u9FFF",h=1,r=2,n=3,t=null,O=void 0;function J(N){N&&(typeof N=="function"&&(N=[N]),N.forEach&&N.forEach(function(u){typeof u=="function"&&u(H)}))}function f(N){return!N&&t!==null||((typeof Intl>"u"?"undefined":d(Intl))==="object"&&Intl.Collator?(O=new Intl.Collator(["zh-Hans-CN","zh-CN"]),t=Intl.Collator.supportedLocalesOf(["zh-CN"]).length===1):t=!1),t}function D(N){var u=H.UNIHANS,F=H.PINYINS,e=H.EXCEPTIONS,A={source:N};if(N in e)return A.type=r,A.target=e[N],A;var I=-1,E=void 0;if(N.charCodeAt(0)<256)return A.type=h,A.target=N,A;if(E=O.compare(N,R),E<0)return A.type=n,A.target=N,A;if(E===0)A.type=r,I=0;else{if(E=O.compare(N,Q),E>0)return A.type=n,A.target=N,A;E===0&&(A.type=r,I=u.length-1)}if(A.type=r,I<0)for(var C=0,B=u.length-1;C<=B;){I=~~((C+B)/2);var M=u[I];if(E=O.compare(N,M),E===0)break;E>0?C=I+1:B=I-1}return E<0&&I--,A.target=F[I],A.target||(A.type=n,A.target=A.source),A}function a(N){if(typeof N!="string")throw new Error("argument should be string.");if(!f())throw new Error("not support Intl or zh-CN language.");return N.split("").map(function(u){return D(u)})}p.exports={isSupported:f,parse:a,patchDict:J,genToken:D,convertToPinyin:function(u,F,e){return a(u).map(function(A){return e&&A.type===r?A.target.toLowerCase():A.target}).join(F||"")}}});var c=U((S,l)=>{"use strict";S=l.exports=function(u){u.EXCEPTIONS={\u55F2:"DIA",\u78A1:"ZHOU",\u8052:"GUO",\u7094:"QUE",\u86B5:"KE",\u7809:"HUA",\u5B37:"MO",\u8E4A:"XI",\u4E2C:"PAN",\u9730:"XIAN",\u8C49:"CHI",\u9967:"XING",\u5E27:"ZHEN",\u828E:"XIONG",\u8C01:"SHUI",\u94B6:"KE"},u.UNIHANS[91]="\u4F15",u.UNIHANS[347]="\u4EDA",u.UNIHANS[393]="\u8BCC",u.UNIHANS[39]="\u5A64",u.UNIHANS[50]="\u8160",u.UNIHANS[369]="\u6538",u.UNIHANS[123]="\u4E6F",u.UNIHANS[171]="\u5215",u.UNIHANS[102]="\u4F5D",u.UNIHANS[126]="\u72BF",u.UNIHANS[176]="\u5217",u.UNIHANS[178]="\u5222",u.UNIHANS[252]="\u5A1D",u.UNIHANS[330]="\u5078"};S.shouldPatch=function(u){return typeof u!="function"?!1:u("\u4F15").target==="FOU"&&u("\u4EDA").target==="XIA"&&u("\u8BCC").target==="ZHONG"&&u("\u5A64").target==="CHONG"&&u("\u8160").target==="CONG"&&u("\u6538").target==="YONG"&&u("\u4E6F").target==="HOU"&&u("\u5215").target==="LENG"&&u("\u4F5D").target==="GONG"&&u("\u72BF").target==="HUAI"&&u("\u5217").target==="LIAO"&&u("\u5222").target==="LIN"&&u("\u94B6").target==="E"}});var P=U((z,Z)=>{"use strict";var G=s(),y=c();G.isSupported()&&y.shouldPatch(G.genToken)&&G.patchDict(y);Z.exports=G});var L=U((V,g)=>{"use strict";g.exports=function(u){u.EXCEPTIONS={\u55F2:"DIA",\u78A1:"ZHOU",\u8052:"GUO",\u7094:"QUE",\u86B5:"KE",\u7809:"HUA",\u5B37:"MO",\u8E4A:"XI",\u4E2C:"PAN",\u9730:"XIAN",\u8C49:"CHI",\u9967:"XING",\u5E27:"ZHEN",\u828E:"XIONG",\u8C01:"SHUI",\u94B6:"KE"},u.UNIHANS[91]="\u4F15",u.UNIHANS[347]="\u4EDA",u.UNIHANS[393]="\u8BCC",u.UNIHANS[39]="\u5A64",u.UNIHANS[50]="\u8160",u.UNIHANS[369]="\u6538",u.UNIHANS[123]="\u4E6F",u.UNIHANS[171]="\u5215",u.UNIHANS[102]="\u4F5D",u.UNIHANS[126]="\u72BF",u.UNIHANS[176]="\u5217",u.UNIHANS[178]="\u5222",u.UNIHANS[252]="\u5A1D",u.UNIHANS[330]="\u5078"}});var w=U(($,v)=>{var b=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(N){return typeof N}:function(N){return N&&typeof Symbol=="function"&&N.constructor===Symbol&&N!==Symbol.prototype?"symbol":typeof N},X=P(),W=L();(typeof navigator>"u"?"undefined":b(navigator))==="object"&&/safari/i.test(navigator.userAgent)&&!/chrome|android/i.test(navigator.userAgent)&&X.patchDict(W);v.exports=X});return w();})();

// Presentation and language preferences. Rendering translates labels, never model values.
var Surface=(()=>{
 const R=Se(),h=R.createElement,lex={
  "工作台": "Workbench",
  "工艺工程师工作台": "Process Engineer Workbench",
  "工程师工作台": "Engineer Workbench",
  "工作空间": "Workspace",
  "运行概览": "Operations",
  "运行总览": "Overview",
  "实时数据": "Live data",
  "PI实时数据": "PI live data",
  "PI实时": "PI live",
  "趋势分析": "Trends",
  "LIMS检验": "LIMS laboratory",
  "多指标对比": "Multi-metric comparison",
  "关系分析": "Correlation",
  "数据分析": "Data analysis",
  "时序分析": "Time series",
  "前后能力分析": "Before / after capability",
  "自由作图": "Chart studio",
  "自动图表": "Automatic charts",
  "数据管理": "Data management",
  "数据中心": "Data center",
  "指标设置": "Metric settings",
  "文件索引": "File index",
  "我的Dashboard": "My dashboard",
  "全装置消耗与累计": "Consumption & totals · All units",
  "汇总设置": "Total settings",
  "统计时段": "Reporting period",
  "统计开始时间": "Period start",
  "统计结束时间": "Period end",
  "应用汇总设置": "Apply totals",
  "全部装置": "All units",
  "装置明细": "Unit breakdown",
  "暂无累计指标": "No cumulative metrics",
  "最新有效值": "Latest value",
  "装置": "Unit",
  "默认装置": "Default unit",
  "一期": "Phase I",
  "二期": "Phase II",
  "三期": "Phase III",
  "分组": "Group",
  "未分组": "Ungrouped",
  "全部分组": "All groups",
  "历史日报": "Historical daily data",
  "PI日均值": "PI daily mean",
  "累计": "Total",
  "均值": "Mean",
  "有效样本": "Samples",
  "标准差": "Standard deviation",
  "最大值": "Maximum",
  "最小值": "Minimum",
  "中位数": "Median",
  "规格下限": "Lower specification",
  "规格上限": "Upper specification",
  "之前": "Before",
  "之后": "After",
  "目标值": "Target",
  "调整时间": "Change point",
  "对比划分方式": "Comparison method",
  "过程能力分析": "Process capability",
  "子组大小": "Subgroup size",
  "标题": "Title",
  "图表标题": "Chart title",
  "看板图表标题": "Chart title",
  "折线图": "Line chart",
  "面积图": "Area chart",
  "柱状图": "Bar chart",
  "直方图": "Histogram",
  "散点图": "Scatter plot",
  "箱线图": "Box plot",
  "归一化": "Normalize",
  "叠加图表": "Combined chart",
  "叠图设置": "Overlay settings",
  "拆分图表": "Split chart",
  "移除此曲线": "Remove series",
  "沿用各来源时段": "Keep source periods",
  "沿用各卡片时段": "Keep card periods",
  "看板统一时段": "Dashboard period",
  "看板统一开始时间": "Dashboard start",
  "看板统一结束时间": "Dashboard end",
  "看板显示列数": "Grid columns",
  "应用布局与时段": "Apply layout & period",
  "卡片时间范围": "Card period",
  "卡片开始时间": "Card start",
  "卡片结束时间": "Card end",
  "当天24小时": "Today · 24 hours",
  "今天24小时": "Today · 24 hours",
  "最近一个月": "Last month",
  "固定时间段": "Fixed period",
  "指定统一时段": "Custom shared period",
  "自动跟随": "Follow automatically",
  "添加图表": "Add chart",
  "添加到Dashboard": "Add to dashboard",
  "加入Dashboard": "Pin to dashboard",
  "已加入Dashboard": "Pinned",
  "已在Dashboard中": "Already pinned",
  "刷新Dashboard": "Refresh dashboard",
  "Dashboard已保存": "Dashboard saved",
  "编辑卡片": "Edit card",
  "保存卡片": "Save card",
  "移除卡片": "Remove card",
  "上移": "Move up",
  "下移": "Move down",
  "跨列显示": "Full width",
  "恢复普通宽度": "Regular width",
  "恢复卡片时段": "Reset card zoom",
  "展示更多图表": "Show more charts",
  "保存修改": "Save changes",
  "保存到作图区": "Save to chart studio",
  "另存为新图表": "Save as new chart",
  "我的作图区": "My chart studio",
  "刷新图表列表": "Refresh chart list",
  "加载": "Load",
  "重新加载": "Reload",
  "使用兼容模式打开": "Open compatible mode",
  "管理员": "Administrator",
  "姓名": "Name",
  "启用": "Enable",
  "停用": "Disable",
  "保存": "Save",
  "另存为": "Save as",
  "取消": "Cancel",
  "确定": "Confirm",
  "关闭": "Close",
  "删除": "Delete",
  "恢复": "Restore",
  "移除": "Remove",
  "编辑": "Edit",
  "新增": "New",
  "添加": "Add",
  "应用": "Apply",
  "刷新": "Refresh",
  "导入数据": "Import data",
  "导入分析数据": "Import analysis data",
  "表格输入": "Table input",
  "加入数据": "Add shared data",
  "数据来源": "Data source",
  "分析数据来源": "Analysis source",
  "分析指标": "Metric",
  "主要指标 / 纵轴": "Primary metric / Y axis",
  "采样分组": "Sample group",
  "分析开始（北京时间）": "Analysis start · UTC+8",
  "分析结束（北京时间）": "Analysis end · UTC+8",
  "实时数据装置": "Live unit",
  "PI采样分组": "PI sample group",
  "实时开始时间": "Live start",
  "实时结束时间": "Live end",
  "共享数据源": "Shared data source",
  "原始量日报 / 加权核算": "Daily quantities / weighted analysis",
  "开始时间": "Start",
  "结束时间": "End",
  "整月选择": "Select month",
  "范围开始日期": "Range start",
  "范围结束日期": "Range end",
  "范围月份": "Month",
  "选择月份": "Choose month",
  "选择日期与时间": "Choose date & time",
  "本月": "This month",
  "此刻": "Now",
  "时间": "Time",
  "北京时间": "UTC+8",
  "小时": "Hours",
  "分钟": "Minutes",
  "日历年份": "Year",
  "日历月份": "Month",
  "图表类型": "Chart type",
  "图表配色": "Chart colors",
  "主要指标": "Primary metric",
  "指标": "Metric",
  "单位": "Unit",
  "数值": "Value",
  "日期": "Date",
  "原始时间点": "Raw observations",
  "按日": "Daily",
  "按周": "Weekly",
  "按月": "Monthly",
  "按采样分组": "By sample group",
  "有效值均值": "Mean",
  "有效值求和": "Sum",
  "数据": "Data",
  "导出 SVG": "Export SVG",
  "导出 PNG": "Export PNG",
  "导出分析报告": "Export report",
  "导出分析数据": "Export data",
  "导出原始数据 CSV": "Export raw CSV",
  "导出": "Export",
  "删除异常点": "Exclude outliers",
  "自选异常点": "Select outliers",
  "选择要删除的点": "Select points to exclude",
  "选择要恢复的点": "Select points to restore",
  "确认删除所选": "Confirm exclusion",
  "确认恢复所选": "Confirm restoration",
  "返回上一级": "Back one level",
  "全部时间": "Full range",
  "所选整月": "Selected month",
  "选中": "Selected",
  "选择": "Select",
  "查找": "Find",
  "搜索": "Search",
  "请选择": "Please select",
  "请先": "Please first",
  "正在": "Processing",
  "读取": "Read",
  "正在保存": "Saving",
  "正在更新Dashboard": "Updating dashboard",
  "正在读取看板图表": "Loading chart",
  "当前时段暂无有效数值": "No valid values in this period",
  "当前时段暂无有效值": "No valid readings in this period",
  "还没有图表": "No charts yet",
  "暂无数据": "No data",
  "暂无": "No",
  "操作": "Action",
  "状态": "Status",
  "启用的指标": "Enabled metrics",
  "计算公式": "Formula",
  "新增公式": "New formula",
  "计算指标": "Calculated metric",
  "重新计算本装置公式": "Recalculate unit formulas",
  "公式运行状态": "Formula status",
  "同图指标": "Chart metrics",
  "规格下限 LSL": "Lower specification limit",
  "规格上限 USL": "Upper specification limit",
  "过程特征": "Process characteristics",
  "变化量": "Change",
  "移动极差 MR": "Moving range MR",
  "汇总报告": "Summary report",
  "诊断报告": "Diagnostic report",
  "过程性能报告": "Process performance report",
  "生产指标": "Production metrics",
  "质量指标": "Quality metrics",
  "资源消耗": "Resource consumption",
  "损失分析": "Loss analysis",
  "统计监测": "Statistical monitoring",
  "进料流量": "Feed flow",
  "出料流量": "Output flow",
  "温度": "Temperature",
  "压力": "Pressure",
  "进料量": "Feed quantity",
  "产量": "Production",
  "产品量": "Product quantity",
  "收率": "Yield",
  "损失量": "Loss quantity",
  "甲醇消耗": "Methanol consumption",
  "天然气消耗": "Natural gas consumption",
  "甲硫醇出料": "Methanethiol output",
  "硫化氢消耗": "Hydrogen sulfide consumption",
  "甲醇": "Methanol",
  "甲硫醇": "Methanethiol",
  "硫化氢": "Hydrogen sulfide",
  "天然气": "Natural gas",
  "蒸汽": "Steam",
  "冷却水": "Cooling water",
  "循环水": "Circulating water",
  "冷冻水": "Chilled water",
  "电力": "Electricity",
  "电量": "Electric energy",
  "能耗": "Energy consumption",
  "能源": "Energy",
  "消耗": "Consumption",
  "用量": "Usage",
  "出料": "Output",
  "进料": "Feed",
  "单耗": "Specific consumption",
  "蒸馏": "Distillation",
  "精馏": "Rectification",
  "流量": "Flow rate",
  "流率": "Flow rate",
  "液位": "Level",
  "含量": "Content",
  "损失": "Loss",
  "质量": "Quality",
  "生产": "Production",
  "流量积分累计": "Integrated total",
  "范围": "Range",
  "实时": "Live",
  "历史": "Historical",
  "日均": "Daily mean",
  "总量": "Total",
  "差值": "Difference",
  "平均": "Average",
  "无效": "Invalid",
  "不存在": "Not found",
  "已保存": "Saved",
  "成功": "Success",
  "失败": "Failed",
  "不可用": "Unavailable",
  "不一致": "Mismatch",
  "重试": "Try again",
  "所选": "Selected",
  "确认": "Confirm",
  "下载": "Download",
  "安装": "Install",
  "工作簿": "Workbook",
  "工作表": "Worksheet",
  "映射": "Mapping",
  "预览": "Preview",
  "启动": "Start",
  "停止": "Stop",
  "自动同步": "Auto sync",
  "立即同步一次": "Sync now",
  "允许发送并开始自动同步": "Allow & start sync",
  "预览读取结果": "Preview readings",
  "选择Excel文件": "Choose Excel file",
  "下载Python源码包": "Download Python package",
  "Python源码包": "Python package",
  "本机": "Local computer",
  "保存到本机": "Save locally",
  "本地": "Local",
  "主题色": "Theme",
  "时段": "Period",
  "自动": "Automatic",
  "显示": "Show",
  "隐藏": "Hide",
  "列": "columns",
  "行": "Row",
  "名称": "Name",
  "合计": "Total",
  "备注": "Notes",
  "全部": "All",
  "年": "Year",
  "月": "Month",
  "日": "Day",
  "至": "to",
  "与": "and",
  "和": "and",
  "之前结束": "Before end",
  "之后开始": "After start",
  "请检查": "Please check",
  "内容": "Content",
  "更改": "Change",
  "设置": "Settings",
  "文件": "File",
  "完整指标": "All metrics",
  "记录": "Records",
  "检索文件类型": "File types",
  "累计读数差值": "Counter difference",
  "区间量累加": "Interval total",
  "有效值算术均值": "Arithmetic mean",
  "其他指标": "Other metrics",
  "区间总量": "Interval quantity",
  "比例 / 单耗": "Ratio / specific consumption",
  "流量 / 速率": "Flow / rate",
  "累计表读数": "Cumulative meter reading",
  "测量值": "Reading",
  "统计值": "Statistic",
  "统计控制限": "Statistical control limit",
  "按单位自动计算": "Automatic by unit",
  "按真实时间积分": "Integrate over actual time",
  "保留原值": "Keep original value",
  "算术均值": "Arithmetic mean",
  "期末读数": "Last reading",
  "产品产量": "Product output",
  "产品收率": "Product yield",
  "气体资源单耗": "Specific gas consumption",
  "热媒资源单耗": "Specific heating utility consumption",
  "产品含量": "Product content",
  "电力单耗": "Specific electricity consumption",
  "用水单耗": "Specific water consumption",
  "辅助物料单耗": "Specific auxiliary consumption",
  "进料含量": "Feed content",
  "气体资源用量": "Gas utility consumption",
  "热媒资源用量": "Heating utility consumption",
  "用水量": "Water consumption",
  "辅助物料用量": "Auxiliary consumption",
  "运行时长": "Operating hours",
  "工况备注": "Operating notes",
  "关闭日历": "Close calendar",
  "日历上一月": "Previous month",
  "日历下一月": "Next month",
  "关闭弹窗": "Close dialog",
  "关闭导入确认": "Close import review",
  "记录时间": "Record time",
  "重复时间数据选择": "Duplicate timestamp selection",
  "导入数据来源": "Import source",
  "工作表选择": "Worksheet",
  "导入装置列": "Unit column",
  "数据集名称": "Dataset name",
  "删除指标条目核对": "Review metric deletion",
  "选择图表数据集": "Chart dataset",
  "图表开始日期": "Chart start",
  "图表结束日期": "Chart end",
  "图表筛选月份": "Chart month",
  "图表分组或模型": "Chart group / model",
  "筛选指标模块": "Metric category",
  "跨过缺失值连线": "Connect missing readings",
  "计算指标显示名称": "Calculated metric name",
  "计算指标输出单位": "Calculated metric unit",
  "计算结果归属": "Calculation category",
  "百分比计算口径": "Percentage convention",
  "公式时间匹配基准": "Formula matching timeline",
  "公式最大匹配时间差": "Maximum time gap",
  "公式主LIMS时间轴": "Primary LIMS timeline",
  "公式引用装置": "Referenced unit",
  "公式引用数据分组": "Referenced group",
  "公式引用采样点": "Referenced sampling point",
  "公式计算预览": "Calculation preview",
  "共享分组": "Shared group",
  "共享趋势指标": "Trend metric",
  "搜索导入历史": "Search import history",
  "搜索指标数据时间": "Search timestamps",
  "选择本页数据": "Select this page",
  "LIMS网址": "LIMS URL",
  "对比方式": "Comparison mode",
  "对比开始时间": "Comparison start",
  "对比结束时间": "Comparison end",
  "个人姓名": "Personal name",
  "选择主题色": "Theme color",
  "搜索文件索引": "Search file index",
  "筛选文件分类": "File category",
  "文件索引名称": "Indexed file name",
  "文件索引分类": "File category",
  "文件索引地址": "File location",
  "文件索引备注": "File notes",
  "手动复制文件地址": "Copy file location manually",
  "装置名称": "Unit name",
  "新增装置名称": "New unit name",
  "新增指标名称": "New metric name",
  "新增指标单位": "New metric unit",
  "新增指标统计方式": "Metric aggregation",
  "关系开始日期": "Correlation start",
  "关系结束日期": "Correlation end",
  "关系配对方式": "Pairing method",
  "Y滞后分钟": "Y lag in minutes",
  "关闭表格确认": "Close table review",
  "表格数据名称": "Table name",
  "表格导入用途": "Table purpose",
  "批量粘贴内容": "Paste data",
  "工艺数据输入表格": "Process data table",
  "异常点分析范围": "Outlier scope",
  "异常点数据来源": "Outlier source",
  "异常点指标": "Outlier metric",
  "查找异常点": "Find outliers",
  "I-MR 前后对比控制图": "Before / after I-MR chart",
  "按调整时间划分": "Split at change point",
  "指定两个时段": "Two selected periods",
  "两组数据 / 不同指标": "Two datasets / metrics",
  "调整时间（北京时间）": "Change point · UTC+8",
  "之后数据来源": "After source",
  "之后分析指标": "After metric",
  "之后采样分组": "After group",
  "之后开始（北京时间）": "After start · UTC+8",
  "之后结束（北京时间）": "After end · UTC+8",
  "目标值（可选）": "Target · optional",
  "显著性水平 α": "Significance level · α",
  "过程能力子组大小": "Capability subgroup size",
  "整体正态拟合": "Overall normal fit",
  "组内正态拟合": "Within normal fit",
  "拖动框选时间段放大": "Drag to zoom in time",
  "PI数据删除范围": "PI deletion scope",
  "Excel同步采样分组": "Excel sample group",
  "Excel指标来源": "Excel metric category",
  "PI日均汇总": "PI daily summary",
  "日均值汇总分组": "Daily summary group",
  "日均值历史冲突处理": "Daily history conflict policy",
  "PI日均值汇总表": "PI daily summary table",
  "工作空间导航": "Workspace navigation",
  "I图上控制限": "I upper control limit",
  "I图下控制限": "I lower control limit",
  "全部分组（合并分析）": "All groups · combined",
  "散点横轴指标": "Scatter X metric",
  "柱状图汇总周期": "Bar aggregation period",
  "按周（周一开始）": "Weekly · Monday start",
  "柱状图汇总方法": "Bar aggregation",
  "直方图分箱": "Histogram bins",
  "自动（四分位距规则）": "Automatic · IQR rule",
  "箱线图分组": "Box plot grouping",
  "按指标": "By metric",
  "按采样分组（单个指标）": "By group · one metric",
  "相邻个体移动极差": "Moving range of adjacent readings",
  "MR均值": "MR mean",
  "MR上控制限": "MR upper control limit",
  "MR下控制限": "MR lower control limit",
  "Excel / 日报指标": "Excel / daily metrics",
  "自由作图区已保存图表": "Saved chart studio recipe",
  "请选择图表": "Select chart",
  "请选择来源": "Select source",
  "当天24小时（自动跟随）": "Today · automatic",
  "最近一个月（自动跟随）": "Last month · automatic",
  "选择趋势指标": "Select trend metric",
  "工程师工作台首页": "Workbench home",
  "打开个人中心": "Open my account",
  "关闭导航": "Close navigation",
  "打开导航": "Open navigation",
  "进入个人中心": "Open my account",
  "选择装置": "Select unit",
  "看板数据类型": "Chart data type",
  "看板装置": "Chart unit",
  "看板数据来源": "Chart source",
  "看板采样分组": "Chart sample group",
  "看板指标": "Chart metric",
  "看板图表类型": "Chart type",
  "看板散点横轴": "Scatter X metric",
  "看板图表配色": "Chart colors",
  "已保存的图表": "Saved chart",
  "添加Dashboard图表": "Add dashboard chart",
  "编辑Dashboard卡片": "Edit dashboard card",
  "添加图表到Dashboard": "Add chart to dashboard",
  "汇总": "Summary",
  "配色": "Colors",
  "采样": "Sample",
  "来源": "Source",
  "统计": "Statistics",
  "方法": "Method",
  "周期": "Period",
  "计算": "Calculation",
  "方式": "Mode",
  "控制限": "Control limit",
  "模型": "Model",
  "保留": "Retained",
  "有效": "Valid",
  "缺失": "Missing",
  "正态": "Normal",
  "组内": "Within",
  "整体": "Overall",
  "删除PI采样数据": "Delete PI readings",
  "已录入合计": "Recorded total",
  "我的工艺工作空间": "My engineering workspace",
  "数据 · 分析 · 文件": "Data · Analysis · Files",
  "使用说明": "User guide",
  "未命名 · 尚未保存为文件": "Untitled · Not saved to a file",
  "本机数据已就绪": "Local data ready",
  "连接异常": "Connection error",
  "正在连接…": "Connecting…",
  "副本：": "Copy:",
  "（下载模式）": "(download mode)",
  "已打开：": "Opened:",
  "（保存时选择位置）": "(choose location when saving)",
  "有更改未保存": "Unsaved changes",
  "图表来源": "Chart sources",
  "原始量纲": "Original units",
  "窗口": "Window",
  "欢迎，": "Welcome,",
  "打开": "Open",
  "本地离线": "Local / Offline",
  "我的数据": "My data",
  "查看示例": "View example",
  "查看已保存的原始量日报与加权核算": "Daily records & weighted calculations",
  "从这台装置的第一份数据开始": "Import the first dataset for this unit",
  "本月关注": "Monthly focus",
  "运行札记 · 改善跟踪": "Operating notes · Improvement tracking",
  "把本月值得关注的事，记在这里。": "Record the items to follow this month.",
  "跟踪指标变化，记录运行情况与处理进展。": "Track metrics, operation and progress.",
  "按装置和月份独立保存": "Saved by unit and month",
  "编辑关注": "Edit focus",
  "正在读取所选时段图表…": "Loading charts for the selected period…",
  "LIMS 检验工作区": "LIMS laboratory workspace",
  "设置 LIMS 网址": "Set LIMS URL",
  "归类已有指标": "Classify existing metrics",
  "检验图表": "Laboratory charts",
  "检验数据": "Laboratory data",
  "粘贴 LIMS 数据": "Paste LIMS data",
  "导入检验表格": "Import laboratory spreadsheet",
  "这里展示装置的检验趋势。": "Laboratory trends for this unit",
  "导入并生成图表": "Import & create charts",
  "下载模块化 Excel 模板": "Download Excel template",
  "还没有可分析的数据。请先导入表格，再选择装置和指标。": "No data yet. Import a spreadsheet and select a unit and metric.",
  "选好数据和图形后，点击“保存到作图区”，在这里积累常用图表。": "Select data and a chart, then save it to the chart studio.",
  "自动时间图表": "Automatic time charts",
  "有时间，就能看见趋势。": "See your data over time.",
  "查看示例图表": "View example charts",
  "把两组数据，放在一起看。": "Compare two datasets.",
  "打开表格输入": "Open table input",
  "多指标对比方案": "Multi-metric comparison",
  "保存对比方案": "Save comparison",
  "开始时间（空白为全部）": "Start (blank for all)",
  "结束时间（空白为全部）": "End (blank for all)",
  "添加对比指标": "Add comparison metric",
  "条曲线": "curves",
  "同图比较": "Compare in one chart",
  "保存 PNG": "Save PNG",
  "导出数据": "Export data",
  "把想比较的指标放在一张图中": "Compare selected metrics in one chart",
  "点击“添加对比指标”，再选择装置、指标与时间范围。": "Add a comparison metric, then select unit, metric and period.",
  "已保存的数据与导入历史": "Saved data & import history",
  "个装置数据集": "unit datasets",
  "条日报": "daily records",
  "保存位置：当前浏览器本机 · 跨电脑请用另存为": "Saved in this browser · Use Save as to transfer",
  "名称 / 文件": "Name / File",
  "类型与装置": "Type & unit",
  "数据时间": "Data period",
  "导入时间": "Imported at",
  "点数 / 条数": "Readings / Records",
  "尚无导入历史": "No import history",
  "导入并确认后，数据会自动保存并显示在这里。": "Confirmed imports are saved automatically.",
  "每页": "per page",
  "共": "Total",
  "项": "items",
  "上一页": "Previous",
  "下一页": "Next",
  "所选范围记录": "Records in selected period",
  "条": "records",
  "日期覆盖": "Date coverage",
  "应报天": "expected days",
  "最近导入": "Latest import",
  "尚未导入真实数据": "No imported data",
  "使用模板，快速开始": "Start with a template",
  "工艺日报数据": "Daily process data",
  "同一装置按分钟记录原始量与工况备注；不同时间追加。": "Append timestamped readings and operating notes for each unit.",
  "下载模板": "Download template",
  "新增记录": "Add record",
  "记录已保存": "Record saved",
  "气体资源": "Gas resources",
  "热媒资源": "Heating resources",
  "这个月的数据，还在等你": "No records for this month",
  "条记录": "records",
  "启动与下载": "Launch & download",
  "下载Python脚本版": "Download Python scripts",
  "日均值汇总表 / 历史分组": "Daily mean table / Historical group",
  "已有历史数据冲突": "Historical data conflicts",
  "日均值汇总": "Daily mean summary",
  "最近写入的Excel来源": "Recent Excel imports",
  "尚无同步记录。": "No sync history.",
  "装置与指标设置": "Unit & metric settings",
  "保存设置": "Save settings",
  "所属单元": "Parent unit",
  "删除此装置": "Archive unit",
  "装置指标与单位": "Metrics & measurement units",
  "原始量日报指标（可选）": "Daily raw-data metrics (optional)",
  "新增装置": "Add unit",
  "每月持续积累": "Monthly records",
  "个人资料": "Profile",
  "翡翠绿": "Emerald green",
  "晴空蓝": "Sky blue",
  "碧波青": "Turquoise",
  "鸢尾紫": "Iris purple",
  "日光橙": "Sunshine orange",
  "蒂芙尼蓝": "Tiffany blue",
  "薰衣草紫": "Lavender",
  "香槟金": "Champagne gold",
  "玫瑰金": "Rose gold",
  "雾霭蓝": "Misty blue",
  "鼠尾草绿": "Sage green",
  "珍珠白": "Pearl white",
  "莓果红": "Berry red",
  "奶咖棕": "Coffee brown",
  "樱花粉": "Cherry blossom pink",
  "资料、主题色和文件索引均包含在“另存为”中。": "Save as includes profile settings, theme and file links.",
  "取消更改": "Cancel changes",
  "保存个人设置": "Save preferences",
  "你的专属工作空间": "Your personal workspace",
  "当前已应用 · 下次打开自动沿用": "Applied · Retained for next time",
  "分类": "Category",
  "添加文件索引": "Add file link",
  "全部文件": "All files",
  "条索引": "file links",
  "点击文件名称或“打开链接”即可跳转": "Click a filename or Open link",
  "把常用文件，收在这里。": "Keep your file links here.",
  "添加第一个文件索引": "Add first file link",
  "正态概率图与 Anderson–Darling 正态性检验": "Normal probability plot & Anderson–Darling test",
  "的之前/之后能力比较": "Before / after capability comparison",
  "已换算为": "Converted to",
  "有效子组数": "Valid subgroups",
  "合计 N": "Total N",
  "统计量": "Statistic",
  "实际（整体）能力分布": "Overall capability distribution",
  "实际（整体）能力": "Overall capability",
  "潜在（组内）能力": "Within capability",
  "实际（整体）": "Overall",
  "潜在（组内）": "Within",
  "标准差（整体）": "Overall standard deviation",
  "标准差（组内）": "Within standard deviation",
  "基准 Z 值": "Benchmark Z",
  "% 超出规格（预测）": "% outside specification (expected)",
  "% 超出规格（观测）": "% outside specification (observed)",
  "能力直方图": "Capability histogram",
  "客户要求": "Customer specifications",
  "过程标准差降低了吗？": "Did process variation decrease?",
  "过程均值发生变化了吗？": "Did the process mean change?",
  "正态性检验": "Normality test",
  "拒绝正态": "Normality rejected",
  "未拒绝正态": "Normality not rejected",
  "不可计算": "Not available",
  "均值图超限数": "Mean-chart signals",
  "波动图超限数": "Variation-chart signals",
  "子组均值": "Subgroup mean",
  "子组标准差": "Subgroup standard deviation",
  "个体值": "Individual value",
  "移动极差": "Moving range",
  "概率": "Probability",
  "频数（个）": "Frequency",
  "频数": "Frequency",
  "分组 / 指标": "Group / Metric",
  "时间（北京时间）": "Time (UTC+8)",
  "归一化值（0–1）": "Normalized value (0–1)",
  "已选": "Selected",
  "开始同步后自动建立每天一行的汇总。": "Daily summary rows are created after sync starts.",
  "最新有效值：": "Latest reading:",
  "当前时段暂无有效数值。": "No valid readings in this period.",
  "值": "Value",
  "个": "items",
  "空白为全部": "blank for all",
  "若无法打开，请先确认启动器已运行且没有报错；也可以直接使用启动器自动打开的检索页面。旧版启动器需要更新。": "If it does not open, check that the launcher is running without errors. You can also use the search page it opens automatically. Update older launchers.",
  "网页的数据分析可继续在这里使用。只检索文档不需要迁移生产数据；网站与本机页面的数据存储彼此独立。": "Continue data analysis here. Document search does not require transferring process data. Website and local-page storage are separate.",
  "相同采样时间、分组和指标的有效新值会更新旧值，其他历史保留。空值、Excel错误值不覆盖已有有效数据。支持同时连接多个装置或分组，每组在独立本机窗口预览后启动。Python在后台排队刷新；网页刷新后可恢复仍打开的同步窗口。请保留工作台、同步窗口和本机服务；关闭同步窗口、停止或退出账号后停止。": "Valid new readings replace the same timestamp, group and metric; other history is retained. Blank or error cells do not overwrite valid data. Multiple units or groups can sync from separate local preview windows. Python queues refreshes in the background. Reloading the website can reconnect open sync windows. Keep the workbench, sync windows and local service open; closing a window, stopping or signing out ends sync.",
  "填写新分组名可新建日均汇总表，也可选择已有每天一行的历史分组（未分组可留空）。按北京时间自然日，对Excel有效采样均值取算术平均；重复刷新不重复计数。当天为暂存日均，缺测不补零；仅有部分时段时也只代表已读取时段。计算指标使用同一公式基于日均输入重算。": "Enter a new daily-summary group or select an existing group with one row per day. Daily means use valid Excel samples grouped by UTC+8 calendar date. Refreshes do not duplicate samples. Today is provisional; missing readings are not zero-filled. Partial-day data represents only the sampled period. Calculated metrics are recomputed from daily inputs.",
  "最近366行；完整历史保存在数据中心所选分组，随工作台保存和备份。采样点数不代表全天完整率。": "Latest 366 rows. Full history is in the selected Data center group and included in saves. Sample counts do not indicate full-day coverage.",
  "个体值 I": "Individual I",
  "规格限": "Specification limit",
  "基准 Z 值（整体）": "Overall benchmark Z",
  "基准 Z 值（组内）": "Within benchmark Z",
  "% 超出规格（观测值）": "% outside specification (observed)",
  "% 超出规格（预测值）": "% outside specification (expected)",
  "PPM（观测值）": "PPM (observed)",
  "PPM（预测值）": "PPM (expected)",
  "正态预测超规格相对减少": "Relative reduction in expected defects",
  "正态预测超规格相对增加": "Relative increase in expected defects",
  "占比": "Share",
  "添加 / 删除显示指标与配置": "Manage visible metrics",
  "指标与显示配置": "Metric & display settings",
  "显示指标与配置": "Metric & display settings",
  "显示配置": "Display settings",
  "配置": "Settings",
  "请选择调整时间。": "Select a change point.",
  "界面语言": "Interface language",
  "简体中文": "简体中文",
  "请选择有效的界面语言。": "Choose a supported language.",
  "个人资料和主题色已保存。": "Preferences saved.",
  "工艺指标明细": "Process metrics",
  "流量积分累计（已覆盖时段）": "Integrated total",
  "累计值 / 计算说明": "Total / Method",
  "均值（必显）": "Mean",
  "有效 / 总点数": "Valid / Total",
  "请选择月份": "Choose month",
  "点": "points",
  "个有效点": "valid readings",
  "主题": "Theme",
  "预览效果 · 点击保存后应用": "Preview · Save to apply",
  "15种明亮配色。选择即可实时预览菜单和界面，保存后下次打开自动沿用。": "Choose a theme to preview the menus and borders. Save to keep it.",
  "生产数据共用于总览、自动图表、趋势、数据中心和月报": "Shared production data",
  "导入于": "Imported",
  "趋势指标": "Trend metric",
  "原始范围": "Observed range",
  "共享数据": "Shared data",
  "删除已导入的PI采样": "Delete imported PI readings",
  "请启用至少一个指标。": "Enable at least one metric.",
  "3σ外点": "Beyond 3σ",
  "导出过程能力数据": "Export capability data",
  "请在上方填写规格下限或上限，以计算能力指数和超规格比例。单边规格可计算 Cpk / Ppk，Cp / Pp 需要双边规格。": "Enter specification limits to calculate capability. One-sided limits support Cpk / Ppk; Cp / Pp require two limits.",
  "当前过程": "Current process",
  "缺失 / 已排除读数": "Missing / Excluded",
  "超规格（观测，%）": "Observed outside spec (%)",
  "超规格（整体预测，PPM）": "Overall expected PPM",
  "超规格（组内预测，PPM）": "Within expected PPM",
  "正态性检验：至少需要8个有效样本": "Normality test requires at least 8 readings",
  "定义之前 / 之后": "Define before / after",
  "能力对比结果": "Capability comparison",
  "导出对比数据": "Export comparison data",
  "至少一组少于30个有效样本，结果仅作探索参考；空数据、零波动或估计自由度不足时，相应指标显示“—”。": "At least one period has fewer than 30 readings. Results are exploratory. Unavailable estimates are shown as a dash.",
  "完整统计表（可复制）": "Full statistics table",
  "分界：": "Boundary:",
  "分界时刻归入之后": "The boundary belongs to the after period",
  "此图固定使用个体值 I-MR，不改变三份报告中的子组大小。虚线只改变前后划分；曲线跨过手动排除点连线，不补值，原始数据保持不变。": "I-MR uses individual readings. The boundary changes period assignment; original readings are retained.",
  "正态预测超规格变化": "Change in expected defects",
  "填写规格限并取得有效波动估计后计算。": "Enter specification limits and provide valid variation estimates.",
  "无法计算波动差异": "Variation difference unavailable",
  "无法计算均值差异": "Mean difference unavailable",
  "未检出显著的波动差异": "No significant difference in variation",
  "之后的波动显著降低": "Variation decreased significantly",
  "之后的波动显著增加": "Variation increased significantly",
  "过程均值变化显著": "Mean changed significantly",
  "未检出显著的均值变化": "No significant mean change",
  "波动：中位数 Levene 双侧；均值：Welch 双侧 t 检验": "Variation: median Levene; mean: two-sided Welch t test",
  "目标": "Target",
  "PPM（预测）": "Expected PPM",
  "注释": "Notes",
  "正态性未被拒绝不等于已证明服从正态分布。": "Not rejecting normality does not prove a normal distribution.",
  "正态性检验拒绝正态假设，正态预测能力需谨慎解释。": "Normality was rejected. Interpret normal-model capability cautiously.",
  "均值变化不等于工艺变好，需结合规格、目标和实际工况判断。": "A mean change does not establish improvement. Consider specifications, targets and operating conditions.",
  "控制图": "Control chart",
  "红色方块：超出各自3σ控制限；仅执行单点超限规则": "Red squares: points beyond 3σ limits",
  "有效子组不足": "Insufficient valid subgroups",
  "结果": "Result",
  "预览全部12组配色": "Preview all 12 palettes",
  "同图指标（最多6个）": "Metrics (up to 6)",
  "各指标归一化到0–1（比较变化形态）": "Normalize each metric to 0–1",
  "数据集": "Dataset",
  "模块与图表设置": "Module & chart settings",
  "当前文件：": "Current file:",
  "装置数据集": "Unit dataset",
  "按月份筛选": "Filter by month",
  "全部模块": "All modules",
  "原始": "Raw",
  "空白保留为缺失，曲线按真实时间间隔绘制；生产指标按各自采样点或模型自动分图，无需切换分组。": "Missing readings retain gaps. Charts use actual timestamps and separate sampling groups.",
  "预览报告": "Preview report",
  "导出图表报告": "Export chart report",
  "两组数据的关系": "Relationship between datasets",
  "交换 X / Y": "Swap X / Y",
  "横轴指标": "X-axis metric",
  "纵轴指标": "Y-axis metric",
  "时间配对方式": "Time alignment",
  "Y 相对 X 滞后（分钟）": "Y lag relative to X (minutes)",
  "个时间点": "timestamps",
  "完整配对": "Matched pairs",
  "对参与计算": "pairs calculated",
  "图中显示": "Plotted",
  "可逐行或按时间范围删除": "Delete by row or time range",
  "正滞后：用 X(t) 与 Y(t + 滞后) 配对": "Positive lag pairs X(t) with Y(t + lag)",
  "完整配对 n": "Matched pairs n",
  "散点图与线性拟合": "Scatter & linear fit",
  "配对数据": "Paired data",
  "打印 / PDF": "Print / PDF",
  "分析报告": "Analysis report",
  "X 为常数或有效配对不足，无法拟合斜率。": "Slope unavailable: X is constant or there are too few pairs.",
  "回归参数与数据质量": "Regression & data quality",
  "斜率 b": "Slope b",
  "截距 a": "Intercept a",
  "Pearson 双侧 P 值": "Pearson two-sided P",
  "X 均值 / 样本标准差": "X mean / Sample standard deviation",
  "Y 均值 / 样本标准差": "Y mean / Sample standard deviation",
  "匹配时间 / 缺失剔除": "Matched times / Missing excluded",
  "X 未匹配 / Y 未匹配": "Unmatched X / Unmatched Y",
  "核对配对数据（前20对）": "Review first 20 pairs",
  "公式运行检查": "Formula health",
  "当前装置没有已保存的计算公式。": "No formulas saved for this unit.",
  "生产数据明细": "Production readings",
  "删除此时间范围": "Delete selected period",
  "清空生产数据": "Clear production readings",
  "装置完整历史": "Full unit history",
  "查看数据": "View data",
  "下载并解压Python脚本版，首次运行“安装Excel同步依赖.bat”，再运行“启动Excel同步Python.bat”。": "Extract the Python script package. Run 安装Excel同步依赖.bat once, then 启动Excel同步Python.bat.",
  "保留Python窗口，在这里选择装置、分组后点击连接。": "Keep Python running, select the unit and group, then connect.",
  "本机窗口选择工作簿、工作表、起止行、时间列和数值列；预览后允许发送。": "In the local window, select workbook, sheet, row range, timestamp and value columns. Preview and allow delivery.",
  "删除后从装置列表隐藏，历史数据与月报保留，可在下方恢复。": "Archived units leave the active list; their history is retained and can be restored.",
  "已删除装置": "Archived units",
  "历史数据已保留": "History retained",
  "对": "pairs",
  "万": "×10⁴",
  "分界": "Boundary",
  "观测值": "Observed",
  "预测值": "Expected",
  "百分点": "percentage points",
  "由": "From",
  "变为": "to",
  "相差": "difference",
  "原单位": "Original unit",
  "统一比较单位": "Comparison unit",
  "数据类型": "Data type",
  "数据分组": "Data group",
  "归一化（%）": "Normalized (%)",
  "日历": "Calendar",
  "清除": "Clear",
  "确定选择": "Apply selection",
  "应用时间": "Apply time",
  "当前时间": "Current time",
  "循环水用量": "Cooling water consumption",
  "产品损失": "Product loss",
  "拖动鼠标框选多个异常点，也可点击读数或勾选明细，再确认。排除会同步到本账号各处图表和实时统计；原始数据、公式输入和已生成月报快照保留。": "Drag a rectangle to select multiple readings, or click readings or table checkboxes, then confirm. Exclusions apply across your charts and statistics. Original data and formula inputs are preserved.",
  "可重复框选以追加选择，红色空心圆为本次选择；框内全部读数均会选中。大数据绘图保留极值并抽样。明细包含全部读数，可查找并跨页选择；删除一个指标读数不会移除同一时刻的其他指标。": "Draw additional rectangles to add readings. Red outlined points are selected; all readings in the box are included, even when the preview is sampled. The table includes all readings. Excluding one metric leaves other metrics at the same time intact.",
  "拖到图表上叠加；拖到工具栏排序": "Drop on a chart to combine; drop on the toolbar to reorder",
  "拖动排序": "Drag to reorder",
  "保存高清 PNG": "Save high-resolution PNG",
  "请选择保存位置…": "Choose where to save…",
  "正在准备保存…": "Preparing to save…",
  "正在整理工作台数据…": "Preparing workspace data…",
  "正在下载工作台副本…": "Downloading a workspace copy…",
  "正在写入工作台文件…": "Writing the workspace file…",
  "保存未完成，请重试。": "Save did not finish. Please try again.",
  "浏览器未允许选择文件位置，已下载工作台副本：": "The browser blocked the file chooser. A workspace copy was downloaded: ",
  "。原文件关联保持不变。": ". The original file association is unchanged.",
  "。请在浏览器下载列表中查看文件。": ". Check your browser downloads for the file.",
  "PCA监控": "PCA monitoring",
  "PCA功能": "PCA workspace",
  "基准建模": "Baseline modeling",
  "运行分析": "Process monitoring",
  "PCA装置": "PCA unit",
  "PCA数据来源": "PCA data source",
  "PCA数据分组": "PCA data group",
  "PCA开始时间": "PCA start time",
  "PCA结束时间": "PCA end time",
  "选择数据来源": "Select data source",
  "基准模型名称": "Baseline name",
  "累计解释方差目标": "Explained variance target",
  "控制限置信水平": "Control limit confidence",
  "建模变量": "Model variables",
  "PCA变量：": "PCA variable: ",
  "排除基准区段": "Exclude baseline periods",
  "排除开始": "Exclude from",
  "排除结束": "Exclude to",
  "移除区段": "Remove period",
  "添加排除区段": "Add excluded period",
  "建立并保存模型": "Build and save model",
  "正在建立模型…": "Building model…",
  "建立基准模型": "Build baseline model",
  "基准样本": "Baseline samples",
  "保留主成分": "Retained components",
  "累计解释方差": "Cumulative explained variance",
  "置信水平": "Confidence level",
  "排除区段样本": "Excluded samples",
  "缺失样本": "Incomplete samples",
  "主成分解释方差": "Explained variance",
  "主成分": "Component",
  "特征值": "Eigenvalue",
  "方差贡献率": "Explained variance",
  "累计贡献率": "Cumulative variance",
  "载荷矩阵": "Loadings",
  "变量": "Variable",
  "已保存基准": "Saved baselines",
  "使用此模型": "Use model",
  "删除模型": "Delete model",
  "确认删除模型": "Confirm model deletion",
  "删除基准模型？原始数据保留。": "Delete this baseline? Source data is retained.",
  "基准模型已保存。": "Baseline model saved.",
  "基准模型已删除。": "Baseline model deleted.",
  "尚未建立基准模型。": "No baseline models yet.",
  "分析基准模型": "Analysis baseline",
  "选择基准模型": "Select baseline model",
  "跟随当天PI数据": "Follow today’s PI data",
  "刷新分析": "Refresh analysis",
  "导出监控数据": "Export monitoring data",
  "完整样本": "Complete samples",
  "T²超限": "T² alarms",
  "SPE超限": "SPE alarms",
  "模型已保留全部有效变化，SPE控制限不可用。": "All effective variation is retained; no SPE limit is available.",
  "请选择已保存的基准模型。": "Select a saved baseline model.",
  "监控图": "Control chart",
  "T²监控图": "T² control chart",
  "SPE监控图": "SPE control chart",
  "标准化监控趋势": "Normalized monitoring trend",
  "样本贡献分析": "Sample contributions",
  "贡献分析样本": "Contribution sample",
  "变量贡献": "Variable contributions",
  "变量贡献率": "Variable contribution (%)",
  "T²变量贡献": "T² contributions",
  "SPE变量贡献率": "SPE contributions (%)",
  "超限贡献帕累托": "Alarm contribution Pareto",
  "T²超限贡献帕累托": "T² alarm Pareto",
  "SPE超限贡献帕累托": "SPE alarm Pareto",
  "所选时段没有该类超限样本。": "No alarms of this type in this period.",
  "所选时段没有完整样本。": "No complete samples in this period.",
  "查看当前基准": "Current baseline details",
  "正在读取PCA数据…": "Reading PCA data…",
  "基准至少需要10个完整样本。": "At least 10 complete baseline samples are required.",
  "请选择2至40个建模变量。": "Select 2 to 40 model variables.",
  "基准有效样本数必须大于变量数量。": "Baseline samples must outnumber variables.",
  "基准中有恒定或无效变量，请取消选择。": "Deselect constant or invalid baseline variables.",
  "请填写基准模型名称。": "Enter a baseline name.",
  "请完整填写排除区段的起止时间。": "Enter both ends of each excluded period.",
  "分析数据缺少模型变量或单位不一致：": "Missing model variable or different unit: ",
  "请选择当前装置的数据来源。": "Select a data source for this unit.",
  "请选择数据分组。": "Select a data group.",
  "请填写有效的起止时间。": "Enter a valid time range.",
  "PCA时段超过10万个样本，请缩短时间范围。": "The period exceeds 100,000 samples. Select a shorter period.",
  "分析装置必须与基准模型一致。": "The analysis unit must match the baseline unit.",
  "请选择分析数据来源。": "Select an analysis data source.",
  "请选择建模数据来源。": "Select a baseline data source.",
  "基准模型已不存在。": "The baseline model no longer exists.",
  "所选采样已变化，请刷新分析。": "The sample has changed. Refresh the analysis.",
  "PCA模型已被其他操作更新，请刷新后重试。": "Models changed in another operation. Refresh and retry.",
  "PCA模型列表无效，最多保存30个模型。": "Invalid model list; at most 30 models are supported.",
  "最多保存30个模型，请先删除不再使用的模型。": "Up to 30 models are supported. Delete an unused model first.",
  "PCA设置格式无效。": "Invalid PCA settings.",
  "PCA模型格式无效。": "Invalid PCA model format.",
  "PCA模型矩阵无效。": "Invalid PCA model matrix.",
  "PCA模型参数无效。": "Invalid PCA model parameters.",
  "PCA模型方向矩阵无效。": "Invalid PCA component matrix.",
  "PCA模型控制限不匹配。": "PCA control limits do not match the model.",
  "PCA模型记录无效。": "Invalid PCA model record.",
  "PCA变量顺序无效。": "Invalid PCA variable order.",
  "PCA模型变量数量不匹配。": "PCA variable count does not match.",
  "排除区段设置无效。": "Invalid excluded periods.",
  "PCA操作无效。": "Invalid PCA operation.",
  "PCA参数无效。": "Invalid PCA parameters.",
  "PCA输入包含无效数值。": "PCA input contains invalid numbers.",
  "变量之间存在退化关系，无法建立可靠模型。": "Degenerate variables prevent a reliable model.",
  "分析数值超出计算范围，请检查数据。": "Analysis values exceed the numerical range. Check the data.",
  "PCA分解未收敛，请检查变量。": "PCA decomposition did not converge. Check the variables.",
  "无法计算可靠的PCA控制限，请调整基准数据。": "Reliable control limits could not be calculated. Adjust the baseline data.",
  "标准化监控趋势（6点平滑）": "Normalized trend · 6-sample smoothing",
  "未超限": "Within limits",
  "超限": "Above limit",
  "移除所选条目": "Remove selected items",
  "全选移除条目": "Select all items for removal",
  "选择移除：": "Select for removal: ",
  "多选": "Select",
  "已选择": "Selected",
  "个条目": "items",
  "清空选择": "Clear selection",
  "上期均值": "Previous mean",
  "本期时段": "Current period",
  "上期时段": "Previous period",
  "与上一周期比较": "Previous period comparison",
  "请选择起止时间": "Select a start and end time",
  "本期暂无有效数据": "No valid data in this period",
  "上期暂无有效数据": "No valid data in the previous period",
  "暂无可比较数值": "No comparable values",
  "个百分点": "percentage points",
  "较上期上升": "Increased from previous period",
  "较上期下降": "Decreased from previous period",
  "较上期持平": "Unchanged from previous period",
  "持平": "Unchanged",
  "总览显示与布局": "Overview display and layout",
  "仅影响本设备的运行总览，原始数据保留。": "Applies only to this device’s Overview; source data is retained.",
  "显示的数据分组": "Visible data groups",
  "暂无可显示分组": "No available groups",
  "趋势卡片每行数量": "Trend cards per row",
  "长按卡片后拖动；键盘聚焦卡片后按 Alt + 方向键调整位置。": "Hold a card to drag. Focus a card and use Alt + arrow keys to move it.",
  "已隐藏卡片": "Hidden cards",
  "没有隐藏的卡片": "No hidden cards",
  "显示全部分组和卡片": "Show all groups and cards",
  "恢复默认排列": "Reset layout",
  "从总览隐藏此卡片，保留数据": "Hide this card from Overview and retain data",
  "隐藏卡片": "Hide card",
  "长按拖动，Alt + 方向键移动": "Hold to drag; Alt + arrow keys to move",
  "卡片位置已保存": "Card position saved",
  "卡片已隐藏，可在总览显示与布局中恢复": "Card hidden. Restore it in Overview display and layout.",
  "无法保存总览设置，请检查浏览器存储空间。": "Cannot save overview preferences. Check browser storage.",
  "MDC对应流量": "Flow at MDC",
  "MDC或出料流量设置已变化，请刷新OEE后重新选择损失时段。": "MDC or outlet settings changed. Refresh OEE and select the loss period again.",
  "MDC设置无效。": "Invalid MDC settings.",
  "MDC须为大于0的有效数字，单位为吨/天。": "MDC must be a finite positive number in tonnes per day.",
  "OEE / MDC设置": "OEE / MDC settings",
  "OEE =（月度理论最大产能 − 已勾选的损失量）÷ 月度理论最大产能 ×100%。": "OEE = (monthly maximum capacity − checked losses) / monthly maximum capacity × 100%.",
  "OEE出料流量": "OEE outlet flow",
  "OEE出料流量折线图": "OEE outlet flow chart",
  "OEE出料流量配置无效。": "Invalid OEE outlet configuration.",
  "OEE损失项目": "OEE loss item",
  "OEE损失项目须选择出料流量时段。": "OEE losses must refer to an outlet flow period.",
  "OEE操作无效。": "Invalid OEE operation.",
  "OEE数据或设置已更新，请关闭窗口并重新选择损失时段。": "OEE data or settings changed. Close this window and select the loss period again.",
  "OEE时段最多128段。": "At most 128 OEE periods are allowed.",
  "OEE时段起止时间无效。": "Invalid OEE period boundaries.",
  "OEE曲线操作": "OEE chart actions",
  "OEE查看装置": "OEE device",
  "OEE筛选已在其他窗口更新，请刷新后重试。": "OEE selections changed in another window. Refresh and retry.",
  "OEE筛选装置无效。": "Invalid OEE device selection.",
  "OEE筛选记录无效。": "Invalid OEE selections.",
  "OEE筛选记录重复。": "Duplicate OEE selections.",
  "OEE筛选配置无效。": "Invalid OEE selection settings.",
  "OEE统计月份": "OEE month",
  "OEE统计月份无效。": "Invalid OEE month.",
  "OEE装置不可用。": "OEE device unavailable.",
  "OEE采样分组": "OEE sampling group",
  "。请到指标设置配置本装置的MDC及出料流量。": ". Configure this device’s MDC and outlet flow in Metric settings.",
  "保存损失项目": "Save loss item",
  "出料流量来源不可用": "Outlet flow unavailable",
  "出料流量（生产指标）": "Outlet flow (production metric)",
  "刷新OEE": "Refresh OEE",
  "单日最大产能 MDC（t/d）": "Maximum daily capacity MDC (t/d)",
  "原出料指标已不可用": "Previous outlet metric unavailable",
  "原分组已不可用": "Previous group unavailable",
  "取消勾选的损失不计入OEE": "Unchecked losses do not reduce OEE",
  "吨/天": "Tonnes/day",
  "实际出料量（t）": "Actual output (t)",
  "尚未登记损失。按当前口径，未计入损失时OEE显示100%；请选择需要计入的损失时段。": "No losses registered. With no checked losses this definition gives 100% OEE; select the loss periods to count.",
  "已按所选损失计算": "Calculated from selected losses",
  "已按所选损失计算，月数据未齐": "Selected losses calculated; monthly data incomplete",
  "待补齐数据": "Awaiting data",
  "所选损失时段数据未齐": "Selected loss period data incomplete",
  "所选月份暂无出料流量曲线。": "No outlet flow curve for this month.",
  "拖动选择OEE时段": "Drag to select an OEE period",
  "损失名称": "Loss name",
  "损失开始时间": "Loss start time",
  "损失时段不能超过当前统计截止时间。": "A loss period cannot extend beyond the current calculation cutoff.",
  "损失时段不能重叠，以免重复计算损失。": "Loss periods cannot overlap or be counted twice.",
  "损失时段须在当前统计月份内。": "Loss periods must be within the selected month.",
  "损失结束时间": "Loss end time",
  "损失超过理论产能，请核对流量": "Losses exceed capacity; check outlet flow",
  "损失量 = 该时段MDC对应产量 − 实际出料量；实际产量超过MDC时，该时段损失记为0。保存后使用完整采样数据计算。": "Loss = period capacity at MDC − actual output. Output above MDC gives zero loss. Saving calculates from all original samples.",
  "损失量（t）": "Loss (t)",
  "损失项目": "Loss items",
  "数据覆盖": "Data coverage",
  "数据覆盖未齐，当前OEE为已录入数据的统计值；缺失时段不自动认定为停产损失。": "Monthly data are incomplete. Missing periods are not automatically treated as shutdown losses.",
  "时段 / 来源": "Period / source",
  "暂无可积分的出料数据": "No integrable outlet data",
  "月度 OEE / MDC": "Monthly OEE / MDC",
  "未计入损失（按100%显示）": "No checked losses (100%)",
  "未设置MDC": "MDC not set",
  "未选择出料流量": "Outlet flow not selected",
  "本月按月初到当前的实际时长折算天数；历史月份按完整自然月。": "This month uses elapsed time since month start; past months use the full calendar month.",
  "查看": "View",
  "查看曲线": "View curve",
  "框选损失时段": "Select loss period",
  "框选时段后，按该时段MDC对应产量减实际出料量计算损失。仅勾选的损失扣减OEE；其他时段不扣减，原始数据保留。": "Select a period to calculate capacity at MDC minus actual output. Only checked losses reduce OEE. Other periods and source data are retained.",
  "正在保存并重算OEE…": "Saving and recalculating OEE…",
  "正在读取OEE…": "Loading OEE…",
  "每个装置每月最多128项OEE损失。": "At most 128 OEE losses per device and month.",
  "理论产能（t）": "Theoretical capacity (t)",
  "的OEE出料流量": " OEE outlet flow",
  "移除损失：": "Remove loss: ",
  "统计天数": "Statistical days",
  "编辑损失：": "Edit loss: ",
  "装置月度 OEE": "Monthly device OEE",
  "装置月度OEE": "Monthly device OEE",
  "计入OEE": "Count in OEE",
  "计入OEE：": "Count in OEE: ",
  "计入损失（t）": "Checked loss (t)",
  "该损失计入OEE": "Count this loss in OEE",
  "该月份尚未开始": "Month has not started",
  "请先在指标设置中指定MDC和有效的生产出料流量。": "Configure MDC and a valid production outlet flow in Metric settings first.",
  "请先选择出料流量": "Select outlet flow first",
  "请填写损失项目名称。": "Enter a loss name.",
  "请选择出料流量": "Select outlet flow",
  "随本页保存设置生效。仅选择生产质量流量，例如 kg/h 或 t/h；累计产量统一换算为吨。": "Use Save settings to apply. Select a production mass flow such as kg/h or t/h; output is converted to tonnes.",
  "请填写有效的损失起止时间。": "Enter valid loss start and end times.",
  "OEE统计": "OEE statistics",
  "所选时段 OEE": "Selected-period OEE",
  "OEE按所选时段理论产能与已勾选损失计算，上期使用相同口径。": "OEE uses theoretical capacity and checked losses for each period, with the same definition for the previous period.",
  "另存为包含工作内容、主题和语言设置。": "Save As includes theme, language and file links, but excludes names, employee IDs and sign-in information.",
  "流量采样口径无效。": "Invalid flow sampling basis.",
  "流量采样口径": "Flow sampling basis",
  "自动识别": "Automatic",
  "每日平均流量": "Daily average flow",
  "瞬时采样": "Instantaneous samples",
  "日均流量累计": "Daily average flow total",
  "按所选每日均值×24小时累加；已计入": "Sum of selected daily averages × 24 hours; included",
  "天；缺测日不补零，当天暂存按已过时长计算。": "days; missing dates are not zero-filled, and provisional today uses elapsed time.",
  "计算口径": "Calculation method",
  "公式计算口径": "Formula calculation method",
  "公式趋势跟随进料原始时间点，区间汇总按累计口径计算。": "The trend follows raw feed timestamps. The period summary uses cumulative inputs.",
  "折线按所选计算频率显示；区间汇总值优先使用各输入的区间累计量；百分数等无累计量的输入使用区间均值，再代入公式。": "The trend follows the chosen frequency. The period summary uses cumulative inputs where available, and period means for inputs such as percentages.",
  "跟随指标原始采样点": "Follow the metric’s raw sample times",
  "采样时间基准": "Sampling time source",
  "请选择原始指标": "Select a raw metric",
  "当前分组没有该指标": "Metric unavailable in this group",
  "采样点结果均值": "Mean of sample results",
  "采样点结果": "Sample results",
  "按所选指标的每个原始采样时刻计算。LIMS从取样时刻起沿用，首次取样前、最近样本缺值或超过有效时长时留空。": "Calculate at every raw timestamp of the chosen metric. Carry LIMS results forward from sampling time until they expire.",
  "公式计算频率": "Formula calculation frequency",
  "按日计算": "Daily",
  "LIMS有效时长（分钟）": "LIMS validity (minutes)",
  "逐点计算": "Calculate per sample",
  "区间累计值计算": "Calculate using period totals",
  "区间计算值": "Period formula result",
  "上期结果": "Previous result",
  "公式引用": "Formula reference",
  "代入的区间累计值": "Period total used",
  "按区间累计值代入公式": "Formula evaluated using period totals",
  "先累计所选时段内各输入指标，再代入公式。流量使用累计量，例如累计出料 ÷ 累计进料；结果随查看时段更新。": "Total each input over the selected period, then evaluate the formula. Flow inputs use cumulative quantities, e.g. total output / total feed. Results follow the viewed period.",
  "按每个采样时间的输入值计算。": "Evaluate the formula at each sample time.",
  "先累计所选时段输入量，再代入公式。": "Total the inputs over the selected period, then evaluate the formula.",
  "区间公式请使用单独的结果卡片。": "Use a separate result card for each period formula.",
  "区间汇总值": "Period summary",
  "上期汇总值": "Previous period summary",
  "每日均值折线": "Daily mean trend",
  "每日均值": "Daily mean",
  "每日均值折线 · 区间累计汇总": "Daily mean trend · Cumulative period summary",
  "每日计算结果均值": "Daily mean formula result",
  "当前时段暂无有效日均值。": "No valid daily means in this period.",
  "恢复所选时段": "Restore selected period",
  "所选时段逐点计算结果的算术均值": "Arithmetic mean of per-sample formula results over the selected period",
  "折线为每日逐点计算结果的均值；区间汇总值由整个所选时段的累计量代入公式计算。": "The curve shows daily means of per-sample formula results; the period summary evaluates the formula using cumulative input quantities.",
  "折线显示每日逐点计算结果的均值；区间汇总值先累计所选时段内各输入指标，再代入公式，例如累计出料 ÷ 累计进料。": "The curve shows daily means of per-sample formula results. For the period summary, first total each input, then evaluate the formula, e.g. cumulative output / cumulative feed.",
  "代入值（累计量 / 均值）": "Formula input (period total / mean)",
  "区间均值": "Period mean",
  "区间累计量": "Period total",
  "累计量优先，其余指标使用区间均值": "Use period totals where available and period means for other inputs",
  "每日结果均值：": "Daily-result mean:",
  "公式指标使用每日计算结果。": "Calculated metrics use daily formula results.",
  "所选时段每日计算结果的算术均值": "Arithmetic mean of daily formula results over the selected period",
  "公式指标按每日结果用于分析，原始指标保留原始采样点。": "Analysis uses daily formula results; raw metrics retain their original samples.",
  "所选时段没有有效均值。": "No valid mean is available for the selected period.",
  "所选指标没有数据。": "No observations are available for this metric.",
  "区间公式累计量": "Period total from a calculated metric",
  "已按所选损失计算，缺失时段按0产量计": "Calculated from selected losses; missing periods use zero production",
  "所选时段没有数据的部分按0产量计；仅勾选的损失项目扣减OEE，数据覆盖率仍按实际覆盖计算。": "Uncovered periods use zero production. Only checked losses reduce OEE, and coverage still reflects actual observations.",
  "折线显示每日逐点计算结果的均值；区间汇总值优先使用各输入的区间累计量；百分数等无累计量的输入使用区间均值，再代入公式。": "The curve shows daily means of per-sample formula results. The overview formula uses period totals where available and period means for inputs such as percentages.",
  "所选时段无有效数据": "No valid readings in the selected period",
  "有效采样不足以累计": "Insufficient sampling coverage for a total",
  "累计量暂不可用": "Cumulative total is unavailable",
  "汇总设置中未勾选": "Excluded in total settings",
  "未找到可用的同名累计指标": "No available cumulative source for this indicator",
  "所属模块": "Module",
  "选择或输入模块名称": "Choose or enter a module name",
  "可输入自定义名称，同名归为一组": "Enter a custom name; matching names share a module",
  "所属模块须填写1至40字的名称。": "Enter a module name of 1 to 40 characters.",
  "今年均值": "This year mean",
  "去年同期均值": "Previous year same-period mean",
  "显示今年均值": "Show this year mean",
  "显示去年同期均值": "Show previous year same-period mean",
  "暂无有效数据": "No valid data",
  "永久删除": "Delete permanently",
  "永久删除装置": "Delete unit permanently",
  "永久删除装置及其历史数据": "Permanently delete the unit and its history",
  "请先保存设置，再永久删除": "Save settings before deleting permanently",
  "将从当前工作台永久删除：": "Permanently remove from this workspace:",
  "采样记录（含导入档案）：": "Samples (including import archives):",
  "日报记录：": "Daily records:",
  "月报与快照：": "Monthly reports and snapshots:",
  "相关图表：": "Related charts:",
  "同时移除该装置的OEE、PCA和同步配置。此操作无法在工作台中恢复；已有导出文件保留。": "This also removes the unit’s OEE, PCA and sync settings. It cannot be undone in the workspace. Existing exported files remain.",
  "输入装置名称确认永久删除": "Enter the unit name to confirm permanent deletion",
  "确认永久删除的装置名称": "Unit name for permanent deletion",
  "确认永久删除": "Confirm permanent deletion",
  "正在永久删除…": "Deleting permanently…",
  "年均值参考线设置无效。": "Invalid yearly mean settings.",
  "年均值参考线设置重复。": "Duplicate yearly mean settings.",
  "参考线的数据来源已移除，请刷新图表。": "The reference line source was removed. Refresh the chart.",
  "今年年初至今": "Year to date",
  "当前所选时间区间向前一年": "Selected interval shifted back one year",
  "线条颜色": "Line color",
  "拖动框选放大；双击恢复全部": "Drag to zoom; double-click to reset",
  "恢复全部": "Reset zoom",
  "没有匹配选项": "No matching options",
  "输入关键词查找更多选项": "Type keywords to find more options",
  "对比图交互层": "Comparison chart interaction",
  "拖动框选对比时间范围，双击恢复全部；Escape取消框选": "Drag to zoom the comparison time range; double-click to reset; Escape cancels selection",
  "PCA独立数据": "Independent PCA data",
  "PCA独立": "Independent PCA",
  "PCA独立数据仓库": "Independent PCA data library",
  "导入PCA独立数据": "Import independent PCA data",
  "导入PCA数据": "Import PCA data",
  "PCA独立数据集": "Independent PCA dataset",
  "PCA导入装置": "PCA import unit",
  "选择PCA数据文件": "Choose a PCA data file",
  "PCA工作表": "PCA worksheet",
  "PCA表头行": "PCA header row",
  "PCA时间列": "PCA time column",
  "PCA分组列": "PCA grouping column",
  "没有时间列，填写采样时间": "No time column; enter sampling times",
  "不分组": "No grouping",
  "PCA真实采样开始时间": "Actual PCA sampling start",
  "PCA采样间隔（秒）": "PCA sample interval (seconds)",
  "导入到PCA仓库": "Import into PCA library",
  "从Excel复制粘贴": "Paste from Excel",
  "PCA粘贴内容": "PCA pasted data",
  "解析PCA粘贴数据": "Read pasted PCA data",
  "原始数据预览与筛选": "Raw data preview and selection",
  "图中显示变量（最多6个）": "Chart variables (up to 6)",
  "保留框选范围": "Keep selected range",
  "排除框选样本": "Exclude selected samples",
  "恢复框选样本": "Restore selected samples",
  "恢复全部样本": "Restore all samples",
  "保存样本筛选": "Save sample selection",
  "按所选数据建模": "Model selected samples",
  "删除PCA数据集": "Delete PCA dataset",
  "确认删除PCA数据": "Confirm PCA data deletion",
  "PCA原始数据筛选图": "PCA raw sample selection",
  "独立导入、独立保存；图表筛选不删除原始样本。": "Import and store independently; chart selection preserves the raw samples.",
  "数据仅进入PCA独立仓库，可在数据分析页面调用。原始数值保留，图中筛选可以恢复。": "Data enters the independent PCA library and is available in analysis pages. Original values and reversible selections are retained.",
  "尚无PCA独立数据。请导入Excel/CSV，或粘贴包含表头的数据。": "No independent PCA data yet. Import Excel/CSV or paste data including column headers.",
  "拖动图表框选；灰色区域不参与后续分析。多变量使用0–1归一化显示，悬停查看原始数值。": "Drag to select samples. Gray regions are excluded from analysis. Multiple variables use 0–1 scaling; hover to read the original values.",
  "仅使用PCA独立仓库中已保存筛选的样本。": "Uses the saved sample selection from the independent PCA library.",
  "导入或调整PCA样本": "Import or adjust PCA samples",
  "原始样本": "Raw samples",
  "建模时已保存独立筛选": "Independent selection saved with this model",
  "个样本": "samples",
  "样本": "Sample",
  "跟随当天数据": "Follow today's data",
  "PCA独立数据，仅在数据分析模块调用": "Independent PCA data for analysis modules",
  "历史模型基准已保留，请从PCA独立数据仓库选择分析来源。": "The historical model is retained. Choose an analysis source from the independent PCA library.",
  "可选择生产、LIMS、日报或PCA独立数据，分析过程不修改原始数据。": "Choose production, LIMS, daily reports or independent PCA data. Analysis leaves original data unchanged.",
  "同时移除该装置的OEE、旧PCA关联和同步配置。PCA独立仓库及其模型保留。此操作无法在工作台中恢复；已有导出文件保留。": "Also removes OEE, legacy PCA links and sync settings for this unit. Independent PCA data and models are retained. This action cannot be undone; exported files are retained.",
  "按原始样本顺序展示。拖动图表框选；灰色区域不参与后续分析。多变量使用0–1归一化显示，悬停查看原始数值。": "Displayed in original sample order. Drag to select; gray samples are excluded from later analysis. Multiple variables use 0–1 scaling; hover for original values.",
  "粘贴内容已更改，请点击“解析PCA粘贴数据”。": "The pasted content changed. Click “Read pasted PCA data”.",
  "请先选择数据文件，或粘贴包含表头和至少两个数值变量的数据。": "Choose a data file or paste data with headers and at least two numeric variables.",
  "请填写数据名称。": "Enter a dataset name.",
  "以下行在所选变量中含有文字或错误值，整行未导入；空白读数仍保留为缺失值。": "These rows contain text or errors in selected variables and were skipped. Blank readings remain missing values.",
  "这里只展示前100行，完整清理记录随工作文件保存。": "Only the first 100 skipped rows are shown. The complete cleanup record is saved with the workspace file.",
  "PCA数据装置": "PCA data unit",
  "导入批次名称": "Import batch name",
  "同一装置分批导入的数据自动归集；图表筛选不删除原始样本。": "Imports are grouped by unit. Chart selection retains original samples.",
  "重叠样本处理": "Overlapping samples",
  "使用新数据": "Use new data",
  "保留旧数据": "Keep old data",
  "请选择重叠部分使用哪份数据。使用新数据时，只更新本批次包含的指标，其他指标保留。": "Choose which readings to keep for overlaps. New data updates only variables present in this batch; other readings are retained.",
  "历史批次重叠处理": "Resolve overlapping historical imports",
  "使用较新批次数据": "Use newer batches",
  "保留较早批次数据": "Keep earlier batches",
  "确认重叠样本处理": "Confirm overlap choice",
  "删除装置PCA数据": "Delete unit PCA data",
  "删除此装置全部PCA批次与数据？已有模型保留，生产和LIMS数据不受影响。": "Delete all independent PCA batches for this unit? Saved models, production and LIMS data are retained.",
  "请选择重叠样本使用新数据还是旧数据。": "Choose whether overlapping samples use new or old data.",
  "自定义单位": "Custom unit",
  "请选择单位": "Choose unit",
  "填写单位": "Enter unit",
  "工艺流程标识": "Process flow mark",
  "图表采样间隔（秒，留空自动）": "Chart sampling interval (seconds; blank for automatic)",
  "当前间隔：": "Current interval:",
  "按连续时间轴展示，时间间距按实际时长排列；缺失读数及超过采样间隔的缺测区段断线留空。拖动框选，灰色区域不参与分析；多变量使用0–1归一化显示，悬停查看原值。": "Continuous time axis with real elapsed spacing. Missing readings and sampling gaps break the lines. Drag to select; gray areas are excluded from analysis. Multiple variables use 0–1 normalization; hover to see original values.",
  "该时间无采样数据": "No sample at this time",
  "框选时段没有采样数据，筛选未更改。": "No samples in the selected time range. Selection is unchanged.",
  "显示设置": "Display settings",
  "选择界面的语言和主题色。": "Choose an interface language and theme.",
  "文档与个人": "Files & preferences",
  "个人中心": "Preferences"
}
,han=/[\u3400-\u9fff]/,terms=Object.keys(lex).sort((a,b)=>b.length-a.length),englishCache=new Map(),untranslated=new Set();
 const starts=new Map();for(const term of terms){const list=starts.get(term[0])??[];list.push(term);starts.set(term[0],list);}
 let active='zh-CN',page='overview',scope='',names=new Set();const listeners=new Set();
 try{const last=localStorage.getItem('workbench-last-language');if(last==='en')active='en';}catch{}
 function en(value){const s=String(value??'').trim();if(!han.test(s))return s;if(englishCache.has(s))return englishCache.get(s);if(englishCache.size>3000){englishCache.clear();untranslated.clear();}let out=lex[s];if(!out){let left=s,result='';while(left){const token=(starts.get(left[0])??[]).find(t=>left.startsWith(t));if(token){result+=' '+lex[token]+' ';left=left.slice(token.length);}else{result+=left[0];left=left.slice(1);}}if(han.test(result))untranslated.add(s);out=han.test(result)?result.replace(/[\u3400-\u9fff]+/g,part=>TinyPinyin.convertToPinyin(part,' ',true)):result;out=out.replace(/\s+/g,' ').trim();}englishCache.set(s,out);return out;}
 const titles={oee:'OEE统计',pca:'PCA监控',overview:'运行总览',dashboard:'Dashboard',trends:'趋势分析',lims:'LIMS检验',comparison:'多指标对比',analysis:'关系分析',timeseries:'时序分析',capability:'前后能力分析',plotting:'自由作图',charts:'自动图表',data:'数据中心','live-data':'实时数据',files:'文件索引',profile:'个人中心',settings:'指标设置'};
 function pageTitle(id){return titles[id]??'工作台';}
 function chartTitle(config={},columns=[],fallback=''){
  let state;try{state=$r().state;}catch{return fallback;}
  const source=state.datasets?.[config.sourceId],unitId=config.unitId??(config.sourceId?.startsWith('raw:')?config.sourceId.slice(4):source?.dataset.unitIds[0]),name=state.settings?.units.find(u=>u.id===unitId)?.name,used=config.keys?.length?columns.filter(c=>config.keys.includes(c.key)):columns,labels=used.map(c=>c.label).filter(Boolean),metric=labels.join(' / ')||fallback||config.title||'数据图表';return name?name+' · '+metric:metric;
 }
 function comparisonTitle(lines){let state;try{state=$r().state;}catch{return '多指标对比';}return [...new Set(lines.map(l=>{const id=l.datasetId??l.id;return chartTitle({sourceId:id,unitId:l.unitId,keys:[l.key]},state.datasets?.[id]?.dataset.columns??[]);} ))].join(' + ')||'多指标对比';}

 function language(){return active;}
 function validLanguage(value){if(value!==undefined&&!['zh-CN','en'].includes(value))throw new Error('请选择有效的界面语言。');return value??'zh-CN';}
 function t(value){if(typeof value!=='string'||active!=='en'||!han.test(value)||names.has(value.trim())||[...value.trim()].length===1&&[...names].some(name=>name.startsWith(value.trim())))return value;const lead=value.match(/^\s*/)[0],tail=value.match(/\s*$/)[0];const translated=en(value.trim()).replace(/[，。；：（）]/g,char=>({'，':',','。':'.','；':';','：':':','（':'(','）':')'}[char])).replace(/\s+([,.;:])/g,'$1');return untranslated.has(value.trim())?value:lead+translated+tail;}
 const neutralText=new Set(['#536879','#587180','#526a7b','#60736e','#8d9a8b','#7c8e7b','#718579','#6f8178','#849187','#325363','#304653','#303a40','#85928f','#6e8278','#6e8287','#586c73','#728375','#4c626e']);
 function chartIcon(label){
  const shapes={pin:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 17h7 M17.5 13.5v7',exclude:'M4 8V4h4 M16 4h4v4 M20 16v4h-4 M8 20H4v-4 M8 8l8 8 M16 8l-8 8',png:'M3 3h18v14H3z M7 7h.01 M3 14l5-5 5 5 3-3 5 5 M12 18v4 M9 19l3 3 3-3',svg:'M14 2H5v20h14V7z M14 2v5h5 M10 11l-3 3 3 3 M14 11l3 3-3 3',drag:'M9 4h.01 M15 4h.01 M9 12h.01 M15 12h.01 M9 20h.01 M15 20h.01',up:'M12 20V4 M5 11l7-7 7 7',down:'M12 4v16 M5 13l7 7 7-7',wide:'M9 4H4v5 M4 4l6 6 M15 20h5v-5 M20 20l-6-6',narrow:'M4 10h6V4 M10 10L4 4 M20 14h-6v6 M14 14l6 6',edit:'M14 5l5 5 M4 20l5-1L21 7l-5-5L4 14z',split:'M3 4h7v16H3z M14 4h7v16h-7z',remove:'M4 6h16 M9 6V3h6v3 M6 6l1 15h10l1-15 M10 10v7 M14 10v7'};
  return h('svg',{width:22,height:22,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:label==='drag'?3:1.7,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true,focusable:false},h('path',{d:shapes[label]}));
 }
 function present(type,props){
  if(!props||typeof type!=='string')return props;
  if(type==='text'&&neutralText.has(String(props.fill).toLowerCase()))return {...props,fill:'#000000'};
  if(!['button','a'].includes(type)||!/(^|\s)button(\s|$)/.test(props.className??''))return props;
  const content=v=>typeof v==='string'?v:Array.isArray(v)?v.map(content).join(''):'';
  const text=content(props.children).trim(),kind=text==='加入Dashboard'||text==='正在加入…'?'pin':text==='删除异常点'?'exclude':['导出 PNG','PNG'].includes(text)?'png':text==='导出 SVG'?'svg':/\bdashboard-action\b/.test(props.className??'')?({'↕':'drag','上移':'up','下移':'down','跨列显示':'wide','恢复普通宽度':'narrow','编辑卡片':'edit','拆分图表':'split','移除卡片':'remove'}[text]??null):null;
  if(!kind)return props;
  const labelled=props['data-chart-action-label']==='true';
  return {...props,className:props.className+' chart-action'+(labelled?' chart-action-labelled':''),'data-chart-action':kind,'aria-label':props['aria-label']??text,title:props.title??text,...type==='button'?{type:props.type??'button'}:{},children:labelled?h(R.Fragment,null,chartIcon(kind),h('span',null,text)):chartIcon(kind)};
 }
 function localize(type,props){
  props=present(type,props);
  if(active!=='en'||typeof type!=='string'||!props||props['data-no-localize'])return props;
  let out=props;const set=(key,value)=>{if(value!==props[key]){if(out===props)out={...props};out[key]=value;}},compact=/(^|\s)(avatar|profile-preview-avatar)(\s|$)/.test(props.className??''),choice=type==='option'&&['zh-CN','en'].includes(props.value);
  const children=value=>{if(typeof value==='string')return t(value);if(!Array.isArray(value))return value;const mapped=value.map(children);return mapped.some((item,i)=>item!==value[i])?mapped:value;};
  if(!compact&&!choice&&!['code','pre'].includes(type)&&!props.contentEditable&&Object.hasOwn(props,'children'))set('children',children(props.children));
  for(const key of ['aria-label','aria-valuetext','title','placeholder','alt'])if(typeof props[key]==='string')set(key,t(props[key]));
  if(type==='option'&&!choice&&typeof props.label==='string')set('label',t(props.label));
  if(type==='input'&&['button','submit','reset'].includes(props.type)&&typeof props.value==='string')set('value',t(props.value));
  return out;
 }
 function previewLanguage(value,persist=false){const next=validLanguage(value);document.documentElement.lang=next;document.documentElement.dataset.language=next;document.title=next==='en'?'Engineer Workbench':'工程师工作台';if(persist)try{localStorage.setItem('workbench-last-language',next);}catch{}if(active===next)return;active=next;for(const change of listeners)change();}
 function useRefresh(){const [revision,change]=R.useReducer(n=>n+1,0);R.useLayoutEffect(()=>{listeners.add(change);return()=>listeners.delete(change);},[]);return revision;}
 function LanguageSettings({value='zh-CN',onChange,disabled}){return h('section',{className:'language-settings'},h('label',{className:'form-label'},'界面语言',h('select',{'aria-label':'界面语言',value,disabled,onChange:e=>onChange(e.target.value)},h('option',{value:'zh-CN'},'简体中文'),h('option',{value:'en'},'English'))));}
 function weekday(value){return active==='en'?({一:'Mon',二:'Tue',三:'Wed',四:'Thu',五:'Fri',六:'Sat',日:'Sun'}[value]??value):value;}
 function monthLabel(value){return active==='en'?['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][value-1]:String(value)+'月';}
 function Logo(){return h('svg',{className:'workbench-mark',viewBox:'0 0 210 74',width:210,height:74,role:'img','aria-label':'工艺流程标识',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'},h('path',{d:'M16 37h20V18h26M36 37v19h26',opacity:.6}),h('circle',{cx:11,cy:37,r:5,fill:'currentColor',stroke:'none'}),h('circle',{cx:36,cy:18,r:3,fill:'currentColor',stroke:'none'}),h('rect',{x:62,y:8,width:54,height:58,rx:15,fill:'currentColor',fillOpacity:.08,strokeOpacity:.4}),h('rect',{x:78,y:21,width:22,height:32,rx:6}),h('path',{d:'M84 30h10M84 37h10M84 44h10',strokeWidth:1.5}),h('path',{d:'M116 37h15l9 10 13-24 13 14 18-19h11',strokeWidth:2.5}),h('circle',{cx:195,cy:18,r:4,fill:'currentColor',stroke:'none'}));}

 function svgText(x,y,value,props={}){return h('text',{x,y,...props},t(String(value)));}
 function appendTitle(svg,title,x=24,y=23,size=16){const W=Number((svg.getAttribute('viewBox')??'0 0 900 400').split(/[ ,]+/)[2]),ns=svg.namespaceURI,text=svg.ownerDocument.createElementNS(ns,'text'),label=t(title),width=Math.max(200,W-x-24);text.setAttribute('x',x);text.setAttribute('y',y);text.setAttribute('font-size',size);text.setAttribute('text-anchor','start');text.setAttribute('fill','#243b31');let parts=[],part='',used=0;for(const char of label){const step=han.test(char)?size:size*.56;if(used+step>width&&part){parts.push(part);part='';used=0;}part+=char;used+=step;}if(part)parts.push(part);parts=parts.slice(0,2);parts.forEach((line,i)=>{const span=svg.ownerDocument.createElementNS(ns,'tspan');span.setAttribute('x',x);if(i)span.setAttribute('dy',size+3);span.textContent=line;text.appendChild(span);});svg.appendChild(text);return text;}
 // Only canvas/panel backgrounds become transparent. White text, markers and
 // data shapes retain their paint; never remove white pixels after rasterizing.
 function markBackgrounds(svg){
  for(const root of [svg,...svg.querySelectorAll('svg')]){
   const box=(root.getAttribute('viewBox')??'').split(/[ ,]+/).map(Number),width=box[2]||Number(root.getAttribute('width')),height=box[3]||Number(root.getAttribute('height'));
   for(const rect of root.children){
    if(rect.localName!=='rect')continue;
    const fill=(rect.style.fill||rect.getAttribute('fill')||'').replace(/\s/g,'').toLowerCase(),white=['white','#fff','#ffffff','rgb(255,255,255)','rgba(255,255,255,1)'].includes(fill),w=rect.getAttribute('width'),h=rect.getAttribute('height');
    if(white&&Number(rect.getAttribute('x')??0)===(box[0]||0)&&Number(rect.getAttribute('y')??0)===(box[1]||0)&&(w==='100%'||Number(w)>=width)&&(h==='100%'||Number(h)>=height))rect.setAttribute('data-chart-background','true');
   }
  }
  return svg;
 }
 function transparentPng(svg){
  markBackgrounds(svg);
  for(const root of [svg,...svg.querySelectorAll('svg')])root.style.setProperty('background','transparent','important');
  for(const background of svg.querySelectorAll('[data-chart-background]'))background.style.setProperty('fill','none','important');
  return svg;
 }
 function exportSvg(source,title){
  const doc=new DOMParser().parseFromString(source,'image/svg+xml'),svg=doc.documentElement;if(svg.tagName!=='svg')return source;
  markBackgrounds(svg);
  const box=(svg.getAttribute('viewBox')??'0 0 '+(svg.getAttribute('width')??900)+' '+(svg.getAttribute('height')??360)).split(/[ ,]+/).map(Number),W=box[2],H=box[3];
  for(const text of svg.querySelectorAll('text')){if(neutralText.has((text.getAttribute('fill')??'').toLowerCase()))text.setAttribute('fill','#000000');const y=Number(text.getAttribute('y')),label=text.textContent;if(han.test(label)&&y<45&&!text.closest('[transform]')||/各曲线保留|空白不补零|缺失值不补|统计使用全部|已跨过缺失|个有效点|均值使用全部有效/.test(label)){text.remove();continue;}if(y>H*.78&&/有效|缺失|覆盖|基于|绘制|抽样|积分/.test(label)){const at=label.search(/有效|缺失|覆盖|基于|绘制|抽样|积分/),prefix=label.slice(0,at).replace(/[·；;，,\s]+$/,'');if(at>0&&/·/.test(prefix))text.textContent=prefix;else text.remove();}}
  if(active==='en')for(const text of svg.querySelectorAll('text,title'))for(const node of text.childNodes)if(node.nodeType===3)node.nodeValue=t(node.nodeValue);
  const group=doc.createElementNS(svg.namespaceURI,'g');group.setAttribute('transform','translate(0,40)');while(svg.firstChild)group.appendChild(svg.firstChild);svg.appendChild(group);svg.setAttribute('height',String(H+44));svg.setAttribute('viewBox',`0 0 ${W} ${H+44}`);
  const background=doc.createElementNS(svg.namespaceURI,'rect');background.setAttribute('width',W);background.setAttribute('height',H+44);background.setAttribute('fill','white');svg.insertBefore(background,group);appendTitle(svg,title);return new XMLSerializer().serializeToString(svg);
 }
 function localizeDocument(source){if(active!=='en')return source;const doc=new DOMParser().parseFromString(source,'text/html'),walker=doc.createTreeWalker(doc.body,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode())if(!node.parentElement.closest('script,style,code,pre'))node.nodeValue=t(node.nodeValue);doc.documentElement.lang='en';return '<!doctype html>'+doc.documentElement.outerHTML;}
 function mix(hex,base,amount){const rgb=s=>[1,3,5].map(at=>parseInt(s.slice(at,at+2),16));const a=rgb(hex),b=rgb(base);return '#'+a.map((v,i)=>Math.round(v*amount+b[i]*(1-amount)).toString(16).padStart(2,'0')).join('');}
 function syncTheme(){const theme=zx.find(v=>v.id===document.documentElement.dataset.theme)??zx[0],vars={'--surface-accent':theme.color,'--surface-ink':theme.ink,'--surface-nav':theme.sideStart,'--surface-nav-end':theme.sideEnd,'--surface-menu':mix(theme.color,'#142638',.73),'--surface-border':mix(theme.color,'#ffffff',.4),'--surface-rule':mix(theme.color,'#ffffff',.22),'--surface-muted':mix(theme.ink,'#ffffff',.76),'--surface-hover':mix(theme.color,'#ffffff',.1)};for(const [key,value]of Object.entries(vars))document.documentElement.style.setProperty(key,value);}
 function scan(root){
  if(!root||root.nodeType!==1)return;const nodes=[root,...root.querySelectorAll('h1,h2,h3,h4,button,a,label,span,small,b,strong,p,th,td,legend,summary,option,input,textarea')];
  for(const el of nodes){if(el.closest('svg,canvas,pre,code,script,style'))continue;el.removeAttribute('data-en');el.removeAttribute('data-ui-note');const text=[...el.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue).join('').trim(),keepHelp=false,isMessage=el.matches('[role="alert"],[role="status"],.error-banner,.analysis-empty,.empty-panel,.analysis-notice,.latest-reading,[data-process-normality]');
   if(!keepHelp&&!isMessage&&(el.matches('.page-description,.data-guide,.analysis-method,.analysis-mobile-hint,.chart-foot,.auto-chart-note,.shared-file-caption,.shared-source-caption,.calendar-hint')||el.tagName==='P'&&text.length>25&&!el.closest('.capability-comparison,.column-removal-review')&&!el.querySelector('button,a,input'))){el.setAttribute('data-ui-note','true');continue;}
   if(el.matches('button,a')&&/月报|Monthly report/i.test(text)){el.setAttribute('data-ui-note','true');continue;}
   const target=el.closest('button,a,h1,h2,h3,h4,summary');if(target&&(!target.hasAttribute('aria-label')||target.dataset.autoAria)){const walker=document.createTreeWalker(target,NodeFilter.SHOW_TEXT);let n,label='';while(n=walker.nextNode())if(!n.parentElement.closest('svg,[aria-hidden="true"]'))label+=n.nodeValue;if(label.trim()){target.setAttribute('aria-label',label.trim());target.dataset.autoAria='true';}}
   if(el.matches('h1,h2,h3,h4,th')&&(!el.hasAttribute('title')||el.dataset.autoTitle)){el.title=el.textContent;el.dataset.autoTitle='true';}
  }
 }
 // Give identical consecutive messages separate lifetimes and clean up on replacement.
 function useNotice(){const [notice,setNotice]=R.useState(null),sequence=R.useRef(0),set=R.useCallback(value=>setNotice(old=>{const text=typeof value==='function'?value(old?.text??''):value;return text?{id:++sequence.current,text:String(text)}:null;}),[]);return [notice,set];}
 let currentNoticeClose=null;
 function NotificationItem({notice,onClose,kind,icon}){
  const [leaving,setLeaving]=R.useState(false),close=R.useRef(onClose);close.current=onClose;
  R.useLayoutEffect(()=>{currentNoticeClose?.();const remove=()=>close.current();currentNoticeClose=remove;return()=>{if(currentNoticeClose===remove)currentNoticeClose=null;};},[]);
  R.useEffect(()=>{const timer=setTimeout(()=>setLeaving(true),3000);return()=>clearTimeout(timer);},[]);
  R.useEffect(()=>{if(!leaving)return;const timer=setTimeout(()=>close.current(),260);return()=>clearTimeout(timer);},[leaving]);
  return h('div',{className:kind+' workbench-notice'+(leaving?' is-leaving':''),role:'status','aria-live':'polite','data-notice-id':notice.id,onAnimationEnd:e=>{if(leaving&&e.target===e.currentTarget)close.current();}},icon,h('span',null,notice.text),h('button',{type:'button','aria-label':kind==='offline-message'?'关闭离线提示':'关闭提示',onClick:()=>setLeaving(true)},h('svg',{width:15,height:15,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round','aria-hidden':true},h('path',{d:'M6 6l12 12M18 6L6 18'}))));
 }
 function Notification({notice,onClose,kind='toast',icon}){return notice?h(NotificationItem,{key:notice.id,notice,onClose,kind,icon}):null;}
 function use(current,profile={}){
  const revision=useRefresh(),key=LocalWorkspace.storageKey();names=new Set([profile.name,profile.employeeId,LocalWorkspace.decorate(profile).name].filter(Boolean));
  R.useLayoutEffect(()=>{scope=key;previewLanguage(profile.language??'zh-CN',true);},[key,profile.language]);
  R.useLayoutEffect(()=>{page=current;document.documentElement.dataset.workbenchPage=current;syncTheme();scan(document.getElementById('root'));},[current,revision]);
  R.useEffect(()=>{let frame=null,roots=new Set();const observer=new MutationObserver(records=>{for(const item of records){const node=item.target.nodeType===1?item.target:item.target.parentElement;if(node&&!node.closest('svg,script,style'))roots.add(node);}if(!frame&&roots.size)frame=requestAnimationFrame(()=>{frame=null;for(const node of roots)scan(node);roots.clear();});});observer.observe(document.getElementById('root'),{childList:true,subtree:true,characterData:true});const theme=new MutationObserver(syncTheme);theme.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});return()=>{observer.disconnect();theme.disconnect();if(frame)cancelAnimationFrame(frame);};},[]);
 }
 return {currentPage:()=>page,useNotice,Notification,en,t,localize,weekday,monthLabel,language,validLanguage,previewLanguage,useRefresh,LanguageSettings,Logo,chartTitle,comparisonTitle,pageTitle,use,svgText,exportSvg,appendTitle,localizeDocument,transparentPng};
})();

// Keep date pickers above clipping panels and within the visible viewport.
var CalendarOverlay=(()=>{
 const R=Se(),h=R.createElement,roots=new WeakMap(),MARGIN=8,GAP=8;
 function contains(anchor,target){return !!anchor&&!!target&&!!roots.get(anchor)?.contains(target);}
 function Popover({anchor,onClose,className='',children,...props}){
  const ref=R.useRef(null),close=R.useRef(onClose),id='calendar-'+R.useId().replace(/:/g,''),[position,setPosition]=R.useState(null);close.current=onClose;
  R.useLayoutEffect(()=>{
   const el=ref.current,button=anchor.current;if(!el||!button)return;roots.set(button,el);const priorControls=button.getAttribute('aria-controls');button.setAttribute('aria-controls',id);let frame=null;
   function place(){
    frame=null;const viewport=window.visualViewport,width=viewport?.width??document.documentElement.clientWidth,height=viewport?.height??innerHeight,vx=viewport?.offsetLeft??0,vy=viewport?.offsetTop??0,maxWidth=Math.max(1,width-MARGIN*2),maxHeight=Math.max(1,height-MARGIN*2);
    el.style.setProperty('--calendar-max-width',maxWidth+'px');el.style.setProperty('--calendar-max-height',maxHeight+'px');
    const a=button.getBoundingClientRect(),p=el.getBoundingClientRect(),left=Math.max(vx+MARGIN,Math.min(width<=600?vx+(width-p.width)/2:a.left,vx+width-p.width-MARGIN)),below=a.bottom+GAP,above=a.top-GAP-p.height;
    const preferred=width<=600?vy+(height-p.height)/2:below+p.height<=vy+height-MARGIN?below:above>=vy+MARGIN?above:vy+(height-p.height)/2,top=Math.max(vy+MARGIN,Math.min(preferred,vy+height-p.height-MARGIN)),next={left:Math.round(left),top:Math.round(top)};
    setPosition(old=>old&&old.left===next.left&&old.top===next.top?old:next);
   }
   const schedule=()=>{if(frame===null)frame=requestAnimationFrame(place);};place();const observer=typeof ResizeObserver==='function'?new ResizeObserver(schedule):null;observer?.observe(el);observer?.observe(button);
   window.addEventListener('resize',schedule);document.addEventListener('scroll',schedule,true);window.visualViewport?.addEventListener('resize',schedule);window.visualViewport?.addEventListener('scroll',schedule);
   const selected=el.querySelector('[aria-pressed="true"],.calendar-months .selected')??el.querySelector('select,button,input');selected?.focus({preventScroll:true});
   return()=>{observer?.disconnect();if(frame!==null)cancelAnimationFrame(frame);window.removeEventListener('resize',schedule);document.removeEventListener('scroll',schedule,true);window.visualViewport?.removeEventListener('resize',schedule);window.visualViewport?.removeEventListener('scroll',schedule);roots.delete(button);if(priorControls===null)button.removeAttribute('aria-controls');else button.setAttribute('aria-controls',priorControls);};
  },[anchor,id]);
  function key(event){
   if(event.key==='Escape'){event.preventDefault();event.stopPropagation();close.current();return;}
   if(event.key!=='Tab')return;const nodes=[...ref.current.querySelectorAll('button:not(:disabled),select:not(:disabled),input:not(:disabled),[tabindex="0"]')].filter(el=>el.getClientRects().length),first=nodes[0],last=nodes.at(-1);
   if(event.shiftKey&&document.activeElement===first){event.preventDefault();event.stopPropagation();last?.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();event.stopPropagation();first?.focus();}
  }
  // Reuse the ReactDOM portal already bundled for chart tooltips.
  return i9.createPortal(h('div',{...props,ref,id,className:className+' calendar-floating','aria-modal':'true',style:{'--calendar-left':(position?.left??MARGIN)+'px','--calendar-top':(position?.top??MARGIN)+'px',visibility:position?'visible':'hidden'},onKeyDownCapture:key},children),document.body);
 }
 return {Popover,contains};
})();

// Shared form presentation. Values and the callers' change handlers remain the
// source of truth; search text is only committed after choosing a real option.
var FormControls=(()=>{
 const R=Se(),h=R.createElement,SEARCH_AT=20,TableContext=R.createContext(false);
 const text=value=>Array.isArray(value)?value.map(text).join(''):R.isValidElement(value)?text(value.props.children):typeof value==='string'||typeof value==='number'?String(value):'';
 const prompt=option=>option?.value===''&&/^请(?:先)?选择|^Select(?: |…)|^Choose /i.test(option.label);
 const caption=p=>p.floatingLabel??p['aria-label']??p.label??p.placeholder??'';
 const native=p=>{const {floatingLabel,fieldKind,toolbar,...rest}=p;return {...rest,'data-native-field':true};};
 function options(children,disabled=false,group=''){
  return R.Children.toArray(children).flatMap(el=>!R.isValidElement(el)?[]:el.type==='optgroup'?options(el.props.children,disabled||el.props.disabled,el.props.label):el.type==='option'?[{value:String(el.props.value??text(el.props.children)),label:text(el.props.children),disabled:disabled||el.props.disabled,group}]:[]);
 }
 function labelNode(id,label){return label?h('label',{htmlFor:id,className:'floating-caption'},label):null;}
 const FieldScope=R.forwardRef(function FieldScope({scopeTag,inTable,...props},ref){return h(TableContext.Provider,{value:inTable},h(scopeTag,{...props,ref,'data-native-field':true}));});
 const FieldLabel=R.forwardRef(function FieldLabel({labelTag,plainChildren,children,...props},ref){const table=R.useContext(TableContext);return h(labelTag==='label'?'div':labelTag,{...props,ref,'data-native-field':true},table?plainChildren:children);});
 const Field=R.forwardRef(function Field(p,ref){
  const table=R.useContext(TableContext),{fieldKind='input'}=p,uid=R.useId(),id=p.id??'field-'+uid.replace(/:/g,''),choices=fieldKind==='select'?options(p.children):[],[draft,setDraft]=R.useState(p.defaultValue??choices[0]?.value??''),value=p.value??draft,label=caption(p),props=native(p),selected=choices.find(o=>o.value===String(value)),filled=value!==''&&value!=null||!!selected?.label&&!prompt(selected);
  const onChange=event=>{setDraft(event.target.value);p.onChange?.(event);};
  // Column headers already identify spreadsheet cells. Retain their accessible
  // names and original editing behavior without adding visible row/column text.
  if(table)return h(fieldKind,{...props,id,ref,placeholder:p['data-grid-row']!==undefined?undefined:p.placeholder,'aria-label':p['aria-label']??(label||undefined)});
  return h('span',{className:'floating-field'+(label?' has-caption':''),'data-filled':String(filled)},h(fieldKind,{...props,id,ref,onChange,'aria-label':p['aria-label']??(label||undefined)}),labelNode(id,label));
 });
 const DateField=R.forwardRef(function DateField(p,ref){
  const table=R.useContext(TableContext);if(table)return h(ta,{...native(p),ref});
  const label=caption(p);return h('span',{className:'floating-field floating-date has-caption','data-filled':String(!!p.value)},h(ta,{...native(p),ref}),h('span',{className:'floating-caption','aria-hidden':true},label));
 });
 function SearchMenu({anchor,children,onClose,id}){
  const ref=R.useRef(null),[box,setBox]=R.useState(null);
  R.useLayoutEffect(()=>{const el=ref.current,a=anchor.current;if(!el||!a)return;function place(){const r=a.getBoundingClientRect(),width=Math.min(Math.max(r.width,240),innerWidth-16),height=Math.min(300,innerHeight-16),below=innerHeight-r.bottom-8,above=r.top-8,top=below>=Math.min(height,160)||below>=above?r.bottom+4:Math.max(8,r.top-Math.min(height,above)-4);setBox({left:Math.max(8,Math.min(r.left,innerWidth-width-8)),top,width,maxHeight:Math.max(80,Math.min(height,top>r.top?innerHeight-top-8:above))});}place();window.addEventListener('resize',place);window.addEventListener('scroll',place,true);const outside=e=>{if(!el.contains(e.target)&&!a.contains(e.target))onClose();};document.addEventListener('pointerdown',outside);return()=>{window.removeEventListener('resize',place);window.removeEventListener('scroll',place,true);document.removeEventListener('pointerdown',outside);};},[anchor,onClose]);
  return i9.createPortal(h('div',{ref,id,role:'listbox',className:'field-search-menu',style:{...box,visibility:box?'visible':'hidden'},onPointerDown:e=>e.preventDefault()},children),document.body);
 }
 function highlight(label,query){if(!query)return label;const pos=label.toLocaleLowerCase().indexOf(query.toLocaleLowerCase());return pos<0?label:h(R.Fragment,null,label.slice(0,pos),h('mark',null,label.slice(pos,pos+query.length)),label.slice(pos+query.length));}
 const Choice=R.forwardRef(function Choice(p,ref){
  const table=R.useContext(TableContext),uid=R.useId(),id=p.id??'choice-'+uid.replace(/:/g,''),label=p.toolbar||table?'':caption(p),allItems=options(p.children),items=allItems.filter(o=>!prompt(o)),[draft,setDraft]=R.useState(p.defaultValue??items[0]?.value??''),value=String(p.value??draft),selected=items.find(o=>o.value===value),[open,setOpen]=R.useState(false),[query,setQuery]=R.useState(''),[active,setActive]=R.useState(0),anchor=R.useRef(null),input=R.useRef(null),menu=id+'-options',filtered=items.filter(o=>(o.label+' '+o.group).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())),visible=filtered.slice(0,80),close=R.useCallback(()=>{setOpen(false);setQuery('');},[]);
  const choose=(next,event)=>{if(p.disabled||next.disabled)return;setDraft(next.value);close();const target={value:next.value,name:p.name??'',id,type:'select-one'};p.onChange?.({target,currentTarget:target,type:'change',nativeEvent:event?.nativeEvent,preventDefault:()=>event?.preventDefault(),stopPropagation:()=>event?.stopPropagation()});};
  R.useEffect(()=>{if(!open)return;document.getElementById(menu+'-'+active)?.scrollIntoView({block:'nearest'});},[active,open,menu]);
  R.useEffect(()=>{close();},[value,close]);
  // Calendar navigation is ordered numeric input, so it retains its dedicated
  // native selectors. Multiple selection also retains its native semantics.
  const calendar=/^(日历|Calendar)|(?:小时|分钟| hour$| minute$)/i.test(p['aria-label']??'');
  if(calendar||p.toolbar&&items.length>=5&&items.length<SEARCH_AT)return h('select',{...native(p),ref});
  if(p.multiple||p.size>1||items.length>=5&&items.length<SEARCH_AT)return h(Field,{...p,ref,id,fieldKind:'select'});
  if(items.length<5)return h('fieldset',{id,className:'field-radio-group '+(p.className??''),disabled:p.disabled,'aria-describedby':p['aria-describedby'],'aria-invalid':p['aria-invalid'],onBlur:p.onBlur,onFocus:p.onFocus,'aria-label':p['aria-label']??label,style:p.style},label?h('legend',null,label):null,!items.length?h('small',null,allItems[0]?.label??'没有可选项'):null,items.map((o,i)=>h('label',{key:o.value,className:'field-radio-option'},h('input',{'data-native-field':true,type:'radio',ref:i===0?ref:undefined,name:p.name??id,value:o.value,checked:o.value===value,required:p.required,disabled:o.disabled,onChange:e=>choose(o,e)}),h('span',{'data-no-localize':['zh-CN','en'].includes(o.value)},o.label))));
  const forward=node=>{input.current=node;if(typeof ref==='function')ref(node);else if(ref)ref.current=node;};
  function key(e){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();setOpen(true);const step=e.key==='ArrowDown'?1:-1;setActive(old=>{let next=old;for(let n=0;n<visible.length;n++){next=(next+step+visible.length)%visible.length;if(!visible[next].disabled)return next;}return old;});}else if(e.key==='Enter'&&open){e.preventDefault();if(visible[active])choose(visible[active],e);}else if(e.key==='Escape'&&open){e.preventDefault();e.stopPropagation();close();}else if(e.key==='Tab')close();p.onKeyDown?.(e);}
  return h('span',{ref:anchor,className:'floating-field field-autocomplete'+(label?' has-caption':''),'data-filled':String(open||!!selected?.label)},p.name?h('input',{'data-native-field':true,type:'hidden',name:p.name,value,disabled:p.disabled}):null,h('input',{'data-native-field':true,ref:forward,id,role:'combobox',type:'text',value:open?query:selected?.label??'',disabled:p.disabled,required:p.required,autoComplete:'off','aria-label':p['aria-label']??label,'data-choice-value':value,'aria-expanded':open,'aria-controls':menu,'aria-autocomplete':'list','aria-activedescendant':open&&visible[active]?menu+'-'+active:undefined,onFocus:()=>{setOpen(true);setQuery('');setActive(0);},onClick:()=>setOpen(true),onChange:e=>{setQuery(e.target.value);setActive(0);setOpen(true);},onKeyDown:key,onBlur:e=>{p.onBlur?.(e);close();}}),labelNode(id,label),h('span',{className:'field-choice-arrow','aria-hidden':true},'⌄'),open?h(SearchMenu,{anchor,id:menu,onClose:close},visible.length?visible.map((o,i)=>h('div',{id:menu+'-'+i,key:o.value,role:'option','data-value':o.value,'aria-selected':o.value===value,'aria-disabled':!!o.disabled,className:'field-search-option'+(i===active?' active':''),onPointerMove:()=>setActive(i),onClick:e=>{choose(o,e);input.current?.focus();}},highlight(o.label,query.trim()),o.group?h('small',null,o.group):null)):h('div',{className:'field-search-empty',role:'status'},'没有匹配选项'),filtered.length>80?h('small',{className:'field-search-empty'},'输入关键词查找更多选项'):null):null);
 });
 // Choosing custom is an editing mode, not a unit value. Keep the stored
 // value until the user edits it, including while it is empty or matches a preset.
 function UnitSelector({value='',onChange,label,units,normalize}){
  const unit=String(value??''),[custom,setCustom]=R.useState(()=>!!unit&&!units.includes(normalize(unit))),last=R.useRef(unit);
  R.useEffect(()=>{if(last.current===unit)return;last.current=unit;setCustom(!!unit&&!units.includes(normalize(unit)));},[unit,units,normalize]);
  function change(next){last.current=next;onChange(next);}
  return h('div',{className:'unit-selector'},h('select',{'aria-label':label,value:custom?'custom':normalize(unit),onChange:event=>{const next=event.target.value;if(next==='custom')setCustom(true);else{setCustom(false);change(next);}}},h('option',{value:''},'请选择单位'),...units.map(next=>h('option',{key:next,value:next},next+(next==='kW/h'?' · 功率变化率':''))),h('option',{value:'custom'},'自定义单位')),custom&&h('input',{'aria-label':label+'自定义',value:unit,placeholder:'填写单位',onChange:event=>change(event.target.value)}));
 }
 const controls=new Set([Field,Choice,DateField]);
 function adapt(type,props){
  if(!props||props['data-native-field'])return [type,props];
  if(typeof type==='string'&&(type==='dialog'||['dialog','alertdialog'].includes(props.role)))return [FieldScope,{...props,scopeTag:type,inTable:false}];
  if(type==='table'||['div','section'].includes(type)&&['grid','table','treegrid'].includes(props.role))return [FieldScope,{...props,scopeTag:type,inTable:true}];
  if(type==='input'&&!['checkbox','radio','file','button','hidden','range','color','submit','reset'].includes(props.type))return [Field,{...props,fieldKind:'input'}];
  if(type==='textarea')return [Field,{...props,fieldKind:'textarea'}];
  if(type==='select')return [Choice,props];
  if(typeof ta!=='undefined'&&type===ta)return [DateField,props];
  if(type==='label'||type==='div'){
   const children=R.Children.toArray(props.children),index=children.findIndex(c=>R.isValidElement(c)&&controls.has(c.type));
   if(index<0||children.filter(c=>R.isValidElement(c)&&controls.has(c.type)).length!==1)return [type,props];
   // The page-level device switcher is a toolbar control, with a single inline
   // caption. Ordinary form fields continue to use their floating labels.
   if(type==='label'&&/(^|\s)select-wrap(\s|$)/.test(props.className??'')&&children[index].type===Choice)return ['div',{...props,className:props.className+' toolbar-device-select',children:[...children.slice(0,index),h('span',{className:'toolbar-device-caption'},'装置'),R.cloneElement(children[index],{toolbar:true}),...children.slice(index+1)]}];
   const before=children.slice(0,index),simple=before.every(c=>typeof c==='string'||typeof c==='number'||R.isValidElement(c)&&['span','small','b','strong'].includes(c.type));
   if(!simple||!before.length)return [type,props];const label=before.map(text).join('').trim();if(!label)return [type,props];
   return [FieldLabel,{...props,labelTag:type,plainChildren:[...before,R.cloneElement(children[index],{floatingLabel:label,'aria-label':children[index].props['aria-label']??label}),...children.slice(index+1)],children:[R.cloneElement(children[index],{floatingLabel:label}),...children.slice(index+1)]}];
  }
  return [type,props];
 }
 return {adapt,Field,Choice,DateField,UnitSelector};
})();

// Interactive layer over the existing comparison model and SVG renderer. Zoom
// is temporary; chosen colors belong to the saved comparison configuration.
var ComparisonChart=(()=>{
 const R=Se(),h=R.createElement,validColor=value=>typeof value==='string'&&/^#[0-9a-f]{6}$/i.test(value);
 function color(value,index=0){return validColor(value)?value:IN[index%IN.length];}
 function useZoom(config){
  const key=JSON.stringify({...config,lines:config.lines.map(({color,...line})=>line)}),[state,setState]=R.useState(null),range=state?.key===key?state.range:null;
  return {range,onRange:next=>setState(next?{key,range:next}:null)};
 }
 function model(data,range){
  if(!range)return data;
  return {...data,range,lines:data.lines.map(line=>{const rows=line.data.filter(p=>p.time>=range[0]&&p.time<=range[1]),times=new Set(rows.map(p=>p.time));return {...line,data:rows,summary:Qs(line.points.filter(p=>p.unit===line.selection.unitId&&p.group===line.selection.group&&times.has(p.time)),line.column)};})};
 }
 function Color({value,index,onChange}){return h('label',{className:'comparison-color'},h('span',null,'线条颜色'),h('input',{type:'color',value:color(value,index),'aria-label':'曲线'+(index+1)+'颜色',onChange:e=>onChange(e.target.value)}));}
 function nearest(points,time){let lo=0,hi=points.length;while(lo<hi){const mid=(lo+hi)>>1;if(points[mid].time<time)lo=mid+1;else hi=mid;}const a=points[lo-1],b=points[lo];return !a?b:!b?a:time-a.time<=b.time-time?a:b;}
 function Plot({data,svg,title,zoom}){
  const root=R.useRef(null),drag=R.useRef(null),[brush,setBrush]=R.useState(null),[hover,setHover]=R.useState(null),height=504+Math.ceil(data.lines.length/2)*42,extent=R.useMemo(()=>{let min=Infinity,max=-Infinity;for(const line of data.lines)for(const p of line.data){min=Math.min(min,p.time);max=Math.max(max,p.time);}return data.range??(min===max?[min-1,max+1]:[min,max]);},[data]),left=95,right=945,top=130,bottom=400;
  R.useEffect(()=>{setHover(null);setBrush(null);drag.current=null;},[data]);
  const x=time=>left+(time-extent[0])/(extent[1]-extent[0])*(right-left),time=px=>extent[0]+(px-left)/(right-left)*(extent[1]-extent[0]);
  function position(e){const r=e.currentTarget.ownerSVGElement.getBoundingClientRect();return Math.max(left,Math.min(right,(e.clientX-r.left)/r.width*1060));}
  function move(e){const px=position(e);if(drag.current){setBrush([drag.current.x,px]);return;}const at=time(px),values=data.lines.map(line=>({line,point:at<line.data[0]?.time||at>line.data.at(-1)?.time?null:nearest(line.data,at)}));setHover({x:px,time:at,values,width:e.currentTarget.ownerSVGElement.getBoundingClientRect().width});}
  function down(e){if(e.button!==0)return;e.preventDefault();e.currentTarget.focus();e.currentTarget.setPointerCapture(e.pointerId);drag.current={x:position(e),id:e.pointerId};setHover(null);setBrush([drag.current.x,drag.current.x]);}
  function finish(e){const start=drag.current;if(!start)return;const end=position(e);drag.current=null;setBrush(null);if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);if(Math.abs(end-start.x)<6)return;const range=[time(Math.min(start.x,end)),time(Math.max(start.x,end))];if(data.lines.some(line=>line.data.some(p=>p.time>=range[0]&&p.time<=range[1])))zoom.onRange(range);}
  const cancel=()=>{drag.current=null;setBrush(null);},reset=()=>{cancel();setHover(null);zoom.onRange(null);};
  const fmt=value=>value==null?'—':value.toLocaleString('zh-CN',{maximumFractionDigits:4}),date=value=>new Date(value).toLocaleString('sv-SE',{timeZone:'Asia/Shanghai'}).slice(0,19);
  return h('div',{className:'comparison-interactive'},h('div',{className:'comparison-interaction-tools'},h('small',null,'拖动框选放大；双击恢复全部'),zoom.range?h('button',{className:'button small-button',onClick:reset},'恢复全部'):null),h('div',{ref:root,className:'comparison-plot','data-testid':'comparison-chart','data-zoom-from':zoom.range?.[0],'data-zoom-to':zoom.range?.[1]},h('div',{className:'comparison-canvas'},h('div',{className:'comparison-static',dangerouslySetInnerHTML:{__html:Surface.exportSvg(svg,title)}}),h('svg',{className:'comparison-interaction-layer',viewBox:'0 0 1060 '+height,'aria-label':'对比图交互层'},hover&&!brush?h('line',{'data-comparison-crosshair':true,x1:hover.x,x2:hover.x,y1:top,y2:bottom,stroke:'var(--surface-accent,#198572)',strokeWidth:1,strokeDasharray:'5 4'}):null,brush?h('rect',{'data-comparison-brush':true,x:Math.min(...brush),y:top,width:Math.abs(brush[1]-brush[0]),height:bottom-top,fill:'rgba(25,133,114,.14)',stroke:'#198572'}):null,h('rect',{x:left,y:top,width:right-left,height:bottom-top,fill:'transparent',tabIndex:0,role:'application','aria-label':'拖动框选对比时间范围，双击恢复全部；Escape取消框选',className:'comparison-brush-target',onPointerDown:down,onPointerMove:move,onPointerUp:finish,onPointerCancel:cancel,onLostPointerCapture:cancel,onPointerLeave:()=>{if(!drag.current)setHover(null);},onDoubleClick:reset,onKeyDown:e=>{if(e.key==='Escape'){cancel();setHover(null);}if(e.key==='Home'){e.preventDefault();reset();}}})),hover&&!brush?h('div',{className:'comparison-readout',role:'status',style:{left:Math.max(8,Math.min(hover.x/1060*hover.width+12,hover.width-Math.min(420,hover.width*.85)-8)),width:Math.min(420,hover.width*.85),top:'15%'}},h('b',null,date(hover.time)),hover.values.map(({line,point})=>h('div',{key:line.selection.id,'data-readout-line':line.selection.id},h('i',{style:{background:line.color}}),h('span',null,line.title),h('strong',null,fmt(point?.raw)+' '+line.column.unit),point?h('small',null,date(point.time)):null))):null)));
 }
 return {useZoom,model,Color,Plot,color,validColor};
})();

// Module names live with the indicator definition, so JSON, imports and offline
// workspaces carry them without a separate account-level registry.
var MetricModules=(()=>{
 const R=Se(),h=R.createElement,PREFIX='custom:',MAX=40,palette=['#336fd6','#078a9b','#9b6db7','#bd7d16','#c35d6e','#168b70'];
 const clean=value=>String(value??'').normalize('NFKC').trim().replace(/\s+/g,' '),custom=value=>typeof value==='string'&&value.startsWith(PREFIX);
 function valid(value){return Yl.some(m=>m.id===value)||custom(value)&&typeof value==='string'&&clean(value.slice(PREFIX.length)).length>0&&clean(value.slice(PREFIX.length)).length<=MAX&&value.slice(PREFIX.length).length<=MAX&&!/[\u0000-\u001f\u007f]/.test(value);}
 function label(value){return Yl.find(m=>m.id===value)?.label??(custom(value)?value.slice(PREFIX.length):String(value??''));}
 function fromName(value){const name=clean(value),builtin=Yl.find(m=>[m.id,m.label,Surface.en(m.label)].some(v=>v.toLowerCase()===name.toLowerCase()));return builtin?.id??PREFIX+String(value??'');}
 function normalize(value){if(!valid(value))throw new Error('所属模块须填写1至40字的名称。');return custom(value)?fromName(clean(label(value))):value;}
 function catalog(columns=[],workspace=false){
  const found=new Map(Yl.map(m=>[m.id,{...m}]));
  const all=workspace?[...Object.values($r().state.datasets??{}).filter(e=>e.dataset.status==='ready'&&e.dataset.role!=='archive').flatMap(e=>e.dataset.columns),...columns]:columns;
  for(const c of all)if(custom(c.module)&&valid(c.module)){const id=normalize(c.module);if(!found.has(id))found.set(id,{id,label:label(id)});}
  return [...found.values()];
 }
 function color(value){if(EN[value])return EN[value];let hash=0;for(const ch of String(value))hash=(hash*31+ch.codePointAt(0))>>>0;return palette[hash%palette.length];}
 function Label({value}){return h('span',{'data-no-localize':custom(value)||undefined},label(value));}
 function Field({column,columns,onChange}){
  const list='metric-modules-'+R.useId().replace(/:/g,''),options=catalog(columns,true),shown=custom(column.module)?label(column.module):Surface.t(label(column.module));
  return h('div',{className:'metric-module-field'},h('input',{'aria-label':column.header+'所属模块',list,value:shown,maxLength:MAX,autoComplete:'off',placeholder:'选择或输入模块名称',onChange:e=>onChange(fromName(e.target.value)),onBlur:()=>{if(valid(column.module))onChange(normalize(column.module));}}),h('datalist',{id:list},...options.map(m=>h('option',{key:m.id,value:custom(m.id)?m.label:Surface.t(m.label),'data-no-localize':true}))),h('small',null,'可输入自定义名称，同名归为一组'));
 }
 return {valid,normalize,label,catalog,color,Label,Field};
})();

// Permanent removal is a separate, reviewed operation over one archived unit.
var UnitRemoval=(()=>{
 const R=Se(),h=R.createElement;
 let committedPlan=null;
 const removedSource=(id,unit,ids)=>id==='raw:'+unit||ids.has(id);
 function plan(state,unitId){
  const unit=state.settings.units.find(u=>u.id===unitId);if(!unit?.archived)throw new Error('请先删除并保存此装置，再执行永久删除。');
  if(state.settings.units.length<2)throw new Error('请先新增一个装置，再永久删除最后一个装置。');
  const next=structuredClone(state),removed=new Set(),primary=new Set(),counts={points:0,records:0,reports:0,datasets:0,charts:0,dependentFormulas:0};
  next.settings.units=next.settings.units.filter(u=>u.id!==unitId);
  for(const [id,entry]of Object.entries(next.datasets)){
   if(entry.dataset.unitIds[0]===unitId)primary.add(id);
   const rows=entry.points.filter(p=>p.unit!==unitId),owners=entry.dataset.unitIds.filter(id=>id!==unitId);counts.points+=entry.points.length-rows.length;
   if(!owners.length||rows.length!==entry.points.length&&!rows.length&&entry.dataset.role!=='ledger'){delete next.datasets[id];removed.add(id);counts.datasets++;continue;}
   if(rows.length!==entry.points.length||owners.length!==entry.dataset.unitIds.length){const times=rows.map(p=>p.time);entry.points=rows;entry.dataset={...entry.dataset,unitIds:owners,count:rows.length,expectedCount:rows.length,start:times.length?times.reduce((a,b)=>Math.min(a,b),Infinity):0,end:times.length?times.reduce((a,b)=>Math.max(a,b),-Infinity):0,groups:[...new Set(rows.map(p=>p.group))].sort(),updatedAt:new Date().toISOString()};}
  }
  const filter=(key,test)=>{const old=next[key]??[];next[key]=old.filter(test);return old.length-next[key].length;};
  counts.records=filter('records',r=>r.unit!==unitId);counts.reports=filter('reports',r=>r.unit!==unitId)+filter('metricReports',r=>r.unitId!==unitId);
  next.focusNotes=Object.fromEntries(Object.entries(next.focusNotes??{}).filter(([k])=>!k.startsWith(unitId+':')));
  next.importLog=(next.importLog??[]).map(log=>({...log,units:log.units.filter(id=>id!==unitId)})).filter(log=>log.units.length);
  if(next.lastRun)next.lastRun={...next.lastRun,results:next.lastRun.results.filter(r=>r.unit!==unitId&&r.unitId!==unitId)};
  if(next.lastRun&&!next.lastRun.results.length)next.lastRun=null;
  const fallback=next.settings.units.find(u=>!u.archived),source=Object.values(next.datasets).find(e=>e.dataset.role==='ledger'&&e.dataset.unitIds.includes(fallback?.id));
  for(const key of ['view','limsView'])if(next[key]&&(next[key].unitId===unitId||removed.has(next[key].sourceId)))next[key]={...next[key],unitId:fallback?.id??'',sourceId:source?.dataset.id??'raw',group:source?.dataset.groups[0]??''};
  if(next.comparison)next.comparison={...next.comparison,lines:next.comparison.lines.filter(l=>l.unitId!==unitId&&!removedSource(l.datasetId,unitId,removed))};
  const sync=ImportProvenance.normalize(next.excelSync);next.excelSync={...sync,target:sync.target.unitId===unitId?{unitId:fallback?.id??'',group:'PI',source:'production'}:sync.target,targets:Object.fromEntries(Object.entries(sync.targets).filter(([id])=>id!==unitId)),sources:sync.sources.filter(s=>s.unitId!==unitId),dailyRows:sync.dailyRows.filter(s=>s.unitId!==unitId),liveGroups:sync.liveGroups.filter(s=>s.unitId!==unitId)};
  const analytics=DataAnalysis.normalize(next.analytics),touches=item=>item?.kind==='overlay'?item.layers.some(touches):item?.unitId===unitId||removedSource(item?.config?.sourceId??item?.sourceId,unitId,removed),ownsSource=id=>removedSource(id,unitId,removed)||primary.has(id);
  const charts=analytics.charts.filter(c=>!ownsSource(c.sourceId)),cards=analytics.dashboard.cards.filter(c=>!touches(c));counts.charts=analytics.charts.length-charts.length+analytics.dashboard.cards.length-cards.length;
  const drafts=Object.fromEntries(Object.entries(analytics.drafts).filter(([,d])=>!ownsSource(d.config?.sourceId)&&!ownsSource(d.workspace?.afterChoice?.sourceId)));
  next.analytics={...analytics,revision:analytics.revision+1,charts,drafts,yearlyMeans:(analytics.yearlyMeans??[]).filter(p=>p.unitId!==unitId&&!removedSource(p.sourceId,unitId,removed)),excludedPoints:analytics.excludedPoints.filter(p=>PCAData.owns(p.sourceId)||p.unit!==unitId&&!removedSource(p.sourceId,unitId,removed)),exclusionRevision:analytics.exclusionRevision+1,dashboard:{...analytics.dashboard,revision:analytics.dashboard.revision+1,cards},pca:{...analytics.pca,revision:analytics.pca.revision+1,models:analytics.pca.models.filter(m=>PCAData.owns(m.sourceId)||m.unitId!==unitId&&!removedSource(m.sourceId,unitId,removed))},oee:{...OEEWorkspace.normalize(analytics.oee),revision:(analytics.oee?.revision??0)+1,edits:(analytics.oee?.edits??[]).filter(e=>e.unitId!==unitId&&!removed.has(e.sourceId))}};
  for(const entry of Object.values(next.datasets))for(const column of entry.dataset.columns)if(Object.values(column.formula?.bindings??{}).some(b=>b.unitId===unitId||removed.has(b.datasetId)))counts.dependentFormulas++;
  const validated=DC({format:'process-studio-offline',version:1,state:next});
  return {state:validated,counts,unitId,name:unit.name,removed:[...removed],token:vC(JSON.stringify([unitId,state]))};
 }
 async function request(req){
  if(req.method!=='POST')throw new Error('永久删除操作无效。');const body=await Ha(req),state=$r().state,review=plan(state,body.unitId);
  if(body.action==='review')return Response.json({unitId:review.unitId,name:review.name,counts:review.counts,token:review.token});
  if(body.action!=='delete'||body.token!==review.token)throw new Error('工作台数据已变化，请重新核对永久删除范围。');
  if(body.confirmName!==review.name)throw new Error('请准确输入装置名称以确认永久删除。');
  Object.assign(qt(),review.state);committedPlan={...review,scope:LocalWorkspace.storageKey()};return Response.json({ok:true,unitId:review.unitId,counts:review.counts});
 }
 function committed(state){
  const deleted=committedPlan;committedPlan=null;if(!deleted||deleted.scope!==LocalWorkspace.storageKey()||state.settings.units.some(u=>u.id===deleted.unitId))return;
  AnalysisDrafts.reset(state.analytics?.drafts);ViewDefaults.forgetUnit(deleted.unitId,deleted.removed);
  try{const key='workbench-live-selection:'+deleted.scope,value=JSON.parse(localStorage.getItem(key)||'{}');if(value.groups)delete value.groups[deleted.unitId];if(value.unitId===deleted.unitId)value.unitId=state.settings.units.find(u=>!u.archived)?.id??'';localStorage.setItem(key,JSON.stringify(value));}catch{}
  const prefix=deleted.scope+':overview-layout:v1:';for(const key of Object.keys(localStorage))if(key.startsWith(prefix))try{const [source,unit]=JSON.parse(key.slice(prefix.length));if(unit===deleted.unitId||deleted.removed.includes(source))localStorage.removeItem(key);}catch{}
  Dashboard.notify();
 }
 async function api(body){const response=await T0('/api/unit-removal',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}),data=await response.json();if(!response.ok)throw new Error(data.error);return data;}
 function Control({unit,draft}){
  const [review,setReview]=R.useState(null),[name,setName]=R.useState(''),[busy,setBusy]=R.useState(false),[error,setError]=R.useState(''),dirty=JSON.stringify(draft)!==JSON.stringify($r().state.settings);
  async function open(){setError('');setBusy(true);try{await Ei();setReview(await api({action:'review',unitId:unit.id}));setName('');}catch(e){setError(e.message);}finally{setBusy(false);}}
  async function remove(){setBusy(true);setError('');try{await api({action:'delete',unitId:unit.id,token:review.token,confirmName:name});location.reload();}catch(e){setError(e.message);setBusy(false);}}
  return h(R.Fragment,null,h('button',{type:'button',className:'button small-button metric-delete',disabled:busy||dirty,title:dirty?'请先保存设置，再永久删除':'永久删除装置及其历史数据','aria-label':'永久删除装置'+unit.name,onClick:open},'永久删除'),!review&&error&&h('span',{role:'alert'},error),review&&h(Vr,{title:'永久删除装置',onClose:()=>!busy&&setReview(null),dismissOnBackdrop:false,closeDisabled:busy},h('div',{className:'modal-body'},h('p',null,'将从当前工作台永久删除：'+review.name),h('ul',null,h('li',null,'采样记录（含导入档案）：'+review.counts.points),h('li',null,'日报记录：'+review.counts.records),h('li',null,'月报与快照：'+review.counts.reports),h('li',null,'相关图表：'+review.counts.charts)),h('p',null,'同时移除该装置的OEE、旧PCA关联和同步配置。PCA独立仓库及其模型保留。此操作无法在工作台中恢复；已有导出文件保留。'),review.counts.dependentFormulas>0&&h('p',null,'其他装置有 '+review.counts.dependentFormulas+' 个公式引用此装置，删除后将提示来源缺失，请重新配置引用。'),h('label',{className:'form-label'},'输入装置名称确认永久删除',h('input',{'aria-label':'确认永久删除的装置名称',value:name,disabled:busy,onChange:e=>setName(e.target.value)})),error&&h('p',{role:'alert',className:'error-banner'},error)),h('div',{className:'modal-footer'},h('button',{type:'button',className:'button',disabled:busy,onClick:()=>setReview(null)},'取消'),h('button',{type:'button',className:'button metric-delete',disabled:busy||name!==review.name,onClick:remove},busy?'正在永久删除…':'确认永久删除'))));
 }
 return {request,committed,Control};
})();

// Bulk selection is a local edit draft. The existing review and Save transaction own deletion.
var MetricRemoval=(()=>{
  const R=Se(),h=R.createElement;
  function Editor({columns,onChange,onDelete,onSelectionChange}){
    const root=R.useRef(null),frame=R.useRef(null);
    R.useEffect(()=>()=>{if(frame.current!==null)cancelAnimationFrame(frame.current);},[]);
    const [selected,setSelected]=R.useState([]),available=new Set(columns.map(c=>c.key)),keys=selected.filter(key=>available.has(key)),ids=new Set(keys);
    const signature=JSON.stringify(columns.map(c=>c.key));
    R.useEffect(()=>setSelected(old=>old.every(key=>available.has(key))?old:old.filter(key=>available.has(key))),[signature]);
    function change(next){onSelectionChange?.();setSelected(next);}
    function review(keys){
      onDelete(keys);if(frame.current!==null)cancelAnimationFrame(frame.current);
      frame.current=requestAnimationFrame(()=>{frame.current=null;const panel=root.current?.closest('[role="dialog"]')?.querySelector('.column-removal-review');panel?.scrollIntoView({block:'center'});panel?.querySelector('button')?.focus({preventScroll:true});});
    }
    const selection={ids,all:columns.length>0&&keys.length===columns.length,partial:keys.length>0&&keys.length<columns.length,empty:!columns.length,
      toggle:key=>change(ids.has(key)?keys.filter(k=>k!==key):[...keys,key]),toggleAll:()=>change(keys.length===columns.length?[]:columns.map(c=>c.key))};
    return h('section',{className:'metric-removal-editor',ref:root},h('div',{className:'metric-removal-toolbar'},h('span',{className:'metric-removal-count',role:'status'},Surface.t('已选择')+' '+keys.length+' '+Surface.t('个条目')),
      h('div',{className:'button-row'},h('button',{type:'button',className:'button small-button',disabled:!keys.length,onClick:()=>change([])},'清空选择'),h('button',{type:'button',className:'button primary small-button',disabled:!keys.length,onClick:()=>review(keys)},'移除所选条目'))),
      h(AN,{columns,onChange,onDelete:key=>review([key]),removalSelection:selection}));
  }
  function Header({selection}){
    const ref=R.useRef(null);R.useLayoutEffect(()=>{if(ref.current)ref.current.indeterminate=selection.partial;},[selection.partial]);
    return h('th',{className:'metric-removal-choice'},h('label',null,h('input',{ref,type:'checkbox','aria-label':'全选移除条目',checked:selection.all,disabled:selection.empty,onChange:selection.toggleAll}),h('span',null,'多选')));
  }
  function Check({selection,column}){
    return h('td',{className:'metric-removal-choice'},h('input',{type:'checkbox','aria-label':Surface.t('选择移除：')+column.label,'data-no-localize':true,'data-removal-key':column.key,checked:selection.ids.has(column.key),onChange:()=>selection.toggle(column.key)}));
  }
  return {Editor,Header,Check};
})();

// Remember each device's filters and reuse a few loaded series in this mounted
// workspace only. Source data and account identities are never persisted here.
var WorkspaceMemory = (() => {
  const R=Se(),epochs=new Map(),channels=new Map(),eventName='workbench-series-changed';
  const dataPaths=new Set(['/api/pca-data','/api/series','/api/unit-removal','/api/calculations','/api/settings','/api/offline/restore','/api/live-data','/api/formula-health','/api/records','/api/state']);
  function changed(path,exclusionsChanged=false) {
    // Filters, notes, saved recipes and drafts do not invalidate measurements.
    if(!dataPaths.has(path)&&!(path==='/api/analytics'&&exclusionsChanged))return;
    const namespace=LocalWorkspace.storageKey();
    epochs.set(namespace,(epochs.get(namespace)??0)+1);
    window.dispatchEvent(new CustomEvent(eventName,{detail:{namespace}}));
    try{channels.get(namespace)?.channel.postMessage('changed');}catch{}
  }
  function create(namespace) {
    const views=new Map(),series=new Map();let cells=0;
    return {
      remember(view){if(view.unitId)views.set(view.unitId,{...view});},
      select(unit,dataset,fallback){
        const saved=views.get(unit);
        if(!saved||saved.sourceId!==fallback.sourceId)return {...fallback,month:fallback.to.slice(0,7)};
        return {...saved,unitId:unit,group:dataset&&!dataset.groups.includes(saved.group)?dataset.groups[0]??'':saved.group};
      },
      get(id,tag){const value=series.get(id);return value?.tag===tag?value.data:null;},
      put(id,tag,data){
        const cost=data.points.length*(data.dataset.columns.length+4);
        if(series.has(id)){cells-=series.get(id).cost;series.delete(id);}
        // Bound retained memory: large single histories still load normally.
        if(cost>1500000)return;
        while(series.size&&(series.size>=3||cells+cost>1500000)){
          const first=series.keys().next().value;cells-=series.get(first).cost;series.delete(first);
        }
        series.set(id,{tag,data,cost});cells+=cost;
      },
      clear(){series.clear();cells=0;},
      namespace
    };
  }
  function useStore(scope){
    const namespace=LocalWorkspace.storageKey(),ref=R.useRef(null);
    if(!ref.current||ref.current.namespace!==namespace||ref.current.scope!==scope)
      ref.current={...create(namespace),scope};
    const [version,setVersion]=R.useState(()=>epochs.get(namespace)??0);
    R.useEffect(()=>{
      const change=e=>{if(e.detail.namespace===namespace)setVersion(epochs.get(namespace)??0);};
      window.addEventListener(eventName,change);
      let shared=channels.get(namespace);
      if(!shared&&typeof BroadcastChannel==='function')try{
        const channel=new BroadcastChannel('workbench-series:'+namespace);
        channel.onmessage=()=>{
          epochs.set(namespace,(epochs.get(namespace)??0)+1);
          window.dispatchEvent(new CustomEvent(eventName,{detail:{namespace}}));
        };
        shared={channel,users:0};channels.set(namespace,shared);
      }catch{}
      if(shared)shared.users++;
      return()=>{
        window.removeEventListener(eventName,change);
        if(shared&&!--shared.users){shared.channel.close();channels.delete(namespace);}
      };
    },[namespace]);
    return {...ref.current,version};
  }
  return {changed,useStore};
})();

// Device/account-scoped display preferences. Never write measurements or schemas.
var OverviewCards=(()=>{
  const R=Se(),h=R.createElement,Context=R.createContext(null),ItemContext=R.createContext(null);
  const empty=()=>({hiddenGroups:[],hiddenCards:[],orders:{},columns:1});
  let snapshotSequence=0;
  // Clone the painted card once, rather than mounting a second chart or moving
  // React-owned nodes. Rewrite SVG references so the preview cannot steal clips.
  function snapshotCard(element){
    const node=element.firstElementChild.cloneNode(true),prefix='overview-preview-'+(++snapshotSequence)+'-',ids=new Map();
    node.querySelectorAll('[role="dialog"],.modal-scrim,.point-editor-backdrop').forEach(n=>n.remove());
    for(const n of [node,...node.querySelectorAll('[id]')])if(n.id){ids.set(n.id,prefix+n.id);n.id=prefix+n.id;}
    for(const n of [node,...node.querySelectorAll('*')])for(const name of n.getAttributeNames()){
      let value=n.getAttribute(name).replace(/url\(["']?#([^\s)"']+)["']?\)/g,(all,id)=>ids.has(id)?'url(#'+ids.get(id)+')':all);
      if(['href','xlink:href'].includes(name)&&value.startsWith('#')&&ids.has(value.slice(1)))value='#'+ids.get(value.slice(1));
      if(['for','aria-labelledby','aria-describedby'].includes(name))value=value.split(' ').map(id=>ids.get(id)??id).join(' ');
      n.setAttribute(name,value);
    }
    node.style.setProperty('--module-accent',getComputedStyle(element).getPropertyValue('--module-accent'));
    node.style.width='100%';node.style.height='100%';node.style.margin='0';
    return node;
  }
  function previewTransform(position,drag){
    const width=drag.width*drag.scale,height=drag.height*drag.scale;
    return `translate(${Math.max(8,Math.min(position.x-drag.anchorX*drag.scale,innerWidth-width-8))}px,${Math.max(8,Math.min(position.y-drag.anchorY*drag.scale,innerHeight-height-8))}px)`;
  }
  function read(key){try{const p=JSON.parse(localStorage.getItem(key));if(!p||!Array.isArray(p.hiddenGroups)||!Array.isArray(p.hiddenCards))return empty();return {hiddenGroups:p.hiddenGroups.filter(g=>typeof g==='string'),hiddenCards:p.hiddenCards.filter(c=>c&&typeof c.id==='string'&&typeof c.label==='string'),orders:Object.fromEntries(Object.entries(p.orders??{}).filter(([k,v])=>['kpi','chart'].includes(k)&&Array.isArray(v)).map(([k,v])=>[k,v.filter(id=>typeof id==='string')])),columns:[1,2,3].includes(p.columns)?p.columns:1};}catch{return empty();}}
  const storageKey=(source,unit)=>LocalWorkspace.storageKey()+':overview-layout:v1:'+JSON.stringify([source,unit]);
  function fullDataset(dataset){return $r().state.datasets?.[dataset.id]?.dataset??dataset;}
  function Workspace({workspace,trends,render}){
    if(trends)return render(workspace);
    return h(Provider,{key:storageKey(workspace.dataset.id,workspace.view.unitId),workspace,render});
  }
  function Provider({workspace,render}){
    const key=storageKey(workspace.dataset.id,workspace.view.unitId),[prefs,setPrefs]=R.useState(()=>read(key)),[open,setOpen]=R.useState(false),[error,setError]=R.useState(''),[message,setMessage]=R.useState(''),[drag,setDrag]=R.useState(null),active=R.useRef(null),lastMessage=R.useRef(null),preview=R.useRef(null),previewContent=R.useRef(null),snapshot=R.useRef(null),position=R.useRef({x:0,y:0}),dragRef=R.useRef(null);
    R.useEffect(()=>{const change=e=>{if(e.key===key){setPrefs(read(key));active.current?.cancel();}};window.addEventListener('storage',change);return()=>{window.removeEventListener('storage',change);active.current?.cancel();clearTimeout(lastMessage.current);};},[key]);
    function save(change){try{const next=change(read(key));localStorage.setItem(key,JSON.stringify(next));setPrefs(next);setError('');return true;}catch{setError(Surface.t('无法保存总览设置，请检查浏览器存储空间。'));return false;}}
    function announce(text){setMessage(Surface.t(text));clearTimeout(lastMessage.current);lastMessage.current=setTimeout(()=>setMessage(''),3000);}
    function reorder(kind,ids,from,to){if(from===to||!ids.includes(from)||!ids.includes(to))return;const next=ids.filter(id=>id!==from);next.splice(next.indexOf(to)+(ids.indexOf(from)<ids.indexOf(to)?1:0),0,from);if(save(p=>({...p,orders:{...p.orders,[kind]:next}})))announce('卡片位置已保存');}
    function startDrag(element,kind,ids,id,x,y){
      const rect=element.getBoundingClientRect(),width=rect.width,height=rect.height;
      snapshot.current=snapshotCard(element);position.current={x,y};
      const next={from:id,kind,order:[...ids],initial:[...ids],grid:element.parentElement,width,height,scale:Math.min(.72,320/width,240/height,(innerWidth-24)/width,(innerHeight-24)/height),anchorX:x-rect.left,anchorY:y-rect.top,inside:true};
      dragRef.current=next;setDrag(next);document.body.classList.add('overview-dragging');
    }
    function cancelDrag(){dragRef.current=null;snapshot.current=null;setDrag(null);active.current=null;document.body.classList.remove('overview-dragging');}
    function commitDrag(){const d=dragRef.current;cancelDrag();if(d?.inside&&d.order.some((id,i)=>id!==d.initial[i])&&save(p=>({...p,orders:{...p.orders,[d.kind]:d.order}})))announce('卡片位置已保存');}
    function projectDrag(x,y){
      const d=dragRef.current;if(!d)return;
      position.current={x,y};if(preview.current)preview.current.style.transform=previewTransform(position.current,d);
      const grid=d.grid,rect=grid.getBoundingClientRect();
      d.inside=x>=rect.left-24&&x<=rect.right+24&&y>=rect.top-24&&y<=rect.bottom+24;
      if(!d.inside)return;
      // Use layout slots, not the animated card faces. This keeps a stationary
      // pointer from repeatedly swapping cards as the neighbours move aside.
      const slots=[...grid.children].filter(n=>n.hasAttribute('data-overview-card'));
      let target=-1,distance=Infinity;
      slots.forEach((node,index)=>{const dx=(x-rect.left-node.offsetLeft-node.offsetWidth/2)/Math.max(1,node.offsetWidth),dy=(y-rect.top-node.offsetTop-node.offsetHeight/2)/Math.max(1,node.offsetHeight),score=dx*dx+dy*dy;if(score<distance){distance=score;target=index;}});
      const index=d.order.indexOf(d.from);if(target<0||index===target)return;
      const order=d.order.filter(id=>id!==d.from);order.splice(target,0,d.from);
      const next={...d,order};dragRef.current=next;setDrag(next);
    }
    R.useLayoutEffect(()=>{if(drag&&previewContent.current&&snapshot.current){preview.current.inert=true;previewContent.current.replaceChildren(snapshot.current);}},[drag?.from]);
    R.useEffect(()=>{
      if(!drag)return;let frame;
      const scroll=()=>{if(!dragRef.current)return;const {x,y}=position.current,rect=dragRef.current.grid.getBoundingClientRect(),edge=70,speed=x<rect.left-24||x>rect.right+24?0:y<edge?-Math.ceil((edge-y)/5):y>innerHeight-edge?Math.ceil((y-innerHeight+edge)/5):0;
        if(speed){const before=scrollY;window.scrollBy(0,Math.max(-18,Math.min(18,speed)));if(scrollY!==before)projectDrag(x,y);}frame=requestAnimationFrame(scroll);};
      frame=requestAnimationFrame(scroll);return()=>cancelAnimationFrame(frame);
    },[drag?.from]);
    const unit=workspace.view.unitId;
    const visible=rows=>{const hidden=new Set(prefs.hiddenGroups);return rows.filter(p=>p.unit!==unit||!hidden.has(p.group));};
    const points=R.useMemo(()=>visible(workspace.points),[workspace.points,prefs.hiddenGroups,unit]),allPoints=R.useMemo(()=>visible(workspace.allPoints),[workspace.allPoints,prefs.hiddenGroups,unit]);
    const groups=R.useMemo(()=>[...new Set(workspace.points.filter(p=>p.unit===unit).map(p=>p.group))].sort(),[workspace.points,unit]);
    // Drag frames update layout consumers, not the underlying measurements,
    // statistics or chart component tree. Local chart controls still own state.
    const content=R.useMemo(()=>render({...workspace,points,allPoints}),[render,workspace,points,allPoints]);
    const value={prefs,save,setOpen,groups,drag,dragRef,active,reorder,announce,startDrag,cancelDrag,commitDrag,projectDrag,view:workspace.view};
    return h(Context.Provider,{value},content,drag&&h('div',{ref:preview,className:'overview-drag-preview','aria-hidden':true,style:{width:drag.width*drag.scale,height:drag.height*drag.scale,transform:previewTransform(position.current,drag)}},h('div',{ref:previewContent,className:'overview-drag-snapshot',style:{width:drag.width,height:drag.height,transform:`scale(${drag.scale})`}})),h('div',{className:'overview-layout-status',role:'status'},error||message),open&&h(Settings,{onClose:()=>setOpen(false)}));
  }
  function Settings({onClose}){
    const c=R.useContext(Context),{prefs,save}=c;
    return h(Vr,{title:'总览显示与布局',onClose},h('div',{className:'modal-body overview-layout-settings'},
      h('div',{className:'note-line'},'仅影响本设备的运行总览，原始数据保留。'),
      h('h4',null,'显示的数据分组'),
      c.groups.length?c.groups.map(group=>h('label',{key:group,className:'overview-group-option'},h('input',{type:'checkbox',checked:!prefs.hiddenGroups.includes(group),onChange:e=>{const checked=e.target.checked;save(p=>({...p,hiddenGroups:checked?p.hiddenGroups.filter(g=>g!==group):[...new Set([...p.hiddenGroups,group])]}));}}),group||Surface.t('未分组'))):h('div',null,'暂无可显示分组'),
      h('label',{className:'form-label'},'趋势卡片每行数量',h('select',{'aria-label':'趋势卡片每行数量',value:prefs.columns,onChange:e=>{const columns=Number(e.target.value);save(p=>({...p,columns}));}},[1,2,3].map(n=>h('option',{key:n,value:n},n)))),
      h('div',{className:'note-line'},'长按卡片后拖动；键盘聚焦卡片后按 Alt + 方向键调整位置。'),
      h('h4',null,'已隐藏卡片'),prefs.hiddenCards.length?prefs.hiddenCards.map(card=>h('div',{key:card.id,className:'overview-hidden-card'},h('span',null,card.label),h('button',{className:'text-button',onClick:()=>save(p=>({...p,hiddenCards:p.hiddenCards.filter(x=>x.id!==card.id)}))},'恢复显示'))):h('div',null,'没有隐藏的卡片'),
      h('div',{className:'button-row'},h('button',{className:'button small-button',onClick:()=>save(p=>({...p,hiddenGroups:[],hiddenCards:[]}))},'显示全部分组和卡片'),h('button',{className:'button small-button',onClick:()=>save(p=>({...p,orders:{},columns:1}))},'恢复默认排列'))),
      h('div',{className:'modal-footer'},h('button',{className:'button primary',onClick:onClose},'完成')));
  }
  function Controls(){const c=R.useContext(Context);return c&&h('button',{className:'text-button',onClick:()=>c.setOpen(true)},'总览显示与布局');}
  function Tools({fallback=null}){
    const item=R.useContext(ItemContext),c=R.useContext(Context);
    if(!item||!c)return fallback;
    return h('button',{type:'button',className:'overview-hide-button',title:Surface.t('从总览隐藏此卡片，保留数据'),'aria-label':Surface.t('隐藏卡片')+' '+item.label,onClick:()=>{if(c.save(p=>({...p,hiddenCards:[...p.hiddenCards.filter(x=>x.id!==item.id),{id:item.id,label:item.label}]})))c.announce('卡片已隐藏，可在总览显示与布局中恢复');}},h('svg',{width:15,height:15,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.6,'aria-hidden':true},h('path',{d:'M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.8 5.2A12 12 0 0112 5c6 0 10 7 10 7a18 18 0 01-3 3.6M6 6.5A21 21 0 002 12s4 7 10 7a12 12 0 005-1'})));
  }
  function Grid({kind,className,children}){
    const c=R.useContext(Context);
    if(!c)return h('div',{className},children);
    const device=$r().state.settings.units.find(u=>u.id===c.view.unitId&&!u.archived);
    if(kind==='kpi'&&device?.oee?.mdc&&device.oee.sourceId&&device.oee.key)children=[children,h(OEEView.Card,{key:'oee','data-overview-key':JSON.stringify(['__oee__','']),'data-overview-label':device.name+' · OEE',unitId:device.id,from:c.view.from,to:c.view.to})];
    return h(SortableGrid,{c,kind,className,children});
  }
  function SortableGrid({c,kind,className,children}){
    const grid=R.useRef(null),positions=R.useRef(new Map()),animations=R.useRef(new Map()),shape=R.useRef('');
    const cards=R.Children.toArray(children).filter(R.isValidElement).map(child=>{
      const p=child.props;
      if(!p['data-overview-key']&&!p.exportUrl)return {child,id:String(child.key),label:'',plain:true};
      const pair=p['data-overview-key']?JSON.parse(p['data-overview-key']):[p.column.key,new URL(p.exportUrl,'http://offline.local').searchParams.get('group')??''];
      return {child,id:JSON.stringify([kind,...pair]),label:p['data-overview-label']??[p.column.label,pair[1]].filter(Boolean).join(' · ')};
    });
    const order=c.prefs.orders[kind]??[],hidden=new Set(c.prefs.hiddenCards.map(x=>x.id)),rank=id=>{const i=order.indexOf(id);return i<0?order.length:i;};
    const visible=cards.filter(card=>!hidden.has(card.id)).sort((a,b)=>rank(a.id)-rank(b.id));
    const draft=c.drag?.kind===kind?c.drag.order:null;
    if(draft){const ranks=new Map(draft.map((id,index)=>[id,index]));visible.sort((a,b)=>(ranks.get(a.id)??draft.length)-(ranks.get(b.id)??draft.length));}
    const ids=visible.map(card=>card.id),layoutKey=JSON.stringify(ids),dragging=c.drag?.from;
    R.useLayoutEffect(()=>{
      const next=new Map(),gridShape=grid.current.clientWidth+':'+c.prefs.columns,resized=shape.current!==gridShape,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      shape.current=gridShape;
      for(const element of grid.current.children){
        const id=element.dataset.overviewCard;if(!id)continue;
        const previous=positions.current.get(id),matrix=new DOMMatrixReadOnly(getComputedStyle(element).transform),current={x:element.offsetLeft,y:element.offsetTop};
        animations.current.get(id)?.cancel();animations.current.delete(id);next.set(id,current);
        if(!previous||id===dragging||reduced||resized)continue;
        const dx=previous.x+matrix.m41-current.x,dy=previous.y+matrix.m42-current.y;
        if(Math.abs(dx)+Math.abs(dy)>.5)animations.current.set(id,element.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'translate(0,0)'}],{duration:220,easing:'cubic-bezier(.2,.8,.2,1)'}));
      }
      for(const [id,animation] of animations.current)if(!next.has(id)){animation.cancel();animations.current.delete(id);}
      positions.current=next;
    },[layoutKey,dragging,c.prefs.columns]);
    R.useEffect(()=>()=>{for(const animation of animations.current.values())animation.cancel();},[]);
    return h('div',{ref:grid,className:(className??'')+' overview-card-grid overview-'+kind+'-grid',style:kind==='chart'?{'--overview-columns':c.prefs.columns}:undefined,'data-overview-grid':kind},visible.map(card=>card.plain?card.child:h(Item,{key:card.id,card,kind,ids},card.child)));
  }
  function Item({card,kind,ids,children}){
    const c=R.useContext(Context),ref=R.useRef(null),latest=R.useRef(null),clickBlocked=R.useRef(false);
    latest.current={c,ids,kind,card};
    R.useEffect(()=>{
      const el=ref.current;let pending=null;
      function cancel(){if(!pending)return;clearTimeout(pending.timer);pending=null;const v=latest.current.c;if(v.active.current?.owner===el)v.cancelDrag();}
      function begin(x,y,id,touch){
        latest.current.c.active.current?.cancel();
        pending={x,y,id,touch,started:false};
        pending.timer=setTimeout(()=>{if(!pending)return;const v=latest.current;pending.started=true;clickBlocked.current=true;v.c.active.current={owner:el,cancel};window.getSelection()?.removeAllRanges();v.c.startDrag(el,v.kind,v.ids,v.card.id,x,y);},450);
      }
      function move(x,y,event){
        if(!pending)return;
        if(!pending.started){if(Math.hypot(x-pending.x,y-pending.y)>9)cancel();return;}
        if(event.cancelable)event.preventDefault();
        latest.current.c.projectDrag(x,y);
      }
      function end(){if(!pending)return;const action=pending.started;clearTimeout(pending.timer);pending=null;if(action){latest.current.c.commitDrag();setTimeout(()=>{clickBlocked.current=false;},100);}}
      const interactive=target=>target.closest('button,a,input,select,textarea,[role="button"],[role="dialog"],[role="alertdialog"],.modal-scrim,[data-point-selection]');
      function down(e){if(e.button!==0||e.pointerType==='touch'||interactive(e.target))return;clickBlocked.current=false;begin(e.clientX,e.clientY,e.pointerId,false);}
      function pointerMove(e){if(pending&&!pending.touch&&pending.id===e.pointerId)move(e.clientX,e.clientY,e);}
      function pointerEnd(e){if(pending&&!pending.touch&&pending.id===e.pointerId)end();}
      function pointerCancel(e){if(pending&&!pending.touch&&pending.id===e.pointerId)cancel();}
      function touchStart(e){if(e.touches.length!==1||interactive(e.target)){cancel();return;}clickBlocked.current=false;const t=e.touches[0];begin(t.clientX,t.clientY,t.identifier,true);}
      function touchMove(e){if(e.touches.length!==1){cancel();return;}const t=e.touches[0];if(pending?.touch&&pending.id===t.identifier)move(t.clientX,t.clientY,e);}
      function touchEnd(){if(pending?.touch)end();}
      function click(e){if(clickBlocked.current){e.preventDefault();e.stopPropagation();clickBlocked.current=false;}}
      function contextMenu(e){if(pending||clickBlocked.current)e.preventDefault();}
      function key(e){if(e.key==='Escape'){cancel();return;}if(e.target!==el||latest.current.c.dragRef.current||!e.altKey||!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();const v=latest.current,at=v.ids.indexOf(v.card.id),step=['ArrowUp','ArrowLeft'].includes(e.key)?-1:1;const to=v.ids[at+step];if(to)v.c.reorder(v.kind,v.ids,v.card.id,to);}
      const events=[[el,'pointerdown',down],[document,'pointermove',pointerMove],[document,'pointerup',pointerEnd],[document,'pointercancel',pointerCancel],[el,'touchstart',touchStart],[document,'touchmove',touchMove],[document,'touchend',touchEnd],[document,'touchcancel',cancel],[el,'click',click,true],[el,'contextmenu',contextMenu],[document,'keydown',key],[window,'blur',cancel]];
      for(const [node,event,fn,capture] of events)node.addEventListener(event,fn,{passive:false,capture:!!capture});
      return()=>{cancel();for(const [node,event,fn,capture] of events)node.removeEventListener(event,fn,!!capture);};
    },[card.id,kind]);
    const lifted=c.drag?.from===card.id;
    return h(ItemContext.Provider,{value:card},h('div',{ref,tabIndex:0,className:'overview-card-item'+(lifted?' is-placeholder':''),style:lifted?{minHeight:c.drag.height}:undefined,'data-overview-card':card.id,'data-overview-kind':kind,'aria-label':card.label+' · '+Surface.t('长按拖动，Alt + 方向键移动')},children));
  }
  return {Workspace,Controls,Grid,Tools,fullDataset};
})();

// Calendar-month defaults in Beijing time. No mutation of stored measurements.
var ViewDefaults = (() => {
  function range(now=Date.now()) {
    const end=new Date(now+28800000),day=end.getUTCDate(),start=new Date(end);
    start.setUTCDate(1);start.setUTCMonth(start.getUTCMonth()-1);
    const last=new Date(Date.UTC(start.getUTCFullYear(),start.getUTCMonth()+1,0)).getUTCDate();
    start.setUTCDate(Math.min(day,last));start.setUTCHours(0,0,0,0);
    const format=d=>d.toISOString().slice(0,16).replace('T',' ');
    return {from:format(start),to:format(end)};
  }
  function today(now=Date.now()){const day=new Date(now+28800000);day.setUTCHours(0,0,0,0);const from=day.toISOString().slice(0,16);day.setUTCDate(day.getUTCDate()+1);return {from,to:day.toISOString().slice(0,16),exclusive:true};}
  function analysis(){const r=range();return {from:r.from.replace(' ','T'),to:r.to.replace(' ','T')};}
  // Tab-local UI choices, separated by account. No readings or identities are
  // stored here; closing the tab ends this navigation session.
  const sessions=new Map();
  const namespace=()=>LocalWorkspace.storageKey();
  function entries(){
    const id=namespace();if(!sessions.has(id)){
      let rows=[];try{const parsed=JSON.parse(sessionStorage.getItem('workbench-view-session:'+id)||'[]');if(Array.isArray(parsed))rows=parsed.filter(r=>Array.isArray(r)&&typeof r[0]==='string');}catch{}
      sessions.set(id,new Map(rows));
    }return sessions.get(id);
  }
  function read(key){const value=entries().get(key);return value===undefined?undefined:structuredClone(value);}
  function remember(key,value){
    const rows=entries();rows.delete(key);rows.set(key,structuredClone(value));
    // Retain every current-tab choice in memory; bound only the reload mirror.
    try{const mirror=[...rows].slice(-1024);let json=JSON.stringify(mirror);while(json.length>524288&&mirror.length>1){mirror.shift();json=JSON.stringify(mirror);}sessionStorage.setItem('workbench-view-session:'+namespace(),json);}catch{}
    return value;
  }
  function forgetUnit(unitId,sourceIds=[]){
    const ids=new Set(['raw:'+unitId,...sourceIds]),rows=entries(),touches=value=>typeof value==='string'?(value===unitId||ids.has(value)):Array.isArray(value)?value.some(touches):value&&typeof value==='object'?Object.values(value).some(touches):false;
    for(const [key,value]of rows)if(key.split(':').includes(unitId)||[...ids].some(id=>key.endsWith(':'+id))||touches(value))rows.delete(key);
    try{sessionStorage.setItem('workbench-view-session:'+namespace(),JSON.stringify([...rows].slice(-1024)));}catch{}
  }
  function useState(key,initial){
    const R=Se(),scope=namespace(),id=scope+':'+key,ref=R.useRef(null),[,render]=R.useState(0);
    if(ref.current?.id!==id)ref.current={id,value:read(key)??(typeof initial==='function'?initial():initial)};
    const set=R.useCallback(change=>{
      if(ref.current.id!==id||namespace()!==scope)return;
      const next=typeof change==='function'?change(ref.current.value):change;
      if(Object.is(ref.current.value,next))return;
      ref.current.value=next;remember(key,next);render(n=>n+1);
    },[id]);
    return [ref.current.value,set];
  }
  function useRemember(key,value,enabled=true){const R=Se(),signature=JSON.stringify(value);R.useLayoutEffect(()=>{if(enabled)remember(key,value);},[key,signature,enabled]);}
  function useOpeningRange(page,ready,update,view,scope='production') {
    const R=Se(),previous=R.useRef(null);
    R.useLayoutEffect(()=>{
      // Imports can update the shared workspace while another tool is open.
      // Always restore this page's selection when returning from that tool.
      if(!ready||!view||scope==='production'&&page==='lims'||!['overview','trends','data','charts','lims','reports'].includes(page)){previous.current=null;return;}
      const key='workspace:'+scope+':'+page+':'+view.unitId;
      if(previous.current!==key){
        previous.current=key;
        const saved=read(key),initial=range(),selected=saved??{...initial,month:initial.to.slice(0,7)};
        remember(key,selected);
        if(selected.from!==view.from||selected.to!==view.to||selected.month!==view.month)update(selected);
      }else remember(key,{from:view.from,to:view.to,month:view.month});
    },[page,ready,view?.unitId,view?.from,view?.to,view?.month]);
  }
  return {range,analysis,today,forgetUnit,useOpeningRange,read,remember,useState,useRemember};
})();

if(typeof module!=='undefined'&&module.exports)module.exports=ViewDefaults;

// Pure statistics shared by the browser and independent numerical checks.
var AnalysisMath = (() => {
  const finite=v=>typeof v==="number"&&Number.isFinite(v);
  const excluded=(row,key)=>!finite(row.values[key])&&finite(row.excludedValues?.[key]);
  const safe=v=>Number.isFinite(v)?v:null;
  const quantile=(sorted,p)=>{if(!sorted.length)return null;const x=(sorted.length-1)*p,i=Math.floor(x);return sorted[i]+(sorted[Math.min(i+1,sorted.length-1)]-sorted[i])*(x-i);};
  function summarize(values){
    const data=values.filter(finite),sorted=[...data].sort((a,b)=>a-b);let mean=0,m2=0,n=0;
    for(const x of data){n++;const d=x-mean;mean+=d/n;m2+=d*(x-mean);}
    return {n,missing:values.length-n,mean:n?safe(mean):null,sd:n>1?safe(Math.sqrt(Math.max(0,m2/(n-1)))):null,
      min:sorted[0]??null,max:sorted.at(-1)??null,q1:quantile(sorted,.25),median:quantile(sorted,.5),q3:quantile(sorted,.75)};
  }
  function movingRanges(rows,key){
    const previous=new Map(),result=[];
    for(const row of [...rows].sort((a,b)=>a.time-b.time)){
      if(!Object.hasOwn(row.values,key))continue; // Another metric's timestamp is not a missing sample.
      const group=row.group??"",old=previous.get(group),v=row.values[key];
      if(finite(v)&&old&&finite(old.values[key]))result.push({time:row.time,group,values:{range:Math.abs(v-old.values[key])}});
      previous.set(group,row); // A missing reading breaks the moving range.
    }
    return result;
  }
  function normalCDF(z){
    const x=Math.abs(z)/Math.SQRT2,t=1/(1+.3275911*x);
    const erf=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x);
    return (1+(z<0?-erf:erf))/2;
  }
  function limits(low,high){
    const parse=v=>v===null||v===undefined||v===""?null:Number(v);
    const lsl=parse(low),usl=parse(high);
    if(lsl!==null&&!finite(lsl)||usl!==null&&!finite(usl))throw new Error("规格限必须是有效数字。");
    if(lsl!==null&&usl!==null&&lsl>=usl)throw new Error("规格下限必须小于规格上限。");
    return {lsl,usl};
  }
  function capability(rows,key,low=null,high=null){
    const {lsl,usl}=limits(low,high),values=rows.filter(r=>Object.hasOwn(r.values,key)).map(r=>r.values[key]),s=summarize(values),ranges=movingRanges(rows,key),mr=summarize(ranges.map(r=>r.values.range));
    const within=mr.n?safe(mr.mean/1.128):null,both=lsl!==null&&usl!==null,hasSpec=lsl!==null||usl!==null;
    const index=(sigma,span=false)=>{
      if(s.n<2||!finite(sigma)||sigma<=0||!hasSpec||span&&!both)return null;
      return safe(span?(usl-lsl)/(6*sigma):Math.min(...[lsl!==null?(s.mean-lsl)/(3*sigma):Infinity,usl!==null?(usl-s.mean)/(3*sigma):Infinity]));
    };
    const outside=values.filter(v=>finite(v)&&(lsl!==null&&v<lsl||usl!==null&&v>usl)).length;
    const estimatedPPM=hasSpec&&s.n>1&&s.sd>0?safe(((lsl!==null?normalCDF((lsl-s.mean)/s.sd):0)+(usl!==null?1-normalCDF((usl-s.mean)/s.sd):0))*1e6):null;
    return {...s,lsl,usl,within,movingRangeCount:mr.n,mrbar:mr.mean,Cp:index(within,true),Cpk:index(within),Pp:index(s.sd,true),Ppk:index(s.sd),
      outside:hasSpec?outside:null,passRate:hasSpec&&s.n?(s.n-outside)/s.n*100:null,estimatedPPM,
      lowerControl:within>0?safe(s.mean-3*within):null,upperControl:within>0?safe(s.mean+3*within):null,
      controlSignals:within>0?values.filter(v=>finite(v)&&Math.abs(v-s.mean)>3*within).length:null};
  }
  function histogram(values,count=0){
    const sorted=values.filter(finite).sort((a,b)=>a-b);if(!sorted.length)return [];
    const min=sorted[0],max=sorted.at(-1),iqr=quantile(sorted,.75)-quantile(sorted,.25),width=2*iqr/Math.cbrt(sorted.length);
    const n=count?Math.max(1,Math.min(100,Math.round(count))):Math.max(5,Math.min(60,width>0?Math.ceil((max-min)/width):Math.ceil(Math.sqrt(sorted.length))));
    const padding=min===max?Math.max(.5,Math.abs(min)*.01):0,from=min-padding,to=max+padding,step=(to-from)/n;
    if(!finite(step)||step<=0)return [];
    const bins=Array.from({length:n},(_,i)=>({from:from+i*step,to:from+(i+1)*step,count:0}));
    for(const v of sorted)bins[Math.min(n-1,Math.max(0,Math.floor((v-from)/step)))].count++;
    return bins;
  }
  function time(value){
    if(!value)return null;
    if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?$/.test(value))throw new Error("请填写有效的日期和时间。");
    const withSeconds=value.length===16?value+":00":value,result=Date.parse(withSeconds+"+08:00"),canonical=new Date(result+28800000);
    if(!Number.isFinite(result)||canonical.toISOString().slice(0,19)!==withSeconds.slice(0,19))throw new Error("日期或时间无效。");
    return result;
  }
  const local=time=>new Date(time+28800000).toISOString().slice(0,16);
  const exactLocal=time=>new Date(time+28800000).toISOString().slice(0,23).replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,"").replace(/:00$/,"");
  function select(rows,config){
    const from=time(config.from),to=time(config.to);if(from!==null&&to!==null&&from>to)throw new Error("开始时间不能晚于结束时间。");
    return rows.filter(r=>(config.allGroups===true||config.allGroups===undefined&&config.group==="*"||r.group===config.group)&&(from===null||r.time>=from)&&(to===null||r.time<to+60000)).sort((a,b)=>a.time-b.time);
  }
  function periods(rows,config){
    if(config.mode==="periods"){
      const a=time(config.beforeFrom),b=time(config.beforeTo),c=time(config.afterFrom),d=time(config.afterTo);
      if([a,b,c,d].some(v=>v===null))throw new Error("请完整填写之前和之后两个时段。");
      if(a>b||c>d||b+60000>c)throw new Error("两个时段应按先后排列，且不能重叠（结束分钟包含整分钟）。");
      return {before:rows.filter(r=>r.time>=a&&r.time<b+60000),after:rows.filter(r=>r.time>=c&&r.time<d+60000)};
    }
    const at=time(config.split);if(at===null)throw new Error("请选择调整时间。");
    return {before:rows.filter(r=>r.time<at),after:rows.filter(r=>r.time>=at)};
  }
  function boxes(values){
    const s=summarize(values);if(!s.n)return s;
    const sorted=values.filter(finite).sort((a,b)=>a-b),iqr=s.q3-s.q1;
    const inner=sorted.filter(v=>v>=s.q1-1.5*iqr&&v<=s.q3+1.5*iqr);
    return {...s,low:inner[0]??s.min,high:inner.at(-1)??s.max,outliers:sorted.filter(v=>v<s.q1-1.5*iqr||v>s.q3+1.5*iqr)};
  }
  function aggregate(rows,keys,period="day",method="mean"){
    const groups=new Map();
    for(const row of rows){
      const stamp=local(row.time),day=stamp.slice(0,10);let label=period==="month"?stamp.slice(0,7):day;
      if(period==="week"){const t=Date.parse(day+"T00:00:00+08:00"),weekday=new Date(t+28800000).getUTCDay();label=local(t-((weekday+6)%7)*86400000).slice(0,10)+" 周";}
      if(period==="all")label=row.group||"未分组";
      const id=JSON.stringify([label,period==="all"?"":row.group]);
      if(!groups.has(id))groups.set(id,{label,group:period==="all"?"":row.group,time:row.time,values:Object.fromEntries(keys.map(k=>[k,[]]))});
      for(const key of keys)if(finite(row.values[key]))groups.get(id).values[key].push(row.values[key]);
    }
    return [...groups.values()].map(g=>({...g,values:Object.fromEntries(keys.map(key=>{const values=g.values[key],s=summarize(values);return [key,method==="sum"&&values.length?safe(values.reduce((a,b)=>a+b,0)):s.mean];}))}));
  }
  return {finite,excluded,safe,summarize,quantile,movingRanges,normalCDF,limits,capability,histogram,time,local,select,periods,boxes,aggregate,exactLocal};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=AnalysisMath;

// Read-only arithmetic means over adjacent, non-overlapping periods.
var PeriodMath=(()=>{
  const finite=v=>typeof v==='number'&&Number.isFinite(v),offset=28800000;
  function previous(range){
    const from=range?.from,to=range?.to;if(!finite(from)||!finite(to)||to<=from)return null;
    const a=new Date(from+offset),b=new Date(to+offset),midnight=d=>d.getUTCDate()===1&&d.getUTCHours()===0&&d.getUTCMinutes()===0&&d.getUTCSeconds()===0&&d.getUTCMilliseconds()===0;
    const months=(b.getUTCFullYear()-a.getUTCFullYear())*12+b.getUTCMonth()-a.getUTCMonth();
    const calendar=midnight(a)&&midnight(b)&&months>0,start=calendar?Date.UTC(a.getUTCFullYear(),a.getUTCMonth()-months,1)-offset:from-(to-from);
    return finite(start)&&start<from?{from:start,to:from,kind:calendar?'calendar':'duration'}:null;
  }
  function compare(rows,key,range,selection={}){
    const prior=previous(range),current={count:0,mean:null},previousStats={count:0,mean:null};
    const add=(stats,value)=>{stats.count++;stats.mean=stats.count===1?value:stats.mean+(value-stats.mean)/stats.count;};
    for(const row of rows){
      if(selection.unitId&&row.unit!==selection.unitId||selection.allGroups!==true&&selection.group!==undefined&&row.group!==selection.group)continue;
      const value=row.values?.[key];if(!finite(value)||!finite(row.time))continue;
      if((!range||row.time>=range.from&&row.time<range.to))add(current,value);
      else if(prior&&row.time>=prior.from&&row.time<prior.to)add(previousStats,value);
    }
    if(!finite(current.mean))current.mean=null;if(!finite(previousStats.mean))previousStats.mean=null;
    const difference=current.mean!==null&&previousStats.mean!==null?current.mean-previousStats.mean:null,tolerance=Math.max(Math.abs(current.mean??0),Math.abs(previousStats.mean??0))*Number.EPSILON*16;
    const delta=finite(difference)?Math.abs(difference)<=tolerance?0:difference:null;
    return {range:prior?range:null,previousRange:prior,current,previous:previousStats,delta,direction:delta===null?null:delta>0?'up':delta<0?'down':'flat',status:!prior?'no-range':current.mean===null?'no-current':previousStats.mean===null?'no-previous':'ok'};
  }
  return {previous,compare};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=PeriodMath;

// Observation identities include the original value: an amended reading is a new observation.
var AnalysisPointMath = (() => {
  const identity = p => JSON.stringify([p.sourceId,p.unit,p.time,p.group,p.key,p.value,...p.basis?[p.basis]:[]]);
  function normalize(points) {
    if(points===undefined)return [];
    if(!Array.isArray(points)||points.length>10000)throw new Error("最多排除10000个指标读数。");
    const seen=new Set();
    return points.map(p=>{
      if(!p||typeof p.sourceId!=="string"||! /^(ds_[\w-]+|raw:[a-zA-Z0-9_-]{1,40})$/.test(p.sourceId)||p.sourceId.length>200||typeof p.unit!=="string"||! /^[\w-]{1,40}$/.test(p.unit)||!Number.isSafeInteger(p.time)||Math.abs(p.time)>8640000000000000||typeof p.group!=="string"||p.group.length>100||typeof p.key!=="string"||! /^\w{1,100}$/.test(p.key)||!Number.isFinite(p.value)||p.basis!==undefined&&p.basis!=='daily-formula')throw new Error("异常点记录格式无效。");
      const out={sourceId:p.sourceId,unit:p.unit,time:p.time,group:p.group,key:p.key,value:p.value,...p.basis?{basis:p.basis}:{}},id=identity(out);
      if(seen.has(id))throw new Error("异常点记录重复。");seen.add(id);return out;
    });
  }
  const observation=(sourceId,row,key)=>({sourceId,unit:row.unit,time:row.time,group:row.group??"",key,value:row.values[key],...row.dailyFormulaKeys?.includes(key)?{basis:'daily-formula'}:{}});
  function apply(sourceId,rows,points) {
    const selected=new Set(points.filter(p=>p.sourceId===sourceId).map(identity));
    if(!selected.size)return rows;
    return rows.map(row=>{
      let values=null,excluded=null;
      for(const [key,value]of Object.entries(row.values))if(Number.isFinite(value)&&selected.has(identity(observation(sourceId,row,key)))){
        values??={...row.values};excluded??={...row.excludedValues};values[key]=null;excluded[key]=value;
      }
      return values?{...row,values,excludedValues:excluded}:row;
    });
  }
  // Rendering only: omit empty display buckets caused solely by manual exclusions.
  // Missing source readings remain in the series to break the line as before.
  function plotSeries(data,rows,column,period="raw",range) {
    const bucket=time=>period==="raw"||column.aggregation==="none"?time:new Date(time+28800000).toISOString().slice(0,period==="month"?7:10),groups=new Map();
    for(const row of rows){
      if(!Object.hasOwn(row.values,column.key)||range&&(row.time<range.from||row.time>=range.to))continue;
      const id=bucket(row.time),state=groups.get(id)??{excluded:false,missing:false};
      if(!Number.isFinite(row.values[column.key])){
        if(Number.isFinite(row.excludedValues?.[column.key]))state.excluded=true;
        else state.missing=true;
      }
      groups.set(id,state);
    }
    return data.filter(point=>{const state=groups.get(bucket(point.time));return point.value!==null||!state?.excluded||state.missing;});
  }
  return {identity,observation,normalize,apply,plotSeries};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=AnalysisPointMath;

// Normalize punctuation outside [metric references]; never change a metric name.
var FormulaSyntax = (() => {
  function normalize(expression){
    let reference=false,result="";
    const punctuation={"（":"(","）":")","，":",","＋":"+","－":"-","×":"*","÷":"/"};
    for(let i=0;i<expression.length;i++){
      const char=expression[i];
      if(reference){result+=char;if(char==="]"){if(expression[i+1]==="]")result+=expression[++i];else reference=false;}}
      else if(char==="["){reference=true;result+=char;}
      else result+=punctuation[char]??char;
    }
    return result;
  }
  function Assistance({value,onChange,inputRef}){
    const R=Se(),h=R.createElement;let error="";
    if(value.trim())try{TE(value,()=>({}));}catch(e){error=e.message;}
    function wrap(){const input=inputRef.current,start=input?.selectionStart??value.length,end=input?.selectionEnd??start,next=value.slice(0,start)+"("+value.slice(start,end)+")"+value.slice(end);if(next.length>2048)return;onChange(next);requestAnimationFrame(()=>{input?.focus();input?.setSelectionRange(start+1,end+1);});}
    return h("div",{className:"formula-bracket-help"},h("button",{type:"button",className:"button small-button",onMouseDown:e=>e.preventDefault(),onClick:wrap},"插入括号 / 包住选中内容"),h("p",{className:"small muted"},"支持英文 ()、中文（）、多层括号及函数参数；先计算括号内，再乘除、加减。例如：([指标A] + [指标B]) / [指标C]。指标名称仍写在 [ ] 中；括号前的乘法请写 *。"),value.trim()&&h("p",{role:error?"status":undefined,className:error?"small analysis-notice":"small muted","data-formula-syntax":error?"invalid":"valid"},error||"公式语法正确（指标引用和单位请点击预览核对）。"));
  }
  return {normalize,Assistance};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=FormulaSyntax;

// Normalize newly imported measurements; never change timestamps, missing data,
// signed changes, or application-generated formula results.
var ImportValues=(()=>{
 function quantity(column){const meta=xr(column.unit??''),amount=meta?.totalUnit?xr(meta.totalUnit):meta;return !column.formula&&column.kind!=='limit'&&(['mass','volume','normal-volume','energy'].includes(amount?.dimension)||['quantity','counter'].includes(column.kind));}
 function value(value,column){return typeof value==='number'&&value<0&&quantity(column)?0:value;}
 function record(row,settings){
  if(!row||typeof row!=='object'||Array.isArray(row))return row;
  const next={...row,extras:{...row.extras}},zero=v=>{const n=typeof v==='string'&&v.trim()?Number(v):v;return typeof n==='number'&&Number.isFinite(n)&&n<0?0:v;};
  for(const key of ['feed','product','gas','steam','electricity','water','sulfur','hours'])if(Object.hasOwn(next,key))next[key]=zero(next[key]);
  for(const column of settings.customMetrics??[])if(quantity({...column,kind:column.mode==='sum'?'quantity':'reading'})){const key=column.field;if(Object.hasOwn(next.extras,key))next.extras[key]=zero(next.extras[key]);}
  return next;
 }
 async function request(req){
  if(req.method!=='POST'||new URL(req.url).pathname!=='/api/records')return req;
  const body=await req.clone().json();if(!body||!Array.isArray(body.records))return req;
  return new Request(req,{body:JSON.stringify({...body,records:body.records.map(row=>record(row,$r().state.settings))})});
 }
 return {value,request};
})();

// Daily averages describe a whole calendar day; PI observations describe instants.
var DailyFlow=(()=>{
 const DAY=86400000,HOUR=3600000,OFFSET=28800000,finite=Number.isFinite,cache=new WeakMap();
 const day=t=>Math.floor((t+OFFSET)/DAY)*DAY-OFFSET,pair=p=>JSON.stringify([p.unit??p.unitId,p.group??'']);
 function basis(value){if(!['auto','daily','instant'].includes(value))throw new Error('流量采样口径无效。');return value;}
 function provenance(){
  const state=typeof $r==='function'?$r().state:null,sync=state?.excelSync;if(!sync)return {daily:new Set(),live:new Set()};
  if(cache.has(sync))return cache.get(sync);
  const result={daily:new Set([...(sync.dailyRows??[]),...(sync.sources??[]).filter(s=>s.daily?.enabled).map(s=>({unitId:s.unitId,group:s.daily.group}))].map(pair)),live:new Set(typeof LiveData!=='undefined'&&LiveData?LiveData.provenance(state).map(pair):[])};cache.set(sync,result);return result;
 }
 function split(rows,column){
  const known=provenance(),groups=new Map(),daily=[],instant=[];
  for(const row of rows){if(!Object.hasOwn(row.values,column.key))continue;const id=pair(row);if(!groups.has(id))groups.set(id,[]);groups.get(id).push(row);}
  for(const [id,own] of groups){
   let useDaily=false;
   if(column.flowBasis!=='instant'&&(column.flowBasis==='daily'||!known.live.has(id))){
    const days=new Set();let once=true,midnight=true;
    for(const row of own){const date=day(row.time);if(days.has(date)){once=false;break;}days.add(date);midnight=midnight&&date===row.time;}
    const regular=once&&midnight&&days.size>=2&&[...days].some(d=>days.has(d-DAY));
    useDaily=once&&(column.flowBasis==='daily'||known.daily.has(id)||regular);
   }
   const target=useDaily?daily:instant;for(const row of own)target.push(row);
  }
  return {daily,instant};
 }
 function integral(rows,column,bounds,instantIntegral,records=false){
  const meta=xr(column.unit);if(!meta?.totalUnit||column.kind==='counter')return null;
  const parts=split(rows,column);if(!parts.daily.length)return null;
  let first=Infinity,last=-Infinity;for(const row of parts.daily){first=Math.min(first,day(row.time));last=Math.max(last,day(row.time)+DAY);}
  const from=bounds?.from??first,to=bounds?.to??last,now=Date.now(),blocks=new Map();
  for(const row of parts.daily){
   if(records&&(row.time<from||row.time>=to))continue;
   const start=day(row.time),a=records?start:Math.max(start,from),b=Math.min(start+DAY,now,records?Infinity:to);if(b<=a)continue;
   const id=JSON.stringify([row.unit,start]),previous=blocks.get(id);if(!previous||!finite(previous.value)&&finite(row.values[column.key]))blocks.set(id,{from:a,to:b,value:row.values[column.key]});
  }
  const intervals=[...blocks.values()].sort((a,b)=>a.from-b.from);let value=0,covered=0,missing=0,segments=0;
  for(const r of intervals){const hours=(r.to-r.from)/HOUR;if(finite(r.value)){value+=r.value*(r.to-r.from)/1000/(meta.seconds??3600);covered+=hours;segments++;}else missing+=hours;}
  // Daily intervals own their dates. Raw samples can only fill the other dates.
  let cursor=from,gap=0,maxGap=column.maxGapHours??24;
  const add=(a,b)=>{if(!parts.instant.length||b<=a)return;const result=instantIntegral(parts.instant,column,{from:a,to:b});if(finite(result.value)){value+=result.value;covered+=result.coveredHours;segments+=result.segments;}gap+=result.gapHours;missing+=result.missingHours;maxGap=Math.max(maxGap,result.maxGapHours);};
  for(const r of intervals){add(cursor,Math.min(to,r.from));cursor=Math.max(cursor,r.to);}add(cursor,to);
  const requestedFrom=records&&finite(from)?Math.ceil((from+OFFSET)/DAY)*DAY-OFFSET:from,requestedTo=records&&finite(to)?Math.ceil((to+OFFSET)/DAY)*DAY-OFFSET:to,requestedHours=Math.max(0,Math.min(now,finite(requestedTo)?requestedTo:last)-(finite(requestedFrom)?requestedFrom:first))/HOUR;
  return {value:segments?value:null,coveredHours:covered,requestedHours,gapHours:gap,missingHours:missing,segments,maxGapHours:maxGap,dailyMean:true,days:covered/24};
 }
 function summarize(result,rows,column,range,instantIntegral){
  if(!result.canTotal||!result.coverage)return result;
  const total=integral(rows,column,range,instantIntegral,true);if(!total)return result;
  const sourceUnit=xr(column.unit).totalUnit,display=k1([total.value],sourceUnit),value=total.value===null?null:display.convert(total.value),days=total.days.toLocaleString('zh-CN',{maximumFractionDigits:3});
  return {...result,value,unit:display.unit,totalValue:value,sourceValue:total.value,sourceUnit,coverage:total,label:'日均流量累计',detail:Surface.t('按所选每日均值×24小时累加；已计入')+' '+days+' '+Surface.t('天；缺测日不补零，当天暂存按已过时长计算。')};
 }
 function Settings({column,onChange}){
  if(!xr(column.unit)?.totalUnit||column.kind==='counter')return null;
  const R=Se(),h=R.createElement;
  return h('label',{className:'gap-setting'},'流量采样口径',h('select',{'aria-label':column.header+'流量采样口径',value:column.flowBasis??'auto',onChange:e=>onChange({flowBasis:e.target.value})},... [['auto','自动识别'],['daily','每日平均流量'],['instant','瞬时采样']].map(([value,label])=>h('option',{key:value,value},label))));
 }
 return {basis,split,integral,summarize,Settings};
})();

// Window formulas evaluate the existing safe expression tree once, using each
// reference's cumulative quantity. No window result is stored as a time sample.
var IntervalFormulas=(()=>{
 const R=Se(),h=R.createElement,finite=Number.isFinite,is=column=>column?.formula?.calculationMode==='interval',DAY=86400000,OFFSET=28800000,trendCache=new WeakMap();
 function configuration(value){
  if(value.calculationMode===undefined)return {};
  if(!['point','interval'].includes(value.calculationMode))throw new Error('公式计算口径无效。');
  if(value.calculationMode==='point')return {calculationMode:'point'};
  const location=CrossUnit.validateLocation(value.interval??{}),group=value.interval?.group;
  if(!location.datasetId||typeof group!=='string'||group.length>80)throw new Error('区间公式所属装置或分组无效。');
  return {calculationMode:'interval',interval:{...location,group}};
 }
 function decorate(column,body,dataset){
  const old=dataset.columns.find(c=>c.key===column.key)?.formula;
  const mode=body.calculationMode??old?.calculationMode??'point';
  if(!['point','interval'].includes(mode))throw new Error('公式计算口径无效。');
  const group=String(body.group??old?.interval?.group??eg(old??column.formula).targetGroup??'');
  const frequency=body.frequency??old?.frequency;
  if(mode==='point'){
   const formula={...column.formula,...body.calculationMode?{calculationMode:'point'}:{}};
   return {...column,formula:FormulaFrequency.configure(formula,frequency,dataset,group)};
  }
  const unitId=body.unitId??dataset.unitIds[0];if(!dataset.unitIds.includes(unitId))throw new Error('请选择当前数据集中的装置。');
  const extra=configuration({calculationMode:mode,interval:{datasetId:dataset.id,unitId,group}});
  return {...column,formula:FormulaFrequency.configure({...column.formula,...extra},frequency,dataset,group)};
 }
 function validate(state){
  for(const entry of Object.values(state.datasets)){
   if(entry.dataset.role!=='ledger'||entry.dataset.status!=='ready')continue;
   for(const column of entry.dataset.columns){
    if(!column.formula||is(column))continue;
    for(const binding of Object.values(column.formula.bindings)){
     const dependency=state.datasets[binding.datasetId??entry.dataset.id]?.dataset.columns.find(c=>c.key===binding.key);
     if(is(dependency))throw new Error('逐点公式不能引用区间计算指标“'+dependency.label+'”；请切换为区间累计值计算。');
    }
   }
  }
 }
 function presence(columns,rows){
  for(const column of columns.filter(is)){
   const home=column.formula.interval;
   for(const row of rows){
    delete row.values[column.key];delete row.calculationIssues?.[column.key];delete row.calculationMatches?.[column.key];
    if(row.unit===home.unitId&&row.group===home.group)row.values[column.key]=null;
   }
  }
  return rows;
 }
 const cumulativeUnit=unit=>xr(unit)?.totalUnit??unit;
 function inputMethod(column){
  const meta=xr(column.unit);
  if(meta?.dimension==='percentage')return 'mean';
  return column.kind==='counter'?'difference':meta?.totalUnit?'integral':['sum','difference'].includes(column.aggregation)?column.aggregation:lc(column).method;
 }
 const failure=(message,unit='',operands=[])=>({value:null,unit,operands,reason:message});
 function evaluate(column,range,state=$r().state,visiting=new Set()){
  const formula=column.formula,home=formula?.interval,operands=[],unit=cumulativeUnit(column.unit);
  if(!is(column)||!home)return failure('请选择区间累计值公式。',unit);
  if(!finite(range?.from)||!finite(range?.to)||range.to<=range.from)return failure('请选择有效的起止时间。',unit);
  const id=home.datasetId+':'+column.key;if(visiting.has(id))return failure('公式存在循环引用。',unit);
  const next=new Set([...visiting,id]);
  try{
   const ast=TE(formula.expression,name=>formula.bindings[name]),memo=new Map();
   const result=Jh(ast,{}, {},new Map(),(name,binding)=>{
    if(memo.has(name))return memo.get(name);
    let operand,basis;
    try{
     const sourceId=binding.datasetId??home.datasetId,unitId=binding.unitId??home.unitId,entry=state.datasets[sourceId],input=entry?.dataset.columns.find(c=>c.key===binding.key);
     if(!input||entry.dataset.role!=='ledger'||entry.dataset.status!=='ready'||!entry.dataset.unitIds.includes(unitId)||!state.settings.units.some(u=>u.id===unitId&&!u.archived))throw new Error('引用装置、数据集或指标已不可用。');
     const method=inputMethod(input),cumulative=['sum','difference','integral'].includes(method);
     basis=cumulative?'cumulative':'mean';
     let amount,inputUnit,detail,group=binding.group;
     if(is(input)){
      if(cumulative){
       const nested=evaluate(input,range,state,next);if(!finite(nested.value))throw new Error(nested.reason);
       amount=nested.value;inputUnit=nested.unit;detail='区间公式累计量';
      }else{
       const trend=trendStats(input,range,state,true);if(!finite(trend.mean))throw new Error(trend.reason??'所选时段没有有效均值。');
       amount=trend.mean;inputUnit=input.unit;detail='区间均值';
      }
      group=input.formula.interval.group;
     }else{
      const sourceRows=input.formula?FormulaDailyData.view(state,sourceId,entry.points,{columns:[input],forceDaily:true}):entry.points,candidates=sourceRows.filter(p=>p.unit===unitId&&Object.hasOwn(p.values,binding.key)),groups=[...new Set(candidates.map(p=>p.group))];
      if(group===undefined)group=!binding.datasetId&&groups.includes(home.group)?home.group:groups.length===1?groups[0]:undefined;
      if(group===undefined)throw new Error(groups.length?'存在多个分组，请选择具体采样点。':'所选指标没有数据。');
      const rows=PointExclusions.apply(sourceId,candidates.filter(p=>p.group===group).sort((a,b)=>a.time-b.time)),stats=Qs(rows,{...input,...input.formula&&method==='integral'?{flowBasis:'daily'}:{},aggregation:cumulative?method:'mean'},range);
      amount=cumulative?(method==='integral'?stats.coverage?.value:stats.sourceValue):stats.sourceMean;
      inputUnit=method==='integral'?cumulativeUnit(input.unit):input.unit;detail=cumulative?stats.label:'区间均值';
      if(!finite(amount))throw new Error(cumulative?'所选时段没有有效累计量（缺测、时长不足或累计表重置）。':'所选时段没有有效均值。');
     }
     const target=cumulative?cumulativeUnit(binding.unit):binding.unit,value=o3(amount,inputUnit,target,formula.percentageMode);
     operand={name,sourceId,unitId,group,value:ro(amount,inputUnit,target),unit:target,detail,basis};operands.push(operand);
     const answer=Fr(value);memo.set(name,answer);return answer;
    }catch(error){
     operand={name,value:null,unit:basis==='mean'?binding.unit:cumulativeUnit(binding.unit),basis,reason:error.message};operands.push(operand);
     const answer={value:null,issue:{kind:'missing',message:'“'+name+'”：'+error.message}};memo.set(name,answer);return answer;
    }
   });
   if(result.issue)return failure(result.issue.message,unit,operands);
   const value=ro(qK(result.value,formula.resultUnit,formula.percentageMode),cumulativeUnit(formula.resultUnit),unit);
   return finite(value)?{value,unit,operands,reason:null}:failure('计算结果超出有效数值范围。',unit,operands);
  }catch(error){return failure(error.message,unit,operands);}
 }
 function compare(column,range,state=$r().state){
  const current=evaluate(column,range,state),previousRange=PeriodMath.previous(range),previous=previousRange?evaluate(column,previousRange,state):failure('请选择有效的起止时间。',column.unit);
  return {range:previousRange?range:null,previousRange,current:{mean:current.value,count:finite(current.value)?1:0},previous:{mean:previous.value,count:finite(previous.value)?1:0},status:!previousRange?'no-range':!finite(current.value)?'no-current':!finite(previous.value)?'no-previous':'ok'};
 }
 // Build a read-only point calculation of just this recipe's dependency graph.
 // Daily means and cumulative accounting share a recipe, but never a result.
 function pointView(column,state,masked=true){
  const home=column.formula.interval,entries=new Map(),required=new Map(),visiting=new Set();
  function visit(id,key){
   const token=id+':'+key;if(required.has(token))return;if(visiting.has(token))throw new Error('公式存在循环引用。');
   const entry=state.datasets[id],input=id===home.datasetId&&key===column.key?column:entry?.dataset.columns.find(c=>c.key===key);
   if(!entry||!input)return;
   entries.set(id,entry);visiting.add(token);
   for(const binding of Object.values(input.formula?.bindings??{}))visit(binding.datasetId??id,binding.key);
   visiting.delete(token);required.set(token,input);
  }
  visit(home.datasetId,column.key);
  const signature=[...entries].map(([id,e])=>({id,entry:e,dataset:e.dataset,points:e.points,updatedAt:e.dataset.updatedAt})),revision=state.analytics?.exclusionRevision??0,scope=LocalWorkspace.storageKey(),cached=trendCache.get(column);
  if(cached&&cached.revision===revision&&cached.scope===scope&&cached.settings===state.settings&&cached.masked===masked&&signature.length===cached.signature.length&&signature.every((v,i)=>Object.keys(v).every(k=>v[k]===cached.signature[i][k])))return cached.view;
  const projected={...state,datasets:{}};
  for(const [id,entry]of entries){
   const columns=entry.dataset.columns.filter(c=>!c.formula||required.has(id+':'+c.key)).map(c=>required.get(id+':'+c.key)??c);
   if(id===home.datasetId&&!columns.some(c=>c.key===column.key))columns.push(column);
   const perPoint=columns.map(c=>is(c)?{...c,formula:{...c.formula,calculationMode:'point',matching:{...eg(c.formula),targetGroup:c.formula.interval.group}}}:c);
   const points=structuredClone(masked?PointExclusions.apply(id,entry.points):entry.points);
   projected.datasets[id]={dataset:{...entry.dataset,columns:perPoint},points:Ho(perPoint,points)};
  }
  CrossUnit.recalculate(projected);
  const computed=projected.datasets[home.datasetId]?.points??[],view=(masked?PointExclusions.apply(home.datasetId,computed):computed).filter(p=>p.unit===home.unitId&&p.group===home.group&&Object.hasOwn(p.values,column.key)).sort((a,b)=>a.time-b.time);
  trendCache.set(column,{signature,revision,scope,settings:state.settings,masked,view});return view;
 }
 function trendStats(column,range,state=$r().state,forceDaily=false){
  const sampled=!forceDaily&&FormulaFrequency.isSampled(column.formula);
  try{
   const home=column.formula.interval,source=sampled?pointView(column,state):FormulaDailyData.daily(state,home.datasetId,column),rows=source.filter(p=>p.unit===home.unitId&&p.group===home.group&&(!range||p.time>=range.from&&p.time<range.to)),points=rows.map(p=>({time:p.time,value:p.values[column.key],count:sampled?Number(finite(p.values[column.key])):p.dailySampleCounts?.[column.key]??0,missing:finite(p.values[column.key])?0:1,...p.excludedValues?{excludedValues:p.excludedValues}:{}})),valid=points.filter(p=>finite(p.value));
   const mean=valid.length?valid.reduce((mean,p,i)=>mean+(p.value-mean)/(i+1),0):null;
   return {sampled,points,mean,count:valid.length,missing:points.length-valid.length,sampleCount:valid.reduce((n,p)=>n+p.count,0),min:valid.length?valid.reduce((n,p)=>Math.min(n,p.value),Infinity):null,max:valid.length?valid.reduce((n,p)=>Math.max(n,p.value),-Infinity):null,reason:valid.length?null:sampled?'当前时段暂无有效计算结果。':'当前时段暂无有效日均值。'};
  }catch(error){return {sampled,points:[],mean:null,count:0,missing:0,min:null,max:null,reason:error.message};}
 }
 function meanComparison(column,range,state=$r().state){
  const current=trendStats(column,range,state),previousRange=PeriodMath.previous(range),previous=previousRange?trendStats(column,previousRange,state):{mean:null,count:0};
  return {range:previousRange?range:null,previousRange,current:{mean:current.mean,count:current.count},previous:{mean:previous.mean,count:previous.count},status:!previousRange?'no-range':!finite(current.mean)?'no-current':!finite(previous.mean)?'no-previous':'ok'};
 }
 function stats(column,range){
  const trend=trendStats(column,range),value=trend.mean;
  return {value,unit:column.unit,label:trend.sampled?'采样点结果均值':'每日计算结果均值',detail:trend.sampled?'公式指标使用采样点结果。':'公式指标使用每日计算结果。',count:trend.count,missing:trend.missing,totalCount:trend.count+trend.missing,rawUnit:column.unit,last:trend.points.filter(p=>finite(p.value)).at(-1)?.value??null,min:trend.min,max:trend.max,coverage:null,mean:value,meanUnit:column.unit,sourceMean:value,canTotal:false,totalValue:null,sourceValue:value,sourceUnit:column.unit,trend};
 }
 function preview(state,id,column,body){
  if(!is(column))return null;
  const range=yr(body.from,body.to),interval=evaluate(column,range,state),valid=finite(interval.value)?1:0;
  return Response.json({column,referenceRevision:CrossUnit.revision($r().state),coverage:[],summary:{total:1,valid,missing:1-valid,errors:0},allCount:1,points:[],references:interval.operands,resultUnit:column.formula.resultUnit,interval:{...interval,range,dailyUnit:column.unit,daily:trendStats(column,range,state)}});
 }
 function Mode({value,onChange}){return h('div',{className:'interval-formula-mode'},h('label',{className:'form-label'},'计算口径',h('select',{'aria-label':'公式计算口径',value,onChange:e=>onChange(e.target.value)},h('option',{value:'point'},'逐点计算'),h('option',{value:'interval'},'区间累计值计算'))),h('p',{className:'small muted'},value==='interval'?'折线按所选计算频率显示；区间汇总值优先使用各输入的区间累计量；百分数等无累计量的输入使用区间均值，再代入公式。':'按每个采样时间的输入值计算。'))}
 function Operands({value}){return !value.operands.length?null:h('div',{className:'table-wrap'},h('table',{className:'data-table interval-formula-inputs'},h('thead',null,h('tr',null,h('th',null,'公式引用'),h('th',null,'代入值（累计量 / 均值）'))),h('tbody',null,...value.operands.map(o=>h('tr',{key:o.name},h('td',null,o.name,h('small',{className:'history-file'},o.basis==='mean'?'区间均值':'区间累计量')),h('td',{title:o.detail},finite(o.value)?PeriodComparison.number(o.value)+' '+o.unit:o.reason))))));}
 function Result({value,comparison}){return h(R.Fragment,null,h('div',{className:'mean-period-row interval-formula-result'},h('b',null,h('small',{className:'stat-value-label'},'区间汇总值'),h('span',{'data-interval-value':value.value??''},PeriodComparison.number(value.value)),h('small',null,value.unit)),comparison&&h(PeriodComparison.Values,{result:comparison,unit:value.unit,current:value.value,basis:'按区间累计值代入公式',previousLabel:'上期结果'})),value.reason&&h('p',{className:'note-line',role:'status'},value.reason),h(Operands,{value}));}
 function Preview({value}){const column={key:'result',label:value?.daily?.sampled?'采样点结果均值':'每日计算结果均值',unit:value?.dailyUnit??value?.unit??''},series=value?.daily?{column,...LiveSeries.sample(value.daily.points.map(p=>({time:p.time,values:{result:p.value},...p.excludedValues?{excludedValues:{result:Object.values(p.excludedValues)[0]}}:{}})),'result')}:null;return value?h('section',{className:'formula-preview','aria-label':'公式计算预览'},h('h4',null,'区间累计值计算'),h('p',{className:'small muted'},finite(value.range.from)&&finite(value.range.to)?AnalysisMath.exactLocal(value.range.from).replace('T',' ')+' — '+AnalysisMath.exactLocal(value.range.to-1).replace('T',' '):'请选择起止时间'),value.daily&&h('p',null,'均值：'+PeriodComparison.number(value.daily.mean)+' '+column.unit),series&&h(LiveChart.Chart,{series,config:{compact:true},color:'#168577',title:column.label,pin:false,bare:true,showPoints:true,disabled:true}),h(Result,{value})):null;}
 function Value({column,from,to}){const trend=trendStats(column,yr(from,to));return h('span',null,(trend.sampled?'结果均值：':'每日结果均值：')+PeriodComparison.number(trend.mean)+' '+column.unit);}
 function TableValue({value}){return h('b',{'data-interval-summary':value.value??''},PeriodComparison.number(value.value)+' '+value.unit);}
 function KPISummary({column}){return h('span',null,is(column)?'区间汇总值':'均值');}
 function KPIValue({column,stats,range}){
  const value=stats.interval??evaluate(column,range);
  return h(R.Fragment,null,h('span',{'data-kpi-summary':value.value??''},nt(value.value,3),h('small',null,value.unit)),h(PeriodComparison.Values,{result:compare(column,range),unit:value.unit,current:value.value,basis:'累计量优先，其余指标使用区间均值',previousLabel:'上期汇总值'}));
 }
 function chartConfig(config,trend){
  if(!trend.sampled||!trend.points.length)return config;
  const from=trend.points[0].time,to=trend.points.at(-1).time;
  return {...config,from:AnalysisMath.exactLocal(from),to:AnalysisMath.exactLocal(to)};
 }
 function svg(column,range,trend=trendStats(column,range)){
  const escape=AnalysisPlots.escape,number=PeriodComparison.number,tr=Surface.t,height=520;
  const rows=trend.points.map(p=>({time:p.time,values:{[column.key]:p.value},...p.excludedValues?{excludedValues:p.excludedValues}:{}})),series={column,...LiveSeries.sample(rows,column.key)},config={from:finite(range?.from)?AnalysisMath.exactLocal(range.from):'',to:finite(range?.to)?AnalysisMath.exactLocal(range.to-1):'',width:1000},annual=YearlyMeans.model({sourceId:column.formula.interval.datasetId,unitId:column.formula.interval.unitId,group:column.formula.interval.group,keys:[column.key]},[column],column.unit,{period:"raw",range}).refs,g=LiveChart.geometry(series,chartConfig(config,trend),annual);
  const chart=series.points.length?'<g transform="translate(0 110)">'+g.ticks.map(t=>'<line x1="'+g.L+'" x2="'+g.E+'" y1="'+g.y(t.value)+'" y2="'+g.y(t.value)+'" stroke="#e5edf1" stroke-dasharray="3 5"/><text x="'+(g.L-10)+'" y="'+(g.y(t.value)+4)+'" text-anchor="end">'+escape(t.label)+'</text>').join('')+ChartAxes.timeTicks(g.x0,g.x1,g.E-g.L,6).map(t=>'<text x="'+g.x(t.value)+'" y="339" text-anchor="'+(g.x(t.value)>g.E-25?'end':g.x(t.value)<g.L+25?'start':'middle')+'">'+escape(t.label)+'</text>').join('')+YearlyMeans.svg(annual,{L:g.L,E:g.E,y:g.y})+'<path data-daily-mean-series="true" d="'+g.path+'" fill="none" stroke="#168577" stroke-width="2"/>'+ (series.points.length<=80?series.points:[]).map(p=>'<circle data-daily-mean-point="'+p.time+'" data-daily-mean-value="'+p.value+'" cx="'+g.x(p.time)+'" cy="'+g.y(p.value)+'" r="3" fill="#168577"/>').join('')+'<text x="'+((g.L+g.E)/2)+'" y="380" text-anchor="middle">'+escape(tr('时间（北京时间）')+' · '+tr(trend.sampled?'采样点结果':'每日均值'))+'</text><text x="18" y="180" transform="rotate(-90 18 180)" text-anchor="middle">'+escape(column.unit)+'</text></g>':'<text x="30" y="270">'+escape(tr(trend.reason??'当前时段暂无有效日均值。'))+'</text>';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 '+height+'" role="img" data-complete-chart="1" aria-label="'+escape(column.label+' '+tr(trend.sampled?'采样点结果':'每日均值'))+'"><g font-family="Arial,Microsoft YaHei,sans-serif" font-size="12" fill="#243b31"><text x="30" y="35" font-size="20">'+escape(column.label+' · '+tr(trend.sampled?'采样点结果':'每日均值折线'))+'</text><text x="30" y="65">'+escape(finite(range?.from)&&finite(range?.to)?AnalysisMath.exactLocal(range.from)+' — '+AnalysisMath.exactLocal(range.to-1):'全部时间')+'</text><text x="30" y="100" font-size="24">'+escape(tr('均值'))+' '+escape(number(trend.mean)+' '+column.unit)+'</text>'+chart+'</g></svg>';
 }
 function Card({column,range,exportUrl,frame,onZoom}){
  PointExclusions.useVersion();const [error,setError]=R.useState(''),[zoom,setZoom]=R.useState(null),signature=JSON.stringify([column.formula.interval,column.key,range]),active=zoom?.signature===signature?zoom.range:range,isZoom=active!==range;
  const trend=!isZoom&&frame?.daily||trendStats(column,active),previousMean=!isZoom&&frame?.meanComparison||meanComparison(column,active),sourceId=column.formula.interval.datasetId,title=frame?.config.title||Surface.chartTitle({sourceId},[column]);
  const config={sourceId,unitId:column.formula.interval.unitId,keys:[column.key],group:column.formula.interval.group,compact:true,palette:frame?.config.palette??'coast',from:finite(active?.from)?AnalysisMath.exactLocal(active.from):'',to:finite(active?.to)?AnalysisMath.exactLocal(active.to-1):''},annual=YearlyMeans.use(config,[column],column.unit,{period:'raw',range:active}),series={column,...LiveSeries.sample(trend.points.map(p=>({time:p.time,values:{[column.key]:p.value},...p.excludedValues?{excludedValues:p.excludedValues}:{}})),column.key)},color=(AnalysisPlots.palettes[config.palette]??AnalysisPlots.palettes.coast)[0];
  function selectRange(next){if(onZoom)onZoom(next);else setZoom({signature,range:{from:AnalysisMath.time(next.from),to:AnalysisMath.time(next.to)+1}});}
  async function save(png){try{setError('');const node=new DOMParser().parseFromString(svg(column,active,trend),'image/svg+xml').documentElement;await AnalysisPlots.saveSvg(node,title,png);}catch(e){setError(e.message);}}
  return h('section',{className:'panel auto-chart-card compact-chart-card interval-formula-card','data-column-key':column.key},h('div',{className:'panel-head'},h('div',null,h('h3',null,title,h('span',{className:'badge neutral'},column.unit)),!trend.sampled&&h('p',null,'每日均值折线')),h(YearlyMeans.Header,{model:annual},!frame&&h(OverviewCards.Tools),exportUrl&&h(Dashboard.LegacyPin,{url:exportUrl,title:column.label}),h(PointExclusions.Tools,{...config,allGroups:false,to:finite(active?.to)?AnalysisMath.local(active.to-1):'',title:column.label}),h('button',{className:'button small-button','aria-label':'导出'+column.label+'图表',onClick:()=>save(true)},'PNG'),h('button',{className:'button small-button','aria-label':'导出'+column.label+'SVG',onClick:()=>save(false)},'导出 SVG'))),error&&h('p',{role:'alert',className:'error-banner'},error),
   isZoom&&h('button',{className:'button small-button',onClick:()=>setZoom(null)},'恢复所选时段'),
   h('div',{className:'auto-chart-stat'},h('div',{className:'mean-period-row'},h('b',null,h('small',{className:'stat-value-label'},'均值'),h('span',{'data-interval-mean':trend.mean??''},PeriodComparison.number(trend.mean)),h('small',null,column.unit)),h(PeriodComparison.Values,{result:previousMean,unit:column.unit,current:trend.mean,basis:trend.sampled?'所选时段采样点结果的算术均值':'所选时段每日计算结果的算术均值'}))),
   h('div',{'data-interval-daily-chart':'true'},h(LiveChart.Chart,{series,config:chartConfig(config,trend),color,title:trend.sampled?column.label:column.label+' · 每日均值',pin:false,bare:true,showPoints:true,yearlyModel:annual,onZoom:selectRange})),
   !trend.sampled&&h('p',{className:'small muted interval-daily-basis'},'公式指标按每日结果用于分析，原始指标保留原始采样点。'));
 }
 return {is,configuration,decorate,validate,presence,evaluate,compare,stats,preview,pointView,trendStats,meanComparison,KPISummary,KPIValue,TableValue,Mode,Preview,Value,Card,svg};
})();

// Use every timestamp of a selected raw metric in the destination group.
var FormulaFrequency=(()=>{
  const MINUTE=60000, DEFAULT_VALIDITY=1440;
  const sampledMode=mode=>mode==='sampled'||mode==='ten-minute';
  const isSampled=formula=>sampledMode(formula?.frequency?.mode);
  const isFeed=column=>column&&!column.formula&&column.source!=='lims'&&column.kind!=='limit';

  function configuration(value){
    if(value===undefined||value?.mode==='daily')return {};
    if(!sampledMode(value?.mode)||typeof value.feedKey!=='string'||!/^c_\d{1,3}$/.test(value.feedKey))
      throw new Error('请选择用于计算时间的原始指标。');
    if(!Number.isFinite(value.limsValidMinutes)||value.limsValidMinutes<0)
      throw new Error('LIMS有效时长须为大于或等于0的分钟数。');
    return {frequency:{mode:'sampled',feedKey:value.feedKey,limsValidMinutes:value.limsValidMinutes}};
  }

  function configure(formula,value,dataset,group){
    const extra=configuration(value);
    if(!extra.frequency)return formula;
    if(!isFeed(dataset.columns.find(c=>c.key===extra.frequency.feedKey)))
      throw new Error('请选择当前装置的原始指标。');
    const {maxGapMinutes}=eg(formula);
    return {...formula,...extra,matching:IE({timeline:'production',targetGroup:group,maxGapMinutes})};
  }

  function points(formula,columns,rows){
    const {feedKey}=formula.frequency;
    if(!isFeed(columns.find(c=>c.key===feedKey)))return [];
    const group=eg(formula).targetGroup??'';
    return rows.filter(p=>p.group===group&&Object.hasOwn(p.values,feedKey))
      .sort((a,b)=>a.time-b.time);
  }

  function history(rows,time){
    let lo=0,hi=rows.length;
    while(lo<hi){
      const mid=(lo+hi)>>>1;
      if(rows[mid].time<=time)lo=mid+1;
      else hi=mid;
    }
    return rows[lo-1];
  }

  function expired(sample,time,formula){
    return time-sample.time>formula.frequency.limsValidMinutes*MINUTE;
  }

  function editorValue(formula){
    return {mode:isSampled(formula)?'sampled':'daily',feedKey:formula?.frequency?.feedKey??'',
      limsValidMinutes:String(formula?.frequency?.limsValidMinutes??DEFAULT_VALIDITY)};
  }

  function Editor({value,onChange,columns,points,group,unit}){
    const R=Se(),h=R.createElement;
    const feeds=R.useMemo(()=>{
      const keys=new Set();
      for(const point of points)if(point.unit===unit&&point.group===group)
        for(const key of Object.keys(point.values))keys.add(key);
      return columns.filter(c=>isFeed(c)&&keys.has(c.key));
    },[columns,points,group,unit]);
    const field=(label,control)=>h('label',{className:'form-label'},label,control);
    const select=(label,key,options)=>field(label,h('select',{'aria-label':label,value:value[key],
      onChange:e=>onChange({...value,[key]:e.target.value})},
      ...options.map(([id,name])=>h('option',{key:id,value:id},name))));
    return h('div',null,h('div',{className:'mapping-grid'},
      select('公式计算频率','mode',[['daily','按日计算'],['sampled','跟随指标原始采样点']]),
      value.mode==='sampled'&&select('采样时间基准','feedKey',[['','请选择原始指标'],
        ...feeds.map(c=>[c.key,c.label]),
        ...value.feedKey&&!feeds.some(c=>c.key===value.feedKey)?[[value.feedKey,'当前分组没有该指标']]:[]]),
      value.mode==='sampled'&&field('LIMS有效时长（分钟）',h('input',{'aria-label':'LIMS有效时长（分钟）',
        type:'number',min:0,step:'any',value:value.limsValidMinutes,
        onChange:e=>onChange({...value,limsValidMinutes:e.target.value})}))),
      value.mode==='sampled'&&h('p',{className:'note-line'},
        '按所选指标的每个原始采样时刻计算。LIMS从取样时刻起沿用，首次取样前、最近样本缺值或超过有效时长时留空。'));
  }

  function request(value){
    if(value.mode==='daily')return {mode:'daily'};
    return {...value,limsValidMinutes:value.limsValidMinutes.trim()===''?null:Number(value.limsValidMinutes)};
  }

  function ready(value){
    const minutes=request(value).limsValidMinutes;
    return value.mode==='daily'||(!!value.feedKey&&Number.isFinite(minutes)&&minutes>=0);
  }

  return {isSampled,isTenMinute:isSampled,configuration,configure,points,history,expired,editorValue,Editor,request,ready};
})();

// Read-only data for analysis: only calculated metrics are grouped by Beijing day.
// Editing and point selection keep actual timestamps; raw metrics keep their sampling.
var FormulaDailyData=(()=>{
 const DAY=86400000,OFFSET=28800000,finite=Number.isFinite,key=p=>JSON.stringify([p.unit,p.group,p.time]);
 function observations(state,id,column,masked=true){
  if(IntervalFormulas.is(column))return IntervalFormulas.pointView(column,state,masked);
  const rows=state.datasets[id]?.points??[];
  return (masked?PointExclusions.apply(id,rows):rows).filter(p=>Object.hasOwn(p.values,column.key));
 }
 function daily(state,id,column){
  const bins=new Map();
  for(const p of observations(state,id,column)){
   const time=Math.floor((p.time+OFFSET)/DAY)*DAY-OFFSET,id=key({...p,time});
   if(!bins.has(id))bins.set(id,{unit:p.unit,group:p.group,time,value:null,count:0,missing:0,excluded:[]});
   const bin=bins.get(id),value=p.values[column.key];
   if(finite(p.excludedValues?.[column.key]))bin.excluded.push(p.excludedValues[column.key]);
   else if(!finite(value))bin.missing++;
   else {bin.count++;bin.value=bin.count===1?value:bin.value+(value-bin.value)/bin.count;}
  }
  const groups=new Map(),rows=[];
  for(const bin of [...bins.values()].sort((a,b)=>a.time-b.time)){
   const group=JSON.stringify([bin.unit,bin.group]),previous=groups.get(group);
   if(previous!==undefined&&bin.time-previous>DAY)rows.push({unit:bin.unit,group:bin.group,time:previous+DAY,values:{[column.key]:null},dailyFormulaKeys:[column.key],dailySampleCounts:{[column.key]:0}});
   const excluded=!bin.count&&!bin.missing&&bin.excluded.length?{[column.key]:bin.excluded.reduce((a,b)=>a+b,0)/bin.excluded.length}:undefined;
   rows.push({unit:bin.unit,group:bin.group,time:bin.time,values:{[column.key]:bin.value},dailyFormulaKeys:[column.key],dailySampleCounts:{[column.key]:bin.count},...(excluded?{excludedValues:excluded}:{})});groups.set(group,bin.time);
  }
  return AnalysisPointMath.apply(id,rows,state.analytics?.excludedPoints??[]);
 }
 function view(state,id,rows,{raw=false,columns,forceDaily=false}={}){
  const entry=state.datasets[id];if(!entry)return rows;
  const allKeys=new Set(entry.dataset.columns.filter(c=>c.formula).map(c=>c.key)),formulas=(columns??entry.dataset.columns).filter(c=>c.formula);
  if(!allKeys.size)return rows;
  const merged=new Map(),base=raw?rows:PointExclusions.apply(id,rows);
  function put(p){
   const id=key(p),old=merged.get(id);
   if(!old){merged.set(id,{...p,values:{...p.values}});return;}
   Object.assign(old.values,p.values);
   if(p.excludedValues)old.excludedValues={...old.excludedValues,...p.excludedValues};
   if(p.dailyFormulaKeys)old.dailyFormulaKeys=[...new Set([...(old.dailyFormulaKeys??[]),...p.dailyFormulaKeys])];
   if(p.dailySampleCounts)old.dailySampleCounts={...old.dailySampleCounts,...p.dailySampleCounts};
  }
  for(const p of base){
   const values=Object.fromEntries(Object.entries(p.values).filter(([k])=>!allKeys.has(k)));
   if(!Object.keys(values).length)continue;
   const row={...p,values};delete row.dailyFormulaKeys;delete row.dailySampleCounts;
   if(p.excludedValues){const values=Object.fromEntries(Object.entries(p.excludedValues).filter(([k])=>!allKeys.has(k)));if(Object.keys(values).length)row.excludedValues=values;else delete row.excludedValues;}
   put(row);
  }
  for(const column of formulas){
   const useObservations=raw||(!forceDaily&&FormulaFrequency.isSampled(column.formula));
   const calculated=useObservations?observations(state,id,column,!raw).map(p=>({
    unit:p.unit,group:p.group,time:p.time,values:{[column.key]:p.values[column.key]},
    ...p.excludedValues&&Object.hasOwn(p.excludedValues,column.key)?{excludedValues:{[column.key]:p.excludedValues[column.key]}}:{}
   })):daily(state,id,column);
   for(const row of calculated)put(row);
  }
  return [...merged.values()].sort((a,b)=>a.time-b.time||a.unit.localeCompare(b.unit)||a.group.localeCompare(b.group));
 }
 return {view,daily,observations};
})();

// Axis text has its own formatting and margin budget; original values stay exact.
var ChartAxes = (() => {
  function ticks(min,max,count=6){
    const step=(max-min)/(count-1),magnitude=Math.floor(Math.log10(Math.abs(step)||1)),quarter=Math.abs(Math.abs(step)/10**magnitude-2.5)<1e-8,digits=Math.max(0,Math.min(10,quarter?1-magnitude:Math.ceil(-Math.log10(Math.abs(step)||1))));
    return Array.from({length:count},(_,i)=>{const value=min+(max-min)*i/(count-1);let label=value.toLocaleString('zh-CN',{maximumFractionDigits:digits});
      if(label.length>23||Math.max(Math.abs(min),Math.abs(max))>0&&Math.max(Math.abs(min),Math.abs(max))<1e-5||Math.ceil(-Math.log10(Math.abs(step)||1))>10){const precision=Math.max(3,Math.min(15,Math.ceil(Math.log10(Math.max(Math.abs(min),Math.abs(max))/Math.abs(step)))+1));label=value.toExponential(precision);}
      return {value,label};});
  }
  const left=(ticks,compact=false)=>Math.max(compact?76:100,Math.min(270,Math.max(...ticks.map(t=>t.label.length),1)*(compact?7:8)+(compact?45:55)));
  function label(value,height,font=13){let width=0,result='';for(const c of String(value)){width+=/[\u2e80-\uffff]/.test(c)?font:font*.58;if(width>height-20)return result+'…';result+=c;}return result;}
  function numeric(min,max,{count=6,zero=false,padding=.08,integer=false}={}){
    if(!Number.isFinite(min)||!Number.isFinite(max))min=0,max=1;
    if(min>max)[min,max]=[max,min];const low=min,high=max;
    const pad=max>min?(max-min)*padding:(Math.abs(min)||1)*.01;min-=pad;max+=pad;
    if(zero){min=Math.min(0,min);max=Math.max(0,max);if(low>=0)min=0;if(high<=0)max=0;}
    const span=max-min;if(!(span>0)||!Number.isFinite(span))throw new Error('数值范围过大，请缩小数据范围后绘图。');
    const raw=span/(count-1),power=10**Math.floor(Math.log10(raw)),nice=([1,2,2.5,5,10].find(v=>v*power>=raw*(1-1e-12))??10)*power,step=integer?Math.max(1,Math.ceil(nice)):nice;
    let a=Math.floor(min/step)*step,b=Math.ceil(max/step)*step;
    if(!Number.isFinite(a)||!Number.isFinite(b)||!(b>a))a=min,b=max;
    const n=Math.round((b-a)/step)+1;if(n<2||n>30)return {min,max,ticks:ticks(min,max,count)};
    // Interpolating nice endpoints retains round labels without rounding observations.
    return {min:a,max:b,ticks:ticks(a,b,n)};
  }
  function timeTicks(min,max,width=700,maxCount=6){
    if(!Number.isFinite(min)||!Number.isFinite(max)||max<min)return [];
    const offset=28800000,day=86400000,span=max-min,local=t=>new Date(t+offset),sameDay=local(min).toISOString().slice(0,10)===local(max).toISOString().slice(0,10),gap=span<60000?112:span<2*day&&!sameDay?112:span<day?72:span>180*day?88:72,count=Math.max(2,Math.min(maxCount,Math.floor(width/gap)+1)),target=span/(count-1);
    const choices=[1,2,5,10,20,50,100,200,500,1000,2000,5000,10000,15000,30000,60000,120000,300000,600000,900000,1800000,3600000,7200000,10800000,21600000,43200000,day,2*day,7*day,14*day,30.4375*day,60.875*day,91.3125*day,182.625*day,365.25*day,730.5*day,1826.25*day];
    const step=choices.find(v=>v>=target)??choices.at(-1),values=[];
    if(step>=30*day){
      const months=step>=1826*day?60:step>=730*day?24:step>=365*day?12:step>=182*day?6:step>=91*day?3:step>=60*day?2:1,start=local(min);let index=Math.floor((start.getUTCFullYear()*12+start.getUTCMonth())/months)*months;
      for(let i=0;i<50;i++,index+=months){const t=Date.UTC(Math.floor(index/12),index%12,1)-offset;if(t>max)break;if(t>=min)values.push(t);}
    }else{
      const anchor=step>=7*day?Date.UTC(1970,0,5)-offset:-offset;let at=anchor+Math.ceil((min-anchor)/step)*step;
      for(let i=0;i<50&&at<=max;i++,at+=step)values.push(at);
    }
    if(!values.length)values.push(min);if(values.length===1&&span>0&&width>=2*gap&&Math.abs(max-values[0])/span*width>=gap)values.push(max);
    const format=t=>{const s=local(t).toISOString();if(step>=365*day)return s.slice(0,4);if(step>=30*day)return s.slice(0,7);if(span>=2*day||step>=day)return s.slice(5,10);const hms=step<1000?s.slice(11,23):step<60000||s.slice(17,23)!=='00.000'?s.slice(11,19):s.slice(11,16);return sameDay?hms:s.slice(5,10)+' '+hms;};
    return values.map(value=>({value,label:format(value)})).filter((t,i,all)=>i===0||(t.value-all[i-1].value)/(span||1)*width>=gap*.6);
  }
  function useWidth(ref,fallback=1000,enabled=true){
    const R=Se(),[width,setWidth]=R.useState(fallback);
    R.useLayoutEffect(()=>{if(!enabled||!ref.current)return;const node=ref.current,measure=()=>{const css=getComputedStyle(node),next=Math.round(node.clientWidth-parseFloat(css.paddingLeft||0)-parseFloat(css.paddingRight||0));if(next>0)setWidth(Math.max(280,next));};measure();if(typeof ResizeObserver==='undefined')return;const observer=new ResizeObserver(measure);observer.observe(node);return()=>observer.disconnect();},[enabled]);
    return enabled?width:fallback;
  }
  return {ticks,left,label,numeric,timeTicks,useWidth};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=ChartAxes;

// Self-contained SVG plots. Statistics always use every selected observation.
var AnalysisPlots = (() => {
  const R=Se(),h=R.createElement,M=AnalysisMath;
  const palettes={coast:["#078a9b","#477be3","#ed9853","#9c6edb","#34a478","#df667b"],bright:["#3567d8","#e58835","#16a5a1","#b665c7","#a0ad35","#de5f7e"],forest:["#16866a","#6d97d9","#c99429","#b76e9e","#559aaf","#bc6c51"],sunset:["#e65a3f","#f2a137","#c73972","#8b4bb6","#4382bb","#dfa824"],aurora:["#7b4dd4","#13a6a1","#ed6c9d","#2d88c6","#e8ad27","#6e9d3d"],island:["#087cc1","#f47f38","#22a884","#b447ac","#d4ad24","#e2536b"],berry:["#d4368a","#804bbd","#4093ce","#e78b39","#24a48e","#bf4b52"],citrus:["#db8e08","#78a430","#09a5ab","#eb6647","#7770cf","#d4488d"],royal:["#3748be","#bd4545","#dcaa1e","#17a298","#8954bc","#e67826"],pastel:["#6c91d6","#d780a6","#61aaa0","#d5a057","#a18acb","#8eae66"],earth:["#a56234","#397b6e","#b24c65","#536ba7","#b19c37","#8b609d"],accessible:["#0072b2","#d55e00","#009e73","#cc79a7","#e69f00","#56b4e9"]};
  const paletteNames={coast:"晴海 · 青蓝",bright:"明亮 · 多彩",forest:"自然 · 绿金",sunset:"落日 · 橙红",aurora:"极光 · 紫绿",island:"海岛 · 蓝橙",berry:"莓果 · 玫紫",citrus:"柑橘 · 黄绿",royal:"经典 · 宝蓝",pastel:"柔彩 · 浅色",earth:"大地 · 暖棕",accessible:"色盲友好 · 高辨识"};
  const types={line:"折线图",area:"面积图",bar:"柱状图",scatter:"散点图",histogram:"直方图",box:"箱线图"};
  const format=v=>!M.finite(v)?"—":Math.abs(v)>=1e7||Math.abs(v)>0&&Math.abs(v)<.0001?v.toExponential(3):v.toLocaleString("zh-CN",{maximumFractionDigits:4});
  const date=t=>M.local(t).replace("T"," ");
  const trunc=(s,n=24)=>s.length>n?s.slice(0,n-1)+"…":s;
  function extent(values){const valid=values.filter(M.finite);if(!valid.length)return [0,1];let min=valid.reduce((a,b)=>Math.min(a,b),Infinity),max=valid.reduce((a,b)=>Math.max(a,b),-Infinity);const pad=(max-min)*.08||Math.max(1,Math.abs(min)*.05);min-=pad;max+=pad;if(!Number.isFinite(max-min))throw new Error("数值范围过大，请缩小数据范围后绘图。");return [min,max];}
  function thin(rows,key){
    // Keep extrema and original gap identities, so sampling cannot bridge a
    // missing reading. No sampling is used by summaries, histograms or exports.
    let segment=0;const tagged=rows.filter(row=>!M.excluded(row,key)).map(row=>{if(!M.finite(row.values[key]))segment++;return {row,segment};}),result=[];
    const size=Math.max(1,Math.ceil(rows.length/600));
    for(let i=0;i<tagged.length;i+=size){const bucket=tagged.slice(i,i+size).filter(p=>M.finite(p.row.values[key]));if(!bucket.length)continue;
      const lo=bucket.reduce((a,b)=>a.row.values[key]<b.row.values[key]?a:b),hi=bucket.reduce((a,b)=>a.row.values[key]>b.row.values[key]?a:b);
      result.push(...[...new Set([bucket[0],lo,hi,bucket.at(-1)])].sort((a,b)=>a.row.time-b.row.time));
    }
    return result;
  }
  function Svg({config,rows,columns,references=[],split=null,distributions=null,boxGroups=null,pointSelection=null,normalCurves=[]}){
    const drag=R.useRef(null),suppressClick=R.useRef(false),[selectionBox,setSelectionBox]=R.useState(null);
    let selectInBox=null;
    const palette=palettes[config.palette]??palettes.coast,keys=config.keys.filter(k=>columns.some(c=>c.key===k)),chosen=keys.map(k=>columns.find(c=>c.key===k));
    if(!chosen.length)return h("p",{className:"analysis-empty"},"请选择至少一个指标。");
    const type=config.type??"line",single=["scatter","histogram"].includes(type),used=single?chosen.slice(0,1):chosen;
    const units=new Set(used.map(c=>c.unit??""));
    if(!single&&units.size>1&&!config.normalized)throw new Error("所选指标单位不同，请勾选归一化，或分别作图。");
    if(!rows.some(r=>used.some(c=>M.finite(r.values[c.key])))&&!boxGroups?.length)return h("p",{className:"analysis-empty"},"所选时段、分组和指标没有有效数值。");
    const W=config.width??(config.compact?720:1000),H=460,T=50,B=H-125,E=W-24,children=[],legend=[];let L=100;
    const text=(x,y,value,props={})=>Surface.svgText(x,y,value,{fill:"#536879",fontSize:12,...props});
    let xScale,yScale,xTicks=[],yTicks=[],xLabel="时间（北京时间）",yLabel=config.normalized?"归一化值（0–1）":used.length===1?used[0].label+(used[0].unit?" / "+used[0].unit:""):"数值 / "+(used[0].unit||"无单位");
    function scales(xs,ys,categorical=false,zeroBaseline=false){
      const timeAxis=!categorical&&xLabel.startsWith('时间'),valid=ys.filter(M.finite),axis=config.normalized&&!single?ChartAxes.numeric(0,1,{padding:0}):ChartAxes.numeric(valid.length?valid.reduce((a,b)=>Math.min(a,b),Infinity):0,valid.length?valid.reduce((a,b)=>Math.max(a,b),-Infinity):1,{zero:zeroBaseline,integer:type==='histogram'}),yd=[axis.min,axis.max];
      let xd=categorical?[0,Math.max(1,xs.length)]:extent(xs);
      if(timeAxis){const values=xs.filter(M.finite),lo=values.reduce((a,b)=>Math.min(a,b),Infinity),hi=values.reduce((a,b)=>Math.max(a,b),-Infinity),from=M.time(config.from??''),to=M.time(config.to??'');xd=from!==null&&to!==null&&to>from?[Math.min(from,lo),Math.max(to,hi)]:lo===hi?[lo-60000,hi+60000]:[lo,hi];}
      const ticks=axis.ticks;L=ChartAxes.left(ticks,config.compact);
      xScale=v=>L+(v-xd[0])/(xd[1]-xd[0])*(E-L);yScale=v=>B-(v-yd[0])/(yd[1]-yd[0])*(B-T);
      yTicks=ticks.map(t=>({at:yScale(t.value),label:t.label}));
      xTicks=categorical?xs.map((v,i)=>({at:xScale(i+.5),label:trunc(String(v),15)})):(timeAxis?ChartAxes.timeTicks(xd[0],xd[1],E-L,config.compact?4:6):ChartAxes.numeric(xd[0],xd[1],{count:config.compact?4:6,padding:0}).ticks.filter(t=>t.value>=xd[0]&&t.value<=xd[1])).map(t=>({at:xScale(t.value),label:t.label}));
      if(categorical){const limit=Math.max(2,Math.floor((E-L)/105));if(xTicks.length>limit){const all=xTicks;xTicks=Array.from({length:limit},(_,i)=>all[Math.round(i*(all.length-1)/(limit-1))]);}}
    }
    const hasValue=rows.filter(r=>used.some(c=>M.finite(r.values[c.key]))),ref=references.filter(r=>M.finite(r.value));
    if(type==="histogram"){
      xLabel=used[0].label+(used[0].unit?" / "+used[0].unit:"");yLabel="频数（个）";
      const samples=distributions??[{label:used[0].label,rows,color:palette[0]}],all=samples.flatMap(s=>s.rows.map(r=>r.values[keys[0]])),bins=M.histogram(all,config.bins);
      if(!bins.length)return h("p",{className:"analysis-empty"},"所选数据无法生成直方图。");
      const width=bins[0].to-bins[0].from;
      const counts=samples.map(s=>{const a=bins.map(b=>({...b,count:0}));for(const row of s.rows){const v=row.values[keys[0]];if(M.finite(v))a[Math.min(a.length-1,Math.max(0,Math.floor((v-bins[0].from)/width)))].count++;}return a;});
      const normalN=all.filter(M.finite).length,curves=normalCurves.filter(c=>M.finite(c.mean)&&c.sd>0).map(c=>({...c,points:Array.from({length:180},(_,i)=>{const x=bins[0].from+(bins.at(-1).to-bins[0].from)*i/179;return {x,y:normalN*width*Math.exp(-.5*((x-c.mean)/c.sd)**2)/(c.sd*Math.sqrt(2*Math.PI))};})}));
      scales([bins[0].from,bins.at(-1).to,...ref.map(r=>r.value)],[0,...counts.flat().map(b=>b.count),...curves.flatMap(c=>c.points.map(p=>p.y))],false,true);
      for(const [i,c]of curves.entries()){children.push(h("path",{key:"normal"+i,d:c.points.map((p,j)=>(j?"L":"M")+xScale(p.x)+" "+yScale(p.y)).join(" "),fill:"none",stroke:c.color,strokeWidth:2,strokeDasharray:c.dashed?"7 5":undefined}));legend.push({label:c.label,color:c.color});}
      counts.forEach((values,j)=>{legend.push({label:samples[j].label,color:samples[j].color??palette[j]});values.forEach((bin,i)=>{if(!bin.count)return;children.push(h("rect",{key:`h${j}-${i}`,x:xScale(bin.from)+1,y:yScale(bin.count),width:Math.max(1,xScale(bin.to)-xScale(bin.from)-2),height:yScale(0)-yScale(bin.count),fill:samples[j].color??palette[j],fillOpacity:samples.length>1?.4:.8},h("title",null,`${samples[j].label}：${format(bin.from)}–${format(bin.to)}，${bin.count} 个`)));});});
      for(const r of ref)children.push(h("g",{key:r.label},h("line",{x1:xScale(r.value),x2:xScale(r.value),y1:T,y2:B,stroke:r.color??"#d9665c",strokeDasharray:"6 4"}),text(xScale(r.value)+4,T+13,r.label,{fill:r.color??"#be5046"})));
    }else if(type==="box"){
      const groups=boxGroups??(config.boxBy==="group"&&used.length===1?[...new Set(rows.map(r=>r.group))].slice(0,20).map((group,i)=>({label:group||"未分组",values:rows.filter(r=>r.group===group).map(r=>r.values[keys[0]]),color:palette[i%palette.length]})):used.map((c,i)=>({label:c.label,values:rows.map(r=>r.values[c.key]),color:palette[i%palette.length]})));
      const data=groups.map(g=>({...g,stats:M.boxes(g.values)})).filter(g=>g.stats.n);if(!data.length)return h("p",{className:"analysis-empty"},"没有可用的箱线图数据。");
      if(config.normalized)for(const g of data){const min=g.stats.min,span=g.stats.max-min||1;g.stats=M.boxes(g.values.filter(M.finite).map(v=>(v-min)/span));}
      xLabel="分组 / 指标";scales(data.map(g=>g.label),data.flatMap(g=>[g.stats.min,g.stats.max]),true);
      data.forEach((g,i)=>{const x=xScale(i+.5),s=g.stats,w=Math.min(75,(E-L)/data.length*.45),color=g.color??palette[i%palette.length];legend.push({label:g.label,color});
        children.push(h("g",{key:i},h("title",null,`${g.label}：n=${s.n}，中位数 ${format(s.median)}，Q1 ${format(s.q1)}，Q3 ${format(s.q3)}`),h("line",{x1:x,x2:x,y1:yScale(s.low),y2:yScale(s.high),stroke:color}),...[s.low,s.high].map((v,j)=>h("line",{key:j,x1:x-w/3,x2:x+w/3,y1:yScale(v),y2:yScale(v),stroke:color,strokeWidth:2})),h("rect",{x:x-w/2,y:yScale(s.q3),width:w,height:Math.max(1,yScale(s.q1)-yScale(s.q3)),fill:color,fillOpacity:.18,stroke:color,strokeWidth:2}),h("line",{x1:x-w/2,x2:x+w/2,y1:yScale(s.median),y2:yScale(s.median),stroke:color,strokeWidth:3}),...s.outliers.filter((_,j)=>j%Math.max(1,Math.ceil(s.outliers.length/300))===0).map((v,j)=>h("circle",{key:"o"+j,cx:x,cy:yScale(v),r:2.5,fill:"white",stroke:color}))));
      });
    }else if(type==="scatter"){
      const xCol=columns.find(c=>c.key===config.xKey);if(!xCol)return h("p",{className:"analysis-empty"},"请选择散点图横轴指标。");
      xLabel=xCol.label+(xCol.unit?" / "+xCol.unit:"");const paired=rows.filter(r=>M.finite(r.values[config.xKey])&&M.finite(r.values[keys[0]]));
      if(!paired.length)return h("p",{className:"analysis-empty"},"同一记录中没有横、纵轴同时有效的数据。");
      scales(paired.map(r=>r.values[config.xKey]),paired.map(r=>r.values[keys[0]]));legend.push({label:`同一记录配对 · ${paired.length} 对`,color:palette[0]});
      paired.filter((_,i)=>i%Math.max(1,Math.ceil(paired.length/2500))===0).forEach((r,i)=>children.push(h("circle",{key:i,cx:xScale(r.values[config.xKey]),cy:yScale(r.values[keys[0]]),r:3.5,fill:palette[0],fillOpacity:.65},h("title",null,`${date(r.time)} · ${r.group}：${format(r.values[config.xKey])} / ${format(r.values[keys[0]])}`))));
    }else if(type==="bar"){
      const data=M.aggregate(rows,keys,config.period??"day",config.aggregation??"mean");if(data.length>120)throw new Error("柱状图超过120组，请缩小时间范围或改为按周、按月汇总。");
      xLabel=`${{day:"按日",week:"按周",month:"按月",all:"按采样分组"}[config.period??"day"]} · ${config.aggregation==="sum"?"有效值求和":"有效值均值"}`;
      if(config.normalized)for(const c of used){const s=M.summarize(data.map(r=>r.values[c.key]));for(const r of data)if(M.finite(r.values[c.key]))r.values[c.key]=(r.values[c.key]-s.min)/(s.max-s.min||1);}
      scales(data.map(g=>g.label+(g.group?" · "+g.group:"")),[0,...data.flatMap(r=>used.map(c=>r.values[c.key]))],true,true);
      used.forEach((c,j)=>{legend.push({label:c.label,color:palette[j]});const width=(E-L)/Math.max(data.length,1)*.72/used.length;
        data.forEach((r,i)=>{const v=r.values[c.key];if(!M.finite(v))return;children.push(h("rect",{key:`b${i}-${j}`,x:xScale(i+.5)-used.length*width/2+j*width,y:Math.min(yScale(0),yScale(v)),width:Math.max(1,width-1),height:Math.max(1,Math.abs(yScale(v)-yScale(0))),fill:palette[j],fillOpacity:.85},h("title",null,`${r.label} ${r.group} · ${c.label}：${format(v)}`)));});});
      if(xTicks.length>12)xTicks=xTicks.filter((_,i)=>i%Math.ceil(xTicks.length/12)===0);
    }else{
      const spans=new Map(used.map(c=>{const s=M.summarize(rows.map(r=>r.values[c.key]));return [c.key,s];}));
      const value=(row,c)=>{const v=row.values[c.key],s=spans.get(c.key);return !M.finite(v)?null:config.normalized?(v-s.min)/(s.max-s.min||1):v;};
      scales(rows.map(r=>r.time),[...hasValue.flatMap(r=>used.map(c=>value(r,c))),...!config.normalized?ref.map(r=>r.value):[],...type==="area"?[0]:[]],false,type==='area'||used.length===1&&used[0].key==="range");
      if(pointSelection)selectInBox=box=>{
        const groups=new Set([...new Set(rows.map(row=>row.group))].slice(0,20)),chosen=[];
        for(const row of rows)if(groups.has(row.group)&&xScale(row.time)>=box.x0&&xScale(row.time)<=box.x1)for(const c of used){const v=value(row,c),y=yScale(v);if(M.finite(v)&&y>=box.top&&y<=box.bottom)chosen.push({row,key:c.key});}
        pointSelection.onSelect?.(chosen);
      };
      used.forEach((c,j)=>{
        const groups=[...new Set(rows.map(r=>r.group))].slice(0,20);
        groups.forEach((group,k)=>{const data=rows.filter(r=>r.group===group&&Object.hasOwn(r.values,c.key)),color=palette[(j+k)%palette.length],points=thin(data,c.key);let previous=null,path="",area="",start=null;
          for(const p of points){const x=xScale(p.row.time),y=yScale(value(p.row,c));if(previous!==p.segment){if(start)area+=` L${start.last} ${yScale(0)} L${start.x} ${yScale(0)} Z`;path+=` M${x} ${y}`;area+=` M${x} ${y}`;start={x,last:x};}else{path+=` L${x} ${y}`;area+=` L${x} ${y}`;start.last=x;}previous=p.segment;}
          if(start)area+=` L${start.last} ${yScale(0)} L${start.x} ${yScale(0)} Z`;
          if(type==="area")children.push(h("path",{key:`a${j}-${k}`,d:area,fill:color,fillOpacity:.14,stroke:"none"}));
          children.push(h("path",{key:`l${j}-${k}`,d:path,fill:"none",stroke:color,strokeWidth:2,strokeLinejoin:"round"}));
          for(const [i,p] of points.entries()){const selected=pointSelection?.selected.has(AnalysisPointMath.identity(AnalysisPointMath.observation(pointSelection.sourceId,p.row,c.key))),label=`${M.exactLocal(p.row.time).replace("T"," ")} · ${p.row.group||"未分组"} · ${c.label}：${format(p.row.values[c.key])}`;
            children.push(h("circle",{key:`p${j}-${k}-${i}`,cx:xScale(p.row.time),cy:yScale(value(p.row,c)),r:pointSelection?5:data.length<=80?3:1.5,fill:selected?"white":color,stroke:selected?"#db405c":undefined,strokeWidth:selected?3:undefined,role:pointSelection?"button":undefined,tabIndex:pointSelection?0:undefined,"aria-label":pointSelection?"选择图中读数 "+label:undefined,"aria-pressed":pointSelection?!!selected:undefined,style:pointSelection?{cursor:"pointer"}:undefined,onClick:pointSelection?()=>{if(!suppressClick.current)pointSelection.onToggle(p.row,c.key);}:undefined,onKeyDown:pointSelection?e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();pointSelection.onToggle(p.row,c.key);}}:undefined},h("title",null,label)));}
          legend.push({label:c.label+(groups.length>1?" · "+(group||"未分组"):""),color});
        });
      });
      if(!config.normalized)for(const r of ref)children.push(h("g",{key:r.label,"data-yearly-reference":r.kind},h("line",{x1:L,x2:E,y1:yScale(r.value),y2:yScale(r.value),stroke:r.color??"#d9665c",strokeDasharray:r.dash??"6 4"}),text(E-2,yScale(r.value)+(r.kind==='previous'?13:-5),r.kind?YearlyMeans.caption(r):r.label+" "+format(r.value),{textAnchor:"end",fill:r.color??"#be5046"})));
      if(split!==null&&rows.length&&split>=rows[0].time&&split<=rows.at(-1).time)children.push(h("g",{key:"split"},h("line",{x1:xScale(split),x2:xScale(split),y1:T,y2:B,stroke:"#8b68c5",strokeWidth:2,strokeDasharray:"5 4"}),text(xScale(split)+5,T+15,"调整时间",{fill:"#805bbd"})));
    }
    const position=event=>{const svg=event.currentTarget,point=svg.createSVGPoint();point.x=event.clientX;point.y=event.clientY;const matrix=svg.getScreenCTM();if(!matrix)return null;const p=point.matrixTransform(matrix.inverse());return {x:Math.max(L,Math.min(E,p.x)),y:Math.max(T,Math.min(B,p.y)),inside:p.x>=L&&p.x<=E&&p.y>=T&&p.y<=B};};
    const cancelSelection=()=>{drag.current=null;setSelectionBox(null);};
    const selectionEvents=pointSelection&&selectInBox?{
      'data-point-selection':'rectangle',tabIndex:0,onPointerDown:event=>{if(event.button!==0||!event.isPrimary)return;const p=position(event);if(!p?.inside)return;event.preventDefault();event.currentTarget.focus({preventScroll:true});suppressClick.current=false;drag.current={...p,clientX:event.clientX,clientY:event.clientY};setSelectionBox({...p,startX:p.x,startY:p.y});},
      onPointerMove:event=>{if(!drag.current)return;if(Math.hypot(event.clientX-drag.current.clientX,event.clientY-drag.current.clientY)>5&&!event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.setPointerCapture(event.pointerId);const p=position(event);if(p)setSelectionBox({...p,startX:drag.current.x,startY:drag.current.y});},
      onPointerUp:event=>{const start=drag.current,p=position(event);if(start&&p&&Math.hypot(event.clientX-start.clientX,event.clientY-start.clientY)>5){suppressClick.current=true;const x0=Math.min(start.x,p.x),x1=Math.max(start.x,p.x);
        // Use the plotted scale directly: the box includes unsampled observations too.
        selectInBox({top:Math.min(start.y,p.y),bottom:Math.max(start.y,p.y),x0,x1});}
        cancelSelection();if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);},
      onPointerCancel:cancelSelection,onLostPointerCapture:cancelSelection,onPointerLeave:event=>{if(drag.current&&!event.currentTarget.hasPointerCapture(event.pointerId))cancelSelection();},onClickCapture:event=>{if(suppressClick.current){suppressClick.current=false;event.preventDefault();event.stopPropagation();}},onKeyDown:event=>{if(event.key==='Escape'&&drag.current){event.preventDefault();event.stopPropagation();cancelSelection();}}
    }:{};
    return h("svg",{xmlns:"http://www.w3.org/2000/svg",...selectionEvents,viewBox:`0 0 ${W} ${H}`,width:W,height:H,role:"img","aria-label":config.title||types[type],style:{fontFamily:'"Microsoft YaHei",Arial,sans-serif',maxWidth:"100%",height:"auto",...pointSelection?{cursor:'crosshair',touchAction:'none',userSelect:'none'}:{}}},
      h("rect",{width:W,height:H,fill:"#fff"}),
      ...yTicks.map((t,i)=>h("g",{key:"y"+i},h("line",{x1:L,x2:E,y1:t.at,y2:t.at,stroke:"#e6edf2",strokeDasharray:"3 5"}),text(L-12,t.at+4,t.label,{textAnchor:"end","data-axis-tick":"y"}))),
      ...xTicks.map((t,i)=>h("g",{key:"x"+i},text(t.at,B+24,t.label,{textAnchor:t.at>E-25?'end':t.at<L+25?'start':'middle',fontSize:11,"data-axis-tick":"x"}))),
      h("line",{x1:L,x2:E,y1:B,y2:B,stroke:"#aebec9"}),...children,selectionBox&&h("rect",{"data-point-selection-box":"",x:Math.min(selectionBox.startX,selectionBox.x),y:Math.min(selectionBox.startY,selectionBox.y),width:Math.abs(selectionBox.x-selectionBox.startX),height:Math.abs(selectionBox.y-selectionBox.startY),fill:"#d93659",fillOpacity:.12,stroke:"#c92f51",strokeDasharray:"5 3",pointerEvents:"none"}),
      text((L+E)/2,H-18,xLabel,{textAnchor:"middle",fontSize:13}),text(18,(T+B)/2,ChartAxes.label(yLabel,B-T),{"data-axis-title":"y",textAnchor:"middle",fontSize:13,transform:`rotate(-90 18 ${(T+B)/2})`}),
      ...legend.slice(0,config.compact?6:12).map((g,i)=>h("g",{key:"leg"+i},h("rect",{x:L+(i%(config.compact?2:4))*(config.compact?(E-L)/2:215),y:H-85+Math.floor(i/(config.compact?2:4))*23,width:10,height:3,fill:g.color}),text(L+15+(i%(config.compact?2:4))*(config.compact?(E-L)/2:215),H-80+Math.floor(i/(config.compact?2:4))*23,trunc(g.label,15),{fontSize:11}))));
  }
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function download(content,filename,type){const url=URL.createObjectURL(new Blob([type.startsWith("text/html")?Surface.localizeDocument(content):content],{type})),a=document.createElement("a");a.href=url;a.download=filename.slice(0,120).replace(/[\\/:*?"<>|]/g,"_");a.click();setTimeout(()=>URL.revokeObjectURL(url),60000);}
  async function saveSvg(svg,title,png=false){
    if(!svg)throw new Error("请先生成有效图表。");
    const clone=svg.cloneNode(true);clone.querySelectorAll('[data-live-overlay],[data-live-interaction],[data-point-selection-box]').forEach(node=>node.remove());if(!svg.hasAttribute("data-complete-report")&&!svg.hasAttribute("data-complete-chart"))Surface.appendTitle(clone,title);
    if(png)Surface.transparentPng(clone);
    const source=new XMLSerializer().serializeToString(clone);
    if(!png){download(source,title+".svg","image/svg+xml;charset=utf-8");return;}
    const url=URL.createObjectURL(new Blob([source],{type:"image/svg+xml;charset=utf-8"}));
    try{await new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>{try{const canvas=document.createElement("canvas");const box=svg.viewBox.baseVal;canvas.width=(box.width||1000)*2;canvas.height=(box.height||460)*2;canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);canvas.toBlob(blob=>{if(!blob){reject(new Error("图片导出失败。"));return;}download(blob,title+".png","image/png");resolve();},"image/png");}catch(e){reject(e);}};img.onerror=()=>reject(new Error("图表图片生成失败，请尝试导出 SVG。"));img.src=url;});}finally{URL.revokeObjectURL(url);}
  }
  class Boundary extends R.Component{constructor(props){super(props);this.state={error:null};}static getDerivedStateFromError(error){return {error};}componentDidUpdate(old){if(old.signature!==this.props.signature&&this.state.error)this.setState({error:null});}render(){return this.state.error?h("p",{role:"alert",className:"error-banner"},this.state.error.message):this.props.children;}}
  function Figure(props){const annual=YearlyMeans.use(["line","area"].includes(props.config.type)&&!props.config.normalized?props.config:{},props.columns,props.columns[0]?.unit,{period:"raw"}),plotted={...props,references:[...(props.references??[]),...annual.refs]};const ref=R.useRef(null),[error,setError]=R.useState(""),width=ChartAxes.useWidth(ref,props.config.compact?720:1000,!!props.config.compact);const title=Surface.chartTitle(props.config,props.columns,props.config.title||types[props.config.type]);
    const groupCount=new Set(props.rows.map(r=>r.group)).size;
    return h("section",{className:"analysis-figure panel",ref},h("div",{className:"analysis-figure-head"},h("div",null,h("h3",null,title),null),h(YearlyMeans.Header,{model:annual},props.config.sourceId&&!props.pointQuery&&props.pin!==false&&h(Dashboard.Pin,{kind:"chart",config:props.config,control:props.references?.some(r=>r.label==="I图上控制限")}),props.config.sourceId&&h(PointExclusions.Tools,{...(props.pointQuery??props.config),title}),...[false,true].map(png=>h("button",{key:String(png),className:"button small-button",onClick:()=>saveSvg(ref.current?.querySelector('svg[role="img"]'),title,png).catch(e=>setError(e.message))},png?"导出 PNG":"导出 SVG")))),
      error&&h("p",{role:"alert",className:"error-banner"},error),h("div",{className:"analysis-svg-scroll"},h(Boundary,{signature:JSON.stringify(props.config)+JSON.stringify(props.columns)+props.rows.length},h(Svg,{...plotted,config:{...props.config,width}}))),!props.config.compact&&h("p",{className:"analysis-mobile-hint small muted"},"可横向滑动查看完整图表。"),
      groupCount>20&&["line","area","box"].includes(props.config.type)&&h("p",{className:"small analysis-notice"},"当前有"+groupCount+"个采样分组，图形最多展示前20组。请选择具体分组查看其余数据；统计包含全部选中记录。"));
  }
  return {Svg,Figure,Boundary,palettes,paletteNames,types,format,date,escape,download,saveSvg};
})();

// Shared inline presentation; raw measurements and existing current means stay intact.
var PeriodComparison=(()=>{
  const R=Se(),h=R.createElement;
  const number=value=>!Number.isFinite(value)?'—':value!==0&&Math.abs(value)<.000001?value.toExponential(2):value.toLocaleString('zh-CN',{maximumFractionDigits:Math.abs(value)>0&&Math.abs(value)<.001?8:Math.abs(value)<1?6:3});
  const stamp=value=>AnalysisMath.exactLocal(value).replace('T',' ');
  const period=range=>range?stamp(range.from)+' — '+stamp(range.to-1):'—';
  function Values({result,unit='',convert=value=>value,current,basis,previousLabel='上期均值'}){
    const title=[Surface.t('本期时段')+'：'+period(result.range),Surface.t('上期时段')+'：'+period(result.previousRange),basis?Surface.t(basis):Surface.t('有效样本')+'：'+result.current.count+' / '+result.previous.count].join('\n');
    if(result.status!=='ok')return h('span',{className:'period-comparison period-comparison-empty','data-period-status':result.status,role:'group','aria-label':Surface.t('与上一周期比较'),title,tabIndex:0},Surface.t(result.status==='no-range'?'请选择起止时间':result.status==='no-current'?'本期暂无有效数据':'上期暂无有效数据'));
    const before=convert(result.previous.mean),now=current??convert(result.current.mean),rawDelta=now-before,tolerance=Math.max(Math.abs(now),Math.abs(before))*Number.EPSILON*16,delta=Math.abs(rawDelta)<=tolerance?0:rawDelta,direction=delta>0?'up':delta<0?'down':'flat',arrow=direction==='up'?'↑':direction==='down'?'↓':'→',changeUnit=unit==='%'?Surface.t('个百分点'):unit;
    if(!Number.isFinite(before)||!Number.isFinite(delta))return h('span',{className:'period-comparison period-comparison-empty'},Surface.t('暂无可比较数值'));
    return h('span',{className:'period-comparison','data-period-status':'ok','data-period-direction':direction,role:'group','aria-label':Surface.t('与上一周期比较'),title,tabIndex:0},
      h('span',{className:'period-previous'},h('small',null,previousLabel),h('span',{'data-period-mean':before},number(before)),unit&&h('small',null,unit)),
      h('span',{className:'period-change','data-period-delta':delta,'aria-label':Surface.t(direction==='up'?'较上期上升':direction==='down'?'较上期下降':'较上期持平')+(delta?' '+number(Math.abs(delta))+' '+changeUnit:'')},h('span',{'aria-hidden':true,className:'period-arrow'},arrow),direction==='flat'?Surface.t('持平'):number(Math.abs(delta))+(changeUnit?' '+changeUnit:'')));
  }
  function Legacy({rows,column,range,current,sourceId}){
    if(IntervalFormulas.is(column))return h(Values,{result:IntervalFormulas.meanComparison(column,range),unit:column.unit,current:current.mean,basis:'所选时段每日计算结果的算术均值'});
    const input=sourceId?PointExclusions.apply(sourceId,rows):rows,result=PeriodMath.compare(input,column.key,range),unit=current.meanUnit??column.unit??'';
    const convert=value=>unit==='万'+Vl(column.unit)?value/10000:ro(value,column.unit,unit);
    return h(Values,{result,unit,convert,current:current.mean});
  }
  function Mean({result,unit=''}){return h('div',{className:'period-mean-stat'},h('span',{className:'period-current'},h('small',null,'均值'),h('b',null,number(result.current.mean)),unit&&h('small',null,unit)),h(Values,{result,unit}));}
  return {Values,Legacy,Mean,number};
})();

// Optional calendar-year baselines over real observations, with formula daily data.
var YearlyMeans=(()=>{
 const R=Se(),h=R.createElement,OFFSET=28800000,event='workbench-yearly-means',identity=s=>JSON.stringify([s.sourceId,s.unitId,s.key,s.group]);
 function normalize(value=[]){if(!Array.isArray(value)||value.length>2000)throw new Error('年均值参考线设置无效。');const ids=new Set();return value.map(v=>{if(!v||typeof v.sourceId!=='string'||!/^(ds_[\w-]+|raw:[\w-]+)$/.test(v.sourceId)||!/^[-\w]{1,40}$/.test(v.unitId??'')||!/^\w{1,100}$/.test(v.key??'')||typeof v.group!=='string'||v.group.length>100||typeof v.current!=='boolean'||typeof v.previous!=='boolean')throw new Error('年均值参考线设置无效。');const id=identity(v);if(ids.has(id))throw new Error('年均值参考线设置重复。');ids.add(id);return {sourceId:v.sourceId,unitId:v.unitId,key:v.key,group:v.group,current:v.current,previous:v.previous};});}
 function shiftYear(time){const d=new Date(time+OFFSET),year=d.getUTCFullYear()-1,month=d.getUTCMonth(),day=Math.min(d.getUTCDate(),new Date(Date.UTC(year,month+1,0)).getUTCDate());return Date.UTC(year,month,day,d.getUTCHours(),d.getUTCMinutes(),d.getUTCSeconds(),d.getUTCMilliseconds())-OFFSET;}
 function validRange(range){return Number.isFinite(range?.from)&&Number.isFinite(range?.to)&&range.to>range.from?{from:range.from,to:range.to}:null;}
 function ranges(now=Date.now(),selected=null){const year=new Date(now+OFFSET).getUTCFullYear(),range=validRange(selected);return {year,current:{from:Date.UTC(year,0,1)-OFFSET,to:now+1},previous:range?validRange({from:shiftYear(range.from),to:shiftYear(range.to)}):null};}
 function selectedRange(config={},extent=null){const from=AnalysisMath.time((config.from??'').replace(' ','T')),to=AnalysisMath.time((config.to??'').replace(' ','T'));return validRange({from:from??extent?.from,to:to===null?extent?.to:to+(config.exclusive?0:config.exact?1:60000)});}
 function fromExport(url){const q=new URL(url,'http://offline.local').searchParams;return {sourceId:q.get('id')??'',unitId:q.get('unit')??'',group:q.get('group')??'',keys:q.get('column')?[q.get('column')]:[],period:q.get('period')??'raw',from:(q.get('from')??'').replace(' ','T'),to:(q.get('to')??'').replace(' ','T'),exclusive:q.get('exclusive')==='1',exact:q.get('exact')==='1'};}
 function selections(config,columns,state=$r().state){
  const id=config?.sourceId,raw=id?.startsWith('raw:'),entry=PCAData.owns(id)?PCAData.series(state,id):state.datasets[id],unit=config?.unitId||(raw?id.slice(4):entry?.dataset.unitIds[0]);if(!unit||!raw&&!entry)return [];
  const actual=raw?DataAnalysis.sources(state).find(s=>s.id===id)?.columns??[]:entry.dataset.columns,groups=config.allGroups?(raw?['']:entry.dataset.groups):[config.group??''];
  return columns.filter(c=>(!config.keys?.length||config.keys.includes(c.key))&&actual.some(a=>a.key===c.key)).flatMap(c=>groups.map(group=>({sourceId:id,unitId:unit,key:c.key,group})));
 }
 function mean(rows,key,range){let count=0,value=null;for(const p of rows)if(p.time>=range.from&&p.time<range.to&&Number.isFinite(p.values[key])){count++;value=count===1?p.values[key]:value+(p.values[key]-value)/count;}return {value,count};}
 function model(config,columns,displayUnit,options={}){
  const state=$r().state,now=Date.now(),list=selections(config,columns,state),prefs=normalize(state.analytics?.yearlyMeans),period=options.period??config.period??'raw',explicit=options.range??config.range,selected=explicit?validRange(explicit):selectedRange(config),bounds=ranges(now,selected),windows=[bounds],refs=[];
  for(const s of list){const flags=prefs.find(p=>identity(p)===identity(s))??{current:false,previous:false};if(!flags.current&&!flags.previous)continue;
   const entry=state.datasets[s.sourceId],column=entry?.dataset.columns.find(c=>c.key===s.key)??columns.find(c=>c.key===s.key),source=entry?(column.formula?FormulaDailyData.view(state,s.sourceId,entry.points,{columns:[column]}):entry.points):DataAnalysis.series(state,s.sourceId).points,rows=PointExclusions.apply(s.sourceId,source.filter(p=>p.unit===s.unitId&&p.group===s.group)),extent=selected??rows.reduce((r,p)=>{r.from=Math.min(r.from,p.time);r.to=Math.max(r.to,p.time+1);return r;},{from:Infinity,to:-Infinity}),window=ranges(now,selected??(explicit?null:selectedRange(config,extent)));windows.push(window);
   for(const kind of ['current','previous'])if(flags[kind]){const range=window[kind];if(!range)continue;let stats=mean(rows,column.key,range),unit=column.unit;
    if(period!=='raw'&&entry){const data=UE(rows,column,entry.dataset.columns,period,range);stats=mean(data.data.map(p=>({time:p.time,values:{[column.key]:p.value}})),column.key,range);unit=data.unit;}
    let value=stats.value;try{if(value!==null&&displayUnit!==undefined)value=ro(value,unit,displayUnit);}catch{value=null;}
    const firstYear=new Date(range.from+OFFSET).getUTCFullYear(),lastYear=new Date(range.to-1+OFFSET).getUTCFullYear(),years=firstYear===lastYear?String(firstYear):firstYear+'–'+lastYear;
    if(Number.isFinite(value))refs.push({id:kind+':'+identity(s),kind,value,unit:displayUnit??unit,count:stats.count,range,year:firstYear,label:(kind==='current'?'今年均值':'去年同期均值')+'（'+years+'）'+(list.length>1?' · '+column.label+(s.group?' / '+s.group:''):''),color:kind==='current'?'#b27415':'#7c65ae',dash:kind==='current'?'7 4':'3 4'});
   }
  }
  const enabled=kind=>list.some(s=>prefs.find(p=>identity(p)===identity(s))?.[kind]);return {list,refs,current:enabled('current'),previous:enabled('previous'),config,columns,displayUnit,bounds,windows};
 }
 async function request(req){if(req.method!=='POST')throw new Error('年均值设置操作无效。');const body=await Ha(req);if(!['current','previous'].includes(body.kind)||typeof body.enabled!=='boolean'||!Array.isArray(body.selections)||!body.selections.length||body.selections.length>120)throw new Error('年均值设置操作无效。');const state=$r().state,saved=normalize(state.analytics?.yearlyMeans),map=new Map(saved.map(v=>[identity(v),v]));for(const s of body.selections){normalize([{...s,current:false,previous:false}]);if(!state.settings.units.some(u=>u.id===s.unitId)||!selections({...s,keys:[s.key]},[{key:s.key}],state).some(v=>identity(v)===identity(s)))throw new Error('参考线的数据来源已移除，请刷新图表。');const old=map.get(identity(s))??{...s,current:false,previous:false};map.set(identity(s),{...old,[body.kind]:body.enabled});}qt().analytics={...DataAnalysis.normalize(state.analytics),yearlyMeans:normalize([...map.values()])};return Response.json({ok:true});}
 async function toggle(list,kind,enabled){const r=await T0('/api/yearly-means',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({selections:list,kind,enabled})}),data=await r.json();if(!r.ok)throw new Error(data.error);window.dispatchEvent(new Event(event));}
 function useVersion(){const [,update]=R.useState(0);PointExclusions.useVersion();WorkspaceMemory.useStore('yearly-means');R.useEffect(()=>{const change=()=>update(n=>n+1);window.addEventListener(event,change);return()=>window.removeEventListener(event,change);},[]);}
 function use(config,columns,unit,options={}){useVersion();return model(config,columns,unit,options);}
 function useOverlay(lines,normalized){useVersion();const models=normalized?[]:lines.map(line=>{const value=model({sourceId:line.sourceId,unitId:line.unitId,keys:[line.column.key],group:line.group,...line.range},[line.column],line.column.unit);return {...value,refs:value.refs.map(ref=>({...ref,id:line.id+':'+ref.id,lineId:line.id,label:ref.label+' · '+line.label}))};});return {list:[...new Map(models.flatMap(m=>m.list).map(v=>[identity(v),v])).values()],refs:models.flatMap(m=>m.refs),current:models.some(m=>m.current),previous:models.some(m=>m.previous),windows:models.flatMap(m=>m.windows)};}
 function Controls({model:m}){const [busy,setBusy]=R.useState(false),[pending,setPending]=R.useState(null),[error,setError]=R.useState('');if(!m.list.length)return null;return h('div',{className:'yearly-mean-controls'},...['current','previous'].map(kind=>h('label',{key:kind,title:[...new Set((m.windows??[]).map(b=>b[kind]).filter(Boolean).map(r=>AnalysisMath.exactLocal(r.from)+' — '+AnalysisMath.exactLocal(r.to-1)))].join('；')||(kind==='current'?'今年年初至今':'当前所选时间区间向前一年')},h('input',{type:'checkbox','aria-label':kind==='current'?'显示今年均值':'显示去年同期均值',checked:pending?.kind===kind?pending.enabled:m[kind],disabled:busy,onChange:async e=>{const enabled=e.target.checked;setPending({kind,enabled});setBusy(true);setError('');try{await toggle(m.list,kind,enabled);}catch(e){setError(e.message);}finally{setBusy(false);setPending(null);}}}),kind==='current'?'今年均值':'去年同期均值',m[kind]&&!m.refs.some(r=>r.kind===kind)&&h('small',null,'暂无有效数据'))),error&&h('span',{role:'alert'},error));}
 function Header({model,children,className='button-row chart-actions'}){return h('div',{className:'chart-head-actions'},h('div',{className},children),h(Controls,{model}));}
 function caption(r){return Surface.t(r.label)+' '+AnalysisPlots.format(r.value)+(r.unit?' '+r.unit:'');}
 function svg(refs,{L,E,y}){return refs.map((r,i)=>'<g data-yearly-reference="'+r.kind+'"><title>'+AnalysisPlots.escape(AnalysisMath.exactLocal(r.range.from)+' — '+AnalysisMath.exactLocal(r.range.to-1))+'</title><line x1="'+L+'" x2="'+E+'" y1="'+y(r.value)+'" y2="'+y(r.value)+'" stroke="'+r.color+'" stroke-dasharray="'+r.dash+'"/><text x="'+(E-5)+'" y="'+(y(r.value)+(i%2?13:-5))+'" text-anchor="end" font-size="10" fill="'+r.color+'">'+AnalysisPlots.escape(caption(r))+'</text></g>').join('');}
 return {normalize,ranges,fromExport,model,use,useOverlay,Controls,Header,caption,svg,request};
})();

// Shared, reversible analysis exclusions. Source measurements are never rewritten.
var PointExclusions = (() => {
  const R=Se(),h=R.createElement,M=AnalysisMath,P=AnalysisPlots,A=AnalysisPointMath,cache=new Map();
  function entry(){const key=LocalWorkspace.storageKey();if(!cache.has(key))cache.set(key,{revision:0,version:0,points:[]});return cache.get(key);}
  function seed(analytics){const e=entry(),revision=analytics?.exclusionRevision??0,points=analytics?.excludedPoints??[];
    if(e.revision===revision&&JSON.stringify(e.points)===JSON.stringify(points))return;
    e.revision=revision;e.version++;e.points=points;window.dispatchEvent(new Event("analysis-points-changed"));
  }
  function useVersion(){const [version,setVersion]=R.useState(()=>entry().version);R.useEffect(()=>{const key=LocalWorkspace.storageKey(),change=()=>{if(LocalWorkspace.storageKey()===key)setVersion(entry().version);};window.addEventListener("analysis-points-changed",change);return()=>window.removeEventListener("analysis-points-changed",change);},[]);return version;}
  const apply=(sourceId,rows)=>A.apply(sourceId,rows,entry().points);
  function filterRecords(records,metric,unit){const points=entry().points.filter(p=>p.sourceId==="raw:"+unit.id&&p.key===metric.id);if(!points.length)return records;
    const ids=new Set(points.map(A.identity));return records.filter(row=>!ids.has(A.identity({sourceId:"raw:"+unit.id,unit:row.unit,time:St(row.date),group:"",key:metric.id,value:jmCore([row],metric,unit)})));
  }
  const original=row=>row.excludedValues?{...row,values:{...row.values,...row.excludedValues}}:row;
  function rawChartData(data,records,metric,unit){
    const points=entry().points.filter(p=>p.sourceId==="raw:"+unit.id&&p.key===metric.id);if(!points.length)return data;
    const ids=new Set(points.map(A.identity)),omitted=new Set();
    for(const row of records)if(ids.has(A.identity({sourceId:"raw:"+unit.id,unit:row.unit,time:St(row.date),group:"",key:metric.id,value:jmCore([row],metric,unit)})))omitted.add(row.date);
    return omitted.size?data.filter(point=>point.value!==null||!omitted.has(point.full)):data;
  }
  const recordView=records=>entry().points.some(p=>p.sourceId.startsWith("raw:"))?[...records]:records;
  async function api(url,method="GET",body){const response=await T0(url,{method,headers:body?{"Content-Type":"application/json"}:undefined,body:body?JSON.stringify(body):undefined}),data=await response.json();if(!response.ok)throw new Error(data.error);return data;}
  function Tools({sourceId,keys,group,allGroups=true,from="",to="",queries,title="",disabled=false,labelled=false}){
    const [open,setOpen]=R.useState(false);useVersion();
    const date=(value,end=false)=>/^\d{4}-\d{2}-\d{2}$/.test(value)?value+(end?"T23:59":"T00:00"):value.replace(" ","T");
    return h(R.Fragment,null,h("button",{type:"button",className:"button small-button",disabled,"data-chart-action-label":labelled?"true":undefined,"aria-label":title?"删除异常点："+title:undefined,onClick:()=>setOpen(true)},"删除异常点"),open&&h(Editor,{query:{sourceId,keys,group,allGroups,from:date(from),to:date(to,true)},queries,onClose:()=>setOpen(false)}));
  }
  function Editor({query,queries,onClose}){
    const namespace=LocalWorkspace.storageKey(),root=R.useRef(null),[catalog,setCatalog]=R.useState(null),[choice,setChoice]=R.useState(query),[data,setData]=R.useState(null),[selected,setSelected]=R.useState(new Map()),[restoring,setRestoring]=R.useState(false),[search,setSearch]=R.useState(""),[page,setPage]=R.useState(1),[error,setError]=R.useState(""),[busy,setBusy]=R.useState(false);
    R.useEffect(()=>{let live=true;api("/api/analytics").then(c=>{if(live){setCatalog(c);if(!query.sourceId)setChoice(old=>({...old,sourceId:c.sources[0]?.id??""}));}}).catch(e=>live&&setError(e.message));return()=>{live=false;};},[]);
    const dailyChoice=!!catalog?.sources?.find(s=>s.id===choice.sourceId)?.columns.some(c=>c.formula&&choice.keys?.includes(c.key));
    R.useEffect(()=>{let live=true;setData(null);setSelected(new Map());setPage(1);if(choice.sourceId)api("/api/analytics?id="+encodeURIComponent(choice.sourceId)+(dailyChoice?"":"&raw=1")).then(d=>live&&setData(d)).catch(e=>live&&setError(e.message));return()=>{live=false;};},[choice.sourceId,dailyChoice]);
    R.useEffect(()=>{const old=document.activeElement;root.current?.focus();const key=e=>{if(e.key==="Escape"&&!busy){if(root.current?.querySelector("[data-point-selection-box]"))return;e.stopPropagation();onClose();}if(e.key==="Tab"){const nodes=[...root.current.querySelectorAll('button:not(:disabled),input,select,[tabindex="0"]')],first=nodes[0],last=nodes.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}};root.current?.addEventListener("keydown",key);return()=>{root.current?.removeEventListener("keydown",key);old?.focus?.();};},[busy]);
    const known=R.useMemo(()=>new Set((catalog?.excludedPoints??[]).map(A.identity)),[catalog]);
    const activeKeys=R.useMemo(()=>{const keys=choice.keys?.filter(k=>data?.columns.some(c=>c.key===k))??[];return keys.length?keys:data?.columns.slice(0,1).map(c=>c.key)??[];},[data,choice.keys]);
    const range=R.useMemo(()=>{try{return {rows:data?M.select(data.points,{...choice,group:choice.group??"*"}).map(row=>{if(!row.excludedValues)return row;const restored=original(row);delete restored.excludedValues;return restored;}):[],error:""};}catch(e){return {rows:[],error:e.message};}},[data,choice]),rows=range.rows,rangeError=range.error;
    const observations=R.useMemo(()=>{const result=[];for(const row of rows)for(const key of activeKeys)if(M.finite(row.values[key])){const point=A.observation(choice.sourceId,row,key),id=A.identity(point);if(known.has(id)===restoring)result.push({id,point,row,key});}return result;},[rows,activeKeys,known,restoring,choice.sourceId]);
    const candidates=observations.filter(o=>(P.date(o.point.time)+" "+o.point.group+" "+o.point.value+" "+(data.columns.find(c=>c.key===o.key)?.label??"")).toLowerCase().includes(search.toLowerCase())),pages=Math.max(1,Math.ceil(candidates.length/50)),current=Math.min(page,pages),visible=candidates.slice((current-1)*50,current*50);
    function toggle(row,key){const point=A.observation(choice.sourceId,row,key),id=A.identity(point);if(!M.finite(point.value)||known.has(id)!==restoring)return;setSelected(old=>{const next=new Map(old);next.has(id)?next.delete(id):next.set(id,point);return next;});}
    function selectBox(points){if(busy)return;setSelected(old=>{const next=new Map(old);for(const {row,key}of points){const point=A.observation(choice.sourceId,row,key),id=A.identity(point);if(M.finite(point.value)&&known.has(id)===restoring)next.set(id,point);}return next;});}
    async function commit(){setBusy(true);setError("");try{LocalWorkspace.assertWorkspace(namespace);const value=await api("/api/analytics","PUT",{action:restoring?"restore-points":"exclude-points",points:[...selected.values()],expectedExclusionRevision:catalog.exclusionRevision});LocalWorkspace.assertWorkspace(namespace);setCatalog(old=>({...old,...value}));setSelected(new Map());onClose();}catch(e){setError(e.message);}finally{setBusy(false);}}
    const preview=R.useMemo(()=>rows.map(row=>{const values={...row.values};for(const key of activeKeys){const id=A.identity(A.observation(choice.sourceId,row,key));if(!restoring&&known.has(id))values[key]=null;}return {...row,values};}),[rows,activeKeys,known,restoring,choice.sourceId]);
    const modeChange=value=>{setRestoring(value);setSelected(new Map());setPage(1);};
    return h("div",{className:"point-editor-backdrop"},h("section",{className:"point-editor panel",role:"dialog","aria-modal":true,"aria-label":"自选异常点",tabIndex:-1,ref:root},
      h("div",{className:"analysis-figure-head"},h("div",null,h("h2",null,"自选异常点"),h("p",{className:"small muted"},"拖动鼠标框选多个异常点，也可点击读数或勾选明细，再确认。排除会同步到本账号各处图表和实时统计；原始数据、公式输入和已生成月报快照保留。")),h("button",{className:"button",disabled:busy,onClick:onClose},"关闭")),
      h("div",{className:"analysis-fields"},queries?.length>1&&h("label",{className:"analysis-field"},h("span",null,"异常点分析范围"),h("select",{"aria-label":"异常点分析范围",defaultValue:"",disabled:busy,onChange:e=>{if(e.target.value!==""){setChoice(queries[Number(e.target.value)]);setSelected(new Map());setPage(1);}}},h("option",{value:""},"当前图表范围"),...queries.map((q,i)=>h("option",{key:i,value:String(i)},i===0?"之前数据范围":"之后数据范围")))),h("label",{className:"analysis-field"},h("span",null,"异常点数据来源"),h("select",{"aria-label":"异常点数据来源",value:choice.sourceId??"",disabled:busy,onChange:e=>{const q=queries?.find(q=>q.sourceId===e.target.value);setChoice(q??{sourceId:e.target.value,keys:[],allGroups:true});setSelected(new Map());}},...(catalog?.sources??[]).map(s=>h("option",{key:s.id,value:s.id},s.name)))),
      h("label",{className:"analysis-field"},h("span",null,"异常点指标"),h("select",{"aria-label":"异常点指标",value:activeKeys[0]??"",disabled:busy,onChange:e=>{setChoice(old=>({...old,keys:[e.target.value]}));setSelected(new Map());setPage(1);}},...(data?.columns??[]).map(c=>h("option",{key:c.key,value:c.key},c.label+(c.unit?" / "+c.unit:""))))),
      h("label",{className:"analysis-field"},h("span",null,"查找采样时间、分组或数值"),h("input",{"aria-label":"查找异常点",value:search,disabled:busy,onChange:e=>{setSearch(e.target.value);setPage(1);}}))),
      h("div",{className:"button-row"},h("button",{className:"button","aria-pressed":!restoring,disabled:busy,onClick:()=>modeChange(false)},"选择要删除的点"),h("button",{className:"button","aria-pressed":restoring,disabled:busy,onClick:()=>modeChange(true)},"恢复已排除的点"),h("span",{role:"status"},`本范围 ${observations.length} 个${restoring?"已排除":"可选"}读数 · 已选择 ${selected.size} 个`)),
      [error,rangeError].filter(Boolean).map((message,i)=>h("p",{key:i,role:"alert",className:"error-banner"},message)),
      data&&!rangeError&&h("div",{className:"analysis-svg-scroll"},h(P.Boundary,{signature:JSON.stringify(choice)+restoring+selected.size},h(P.Svg,{config:{type:"line",sourceId:choice.sourceId,keys:activeKeys,palette:"coast",normalized:activeKeys.length>1,title:"异常点选择预览"},rows:restoring?rows:preview,columns:data.columns,pointSelection:{selected:new Set(selected.keys()),sourceId:choice.sourceId,onToggle:busy?()=>{}:toggle,onSelect:selectBox}}))),
      h("p",{className:"small muted"},"可重复框选以追加选择，红色空心圆为本次选择；框内全部读数均会选中。大数据绘图保留极值并抽样。明细包含全部读数，可查找并跨页选择；删除一个指标读数不会移除同一时刻的其他指标。"),
      h("div",{className:"table-wrap point-editor-table"},h("table",{className:"data-table"},h("thead",null,h("tr",null,...["选择","采样时间（北京时间）","采样分组","指标","原始值"].map(v=>h("th",{key:v},v)))),h("tbody",null,...visible.map(o=>h("tr",{key:o.id},h("td",null,h("input",{type:"checkbox","aria-label":"选择读数 "+P.date(o.point.time)+" "+o.point.group+" "+o.point.key,checked:selected.has(o.id),disabled:busy,onChange:()=>toggle(o.row,o.key)})),h("td",null,M.exactLocal(o.point.time).replace("T"," ")),h("td",null,o.point.group||"未分组"),h("td",null,data.columns.find(c=>c.key===o.key)?.label),h("td",null,P.format(o.point.value))))))),
      h("div",{className:"button-row point-editor-footer"},h("button",{className:"button",disabled:busy||current<=1,onClick:()=>setPage(current-1)},"上一页"),h("span",null,`${current} / ${pages} 页 · ${candidates.length} 个读数`),h("button",{className:"button",disabled:busy||current>=pages,onClick:()=>setPage(current+1)},"下一页"),h("button",{className:"button",disabled:busy||!selected.size,onClick:()=>setSelected(new Map())},"清空选择"),h("button",{className:"button primary",disabled:busy||!selected.size,onClick:commit},restoring?"确认恢复所选点":"确认删除所选点"))));
  }
  function LegacyTools({url,title}){let query;try{const u=new URL(url,"http://offline.local"),p=u.searchParams;query={sourceId:p.get("id"),keys:[p.get("column")],group:p.get("group")??"",allGroups:!p.has("group"),from:(p.get("from")??"").replace(" ","T"),to:(p.get("to")??"").replace(" ","T")};}catch{return null;}return query.sourceId?h(Tools,{...query,title}):null;}
  return {seed,useVersion,apply,filterRecords,recordView,rawChartData,original,Tools,LegacyTools};
})();

// Analysis forms are workspace data, isolated by the authenticated account.
var AnalysisDrafts = (() => {
  const R=Se(),cache=new Map(),modes=["timeseries","capability","plotting"];
  const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const obj=v=>v&&typeof v==="object"&&!Array.isArray(v);
  const str=(v,max=100)=>{if(v===undefined||v===null)return "";if(typeof v!=="string"||v.length>max)throw new Error("分析设置格式无效。");return v;};
  function source(v){const s=str(v,200);if(s&&!/^(ds_[\w-]+|raw:[a-zA-Z0-9_-]{1,40})$/.test(s))throw new Error("分析来源格式无效。");return s;}
  function key(v){const s=str(v);if(s&&!/^\w{1,100}$/.test(s))throw new Error("分析指标格式无效。");return s;}
  function numberText(v){if(typeof v==="number"&&Number.isFinite(v))return String(v);return str(v,80);}
  function normalize(value){
    if(value===undefined)return {};
    if(!obj(value)||Object.keys(value).some(k=>!modes.includes(k)))throw new Error("分析工作状态格式无效。");
    return Object.fromEntries(Object.entries(value).map(([mode,d])=>{
      if(!obj(d))throw new Error("分析工作状态格式无效。");const out={};
      if(d.config!==undefined){const c=d.config;if(!obj(c)||!Array.isArray(c.keys)||c.keys.length>6||new Set(c.keys).size!==c.keys.length)throw new Error("分析指标设置格式无效。");
        const palette=str(c.palette,40);out.config={sourceId:source(c.sourceId),keys:c.keys.map(key),title:str(c.title,120),type:["line","area","bar","scatter","histogram","box"].includes(c.type)?c.type:"line",group:str(c.group),allGroups:c.allGroups===true,from:str(c.from,23),to:str(c.to,23),xKey:key(c.xKey),normalized:c.normalized===true,palette:Object.hasOwn(AnalysisPlots.palettes,palette)?palette:"coast",period:["day","week","month","all"].includes(c.period)?c.period:"day",aggregation:c.aggregation==="sum"?"sum":"mean",boxBy:c.boxBy==="group"?"group":"metric",capabilitySize:c.capabilitySize===""?"":Number.isInteger(c.capabilitySize)&&c.capabilitySize>=1&&c.capabilitySize<=100?c.capabilitySize:1,bins:Number.isInteger(c.bins)&&c.bins>=0&&c.bins<=100?c.bins:0,lsl:numberText(c.lsl),usl:numberText(c.usl)};
      }
      if(d.workspace!==undefined){const w=d.workspace;if(!obj(w)||!obj(w.period)||!obj(w.afterChoice))throw new Error("能力分析工作状态格式无效。");
        out.workspace={period:{mode:["split","periods","datasets"].includes(w.period.mode)?w.period.mode:"split",...Object.fromEntries(["split","beforeFrom","beforeTo","afterFrom","afterTo"].map(k=>[k,str(w.period[k],23)]))},size:str(w.size,5),target:numberText(w.target),alpha:[.01,.05,.1].includes(w.alpha)?w.alpha:.05,afterChoice:{sourceId:source(w.afterChoice.sourceId),key:key(w.afterChoice.key),group:str(w.afterChoice.group),from:str(w.afterChoice.from,23),to:str(w.afterChoice.to,23)},splitReady:w.splitReady===true,detailsOpen:w.detailsOpen===true};
      }
      if(d.editing!==undefined){if(d.editing!==null&&!/^chart_[\w-]{1,80}$/.test(d.editing))throw new Error("图表编辑状态无效。");out.editing=d.editing;}
      if(d.updatedAt!==undefined){if(typeof d.updatedAt!=="string"||!Number.isFinite(Date.parse(d.updatedAt)))throw new Error("分析设置保存时间无效。");out.updatedAt=d.updatedAt;}
      return [mode,out];
    }));
  }
  const scope=()=>LocalWorkspace.storageKey();
  const mirrorKey=id=>"workbench-analysis-recovery:"+id;
  function mirror(forms,id){try{localStorage.setItem(mirrorKey(id),JSON.stringify(forms));}catch{}}
  function entry(){const id=scope();if(!cache.has(id)){let forms={};try{forms=normalize(JSON.parse(localStorage.getItem(mirrorKey(id))||"{}"));}catch{}cache.set(id,{forms,dirty:new Set(),recovered:new Set(Object.keys(forms)),errors:{},epoch:crypto.randomUUID()});}return cache.get(id);}
  function notify(mode,id=scope()){window.dispatchEvent(new CustomEvent("analysis-draft-change",{detail:{scope:id,mode}}));}
  function sameScope(id){try{return scope()===id;}catch{return false;}}
  function read(mode){return entry().forms[mode];}
  function seed(value){const forms=normalize(value),e=entry(),id=scope();for(const mode of modes){const incoming=forms[mode],old=e.forms[mode];if(!e.dirty.has(mode)){
      if(incoming&&(!old||(incoming.updatedAt??"")>(old.updatedAt??""))){e.forms[mode]=incoming;notify(mode);}
      else if(e.recovered.has(mode)&&old&&!equal(old,incoming)){e.dirty.add(mode);schedule(mode,old,e,id);}
    }e.recovered.delete(mode);}mirror(e.forms,id);}
  function patch(mode,part){
    const e=entry(),id=scope(),draft=normalize({[mode]:{...e.forms[mode],...part}})[mode];
    if(equal(draft,e.forms[mode]))return;
    draft.updatedAt=new Date().toISOString();e.forms[mode]=draft;e.dirty.add(mode);delete e.errors[mode];mirror(e.forms,id);notify(mode);schedule(mode,draft,e,id);
  }
  function schedule(mode,draft,e,id){
    R1("analytics-draft:"+id+":"+mode,async()=>{
      if(cache.get(id)!==e||!sameScope(id))return;LocalWorkspace.assertWorkspace(id);
      try{const r=await T0("/api/analytics",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"draft",mode,draft,clientEpoch:e.epoch})}),data=await r.json();if(!r.ok)throw new Error(data.error);
        if(cache.get(id)===e&&e.forms[mode]===draft&&!data.discarded){e.forms[mode]=data.draft;e.dirty.delete(mode);delete e.errors[mode];notify(mode,id);}
      }catch(error){if(!sameScope(id))return;if(cache.get(id)===e){e.errors[mode]=error.message;notify(mode,id);}throw error;}
    });
  }
  function reset(value){const id=scope();for(const [key,pending]of kf)if(key.startsWith("analytics-draft:"+id+":")){if(pending.timer)clearTimeout(pending.timer);kf.delete(key);}const forms=normalize(value);cache.set(id,{forms,dirty:new Set(),recovered:new Set(),errors:{},epoch:crypto.randomUUID()});mirror(forms,id);P1();for(const mode of modes)notify(mode);}
  async function resume(){const id=scope(),workspace=await KG();LocalWorkspace.assertWorkspace(id);seed(workspace.state.analytics?.drafts);}
  function accepts(epoch){return !epoch||epoch===entry().epoch;}
  function usePart(mode,part,defaults){
    const fallback=R.useRef(defaults),[value,setValue]=R.useState(()=>read(mode)?.[part]??defaults),ref=R.useRef(value);
    R.useEffect(()=>{const id=scope(),load=event=>{if(event.detail.scope!==id||event.detail.mode!==mode)return;const next=cache.get(id)?.forms[mode]?.[part]??fallback.current;if(!equal(ref.current,next)){ref.current=next;setValue(next);}};window.addEventListener("analysis-draft-change",load);return()=>window.removeEventListener("analysis-draft-change",load);},[mode,part]);
    const update=R.useCallback(change=>{const next=typeof change==="function"?change(ref.current):change;if(equal(ref.current,next))return;ref.current=next;setValue(next);patch(mode,{[part]:next});},[mode,part]);
    return [value,update];
  }
  function Notice({mode}){const [error,setError]=R.useState("");R.useEffect(()=>{const id=scope(),listen=()=>setError(cache.get(id)?.errors[mode]??"");window.addEventListener("analysis-draft-change",listen);listen();return()=>window.removeEventListener("analysis-draft-change",listen);},[mode]);return error?R.createElement("p",{className:"error-banner",role:"alert"},"分析设置尚未写入自动恢复缓存："+error,R.createElement("button",{className:"button",onClick:()=>Ei().catch(()=>{})},"重试")):null;}
  return {normalize,read,seed,patch,reset,accepts,usePart,Notice,resume};
})();

// Reference-report statistics. No external service or production dependency.
var CapabilityMath = (() => {
  const M=typeof AnalysisMath!=="undefined"?AnalysisMath:require('./analysis-math.js');
  const finite=M.finite,safe=M.safe,poly=(x,a)=>a.reduce((v,c)=>v*x+c,0);
  // Cephes rational approximations for erfc; keeping log tails avoids cancellation
  // in AD statistics and tiny normal-theory defect probabilities.
  const T=[9.604973739870516,90.02601972038427,2232.005345946843,7003.325141128051,55592.3013010395],U=[1,33.56171416475031,521.3579497801527,4594.323829709801,22629.00006138909,49267.3942608636];
  const P=[2.461969814735305e-10,.5641895648310688,7.463210564422699,48.63719709856814,196.5208329560771,526.4451949954773,934.5285271719576,1027.551886895157,557.5353353693993],Q=[1,13.2281951154745,86.70721408859897,354.9377788878199,975.7085017432055,1823.909166879097,2246.33760818711,1656.663091941613,557.5353408177277];
  const V=[.5641895835477551,1.275366707599781,5.019050422511805,6.160210979930536,7.409742699504489,2.978866653721002],W=[1,2.260528632201173,9.396035249380015,12.04895398080967,17.08144507475659,9.608968090632859,3.369076451000815];
  function logUpper(z){
    if(z<0)return Math.log1p(-Math.exp(logUpper(-z)));
    const x=z/Math.SQRT2;if(x<1){const erf=x*poly(x*x,T)/poly(x*x,U);return Math.log((1-erf)/2);}
    return -Math.LN2-x*x+Math.log(poly(x,x<8?P:V))-Math.log(poly(x,x<8?Q:W));
  }
  const upper=z=>z===Infinity?0:z===-Infinity?1:Math.exp(logUpper(z));
  const cdf=z=>z<0?upper(-z):1-upper(z);
  function inverseNormal(p){
    if(!(p>0&&p<1))return null;
    const a=[-39.6968302866538,220.946098424521,-275.928510446969,138.357751867269,-30.6647980661472,2.50662827745924],b=[-54.4760987982241,161.585836858041,-155.698979859887,66.8013118877197,-13.2806815528857],c=[-.00778489400243029,-.322396458041136,-2.40075827716184,-2.54973253934373,4.37466414146497,2.93816398269878],d=[.00778469570904146,.32246712907004,2.445134137143,3.75440866190742];
    let x;if(p<.02425){const q=Math.sqrt(-2*Math.log(p));x=poly(q,c)/poly(q,[...d,1]);}else if(p>1-.02425){const q=Math.sqrt(-2*Math.log1p(-p));x=-poly(q,c)/poly(q,[...d,1]);}else{const q=p-.5,r=q*q;x=q*poly(r,a)/poly(r,[...b,1]);}
    const density=Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);if(density>0)x-=(cdf(x)-p)/density;
    return safe(x);
  }
  function logGamma(z){
    const c=[.9999999999998099,676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.50734327868691,-.1385710952657201,9.984369578019572e-6,1.5056327351493116e-7];
    if(z<.5)return Math.log(Math.PI)-Math.log(Math.sin(Math.PI*z))-logGamma(1-z);
    z--;let x=c[0];for(let i=1;i<c.length;i++)x+=c[i]/(z+i);const t=z+7.5;return .5*Math.log(2*Math.PI)+(z+.5)*Math.log(t)-t+Math.log(x);
  }
  function betaCF(a,b,x){
    const tiny=1e-300,qab=a+b,qap=a+1,qam=a-1;let c=1,d=1-qab*x/qap;if(Math.abs(d)<tiny)d=tiny;d=1/d;let h=d;
    for(let m=1;m<=300;m++){const m2=2*m;let aa=m*(b-m)*x/((qam+m2)*(a+m2));d=1+aa*d;if(Math.abs(d)<tiny)d=tiny;c=1+aa/c;if(Math.abs(c)<tiny)c=tiny;d=1/d;h*=d*c;aa=-(a+m)*(qab+m)*x/((a+m2)*(qap+m2));d=1+aa*d;if(Math.abs(d)<tiny)d=tiny;c=1+aa/c;if(Math.abs(c)<tiny)c=tiny;d=1/d;const delta=d*c;h*=delta;if(Math.abs(delta-1)<3e-14)return h;}
    throw new Error("统计检验未收敛，请检查数据范围。");
  }
  function beta(x,a,b){if(x<=0)return 0;if(x>=1)return 1;const bt=Math.exp(logGamma(a+b)-logGamma(a)-logGamma(b)+a*Math.log(x)+b*Math.log1p(-x));return Math.max(0,Math.min(1,x<(a+1)/(a+b+2)?bt*betaCF(a,b,x)/a:1-bt*betaCF(b,a,1-x)/b));}
  const tTwoSided=(t,df)=>beta(df/(df+t*t),df/2,.5);
  function c4(n){if(n<=1)return null;const df=n-1;return n>5000?1-1/(4*df)+1/(32*df*df)+5/(128*df**3):Math.exp(.5*Math.log(2/df)+logGamma(n/2)-logGamma(df/2));}
  function normality(values){
    const sorted=values.filter(finite).sort((a,b)=>a-b),s=M.summarize(sorted);if(s.n<8)return {n:s.n,A2:null,adjusted:null,p:null,reason:"至少需要8个有效样本"};
    if(!(s.sd>0))return {n:s.n,A2:null,adjusted:null,p:null,reason:"无法估计非零标准差"};
    let total=0;for(let i=0;i<sorted.length;i++){const lo=(sorted[i]-s.mean)/s.sd,hi=(sorted[sorted.length-1-i]-s.mean)/s.sd;total+=(2*i+1)*(logUpper(-lo)+logUpper(hi));}
    const A2=Math.max(0,-s.n-total/s.n),adjusted=A2*(1+.75/s.n+2.25/(s.n*s.n));let p;
    if(adjusted<.2)p=1-Math.exp(-13.436+101.14*adjusted-223.73*adjusted**2);
    else if(adjusted<.34)p=1-Math.exp(-8.318+42.796*adjusted-59.938*adjusted**2);
    else if(adjusted<.6)p=Math.exp(.9177-4.279*adjusted-1.38*adjusted**2);
    else p=adjusted>13?0:Math.exp(1.2937-5.709*adjusted+.0186*adjusted**2);
    return {n:s.n,A2:safe(A2),adjusted:safe(adjusted),p:finite(p)?Math.max(0,Math.min(1,p)):null,reason:"",ties:s.n-new Set(sorted).size};
  }
  function prepare(rows,key,size=10){
    if(!Number.isInteger(size)||size<1||size>100)throw new Error("子组大小须为1至100的整数；1表示个体值 I-MR。");
    const samples=rows.filter(r=>Object.hasOwn(r.values,key)).sort((a,b)=>a.time-b.time),values=samples.map(r=>r.values[key]),stats=M.summarize(values),byGroup=new Map();
    if(stats.n&&stats.mean===null||stats.n>1&&stats.sd===null)throw new Error("数值范围过大，无法可靠估计波动，请先缩小数值量级。");
    for(const row of samples){const group=row.group??"";if(!byGroup.has(group))byGroup.set(group,[]);byGroup.get(group).push(row);}
    let groups=[],invalidGroups=0,unassigned=0,df=0,ss=0;
    if(size>1)for(const [label,data] of byGroup)for(let i=0;i<data.length;i+=size){const block=data.slice(i,i+size),v=block.map(r=>r.values[key]);
      if(v.some(x=>!finite(x))||v.length<2){invalidGroups++;unassigned+=v.filter(finite).length;continue;}
      const s=M.summarize(v);groups.push({index:groups.length+1,group:label,time:block.at(-1).time,n:s.n,mean:s.mean,sd:s.sd});df+=s.n-1;ss+=(s.n-1)*s.sd*s.sd;
    }
    const ranges=M.movingRanges(samples,key),mr=M.summarize(ranges.map(r=>r.values.range));
    const within=size===1?(mr.n?mr.mean/1.128:null):df>0?Math.sqrt(ss/df)/c4(df+1):null;
    const controlMean=size===1?stats.mean:groups.length?groups.reduce((sum,g)=>sum+g.mean*g.n,0)/groups.reduce((n,g)=>n+g.n,0):null;
    const xChart=size===1?samples.map((r,i)=>({index:i+1,group:r.group,time:r.time,value:r.values[key],excluded:M.excluded(r,key),center:stats.mean,lower:within>0?stats.mean-3*within:null,upper:within>0?stats.mean+3*within:null})):groups.map(g=>({...g,value:g.mean,center:controlMean,lower:within!==null?controlMean-3*within/Math.sqrt(g.n):null,upper:within!==null?controlMean+3*within/Math.sqrt(g.n):null}));
    const sChart=size===1?ranges.map((r,i)=>({index:i+1,group:r.group,time:r.time,value:r.values.range,center:mr.mean,lower:0,upper:mr.mean===null?null:3.267*mr.mean})):groups.map(g=>{const center=within===null?null:within*c4(g.n),spread=within===null?null:within*Math.sqrt(Math.max(0,1-c4(g.n)**2));return {...g,value:g.sd,center,lower:spread===null?null:Math.max(0,center-3*spread),upper:spread===null?null:center+3*spread};});
    const flag=arr=>arr.map(p=>({...p,signal:finite(p.value)&&finite(p.lower)&&finite(p.upper)&&(p.value<p.lower||p.value>p.upper)}));
    return {values:values.filter(finite),stats,within:safe(within),size,groups,invalidGroups,unassigned,df,mrbar:mr.mean,movingRangeCount:mr.n,xChart:flag(xChart),sChart:flag(sChart),normality:normality(values)};
  }
  function evaluate(prepared,low=null,high=null){
    const {lsl,usl}=M.limits(low,high),s=prepared.stats,spec=lsl!==null||usl!==null;
    const estimate=sigma=>{
      if(!spec||s.n<2||!(sigma>0))return {span:null,index:null,probability:null,percent:null,ppm:null,z:null};
      const probability=Math.min(1,(lsl!==null?upper((s.mean-lsl)/sigma):0)+(usl!==null?upper((usl-s.mean)/sigma):0));
      return {span:lsl!==null&&usl!==null?safe((usl-lsl)/(6*sigma)):null,index:safe(Math.min(lsl!==null?(s.mean-lsl)/(3*sigma):Infinity,usl!==null?(usl-s.mean)/(3*sigma):Infinity)),probability,percent:probability*100,ppm:probability*1e6,z:probability>0&&probability<1?-inverseNormal(probability):null};
    };
    const overall=estimate(s.sd),within=estimate(prepared.within),outside=spec?prepared.values.filter(v=>lsl!==null&&v<lsl||usl!==null&&v>usl).length:null,observed=outside!==null&&s.n?outside/s.n:null;
    return {...s,lsl,usl,within:prepared.within,subgroupSize:prepared.size,subgroups:prepared.size===1?s.n:prepared.groups.length,Cp:within.span,Cpk:within.index,Pp:overall.span,Ppk:overall.index,Zoverall:overall.z,Zwithin:within.z,overallPercent:overall.percent,withinPercent:within.percent,estimatedPPM:overall.ppm,withinPPM:within.ppm,outside,observedPercent:observed===null?null:observed*100,observedPPM:observed===null?null:observed*1e6,passRate:observed===null?null:100-observed*100,controlSignals:prepared.xChart.filter(p=>p.signal).length,sSignals:prepared.sChart.filter(p=>p.signal).length};
  }
  function compare(a,b){
    const x=a.stats,y=b.stats;let mean={p:null,statistic:null,df:null,method:"Welch 双侧 t 检验"},variance={p:null,statistic:null,df:null,method:"Levene 中位数检验（双侧）"};
    if(x.n>=2&&y.n>=2){const va=x.sd*x.sd/x.n,vb=y.sd*y.sd/y.n,se2=va+vb;
      if(se2>0&&finite(se2)){const statistic=(y.mean-x.mean)/Math.sqrt(se2),df=se2*se2/(va*va/(x.n-1)+vb*vb/(y.n-1));mean={...mean,p:tTwoSided(statistic,df),statistic,df};}
      const za=a.values.map(v=>Math.abs(v-x.median)),zb=b.values.map(v=>Math.abs(v-y.median)),sa=M.summarize(za),sb=M.summarize(zb),grand=(sa.mean*x.n+sb.mean*y.n)/(x.n+y.n),between=x.n*(sa.mean-grand)**2+y.n*(sb.mean-grand)**2,inside=(x.n-1)*sa.sd**2+(y.n-1)*sb.sd**2,df=x.n+y.n-2;
      if(inside>0&&finite(inside)){const statistic=between/(inside/df);variance={...variance,p:beta(df/(df+statistic),df/2,.5),statistic,df};}
    }
    return {mean,variance};
  }
  function splitSequence(rows,key,cut){
    const ordered=rows.filter(r=>Object.hasOwn(r.values,key)).sort((a,b)=>a.time-b.time),state=[0,1].map(()=>({n:0,mean:0,mrMean:0,rangeCount:0,previous:new Map()})),points=[],ranges=[];
    for(const row of ordered){const phase=row.time<cut?0:1,s=state[phase],value=row.values[key],previous=s.previous.get(row.group);let range=null;
      if(finite(value)){s.n++;s.mean+=(value-s.mean)/s.n;if(previous&&finite(previous.values[key])){range=Math.abs(value-previous.values[key]);s.rangeCount++;s.mrMean+=(range-s.mrMean)/s.rangeCount;}}
      s.previous.set(row.group,row);points.push({...row,phase,value:finite(value)?value:null,excluded:M.excluded(row,key)});ranges.push({...row,phase,value:range,excluded:M.excluded(row,key)||finite(value)&&previous&&M.excluded(previous,key)});
    }
    const stats=state.map(s=>{const within=s.rangeCount?s.mrMean/1.128:null;return {n:s.n,mean:s.n?s.mean:null,mrMean:s.rangeCount?s.mrMean:null,rangeCount:s.rangeCount,within,lower:s.n&&within>0?s.mean-3*within:null,upper:s.n&&within>0?s.mean+3*within:null,mrUpper:s.rangeCount?s.mrMean*3.267:null};});
    return {points,ranges,stats};
  }
  return {logUpper,upper,cdf,inverseNormal,logGamma,beta,c4,normality,prepare,evaluate,compare,splitSequence};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=CapabilityMath;

// Fixed-reference PCA. Population scaling, sample covariance, F/Jackson–Mudholkar limits.
var PCAMath = (() => {
  const C=typeof CapabilityMath!=="undefined"?CapabilityMath:require('./capability-math.js');
  const finite=v=>typeof v==='number'&&Number.isFinite(v),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
  const fail=message=>{throw new Error(message);};
  function eigen(matrix){
    const n=matrix.length,a=matrix.map(r=>r.slice()),v=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
    let converged=false;
    for(let iteration=0;iteration<100*n*n;iteration++){
      let p=0,q=1,largest=0,scale=0;
      for(let i=0;i<n;i++){scale=Math.max(scale,Math.abs(a[i][i]));for(let j=i+1;j<n;j++)if(Math.abs(a[i][j])>largest){largest=Math.abs(a[i][j]);p=i;q=j;}}
      if(largest<=Math.max(1,scale)*1e-14){converged=true;break;}
      const angle=.5*Math.atan2(2*a[p][q],a[q][q]-a[p][p]),c=Math.cos(angle),s=Math.sin(angle),pp=a[p][p],qq=a[q][q],pq=a[p][q];
      for(let i=0;i<n;i++)if(i!==p&&i!==q){const x=a[i][p],y=a[i][q];a[i][p]=a[p][i]=c*x-s*y;a[i][q]=a[q][i]=s*x+c*y;}
      a[p][p]=c*c*pp-2*s*c*pq+s*s*qq;a[q][q]=s*s*pp+2*s*c*pq+c*c*qq;a[p][q]=a[q][p]=0;
      for(let i=0;i<n;i++){const x=v[i][p],y=v[i][q];v[i][p]=c*x-s*y;v[i][q]=s*x+c*y;}
    }
    if(!converged)fail('PCA分解未收敛，请检查变量。');
    const order=Array.from({length:n},(_,i)=>i).sort((i,j)=>a[j][j]-a[i][i]);
    return {values:order.map(i=>Math.max(0,a[i][i])),components:order.map(i=>{const row=v.map(r=>r[i]);let largest=0;for(let j=1;j<n;j++)if(Math.abs(row[j])>Math.abs(row[largest]))largest=j;return row.map(x=>row[largest]<0?-x:x);})};
  }
  function fQuantile(p,d1,d2){let lo=0,hi=1;for(let i=0;i<100;i++){const mid=(lo+hi)/2;if(C.beta(mid,d1/2,d2/2)<p)lo=mid;else hi=mid;}const x=(lo+hi)/2;return d2*x/(d1*(1-x));}
  function limits(eigenvalues,n,N,confidence){
    const t2=n*(N*N-1)/(N*(N-n))*fQuantile(confidence,n,N-n),residual=eigenvalues.slice(n),t1=residual.reduce((s,v)=>s+v,0),t2m=residual.reduce((s,v)=>s+v*v,0),t3=residual.reduce((s,v)=>s+v*v*v,0);
    if(!residual.length||t1<=Math.max(1,eigenvalues[0])*1e-12)return {t2,spe:null};
    const h0=1-2*t1*t3/(3*t2m*t2m),base=C.inverseNormal(confidence)*Math.sqrt(2*t2m*h0*h0)/t1+1+t2m*h0*(h0-1)/(t1*t1);
    const spe=t1*Math.pow(base,1/h0);
    if(!finite(t2)||!finite(spe)||t2<=0||spe<=0)fail('无法计算可靠的PCA控制限，请调整基准数据。');
    return {t2,spe};
  }
  function train(values,{threshold=.95,confidence=.95}={}){
    if(!Array.isArray(values)||values.length<10)fail('基准至少需要10个完整样本。');
    const p=values[0]?.length,N=values.length;
    if(!Number.isInteger(p)||p<2||p>40)fail('请选择2至40个建模变量。');
    if(N<=p)fail('基准有效样本数必须大于变量数量。');
    if(!(threshold>=.5&&threshold<=.9999)||![.95,.99].includes(confidence))fail('PCA参数无效。');
    if(values.some(row=>!Array.isArray(row)||row.length!==p||!row.every(finite)))fail('PCA输入包含无效数值。');
    const center=Array(p).fill(0),ss=Array(p).fill(0);let count=0;
    for(const row of values){count++;for(let j=0;j<p;j++){const d=row[j]-center[j];center[j]+=d/count;ss[j]+=d*(row[j]-center[j]);}}
    const scale=ss.map(s=>Math.sqrt(s/N));if(scale.some(s=>!finite(s)||s<=0))fail('基准中有恒定或无效变量，请取消选择。');
    const mean=Array(p).fill(0),cov=Array.from({length:p},()=>Array(p).fill(0));count=0;
    for(const row of values){const z=row.map((x,j)=>(x-center[j])/scale[j]),d=z.map((x,j)=>x-mean[j]);count++;for(let j=0;j<p;j++)mean[j]+=d[j]/count;for(let j=0;j<p;j++)for(let k=j;k<p;k++)cov[j][k]+=d[j]*(z[k]-mean[k]);}
    for(let j=0;j<p;j++)for(let k=j;k<p;k++){cov[j][k]/=(N-1);cov[k][j]=cov[j][k];}
    const decomposition=eigen(cov),total=decomposition.values.reduce((s,v)=>s+v,0),ratios=decomposition.values.map(v=>v/total);let cumulative=0,n=0;
    for(const r of ratios){cumulative+=r;n++;if(cumulative>=threshold-1e-14)break;}
    if(decomposition.values.slice(0,n).some(v=>v<=total*1e-14))fail('变量之间存在退化关系，无法建立可靠模型。');
    return {version:1,algorithm:'standard-pca-v1',center,scale,mean,components:decomposition.components,eigenvalues:decomposition.values,ratios,n,sampleCount:N,threshold,confidence,limits:limits(decomposition.values,n,N,confidence)};
  }
  function validate(model){
    if(!model||model.version!==1||model.algorithm!=='standard-pca-v1')fail('PCA模型格式无效。');
    const p=model.center?.length,vector=(v,n)=>Array.isArray(v)&&v.length===n&&v.every(finite);
    if(!Number.isInteger(p)||p<2||p>40||!vector(model.center,p)||!vector(model.scale,p)||model.scale.some(v=>v<=0)||!vector(model.mean,p)||!vector(model.eigenvalues,p)||!vector(model.ratios,p)||!Array.isArray(model.components)||model.components.length!==p||!model.components.every(r=>vector(r,p)))fail('PCA模型矩阵无效。');
    if(!Number.isInteger(model.n)||model.n<1||model.n>p||!Number.isSafeInteger(model.sampleCount)||model.sampleCount<=p||model.sampleCount<10||model.eigenvalues.some((v,i)=>v<0||i<model.n&&v<=0||i>0&&v>model.eigenvalues[i-1]+1e-10)||model.ratios.some(v=>v<0||v>1)||Math.abs(model.ratios.reduce((s,v)=>s+v,0)-1)>1e-8||!(model.threshold>=.5&&model.threshold<=.9999)||![.95,.99].includes(model.confidence)||!finite(model.limits?.t2)||model.limits.t2<=0||model.limits.spe!==null&&(!finite(model.limits.spe)||model.limits.spe<=0))fail('PCA模型参数无效。');
    // A restored file must describe a genuine orthonormal basis and matching limits.
    for(let i=0;i<p;i++)for(let j=i;j<p;j++)if(Math.abs(dot(model.components[i],model.components[j])-(i===j?1:0))>1e-7)fail('PCA模型方向矩阵无效。');
    const expected=limits(model.eigenvalues,model.n,model.sampleCount,model.confidence);
    if(Math.abs(model.limits.t2-expected.t2)>Math.max(1,expected.t2)*1e-8||(expected.spe===null?model.limits.spe!==null:!finite(model.limits.spe)||Math.abs(model.limits.spe-expected.spe)>Math.max(1,expected.spe)*1e-8))fail('PCA模型控制限不匹配。');
    return model;
  }
  function project(model,values){
    const z=values.map((v,j)=>(v-model.center[j])/model.scale[j]-model.mean[j]),scores=model.components.map(row=>dot(z,row));
    const t2=scores.slice(0,model.n).reduce((s,v,k)=>s+v*v/model.eigenvalues[k],0),spe=scores.slice(model.n).reduce((s,v)=>s+v*v,0),residual=z.map((x,j)=>x-model.components.slice(0,model.n).reduce((s,row,k)=>s+scores[k]*row[j],0));
    const t2Contribution=z.map((x,j)=>model.components.slice(0,model.n).reduce((s,row,k)=>s+scores[k]/model.eigenvalues[k]*x*row[j],0)),speContribution=residual.map(x=>spe>1e-24?100*x*x/spe:0);
    if(![t2,spe,...t2Contribution,...speContribution].every(finite))fail('分析数值超出计算范围，请检查数据。');
    return {t2,spe,scores,t2Flag:t2>model.limits.t2,speFlag:model.limits.spe!==null&&spe>model.limits.spe,t2Contribution,speContribution};
  }
  function analyze(model,values,{compact=false}={}){
    const totals=[model.center.map(()=>0),model.center.map(()=>0)],counts=[0,0],points=values.map(row=>{const p=project(model,row);for(const [i,flag,field]of [[0,'t2Flag','t2Contribution'],[1,'speFlag','speContribution']])if(p[flag]){counts[i]++;for(let j=0;j<model.center.length;j++)totals[i][j]+=Math.abs(p[field][j]);}return compact?{t2:p.t2,spe:p.spe,t2Flag:p.t2Flag,speFlag:p.speFlag}:p;});
    const pareto=i=>{const average=totals[i].map(v=>v/(counts[i]||1)),sum=average.reduce((s,v)=>s+v,0);let cumulative=0;return average.map((v,j)=>({index:j,value:v,percent:sum?100*v/sum:0})).sort((a,b)=>b.value-a.value).map(v=>{const previous=cumulative;cumulative+=v.percent;return {...v,cumulative,important:sum>0&&previous<80};});};
    return {points,t2Count:counts[0],speCount:counts[1],t2Pareto:pareto(0),spePareto:pareto(1)};
  }
  return {train,validate,project,analyze,eigen,fQuantile};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=PCAMath;

// PCA measurements have their own workspace collection. Analysis adapters below
// expose read-only copies; production/LIMS imports never write this collection.
var PCAData=(()=>{
 const owns=id=>typeof id==='string'&&/^ds_pca_[\w-]{1,100}$/.test(id),finite=Number.isFinite;
 const str=(v,max,label)=>{if(typeof v!=='string'||v.length>max)throw new Error(label+'格式无效。');return v;};
 function selection(value,length){
  if(!Number.isInteger(length)||length<1||length>100000)throw new Error('PCA样本数量无效。');
  const s=value??{from:0,to:length-1,excluded:[]};
  if(!s||!Number.isInteger(s.from)||!Number.isInteger(s.to)||s.from<0||s.to>=length||s.to<s.from||!Array.isArray(s.excluded)||s.excluded.length>length||new Set(s.excluded).size!==s.excluded.length||s.excluded.some(i=>!Number.isInteger(i)||i<0||i>=length))throw new Error('PCA样本筛选无效。');
  return {from:s.from,to:s.to,excluded:[...s.excluded].sort((a,b)=>a-b)};
 }
 function importReport(value,count){
  if(value===undefined)return undefined;
  if(!value||!Number.isInteger(value.sourceRows)||value.sourceRows<1||value.sourceRows>20000||!Array.isArray(value.skippedRows)||value.skippedRows.length+count!==value.sourceRows)throw new Error('PCA导入清理记录无效。');
  const seen=new Set();return {sourceRows:value.sourceRows,skippedRows:value.skippedRows.map(r=>{if(!r||!Number.isInteger(r.row)||r.row<2||r.row>1048576||seen.has(r.row))throw new Error('PCA导入清理行号无效。');seen.add(r.row);return {row:r.row,column:str(r.column,200,'异常变量名称'),value:str(r.value,200,'异常内容')};})};
 }
 function normalize(value){
  if(value===undefined)return {version:1,revision:0,datasets:[]};
  if(!value||value.version!==1||!Number.isSafeInteger(value.revision)||value.revision<0||!Array.isArray(value.datasets)||value.datasets.length>1000)throw new Error('PCA独立数据仓库无效，最多1000个导入批次。');
  const ids=new Set();let total=0;
  const datasets=value.datasets.map(e=>{
   if(!e||!owns(e.id)||ids.has(e.id)||!/^[-\w]{1,40}$/.test(e.unitId)||!Array.isArray(e.columns)||e.columns.length<2||e.columns.length>80||!Array.isArray(e.points)||!e.points.length||e.points.length>20000||!finite(Date.parse(e.createdAt))||!finite(Date.parse(e.updatedAt)))throw new Error('PCA独立数据格式无效，每份需要2至80个变量、1至20000个样本。');ids.add(e.id);total+=e.points.length;
   const keys=new Set(),columns=e.columns.map(c=>{if(!c||!/^\w{1,100}$/.test(c.key)||keys.has(c.key))throw new Error('PCA变量编号重复或无效。');keys.add(c.key);return {key:c.key,label:str(c.label,200,'变量名称'),unit:str(c.unit??'',100,'变量单位')};});
   const seen=new Set(),points=e.points.map(p=>{if(!p||!Number.isSafeInteger(p.time)||Math.abs(p.time)>8640000000000000||typeof p.group!=='string'||p.group.length>100||!p.values||Array.isArray(p.values)||Object.keys(p.values).some(k=>!keys.has(k)))throw new Error('PCA采样记录无效。');const identity=JSON.stringify([p.time,p.group]);if(seen.has(identity))throw new Error('PCA数据存在同一分组、同一时间的重复样本，请先核对。');seen.add(identity);return {unit:e.unitId,time:p.time,group:p.group,values:Object.fromEntries(columns.map(c=>{const v=p.values[c.key]??null;if(v!==null&&!finite(v))throw new Error('PCA变量必须为数值或空白。');return [c.key,v];}))};});
   return {id:e.id,name:str(e.name,120,'数据名称'),filename:str(e.filename,200,'文件名'),sheet:str(e.sheet,100,'工作表'),unitId:e.unitId,unitName:str(e.unitName,120,'装置名称'),columns,points,selection:selection(e.selection,points.length),...(e.importReport===undefined?{}:{importReport:importReport(e.importReport,points.length)}),createdAt:e.createdAt,updatedAt:e.updatedAt,...e.conflictPolicy===undefined?{}:{conflictPolicy:policy(e.conflictPolicy)}};
  });if(total>100000)throw new Error('PCA数据仓库最多10万个原始样本。');
  const unitSelections=(value.unitSelections??[]).map(e=>{if(!e||!/^[-\w]{1,40}$/.test(e.unitId)||!finite(Date.parse(e.updatedAt))||!Array.isArray(e.decisions)||e.decisions.length>100000)throw new Error('PCA装置筛选记录无效。');const seen=new Set();return {unitId:e.unitId,updatedAt:e.updatedAt,decisions:e.decisions.map(r=>{if(!r||!Number.isSafeInteger(r.time)||typeof r.group!=='string'||r.group.length>100||typeof r.included!=='boolean'||seen.has(identity(r)))throw new Error('PCA装置样本筛选无效。');seen.add(identity(r));return {time:r.time,group:r.group,included:r.included};})};});
  const resolutions=(value.resolutions??[]).map(e=>{if(!e||!/^[-\w]{1,40}$/.test(e.unitId)||!finite(Date.parse(e.updatedAt))||!Array.isArray(e.batchIds)||e.batchIds.length>1000||e.batchIds.some(id=>!owns(id)))throw new Error('PCA历史批次处理记录无效。');return {unitId:e.unitId,batchIds:[...new Set(e.batchIds)],policy:policy(e.policy),updatedAt:e.updatedAt};});
  if(new Set(unitSelections.map(e=>e.unitId)).size!==unitSelections.length||new Set(resolutions.map(e=>e.unitId)).size!==resolutions.length)throw new Error('PCA装置配置重复。');
  return {version:1,revision:value.revision,datasets,unitSelections,resolutions};
 }
 const store=state=>state.analytics?.pcaData??{version:1,revision:0,datasets:[]};
 const identity=p=>JSON.stringify([p.time,p.group]),unitId=id=>'ds_pca_unit_'+id,isUnit=id=>typeof id==='string'&&id.startsWith('ds_pca_unit_');
 function policy(value){if(!['new','old'].includes(value))throw new Error('请选择重叠样本使用新数据还是旧数据。');return value;}
 function combined(current,id){
  const batches=current.datasets.filter(e=>e.unitId===id);if(!batches.length)return null;
  const columns=[],columnMap=new Map(),usedKeys=new Set(),rows=new Map(),decisions=new Map((current.unitSelections??[]).find(e=>e.unitId===id)?.decisions.map(r=>[identity(r),r.included])??[]),resolution=(current.resolutions??[]).find(e=>e.unitId===id);let unresolved=0,overlaps=0;
  const history=[];
  for(const batch of batches){
   const occurrences=new Map(),keys=new Map();for(const c of batch.columns){const base=JSON.stringify([c.label.trim(),c.unit.trim()]),occurrence=occurrences.get(base)??0;occurrences.set(base,occurrence+1);const signature=base+':'+occurrence;let target=columnMap.get(signature);if(!target){let key=c.key,index=1;while(usedKeys.has(key))key='c_'+index++;target={...c,key};usedKeys.add(key);columnMap.set(signature,target);columns.push(target);}keys.set(c.key,target.key);}
   const off=new Set(batch.selection.excluded),chosenPolicy=batch.conflictPolicy??(resolution?.batchIds.includes(batch.id)?resolution.policy:null);let repeated=0;
   batch.points.forEach((p,index)=>{const key=identity(p),mapped=Object.fromEntries(batch.columns.map(c=>[keys.get(c.key),p.values[c.key]??null])),previous=rows.get(key),included=index>=batch.selection.from&&index<=batch.selection.to&&!off.has(index);if(previous){const collision=Object.keys(mapped).some(k=>Object.hasOwn(previous.values,k));if(collision){overlaps++;repeated++;if(!chosenPolicy)unresolved++;}previous.values=chosenPolicy==='new'?{...previous.values,...mapped}:{...mapped,...previous.values};if(chosenPolicy==='new'&&!included)previous.included=false;}else rows.set(key,{unit:id,time:p.time,group:p.group,values:mapped,included});});
   history.push({id:batch.id,name:batch.name,filename:batch.filename,sheet:batch.sheet,createdAt:batch.createdAt,count:batch.points.length,overlaps:repeated,conflictPolicy:chosenPolicy,...batch.importReport?{importReport:batch.importReport}:{}});
  }
  if(columns.length>80)throw new Error('同一装置的PCA变量合计超过80个，请核对变量名称和单位。');
  const points=[...rows.values()].sort((a,b)=>a.time-b.time||a.group.localeCompare(b.group)),included=[];points.forEach((p,i)=>{if(decisions.get(identity(p))??p.included)included.push(i);delete p.included;for(const c of columns)if(!Object.hasOwn(p.values,c.key))p.values[c.key]=null;});
  const from=included[0]??0,to=included.at(-1)??points.length-1,yes=new Set(included),excluded=points.flatMap((p,i)=>i>=from&&i<=to&&!yes.has(i)?[i]:[]),first=batches[0],last=batches.at(-1),updates=[...batches.map(e=>e.updatedAt),(current.unitSelections??[]).find(e=>e.unitId===id)?.updatedAt,resolution?.updatedAt].filter(Boolean);
  return {id:unitId(id),name:first.unitName+' · PCA数据',filename:last.filename,sheet:last.sheet,unitId:id,unitName:first.unitName,columns,points,selection:{from,to,excluded},createdAt:first.createdAt,updatedAt:updates.reduce((a,b)=>Date.parse(a)>Date.parse(b)?a:b),batches:history,overlaps,needsReview:unresolved,...batches.length===1&&first.importReport?{importReport:first.importReport}:{}};
 }
 function entries(current){return [...new Set(current.datasets.map(e=>e.unitId))].map(id=>combined(current,id));}
 function find(state,id){return isUnit(id)?combined(store(state),id.slice('ds_pca_unit_'.length)):store(state).datasets.find(e=>e.id===id);}
 function canonical(state,id){if(isUnit(id))return id;const batch=store(state).datasets.find(e=>e.id===id);return batch?unitId(batch.unitId):id;}

 function selected(e,filter=e.selection){const excluded=new Set(filter.excluded);return e.points.filter((p,i)=>i>=filter.from&&i<=filter.to&&!excluded.has(i));}
 function meta(e){const rows=selected(e),times=rows.map(p=>p.time);return {id:e.id,name:'PCA独立 · '+(e.batches?e.unitName:e.name),filename:e.filename,sheet:e.sheet,origin:'pca',role:'ledger',scope:'pca',status:'ready',unitIds:[e.unitId],groups:[...new Set(rows.map(p=>p.group))],count:rows.length,expectedCount:rows.length,start:times.length?Math.min(...times):e.points[0].time,end:times.length?Math.max(...times):e.points.at(-1).time,createdAt:e.createdAt,updatedAt:e.updatedAt,columns:e.columns.map((c,i)=>({...c,index:i+1,header:c.label+(c.unit?' ('+c.unit+')':''),source:'production',module:'custom:PCA独立数据',kind:'reading',aggregation:'mean',enabled:true,recognized:true,scale:1,limit:null,showTotal:false}))};}
 function migrateExclusions(current,points){
  if(!points.some(p=>owns(p.sourceId)&&!isUnit(p.sourceId)))return points;
  const cache=new Map(),mapped=points.map(p=>{if(!owns(p.sourceId)||isUnit(p.sourceId))return p;const batch=current.datasets.find(e=>e.id===p.sourceId),column=batch?.columns.find(c=>c.key===p.key);if(!batch||!column||p.unit!==batch.unitId)return p;if(!cache.has(batch.unitId))cache.set(batch.unitId,combined(current,batch.unitId));const occurrence=batch.columns.slice(0,batch.columns.indexOf(column)).filter(c=>c.label.trim()===column.label.trim()&&c.unit.trim()===column.unit.trim()).length,target=cache.get(batch.unitId).columns.filter(c=>c.label.trim()===column.label.trim()&&c.unit.trim()===column.unit.trim())[occurrence];return target?{...p,sourceId:unitId(batch.unitId),key:target.key}:p;});
  return [...new Map(mapped.map(p=>[AnalysisPointMath.identity(p),p])).values()];
 }
 function series(state,id,{raw=false}={}){
  const source=find(state,id);if(!source)throw new Error('PCA独立数据已不存在，请重新选择。');let e=source.batches?source:combined(store(state),source.unitId);
  if(e.needsReview)throw new Error('该装置历史批次存在重叠，请先到PCA独立数据中选择使用新数据还是旧数据。');if(!raw)e={...e,points:AnalysisPointMath.apply(e.id,e.points,migrateExclusions(store(state),state.analytics?.excludedPoints??[]))};
  // Historical saved charts keep their variable keys while reading the unit's
  // complete timeline. Model coefficients and original import batches stay fixed.
  if(!isUnit(id)){const targets=[],used=new Set(),occurrences=new Map();for(const c of source.columns){const signature=JSON.stringify([c.label.trim(),c.unit.trim()]),index=occurrences.get(signature)??0;occurrences.set(signature,index+1);const actual=e.columns.filter(v=>v.label.trim()===c.label.trim()&&v.unit.trim()===c.unit.trim())[index];if(actual){targets.push({column:c,actual:actual.key});used.add(c.key);}}for(const c of e.columns){if(targets.some(v=>v.actual===c.key))continue;let key=c.key,n=1;while(used.has(key))key='c_'+n++;used.add(key);targets.push({column:{...c,key},actual:c.key});}e={...e,id,columns:targets.map(v=>v.column),points:e.points.map(p=>({...p,values:Object.fromEntries(targets.map(v=>[v.column.key,p.values[v.actual]])),...p.excludedValues?{excludedValues:Object.fromEntries(targets.filter(v=>Object.hasOwn(p.excludedValues,v.actual)).map(v=>[v.column.key,p.excludedValues[v.actual]]))}:{}}))};}
  return {dataset:meta(e),points:structuredClone(raw?e.points:selected(e))};
 }
 function units(items=[],state=$r().state){const result=items.map(u=>({...u}));for(const e of store(state).datasets){const index=result.findIndex(u=>u.id===e.unitId);if(index<0)result.push({id:e.unitId,name:e.unitName,archived:false});else if(result[index].archived)result[index]={...result[index],archived:false};}return result;}
 const analysisPage=page=>['pca','timeseries','capability','plotting','charts','analysis','comparison'].includes(page);
 function workspace(value,page){return analysisPage(page)?{...value,units:units(value.units),datasets:[...value.datasets,...entries(store($r().state)).map(meta)]}:value;}
 function list(value){return analysisPage(Surface.currentPage())?[...value,...entries(store($r().state)).map(meta)]:value;}
 function sources(state){return entries(store(state)).map(e=>{const view=meta(e);return {id:e.id,name:'PCA独立 · '+e.unitName,unitId:e.unitId,unitName:e.unitName,columns:e.columns,groups:view.groups,start:view.start,end:view.end,updatedAt:e.updatedAt,origin:'pca'};});}
 function number(value){if(value===null||value===undefined||String(value).trim()==='')return null;const text=String(value).trim().replace(/,/g,'');if(['—','--','NA','N/A'].includes(text.toUpperCase()))return null;const n=Number(text.endsWith('%')?text.slice(0,-1):text);if(!finite(n))throw new Error('存在非数值内容：“'+String(value).slice(0,40)+'”。请选择数值变量列。');return n;}
 function timestamp(value){
  if(typeof value==='number'&&value>=1&&value<=80000)return Date.UTC(1899,11,30)+Math.round(value*86400000)-28800000;
  if(typeof value==='number'&&value>=1e11&&Number.isSafeInteger(value))return value;
  const result=St(value),part=String(value).match(/:\d{2}\.(\d+)(?!.*[Zz+-]\d{2})$/);return result+(part?Math.round(Number('0.'+part[1])*1000):0);
 }
 function paste(text){
  // Excel clipboard uses tabs; CSV uses commas. Detect the delimiter outside
  // quoted cells in the first record, retaining quoted newlines and commas.
  let quoted=false,delimiter=',';for(let i=0;i<text.length;i++){if(text[i]==='"'){if(quoted&&text[i+1]==='"')i++;else quoted=!quoted;}else if(!quoted){if(text[i]==='\t'){delimiter='\t';break;}if(text[i]==='\r'||text[i]==='\n')break;}}
  if(delimiter===',')return h3(text);
  const rows=[],row=[];let cell='';quoted=false;
  for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){cell+='"';i++;}else if(quoted||cell==='')quoted=!quoted;else cell+=c;}else if(c==='\t'&&!quoted){row.push(cell);cell='';}else if((c==='\r'||c==='\n')&&!quoted){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);if(row.some(v=>v.trim()))rows.push([...row]);row.length=0;cell='';}else cell+=c;}
  if(quoted)throw new Error('粘贴内容的引号未闭合。');row.push(cell);if(row.some(v=>v.trim()))rows.push(row);if(rows[0]?.[0])rows[0][0]=rows[0][0].replace(/^\uFEFF/,'');return rows;
 }
 function parse(rows,config){
  if(Number(config.timeColumn)>=0&&Number(config.timeColumn)===Number(config.groupColumn))throw new Error('时间列与分组列不能相同。');
  const header=rows[config.headerRow??0];if(!Array.isArray(header))throw new Error('请选择表头行。');const indices=config.columns;if(!Array.isArray(indices)||indices.length<2||indices.length>80||new Set(indices).size!==indices.length)throw new Error('请选择2至80个数值变量。');
  const columns=indices.map((index,i)=>{const title=String(header[index]??'').trim();if(!title)throw new Error('选中的变量列缺少表头。');const match=title.match(/^(.*?)\s*[（(]([^()（）]*)[）)]\s*$/);return {key:'c_'+(i+1),label:(match?.[1]??title).trim(),unit:match?.[2]?.trim()??''};});
  const start=Number(config.timeColumn)<0?AnalysisMath.time(config.start):null,interval=Number(config.interval);if(Number(config.timeColumn)<0&&(start===null||!finite(interval)||interval<=0))throw new Error('没有时间列时，请填写真实采样开始时间和采样间隔（秒）。');
  const data=rows.slice((config.headerRow??0)+1).map((row,index)=>({row,index})).filter(({row})=>Array.isArray(row)&&row.some(v=>v!==null&&v!==undefined&&String(v).trim()!==''));if(!data.length||data.length>20000)throw new Error('需要1至20000行样本。');
  const points=[],skippedRows=[];
  for(const {row,index}of data){
   const rowNumber=index+(config.headerRow??0)+2,values={};let invalid=null;
   for(let j=0;j<columns.length;j++){try{values[columns[j].key]=number(row[indices[j]]);}catch{invalid={row:rowNumber,column:columns[j].label,value:String(row[indices[j]]).slice(0,200)};break;}}
   // Textual tags, Excel errors and other nonnumeric cells exclude the whole
   // sample. Preserve time spacing; never turn a bad reading into a zero.
   if(invalid){skippedRows.push(invalid);continue;}
   let time;try{time=Number(config.timeColumn)<0?start+Math.round(index*interval*1000):timestamp(row[Number(config.timeColumn)]);}catch{throw new Error('第'+rowNumber+'行时间无法识别。');}
   points.push({time,group:Number(config.groupColumn)>=0?String(row[Number(config.groupColumn)]??''):config.group??'',values});
  }
  if(!points.length)throw new Error('已剔除全部'+skippedRows.length+'行非数值样本，没有可导入的数据。请核对表头和所选变量列。');
  return {columns,points,selection:selection(undefined,points.length),importReport:{sourceRows:data.length,skippedRows}};
 }
 function response(current){return {version:1,revision:current.revision,datasets:entries(current)};}
 function nextTime(current,id){const previous=combined(current,id);return new Date(Math.max(Date.now(),previous?Date.parse(previous.updatedAt)+1:0)).toISOString();}
 async function request(req){
  const state=$r().state,current=normalize(state.analytics?.pcaData),params=new URL(req.url).searchParams;
  if(req.method==='GET'){
   if(params.has('id')){const local={...state,analytics:{...state.analytics,pcaData:current}},e=find(local,canonical(local,params.get('id')));if(!e)throw new Error('PCA独立数据已不存在。');return Response.json({dataset:e,revision:current.revision});}
   return Response.json({...response(current),datasets:entries(current).map(e=>({...e,points:undefined,count:e.points.length,selectedCount:selected(e).length}))});
  }
  if(req.method!=='PUT')throw new Error('PCA数据操作无效。');const input=await req.text();if(input.length>64*1024*1024)throw new Error('PCA导入内容过大，请减少变量或样本。');const body=JSON.parse(input);if(body.expectedRevision!==current.revision)throw new Error('PCA数据已更新，请刷新后重试。');
  let next={...current,revision:current.revision+1},importedUnit=null,deletedIds=null;
  if(['preview','import'].includes(body.action)){
   const unit=state.settings.units.find(u=>u.id===body.dataset?.unitId)||units([],state).find(u=>u.id===body.dataset?.unitId);if(!unit)throw new Error('请选择装置。');const now=nextTime(current,unit.id),incoming=normalize({version:1,revision:0,datasets:[{...body.dataset,id:'ds_pca_'+crypto.randomUUID(),unitName:unit.name,createdAt:now,updatedAt:now}]}).datasets[0],existing=combined(current,unit.id);
   if(existing?.needsReview)throw new Error('请先处理该装置已有批次的重叠样本。');
   const oldTimes=new Set(existing?.points.map(identity)??[]),overlaps=incoming.points.filter(p=>oldTimes.has(identity(p))).length;
   // Preview is read-only. No duplicate is resolved until the user chooses.
   const proposed=normalize({...current,datasets:[...current.datasets,incoming]}),merged=combined(proposed,unit.id),preview={unitId:unit.id,existingCount:existing?.points.length??0,incomingCount:incoming.points.length,overlaps,added:incoming.points.length-overlaps,total:merged.points.length,columns:merged.columns};
   if(body.action==='preview')return Response.json({revision:current.revision,preview});
   if(overlaps)incoming.conflictPolicy=policy(body.conflictPolicy);else if(body.conflictPolicy!==undefined)incoming.conflictPolicy=policy(body.conflictPolicy);
   next={...next,datasets:[...current.datasets,incoming]};
   if(incoming.conflictPolicy==='new'){const prior=(current.unitSelections??[]).find(e=>e.unitId===unit.id);if(prior){const decisions=new Map(prior.decisions.map(r=>[identity(r),r])),yes=new Set(selected(incoming).map(identity));for(const p of incoming.points)if(!yes.has(identity(p)))decisions.set(identity(p),{time:p.time,group:p.group,included:false});next.unitSelections=[...(current.unitSelections??[]).filter(e=>e.unitId!==unit.id),{unitId:unit.id,updatedAt:now,decisions:[...decisions.values()]}];}}
   importedUnit=unit.id;
  }else if(body.action==='select'){
   const e=combined(current,body.id?.slice('ds_pca_unit_'.length));if(!e||!isUnit(body.id))throw new Error('请在PCA模块选择装置数据。');if(e.needsReview)throw new Error('请先处理重叠样本。');const filter=selection(body.selection,e.points.length),yes=new Set(selected(e,filter).map(identity)),value={unitId:e.unitId,updatedAt:nextTime(current,e.unitId),decisions:e.points.map(p=>({time:p.time,group:p.group,included:yes.has(identity(p))}))};next.unitSelections=[...(current.unitSelections??[]).filter(v=>v.unitId!==e.unitId),value];
  }else if(body.action==='resolve'){
   const e=combined(current,body.unitId);if(!e)throw new Error('PCA装置数据不存在。');const value={unitId:e.unitId,batchIds:current.datasets.filter(b=>b.unitId===e.unitId).map(b=>b.id),policy:policy(body.conflictPolicy),updatedAt:nextTime(current,e.unitId)};next.resolutions=[...(current.resolutions??[]).filter(v=>v.unitId!==e.unitId),value];
  }else if(body.action==='delete'){
   if(!isUnit(body.id))throw new Error('请在PCA模块选择要删除的装置数据。');const id=body.id.slice('ds_pca_unit_'.length);if(!current.datasets.some(e=>e.unitId===id))throw new Error('PCA独立数据已不存在。');deletedIds=new Set([body.id,...current.datasets.filter(e=>e.unitId===id).map(e=>e.id)]);next.datasets=current.datasets.filter(e=>e.unitId!==id);next.unitSelections=(current.unitSelections??[]).filter(e=>e.unitId!==id);next.resolutions=(current.resolutions??[]).filter(e=>e.unitId!==id);
  }else throw new Error('PCA数据操作无效。');
  next=normalize(next);const analytics=DataAnalysis.normalize(state.analytics);qt().analytics={...analytics,pcaData:next,...deletedIds?{excludedPoints:analytics.excludedPoints.filter(p=>!deletedIds.has(p.sourceId)),exclusionRevision:analytics.exclusionRevision+1}:{}};return Response.json({...response(next),...importedUnit?{imported:combined(next,importedUnit)}:{}});
 }
 async function api(params={},body){const r=await T0('/api/pca-data'+(body?'':'?'+new URLSearchParams(params)),{method:body?'PUT':'GET',headers:body?{'Content-Type':'application/json'}:undefined,body:body?JSON.stringify(body):undefined}),data=await r.json();if(!r.ok)throw new Error(data.error);return data;}
 return {owns,normalize,selection,selected,store,find,canonical,migrateExclusions,meta,series,units,workspace,list,sources,paste,parse,request,api,analysisPage};
})();

// Account-local PCA baselines; measurements remain immutable, models travel in workspace files.
var PCAWorkspace = (() => {
  const R=Se(),h=R.createElement,M=PCAMath;
  const text=(v,max)=>{if(typeof v!=='string'||v.length>max)throw new Error('PCA设置格式无效。');return v;};
  function normalize(value){
    if(value===undefined)return {version:1,revision:0,models:[]};
    if(!value||value.version!==1||!Number.isSafeInteger(value.revision)||value.revision<0||!Array.isArray(value.models)||value.models.length>30)throw new Error('PCA模型列表无效，最多保存30个模型。');
    const ids=new Set();return {version:1,revision:value.revision,models:value.models.map(m=>{
      if(!m||!/^pca_[\w-]{1,80}$/.test(m.id)||ids.has(m.id)||!/^[-\w]{1,40}$/.test(m.unitId)||!Array.isArray(m.columns)||m.columns.length<2||m.columns.length>40||!Number.isFinite(Date.parse(m.createdAt)))throw new Error('PCA模型记录无效。');
      ids.add(m.id);const keys=new Set(),columns=m.columns.map(c=>{if(!c||!/^\w{1,100}$/.test(c.key)||keys.has(c.key))throw new Error('PCA变量顺序无效。');keys.add(c.key);return {key:c.key,label:text(c.label,200),unit:text(c.unit??'',100)};});
      const model=M.validate(m.model);if(model.center.length!==columns.length)throw new Error('PCA模型变量数量不匹配。');
      return {...(m.trainingSelection===undefined?{}:{sourceSampleCount:m.sourceSampleCount,trainingSelection:PCAData.selection(m.trainingSelection,m.sourceSampleCount),sourceUpdatedAt:text(m.sourceUpdatedAt,40)}),id:m.id,name:text(m.name,100),unitId:m.unitId,sourceId:text(m.sourceId,200),unitName:text(m.unitName,120),sourceName:text(m.sourceName,200),group:text(m.group,100),...m.allGroups===true?{allGroups:true}:{},from:text(m.from,23),to:text(m.to,23),createdAt:m.createdAt,columns,model,excludedCount:Number.isSafeInteger(m.excludedCount)&&m.excludedCount>=0?m.excludedCount:0,droppedCount:Number.isSafeInteger(m.droppedCount)&&m.droppedCount>=0?m.droppedCount:0};
    })};
  }
  function catalog(state){
    const sources=PCAData.sources(state),units=PCAData.units(state.settings.units,state).filter(u=>!u.archived);
    return {units:units.map(u=>({id:u.id,name:u.name})),sources};
  }
  function data(state,choice,columns){
    const source=catalog(state).sources.find(s=>s.id===choice.sourceId&&s.unitId===choice.unitId);if(!source)throw new Error('请选择当前装置的数据来源。');
    const group=text(choice.group??'',100);if(!choice.allGroups&&!source.groups.includes(group))throw new Error('请选择数据分组。');
    const range={from:text(choice.from??'',23),to:text(choice.to??'',23)},start=AnalysisMath.time(range.from),end=AnalysisMath.time(range.to);if(start===null||end===null||start>end)throw new Error('请填写有效的起止时间。');
    const input=DataAnalysis.series(state,source.id).points;
    const rows=input.filter(r=>columns.some(c=>Object.hasOwn(r.values,c.key))&&r.unit===source.unitId&&(choice.allGroups===true||choice.allGroups==='1'||r.group===group)&&r.time>=start&&r.time<end+(choice.exact==='1'?1:60000)).sort((a,b)=>a.time-b.time);
    if(rows.length>100000)throw new Error('PCA时段超过10万个样本，请缩短时间范围。');
    const selected=AnalysisPointMath.apply(source.id,rows,state.analytics?.excludedPoints??[]),complete=selected.filter(r=>columns.every(c=>AnalysisMath.finite(r.values[c.key])));
    return {source,rows:complete,total:rows.length,droppedCount:rows.length-complete.length};
  }
  function match(columns,source){
    return columns.map(c=>{
      const same=source.columns.find(v=>v.key===c.key&&v.label===c.label&&v.unit===c.unit),matches=source.columns.filter(v=>v.label===c.label&&v.unit===c.unit);
      if(same)return same;if(matches.length===1)return matches[0];throw new Error('分析数据缺少模型变量或单位不一致：'+c.label);
    });
  }
  async function request(req){
    const state=$r().state,saved=normalize(state.analytics?.pca),params=new URL(req.url).searchParams,cat=catalog(state);
    if(req.method==='GET'){
      if(!params.get('modelId'))return Response.json({...cat,...saved});
      const baseline=saved.models.find(m=>m.id===params.get('modelId'));if(!baseline)throw new Error('基准模型已不存在。');
      const choice=Object.fromEntries(params);choice.sourceId=PCAData.canonical(state,choice.sourceId);if(choice.unitId!==baseline.unitId)throw new Error('分析装置必须与基准模型一致。');
      const source=cat.sources.find(s=>s.id===choice.sourceId&&s.unitId===choice.unitId);if(!source)throw new Error('请选择分析数据来源。');
      const columns=match(baseline.columns,source),selected=data(state,choice,columns),sampleRow=params.has('at')?selected.rows.find(r=>r.time===Number(params.get('at'))&&(!params.has('atGroup')||r.group===params.get('atGroup'))):selected.rows.at(-1),sample=sampleRow?{...M.project(baseline.model,columns.map(c=>sampleRow.values[c.key])),time:sampleRow.time,group:sampleRow.group}:null;
      if(params.get('detail')==='1'){if(!sample)throw new Error('所选采样已变化，请刷新分析。');return Response.json({sample});}
      const result=M.analyze(baseline.model,selected.rows.map(r=>columns.map(c=>r.values[c.key])),{compact:true});
      return Response.json({modelId:baseline.id,total:selected.total,droppedCount:selected.droppedCount,columns:baseline.columns,...result,sample,points:result.points.map((p,i)=>({...p,time:selected.rows[i].time,group:selected.rows[i].group}))});
    }
    if(req.method!=='PUT')throw new Error('PCA操作无效。');
    const body=await Ha(req);if(body.expectedRevision!==saved.revision)throw new Error('PCA模型已被其他操作更新，请刷新后重试。');
    let models=[...saved.models];
    if(body.action==='delete'){
      if(!models.some(m=>m.id===body.id))throw new Error('基准模型已不存在。');models=models.filter(m=>m.id!==body.id);
    }else if(body.action==='train'){
      if(models.length>=30)throw new Error('最多保存30个模型，请先删除不再使用的模型。');
      const c=body.config,source=cat.sources.find(s=>s.id===c?.sourceId&&s.unitId===c.unitId);if(!source)throw new Error('请选择建模数据来源。');
      if(!Array.isArray(c.keys)||c.keys.length<2||c.keys.length>40||new Set(c.keys).size!==c.keys.length||c.keys.some(k=>!source.columns.some(v=>v.key===k)))throw new Error('请选择2至40个建模变量。');
      if(c.sourceUpdatedAt!==undefined&&c.sourceUpdatedAt!==source.updatedAt)throw new Error('PCA数据或筛选已变化，请重新核对样本后建模。');
      const columns=c.keys.map(k=>source.columns.find(v=>v.key===k)),selected=data(state,c,columns),name=text(c.name??'',100).trim();if(!name)throw new Error('请填写基准模型名称。');
      if(!Array.isArray(c.exclusions)||c.exclusions.length>20)throw new Error('排除区段设置无效。');
      const exclusions=c.exclusions.map(r=>{const a=AnalysisMath.time(r.from),b=AnalysisMath.time(r.to);if(a===null||b===null||a>b)throw new Error('请完整填写排除区段的起止时间。');return [a,b+60000];});
      const training=selected.rows.filter(r=>!exclusions.some(([a,b])=>r.time>=a&&r.time<b)),model=M.train(training.map(r=>columns.map(c=>r.values[c.key])),{threshold:Number(c.threshold),confidence:Number(c.confidence)});
      const sourceEntry=PCAData.find(state,c.sourceId);const baseline={sourceSampleCount:sourceEntry.points.length,trainingSelection:sourceEntry.selection,sourceUpdatedAt:sourceEntry.updatedAt,id:'pca_'+crypto.randomUUID(),name,unitId:c.unitId,unitName:cat.units.find(u=>u.id===c.unitId).name,sourceId:c.sourceId,sourceName:source.name,group:c.group,...c.allGroups===true?{allGroups:true}:{},from:c.from,to:c.to,columns,model,excludedCount:selected.rows.length-training.length,droppedCount:selected.droppedCount,createdAt:new Date().toISOString()};models.push(baseline);
    }else throw new Error('PCA操作无效。');
    const next=normalize({...saved,revision:saved.revision+1,models});qt().analytics={...DataAnalysis.normalize(state.analytics),pca:next};return Response.json({...cat,...next});
  }
  async function api(params={},body){const response=await T0('/api/pca'+(body?'':'?'+new URLSearchParams(params)),{method:body?'PUT':'GET',headers:body?{'Content-Type':'application/json'}:undefined,body:body?JSON.stringify(body):undefined}),value=await response.json();if(!response.ok)throw new Error(value.error);return value;}
  return {normalize,request,api,match};
})();

// Interactive PCA views. Thinning affects rendering only; picking uses full samples.
var PCACharts = (() => {
  const R=Se(),h=R.createElement,P=AnalysisPlots,F=P.format,date=time=>AnalysisMath.exactLocal(time).replace('T',' ');
  const t=(x,y,value,props={})=>h('text',{x,y,fill:'#000',fontSize:12,...props},Surface.t(String(value)));
  function Card({title,children}){const ref=R.useRef(null),[error,setError]=R.useState('');return h('section',{className:'panel pca-chart',ref},h('div',{className:'analysis-figure-head'},h('h3',null,title),h('div',{className:'button-row'},...[false,true].map(png=>h('button',{key:String(png),className:'button small-button',onClick:()=>P.saveSvg(ref.current?.querySelector('svg[role="img"]'),title,png).catch(e=>setError(e.message))},png?'导出 PNG':'导出 SVG')))),error&&h('p',{role:'alert',className:'error-banner'},error),children);}
  function sampled(points,fields){const size=Math.max(1,Math.ceil(points.length/450)),keep=new Set();for(let i=0;i<points.length;i+=size){keep.add(i);keep.add(Math.min(points.length-1,i+size-1));for(const field of fields){let lo=i,hi=i;for(let j=i+1;j<Math.min(points.length,i+size);j++){if(points[j][field]<points[lo][field])lo=j;if(points[j][field]>points[hi][field])hi=j;}keep.add(lo);keep.add(hi);}}return [...keep].sort((a,b)=>a-b);}
  function Timeline({points,fields,selected,onPick,onZoom,title,reference}){
    const [hover,setHover]=R.useState(null),[box,setBox]=R.useState(null),drag=R.useRef(null);
    if(!points.length)return h('p',{className:'analysis-empty'},'所选时段没有完整样本。');
    const W=1000,H=350,L=90,E=970,T=38,B=276,start=points[0].time,end=points.at(-1).time,span=end-start||600000;
    let high=reference??0;for(const p of points)for(const f of fields)high=Math.max(high,p[f.key]);high=high*1.12||1;
    const x=time=>L+(time-start)/span*(E-L),y=value=>B-value/high*(B-T),nearest=px=>{const time=start+(px-L)/(E-L)*span;let a=0,b=points.length-1;while(a<b){const mid=Math.floor((a+b)/2);if(points[mid].time<time)a=mid+1;else b=mid;}return a>0&&Math.abs(points[a-1].time-time)<Math.abs(points[a].time-time)?a-1:a;};
    const locate=event=>{const svg=event.currentTarget,p=svg.createSVGPoint();p.x=event.clientX;p.y=event.clientY;const matrix=svg.getScreenCTM();return matrix?Math.max(L,Math.min(E,p.matrixTransform(matrix.inverse()).x)):L;};
    const ids=sampled(points,fields.map(f=>f.key)),active=hover??(Number.isInteger(selected)&&selected<points.length?selected:null),current=active===null?null:points[active];
    return h('svg',{viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':title,className:'pca-svg',onPointerMove:e=>{const px=locate(e);setHover(nearest(px));if(drag.current!==null)setBox([drag.current,px]);},onPointerLeave:()=>{if(drag.current===null)setHover(null);},onPointerDown:e=>{if(e.button!==0)return;drag.current=locate(e);e.currentTarget.setPointerCapture(e.pointerId);},onPointerUp:e=>{const from=drag.current,to=locate(e);drag.current=null;setBox(null);if(from!==null&&Math.abs(from-to)>8&&onZoom){const a=nearest(Math.min(from,to)),b=nearest(Math.max(from,to));if(a<b)onZoom(points[a].time,points[b].time);}else onPick?.(nearest(to));},onPointerCancel:()=>{drag.current=null;setBox(null);},style:{touchAction:'pan-y'}},
      h('rect',{width:W,height:H,fill:'white'}),...Array.from({length:5},(_,i)=>{const v=high*i/4;return h('g',{key:'y'+i},h('line',{x1:L,x2:E,y1:y(v),y2:y(v),stroke:'#e0e7ed',strokeDasharray:'4 5'}),t(L-12,y(v)+4,F(v),{textAnchor:'end'}));}),
      ...Array.from({length:5},(_,i)=>{const time=start+span*i/4;return t(x(time),B+25,date(time).slice(5),{key:'x'+i,textAnchor:i===0?'start':i===4?'end':'middle',fontSize:11});}),
      reference!==null&&h('g',null,h('line',{x1:L,x2:E,y1:y(reference),y2:y(reference),stroke:'#d94b5b',strokeDasharray:'6 4'}),t(E-2,Math.max(T+12,y(reference)-7),'UCL '+F(reference),{textAnchor:'end'})),
      ...fields.map(f=>h('g',{key:f.key},h('path',{d:ids.map((id,i)=>(i?'L':'M')+x(points[id].time)+' '+y(points[id][f.key])).join(' '),stroke:f.color,strokeWidth:1.8,fill:'none'}),...ids.filter(id=>f.flag&&points[id][f.flag]).map(id=>h('circle',{key:id,cx:x(points[id].time),cy:y(points[id][f.key]),r:3,fill:'#d94b5b'})))),
      box&&h('rect',{'data-pca-selection':true,x:Math.min(...box),y:T,width:Math.abs(box[1]-box[0]),height:B-T,fill:'#2878d7',fillOpacity:.12,stroke:'#2878d7'}),
      current&&h('g',{'data-live-overlay':true},h('line',{x1:x(current.time),x2:x(current.time),y1:T,y2:B,stroke:'#4b5563',strokeDasharray:'4 4'}),...fields.map(f=>h('circle',{key:f.key,cx:x(current.time),cy:y(current[f.key]),r:4,fill:f.color})),h('rect',{x:Math.max(L,Math.min(E-360,x(current.time)-180)),y:T+4,width:360,height:24,rx:5,fill:'white',stroke:'#d6dfe8'}),t(Math.max(L,Math.min(E-360,x(current.time)-180))+9,T+20,date(current.time)+' · '+fields.map(f=>f.label+' '+F(current[f.key])).join(' / '),{fontSize:11})),
      ...fields.map((f,i)=>h('g',{key:'legend'+i},h('line',{x1:L+i*220,x2:L+20+i*220,y1:H-25,y2:H-25,stroke:f.color,strokeWidth:3}),t(L+28+i*220,H-21,f.label))));
  }
  function Variance({baseline}){
    const m=baseline.model;let total=0;const cumulative=m.ratios.map(r=>total+=r),W=850,H=300,L=60,E=820,T=40,B=240,width=(E-L)/m.ratios.length,x=i=>L+(i+.5)*width,y=v=>B-v*(B-T);total=0;
    return h(Card,{title:baseline.unitName+' · '+Surface.t('主成分解释方差')},h('svg',{className:'pca-svg',role:'img','aria-label':'主成分解释方差',viewBox:`0 0 ${W} ${H}`},h('rect',{width:W,height:H,fill:'white'}),...[0,.5,1].map(v=>h('g',{key:v},h('line',{x1:L,x2:E,y1:y(v),y2:y(v),stroke:'#e1e7ee',strokeDasharray:'4 5'}),t(L-9,y(v)+4,(v*100)+'%',{textAnchor:'end'}))),h('line',{x1:L,x2:E,y1:y(m.threshold),y2:y(m.threshold),stroke:'#d94b5b',strokeDasharray:'5 4'}),...m.ratios.map((r,i)=>h('g',{key:i},h('rect',{x:L+i*width+width*.16,y:y(r),width:width*.68,height:B-y(r),fill:i<m.n?'#078a9b':'#a6b6c6'},h('title',null,'PC'+(i+1)+' '+F(r*100)+'%')),i%Math.max(1,Math.ceil(m.ratios.length/15))===0&&t(x(i),B+23,'PC'+(i+1),{textAnchor:'middle',fontSize:11}))),h('path',{d:cumulative.map((r,i)=>(i?'L':'M')+x(i)+' '+y(r)).join(' '),stroke:'#b57618',strokeWidth:2,fill:'none'})),h('div',{className:'pca-table-wrap'},h('table',{className:'pca-table'},h('thead',null,h('tr',null,...['主成分','特征值','方差贡献率','累计贡献率','保留'].map(s=>h('th',{key:s},s)))),h('tbody',null,...m.ratios.map((r,i)=>{total+=r;return h('tr',{key:i},h('td',null,'PC'+(i+1)),h('td',null,F(m.eigenvalues[i])),h('td',null,F(r*100)+'%'),h('td',null,F(total*100)+'%'),h('td',null,i<m.n?'✓':'—'));})))));
  }
  function Loadings({baseline}){return h('section',{className:'panel pca-chart'},h('details',null,h('summary',null,'载荷矩阵'),h('div',{className:'pca-table-wrap'},h('table',{className:'pca-table'},h('thead',null,h('tr',null,h('th',null,'变量'),...baseline.model.components.slice(0,baseline.model.n).map((_,i)=>h('th',{key:i},'PC'+(i+1))))),h('tbody',null,...baseline.columns.map((c,j)=>h('tr',{key:c.key},h('th',{'data-no-localize':true},c.label),...baseline.model.components.slice(0,baseline.model.n).map((r,i)=>h('td',{key:i},F(r[j]))))))))));}
  function Bars({columns,values,pareto=false,title}){
    const rows=pareto?values:values.map((value,index)=>({index,value})),W=850,H=Math.max(240,rows.length*44+90),L=265,E=665,T=50,largest=pareto?100:Math.max(1e-30,...rows.map(v=>Math.abs(v.value))),hasNegative=rows.some(v=>v.value<0)&&!pareto,zero=hasNegative?(L+E)/2:L,width=(E-L)/(hasNegative?2:1),x=v=>zero+v/largest*width;
    const short=label=>{let size=0,out='';for(const char of label){size+=/[\u3400-\u9fff]/.test(char)?20:11;if(size>235)return out+'…';out+=char;}return out;};
    return h('svg',{viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':title,className:'pca-svg'},h('rect',{width:W,height:H,fill:'white'}),h('line',{x1:zero,x2:zero,y1:T-10,y2:H-30,stroke:'#cbd5df'}),
      pareto&&h('g',null,...[0,50,80,100].map(v=>t(x(v),25,v+'%',{key:v,textAnchor:'middle',fontSize:17})),h('line',{x1:x(80),x2:x(80),y1:T-10,y2:H-30,stroke:'#d5a457',strokeDasharray:'5 4'})),
      ...rows.map((r,i)=>{const value=pareto?r.percent:r.value,label=columns[r.index].label,y=T+i*44;return h('g',{key:r.index},h('title',null,label+' '+F(value)+(pareto?'% · '+F(r.cumulative)+'%':'')),t(L-14,y+21,short(label),{textAnchor:'end',fontSize:20,'data-no-localize':true}),h('rect',{x:Math.min(zero,x(value)),y,width:Math.max(.1,Math.abs(x(value)-zero)),height:29,rx:4,fill:pareto?r.important?'#078a9b':'#9caabd':value<0?'#477be3':'#d96a57'}),t(E+14,y+21,F(value)+(pareto?'%':''),{fontSize:18}),pareto&&t(E+100,y+21,F(r.cumulative)+'%',{fontSize:18}));}),
      pareto&&h('g',null,h('path',{d:rows.map((r,i)=>(i?'L':'M')+x(r.cumulative)+' '+(T+i*44+14)).join(' '),stroke:'#b57618',strokeWidth:2.5,fill:'none'}),...rows.map((r,i)=>h('circle',{key:i,cx:x(r.cumulative),cy:T+i*44+14,r:4,fill:'#b57618'}))));
  }
  return {Card,Timeline,Variance,Loadings,Bars};
})();

// Display coordinates only: missing timestamps never become stored PCA samples.
var PCATimeline=(()=>{
 function create(points,seconds){
  const rows=points.map((point,index)=>({point,index})).sort((a,b)=>a.point.time-b.point.time||a.index-b.index),groups=new Map(),deltas=new Map();
  for(const row of rows){const key=row.point.group??'';if(!groups.has(key))groups.set(key,[]);const own=groups.get(key),previous=own.at(-1);if(previous&&row.point.time>previous.point.time){const dt=row.point.time-previous.point.time;deltas.set(dt,(deltas.get(dt)??0)+1);}own.push(row);}
  const inferred=[...deltas].sort((a,b)=>b[1]-a[1]||a[0]-b[0])[0]?.[0]??60000,interval=Number.isFinite(Number(seconds)*1000)&&Number(seconds)>0?Number(seconds)*1000:inferred,first=rows[0].point.time,last=rows.at(-1).point.time,start=first===last?first-interval/2:first,end=first===last?last+interval/2:last;
  return {rows,groups,interval,inferred,start,end,span:end-start};
 }
 function nearest(axis,time){
  const rows=axis.rows;let a=0,b=rows.length-1;while(a<b){const mid=Math.floor((a+b)/2);if(rows[mid].point.time<time)a=mid+1;else b=mid;}
  return a>0&&Math.abs(rows[a-1].point.time-time)<Math.abs(rows[a].point.time-time)?a-1:a;
 }
 function hover(axis,time){
  const i=nearest(axis,time),row=axis.rows[i],tolerance=Math.min(axis.interval*.45,axis.span*8/900);
  // A cursor inside a gap reports that time, never a distant neighbor's value.
  if(Math.abs(row.point.time-time)>Math.max(.5,tolerance))return {time,rows:[]};
  let a=i,b=i;while(a>0&&axis.rows[a-1].point.time===row.point.time)a--;while(b+1<axis.rows.length&&axis.rows[b+1].point.time===row.point.time)b++;
  return {time:row.point.time,rows:axis.rows.slice(a,b+1)};
 }
 function brush(axis,selection,from,to,mode){
  const a=hover(axis,from),b=hover(axis,to),low=Math.min(a.time,b.time),high=Math.max(a.time,b.time),epsilon=axis.span*1e-7,ids=axis.rows.filter(r=>r.point.time>=low-epsilon&&r.point.time<=high+epsilon).map(r=>r.index);
  if(!ids.length)return null;
  const excluded=new Set(selection.excluded);
  if(mode==='keep'){
   let a=Infinity,b=-Infinity;for(const i of ids){a=Math.min(a,i);b=Math.max(b,i);}const included=new Set(ids);for(let i=a;i<=b;i++)if(!included.has(i))excluded.add(i);
   return {from:a,to:b,excluded:[...excluded].sort((a,b)=>a-b)};
  }
  for(const i of ids)mode==='exclude'?excluded.add(i):excluded.delete(i);
  return {...selection,excluded:[...excluded].sort((a,b)=>a-b)};
 }
 function series(axis,key){
  const segments=[],stride=Math.max(1,Math.ceil(axis.rows.length/450));
  // Split before thinning so neither omitted timestamps nor null readings get bridged.
  for(const rows of axis.groups.values()){
   let current=[],previous=null;
   const flush=()=>{if(!current.length)return;const sampled=[];for(let a=0;a<current.length;a+=stride){const end=Math.min(current.length,a+stride);let low=a,high=a;for(let i=a+1;i<end;i++){if(current[i].point.values[key]<current[low].point.values[key])low=i;if(current[i].point.values[key]>current[high].point.values[key])high=i;}for(const i of [...new Set([a,low,high,end-1])].sort((a,b)=>a-b))sampled.push(current[i]);}segments.push(sampled);current=[];};
   for(const row of rows){if(!Number.isFinite(row.point.values[key])){flush();previous=null;continue;}if(previous&&row.point.time-previous.point.time>axis.interval*1.5)flush();current.push(row);previous=row;}
   flush();
  }
  return segments;
 }
 function excludedRanges(axis,selection){
  const excluded=new Set(selection.excluded),ranges=[];
  for(const rows of axis.groups.values())for(let i=0;i<rows.length;i++){
   const row=rows[i];if(row.index>=selection.from&&row.index<=selection.to&&!excluded.has(row.index))continue;
   const time=row.point.time,a=Math.max(axis.start,time-axis.interval/2,i? (rows[i-1].point.time+time)/2:-Infinity),b=Math.min(axis.end,time+axis.interval/2,i+1<rows.length?(rows[i+1].point.time+time)/2:Infinity);ranges.push([a,b]);
  }
  ranges.sort((a,b)=>a[0]-b[0]);const merged=[];for(const range of ranges){const last=merged.at(-1);if(last&&range[0]<=last[1])last[1]=Math.max(last[1],range[1]);else merged.push(range);}return merged;
 }
 return {create,nearest,hover,brush,series,excludedRanges};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=PCATimeline;

// Import and select raw PCA samples without editing shared production datasets.
var PCADataView=(()=>{
 const R=Se(),h=R.createElement,F=AnalysisPlots.format,date=t=>AnalysisMath.exactLocal(t).replace('T',' '),colors=['#008d83','#397de0','#d98c16','#8b56c3','#df5278','#438dca'];
 function Field({label,children,...props}){return h('label',{className:'form-label'},label,children??h('input',{'aria-label':label,...props}));}
 function Select({label,value,onChange,options,disabled}){return h(Field,{label},h('select',{'aria-label':label,value,disabled,onChange:e=>onChange(e.target.value)},...options.map(o=>h('option',{key:o.value,value:o.value},o.label))));}
 function Chart({entry,selection,onChange,keys}){
  const [mode,setMode]=R.useState('keep'),[hover,setHover]=R.useState(null),[box,setBox]=R.useState(null),[seconds,setSeconds]=R.useState(''),[notice,setNotice]=R.useState(''),drag=R.useRef(null),svg=R.useRef(null),points=entry.points,W=1000,H=330,L=70,E=970,T=35,B=260,columns=entry.columns.filter(c=>keys.includes(c.key)).slice(0,6),axis=R.useMemo(()=>PCATimeline.create(points,seconds),[entry,seconds]);
  R.useEffect(()=>{setHover(null);setBox(null);drag.current=null;setNotice('');},[entry,seconds]);
  const limits=R.useMemo(()=>columns.map(c=>{let min=Infinity,max=-Infinity;for(const p of points){const v=p.values[c.key];if(Number.isFinite(v)){min=Math.min(min,v);max=Math.max(max,v);}}if(!Number.isFinite(min))return {min:0,max:1};return min===max?{min:min-.5,max:max+.5}:{min,max};}),[entry,keys.join('|')]),draw=R.useMemo(()=>columns.map(c=>PCATimeline.series(axis,c.key)),[axis,keys.join('|')]),ranges=R.useMemo(()=>PCATimeline.excludedRanges(axis,selection),[axis,selection]);
  const x=time=>L+(time-axis.start)/axis.span*(E-L),y=(v,j)=>B-(v-limits[j].min)/(limits[j].max-limits[j].min)*(B-T),timeAt=e=>{const p=svg.current.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return axis.start+Math.max(0,Math.min(1,(p.matrixTransform(svg.current.getScreenCTM().inverse()).x-L)/(E-L)))*axis.span;};
  function finish(e){const first=drag.current;if(first===null)return;const last=timeAt(e);drag.current=null;setBox(null);const next=PCATimeline.brush(axis,selection,first,last,mode);if(next){onChange(next);setNotice('');}else setNotice('框选时段没有采样数据，筛选未更改。');}
  return h('div',{className:'pca-sample-picker'},h('div',{className:'button-row pca-selection-modes'},...[["keep","保留框选范围"],["exclude","排除框选样本"],["restore","恢复框选样本"]].map(([id,label])=>h('label',{key:id},h('input',{type:'radio',name:'pca-brush-mode',value:id,checked:mode===id,onChange:()=>setMode(id)}),label)),h('button',{className:'button small-button',onClick:()=>{onChange({from:0,to:points.length-1,excluded:[]});setNotice('');}},'恢复全部样本')),
   h('div',{className:'pca-time-controls'},h(Field,{label:'图表采样间隔（秒，留空自动）',type:'number',min:.001,step:'any',value:seconds,onChange:e=>setSeconds(e.target.value)}),h('span',{className:'small muted'},'当前间隔：'+F(axis.interval/1000)+' s')),
   h('p',{className:'small muted'},'按连续时间轴展示，时间间距按实际时长排列；缺失读数及超过采样间隔的缺测区段断线留空。拖动框选，灰色区域不参与分析；多变量使用0–1归一化显示，悬停查看原值。'),
   h('svg',{ref:svg,viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':'PCA原始数据筛选图',className:'pca-svg',tabIndex:0,'data-pca-time-start':axis.start,'data-pca-time-end':axis.end,'data-pca-time-interval':axis.interval,onPointerDown:e=>{if(e.button!==0)return;e.preventDefault();svg.current.focus();drag.current=timeAt(e);svg.current.setPointerCapture(e.pointerId);setBox([drag.current,drag.current]);},onPointerMove:e=>{const time=timeAt(e);setHover(PCATimeline.hover(axis,time));if(drag.current!==null)setBox([drag.current,time]);},onPointerUp:finish,onPointerCancel:()=>{drag.current=null;setBox(null);},onPointerLeave:()=>{if(drag.current===null)setHover(null);},onKeyDown:e=>{if(e.key==='Escape'){drag.current=null;setBox(null);}},style:{touchAction:'none'}},
    h('rect',{width:W,height:H,fill:'white'}),...[0,.25,.5,.75,1].map(v=>h('g',{key:v},h('line',{x1:L,x2:E,y1:B-v*(B-T),y2:B-v*(B-T),stroke:'#dce7e6',strokeDasharray:'3 5'}),h('text',{x:L-10,y:B-v*(B-T)+4,textAnchor:'end',fontSize:11,fill:'#536879'},columns.length===1?F(limits[0].min+v*(limits[0].max-limits[0].min)):String(v)))),...ranges.map(([a,b],i)=>h('rect',{key:'off'+i,x:x(a),y:T,width:Math.max(1,x(b)-x(a)),height:B-T,fill:'#89959c',fillOpacity:.18})),
    ...columns.map((c,j)=>h('path',{key:c.key,'data-pca-preview-series':c.key,d:draw[j].map(segment=>segment.map((r,i)=>(i?'L':'M')+x(r.point.time)+' '+y(r.point.values[c.key],j)).join(' ')+(segment.length===1?' l0.01 0':'')).join(' '),fill:'none',stroke:colors[j%colors.length],strokeWidth:1.7,strokeLinecap:'round'})),
    ...[0,.25,.5,.75,1].map((v,i)=>{const time=axis.start+v*axis.span;return h('text',{key:'time'+i,x:x(time),y:B+25,textAnchor:i===0?'start':i===4?'end':'middle',fontSize:10,fill:'#536879'},date(time).slice(5));}),
    box&&h('rect',{'data-pca-import-brush':true,x:x(Math.min(...box)),y:T,width:Math.max(2,Math.abs(x(box[1])-x(box[0]))),height:B-T,fill:'#008d83',fillOpacity:.16,stroke:'#008d83'}),hover!==null&&h('g',{'data-pca-raw-hover':true},h('line',{x1:x(hover.time),x2:x(hover.time),y1:T,y2:B,stroke:'#536879',strokeDasharray:'4 4'}),h('title',null,date(hover.time))),...columns.map((c,i)=>h('text',{key:'legend'+c.key,x:L+i*145,y:H-12,fontSize:11,fill:colors[i%colors.length]},c.label))),
   hover!==null&&h('div',{className:'pca-raw-readout',role:'status'},h('b',null,date(hover.time)),!hover.rows.length&&h('span',null,'该时间无采样数据'),...(hover.rows.length?hover.rows:[null]).map((row,i)=>h(R.Fragment,{key:i},row?.point.group&&h('b',null,row.point.group),...columns.map((c,j)=>h('span',{key:c.key,style:{color:colors[j%colors.length]}},c.label+' '+(row?F(row.point.values[c.key]):'—')+' '+c.unit))))),
   notice&&h('p',{className:'small muted',role:'status'},notice),h('div',{className:'pca-selection-numbers'},'已选 '+PCAData.selected(entry,selection).length+' / '+points.length+' 个样本',h('span',null,'范围 '+(selection.from+1)+'–'+(selection.to+1))));
 }
 function Cleanup({entry}){
  const report=entry.importReport;if(!report?.skippedRows.length)return null;
  return h('details',{className:'pca-import-cleanup'},h('summary',null,'已自动剔除 '+report.skippedRows.length+' 行非数值样本，保留 '+(entry.count??entry.points.length)+' 行有效数据（查看行号）'),h('p',{className:'small muted'},'以下行在所选变量中含有文字或错误值，整行未导入；空白读数仍保留为缺失值。'),h('ul',null,...report.skippedRows.slice(0,100).map(r=>h('li',{key:r.row},'第 '+r.row+' 行 · '+r.column+'：'+r.value))),report.skippedRows.length>100&&h('p',{className:'small muted'},'这里只展示前100行，完整清理记录随工作文件保存。'));
 }
 function Preview({entry,value,onChange}){
  const [keys,setKeys]=R.useState(()=>entry.columns.slice(0,Math.min(3,entry.columns.length)).map(c=>c.key));
  return h('section',{className:'panel pca-data-preview'},h('h3',null,'原始数据预览与筛选'),h(Cleanup,{entry}),h('p',{className:'small muted'},'图中显示变量（最多6个）'),h('div',{className:'pca-preview-variables'},...entry.columns.map(c=>h('label',{key:c.key},h('input',{type:'checkbox','aria-label':'预览变量：'+c.label,checked:keys.includes(c.key),disabled:keys.includes(c.key)&&keys.length===1||!keys.includes(c.key)&&keys.length>=6,onChange:e=>setKeys(old=>e.target.checked?[...old,c.key]:old.filter(k=>k!==c.key))}),c.label))),h(Chart,{entry,selection:value,onChange,keys}));
 }
 function Import({onClose,onDone,defaultUnitId}){
  const scope=LocalWorkspace.storageKey(),[sheets,setSheets]=R.useState([]),[sheet,setSheet]=R.useState('0'),[filename,setFilename]=R.useState(''),[text,setText]=R.useState(''),[inputOrigin,setInputOrigin]=R.useState(''),[parsedText,setParsedText]=R.useState(null),[config,setConfig]=R.useState({headerRow:0,timeColumn:0,groupColumn:-1,columns:[],start:'',interval:60,group:''}),[name,setName]=R.useState(''),[unitId,setUnit]=R.useState(()=>defaultUnitId??$r().state.settings.units.find(u=>!u.archived)?.id??''),[selection,setSelection]=R.useState(null),[busy,setBusy]=R.useState(false),[error,setError]=R.useState(''),[conflict,setConflict]=R.useState(null),[conflictPolicy,setConflictPolicy]=R.useState(''),request=R.useRef(0);
  const rows=sheets[Number(sheet)]?.rows??[],header=rows[config.headerRow]??[],parsed=R.useMemo(()=>{if(!rows.length)return null;try{return {value:PCAData.parse(rows,config)};}catch(e){return {error:e.message};}},[rows,config]),entry=parsed?.value,filter=selection??entry?.selection;
  R.useEffect(()=>{setConflict(null);setConflictPolicy('');},[entry,filter,unitId]);
  const pasteDirty=inputOrigin==='paste'&&text!==parsedText;
  const disabledReason=busy?'正在读取PCA数据…':conflict&&!conflictPolicy?'请选择重叠样本使用新数据还是旧数据。':pasteDirty?(error||'粘贴内容已更改，请点击“解析PCA粘贴数据”。'):parsed?.error??(!entry?'请先选择数据文件，或粘贴包含表头和至少两个数值变量的数据。':!name.trim()?'请填写数据名称。':!unitId?'请选择装置。':'');
  function setup(list,file,origin='file'){setInputOrigin(origin);setSheets(list);setSheet('0');setFilename(file);setName(file.replace(/\.[^.]+$/,''));choose(list[0]?.rows??[]);}
  function readPaste(value=text){try{const rows=PCAData.paste(value);setup([{name:'粘贴数据',rows}],'PCA粘贴数据','paste');setParsedText(value);}catch(e){setInputOrigin('paste');setError(e.message);}}
  function paste(event){const value=event.clipboardData.getData('text/plain');if(!value)return;event.preventDefault();const input=event.currentTarget,next=text.slice(0,input.selectionStart)+value+text.slice(input.selectionEnd);setText(next);readPaste(next);}

  function choose(rows,at){const headerRow=at??Math.max(0,rows.findIndex(r=>r.some(v=>v!==null&&String(v).trim()!==''))),head=rows[headerRow]??[],time=head.findIndex(v=>/时间|日期|timestamp|datetime|^date$|^time$/i.test(String(v))),group=head.findIndex(v=>/分组|批次|group|batch/i.test(String(v)));setConfig({headerRow,timeColumn:time,groupColumn:group,columns:head.map((_,i)=>i).filter(i=>i!==time&&i!==group&&rows.slice(headerRow+1,headerRow+21).some(r=>r[i]!==null&&r[i]!==undefined&&String(r[i]).trim()!==''&&Number.isFinite(Number(String(r[i]).replace(/,/g,'').replace(/%$/,''))))).slice(0,80),start:'',interval:60,group:''});setSelection(null);setError('');}
  async function file(event){const f=event.target.files?.[0];if(!f)return;const token=++request.current;setBusy(true);setError('');try{const list=await pC(f);LocalWorkspace.assertWorkspace(scope);if(token===request.current)setup(list,f.name);}catch(e){if(token===request.current)setError(e.message);}finally{if(token===request.current)setBusy(false);}}
  async function submit(){setBusy(true);setError('');try{if(disabledReason)throw new Error(disabledReason);const current=await PCAData.api();LocalWorkspace.assertWorkspace(scope);const dataset={name:name.trim(),filename,sheet:sheets[Number(sheet)].name,unitId,columns:entry.columns,points:entry.points,selection:filter,importReport:entry.importReport},checked=await PCAData.api({}, {action:'preview',expectedRevision:current.revision,dataset});LocalWorkspace.assertWorkspace(scope);if(checked.preview.overlaps&&(!conflictPolicy||conflict?.revision!==current.revision)){setConflict(checked);setConflictPolicy('');return;}const value=await PCAData.api({}, {action:'import',expectedRevision:current.revision,dataset,...checked.preview.overlaps?{conflictPolicy}:{}});LocalWorkspace.assertWorkspace(scope);await onDone(value.imported);}catch(e){setError(e.message);}finally{setBusy(false);}}

  return h(Vr,{title:'导入PCA独立数据',onClose,dismissOnBackdrop:false,wide:true,closeDisabled:busy},h('div',{className:'modal-body pca-import-body'},h('p',{className:'small muted'},'数据仅进入PCA独立仓库，可在数据分析页面调用。原始数值保留，图中筛选可以恢复。'),h('div',{className:'analysis-fields'},h(Field,{label:'导入批次名称',value:name,maxLength:120,onChange:e=>setName(e.target.value)}),h(Select,{label:'PCA导入装置',value:unitId,onChange:setUnit,options:PCAData.units($r().state.settings.units).filter(u=>!u.archived).map(u=>({value:u.id,label:u.name}))}),h(Field,{label:'选择PCA数据文件'},h('input',{type:'file',accept:'.xlsx,.xls,.csv','aria-label':'PCA独立数据文件',disabled:busy,onChange:file}))),
   h('details',null,h('summary',null,'从Excel复制粘贴'),h(Field,{label:'PCA粘贴内容'},h('textarea',{'aria-label':'PCA粘贴内容',value:text,rows:5,disabled:busy,onPaste:paste,onChange:e=>{setText(e.target.value);setInputOrigin('paste');setError('');}})),h('button',{className:'button',disabled:busy,onClick:()=>readPaste()},'解析PCA粘贴数据')),
   sheets.length>0&&h(R.Fragment,null,h('div',{className:'analysis-fields'},h(Select,{label:'PCA工作表',value:sheet,onChange:id=>{setSheet(id);choose(sheets[Number(id)].rows);},options:sheets.map((s,i)=>({value:String(i),label:s.name}))}),h(Select,{label:'PCA表头行',value:String(config.headerRow),onChange:id=>choose(rows,Number(id)),options:rows.slice(0,30).map((row,i)=>({value:String(i),label:'第'+(i+1)+'行 · '+row.slice(0,4).map(v=>String(v??'')).join(' · ').slice(0,80)}))}),h(Select,{label:'PCA时间列',value:String(config.timeColumn),onChange:id=>{const timeColumn=Number(id);setConfig(c=>({...c,timeColumn,columns:c.columns.filter(i=>i!==timeColumn)}));setSelection(null);},options:[{value:'-1',label:'没有时间列，填写采样时间'},...header.map((v,i)=>({value:String(i),label:String(v??'第'+(i+1)+'列')}))]}),h(Select,{label:'PCA分组列',value:String(config.groupColumn),onChange:id=>{const groupColumn=Number(id);setConfig(c=>({...c,groupColumn,columns:c.columns.filter(i=>i!==groupColumn)}));setSelection(null);},options:[{value:'-1',label:'不分组'},...header.map((v,i)=>({value:String(i),label:String(v??'第'+(i+1)+'列')}))]})),Number(config.timeColumn)<0&&h('div',{className:'analysis-fields'},h(Field,{label:'PCA真实采样开始时间',type:'datetime-local',value:config.start,onChange:e=>{setConfig(c=>({...c,start:e.target.value}));setSelection(null);}}),h(Field,{label:'PCA采样间隔（秒）',type:'number',min:.001,step:'any',value:config.interval,onChange:e=>{setConfig(c=>({...c,interval:e.target.value}));setSelection(null);}})),h('fieldset',{className:'pca-variables'},h('legend',null,'导入变量 · '+config.columns.length+' / 80'),...header.map((v,i)=>i!==Number(config.timeColumn)&&i!==Number(config.groupColumn)&&h('label',{key:i},h('input',{type:'checkbox',checked:config.columns.includes(i),disabled:!config.columns.includes(i)&&config.columns.length>=80,'aria-label':'导入PCA变量：'+v,onChange:e=>{setConfig(c=>({...c,columns:e.target.checked?[...c.columns,i]:c.columns.filter(j=>j!==i)}));setSelection(null);}}),String(v??'')))),parsed?.error&&h('p',{className:'error-banner',role:'alert'},parsed.error),entry&&h(Preview,{key:sheet+':'+config.columns.join(','),entry,value:filter,onChange:setSelection})),conflict&&h('section',{className:'pca-import-conflict',role:'group','aria-label':'重叠样本处理'},h('b',null,'发现 '+conflict.preview.overlaps+' 条同时间、同分组的样本'),h('p',{className:'small muted'},'请选择重叠部分使用哪份数据。使用新数据时，只更新本批次包含的指标，其他指标保留。'),...[["new","使用新数据"],["old","保留旧数据"]].map(([value,label])=>h('label',{key:value},h('input',{type:'radio',name:'pca-import-conflict',checked:conflictPolicy===value,disabled:busy,onChange:()=>setConflictPolicy(value)}),label))),error&&h('p',{role:'alert',className:'error-banner'},error)),h('div',{className:'modal-foot pca-import-footer'},disabledReason&&h('p',{id:'pca-import-reason',className:'small muted',role:'status'},disabledReason),h('button',{className:'button',disabled:busy,onClick:onClose},'取消'),h('button',{className:'button primary',disabled:!!disabledReason,'aria-describedby':disabledReason?'pca-import-reason':undefined,onClick:submit},busy?'正在导入…':'导入到PCA仓库')));
 }
 function Manager({selectedId,onSelect,onUse,onChanged}){
  const memory=WorkspaceMemory.useStore('pca-data'),[catalog,setCatalog]=R.useState({datasets:[],revision:0}),[entry,setEntry]=R.useState(null),[filter,setFilter]=R.useState(null),[importing,setImporting]=R.useState(false),[error,setError]=R.useState(''),[busy,setBusy]=R.useState(false),[tick,setTick]=R.useState(0),[remove,setRemove]=R.useState(false),[legacyPolicy,setLegacyPolicy]=R.useState('');const scope=LocalWorkspace.storageKey();
  R.useEffect(()=>{let live=true;PCAData.api().then(data=>{if(live){setError('');setCatalog(data);if(!data.datasets.some(e=>e.id===selectedId))onSelect(data.datasets.find(e=>e.batches.some(b=>b.id===selectedId))?.id??data.datasets[0]?.id??'');}}).catch(e=>live&&setError(e.message));return()=>{live=false;};},[memory.version,tick]);
  R.useEffect(()=>{let live=true;setEntry(null);setFilter(null);if(selectedId)PCAData.api({id:selectedId}).then(data=>{if(live){setError('');setEntry(data.dataset);setFilter(data.dataset.selection);setCatalog(c=>({...c,revision:data.revision}));}}).catch(e=>live&&setError(e.message));return()=>{live=false;};},[selectedId,memory.version,tick]);
  R.useEffect(()=>setLegacyPolicy(''),[selectedId]);
  const dirty=entry&&JSON.stringify(filter)!==JSON.stringify(entry.selection),refresh=()=>{setTick(v=>v+1);onChanged();};
  async function save(use=false){setBusy(true);setError('');try{let current=entry;if(dirty){const result=await PCAData.api({}, {action:'select',expectedRevision:catalog.revision,id:entry.id,selection:filter});LocalWorkspace.assertWorkspace(scope);current=result.datasets.find(e=>e.id===entry.id);setEntry(current);setCatalog(result);refresh();}if(use)await onUse(current);}catch(e){setError(e.message);}finally{setBusy(false);}}
  async function resolve(){setBusy(true);setError('');try{await PCAData.api({}, {action:'resolve',unitId:entry.unitId,expectedRevision:catalog.revision,conflictPolicy:legacyPolicy});LocalWorkspace.assertWorkspace(scope);setLegacyPolicy('');refresh();}catch(e){setError(e.message);}finally{setBusy(false);}}
  async function erase(){setBusy(true);setError('');try{await PCAData.api({}, {action:'delete',id:entry.id,expectedRevision:catalog.revision});LocalWorkspace.assertWorkspace(scope);setRemove(false);onSelect('');refresh();}catch(e){setError(e.message);}finally{setBusy(false);}}
  return h('div',{className:'pca-data-manager'},h('section',{className:'panel analysis-controls'},h('div',{className:'analysis-figure-head'},h('div',null,h('h2',null,'PCA独立数据仓库'),h('p',{className:'small muted'},'同一装置分批导入的数据自动归集；图表筛选不删除原始样本。')),h('button',{className:'button primary',onClick:()=>setImporting(true)},'导入PCA数据')),catalog.datasets.length?h(Select,{label:'PCA数据装置',value:selectedId,onChange:onSelect,options:catalog.datasets.map(e=>({value:e.id,label:e.unitName+' · '+e.count+' 个样本'}))}):h('p',{className:'analysis-empty'},'尚无PCA独立数据。请导入Excel/CSV，或粘贴包含表头的数据。')),
   error&&h('p',{className:'error-banner',role:'alert'},error),entry&&filter&&h(R.Fragment,null,entry.needsReview?h('section',{className:'panel pca-import-conflict',role:'group','aria-label':'历史批次重叠处理'},h('b',null,'该装置已有批次存在 '+entry.needsReview+' 条重叠样本，请选择后继续分析。'),...[["new","使用较新批次数据"],["old","保留较早批次数据"]].map(([value,label])=>h('label',{key:value},h('input',{type:'radio',name:'pca-legacy-conflict',checked:legacyPolicy===value,onChange:()=>setLegacyPolicy(value)}),label)),h('button',{className:'button primary',disabled:busy||!legacyPolicy,onClick:resolve},'确认重叠样本处理')):h(Preview,{key:entry.id,entry,value:filter,onChange:setFilter}),h('details',{className:'panel pca-import-history'},h('summary',null,'导入记录 · '+entry.batches.length+' 个批次'),...entry.batches.map(batch=>h('div',{key:batch.id},h('b',null,batch.name),h('p',{className:'small muted'},batch.filename+' · '+batch.count+' 个样本 · '+date(Date.parse(batch.createdAt))+(batch.conflictPolicy?' · '+(batch.conflictPolicy==='new'?'重叠使用新数据':'重叠保留旧数据'):'')),h(Cleanup,{entry:batch})))),h('div',{className:'button-row'},h('button',{className:'button',disabled:busy||!dirty||!!entry.needsReview,onClick:()=>save()},'保存样本筛选'),h('button',{className:'button primary',disabled:busy||!!entry.needsReview||PCAData.selected(entry,filter).length<10,onClick:()=>save(true)},'按所选数据建模'),h('button',{className:'button danger',disabled:busy,onClick:()=>setRemove(true)},'删除装置PCA数据')),remove&&h('section',{className:'panel',role:'alertdialog','aria-label':'确认删除PCA独立数据'},h('p',null,'删除此装置全部PCA批次与数据？已有模型保留，生产和LIMS数据不受影响。'),h('div',{className:'button-row'},h('button',{className:'button',onClick:()=>setRemove(false)},'取消'),h('button',{className:'button danger',disabled:busy,onClick:erase},'确认删除PCA数据')))),importing&&h(Import,{defaultUnitId:catalog.datasets.find(e=>e.id===selectedId)?.unitId,onClose:()=>setImporting(false),onDone:async e=>{setImporting(false);onSelect(e.id);refresh();}}));
 }
 return {Manager,Preview};
})();

var PCAPage = (() => {
  const R=Se(),h=R.createElement,C=PCACharts,F=AnalysisPlots.format,api=PCAWorkspace.api,date=time=>AnalysisMath.exactLocal(time).replace('T',' ');
  const initial=()=>({unitId:'',sourceId:'',group:'',allGroups:true,...ViewDefaults.analysis(),keys:[],name:'',threshold:.95,confidence:.95,exclusions:[]});
  function Field({label,children,...props}){return h('label',{className:'analysis-field'},h('span',null,label),children??h('input',{'aria-label':label,...props}));}
  function Select({label,value,onChange,options,disabled=false}){return h(Field,{label},h('select',{'aria-label':label,value,disabled,onChange:e=>onChange(e.target.value)},...options.map(o=>h('option',{key:o.value,value:o.value,'data-no-localize':o.literal||undefined},o.label))));}
  function Metrics({items}){return h('div',{className:'pca-metrics'},...items.map(([label,value,detail],i)=>h('div',{key:label,style:{'--pca-color':['#087d8c','#426fce','#ca7c16','#8b56c3'][i%4]}},h('span',null,label),h('strong',null,value,detail&&h('small',null,detail)))));}
  function Parameters({value,update,catalog,disabled=false,unit=true}){
    function choose(id){const source=catalog.sources.find(s=>s.unitId===id),saved=ViewDefaults.read('pca-build:'+id)??{};update({...initial(),...saved,unitId:id,sourceId:source?.id??'',sourceUpdatedAt:source?.updatedAt,group:'',allGroups:true,keys:(saved.keys??[]).filter(k=>source?.columns.some(c=>c.key===k))});}
    return h('div',{className:'analysis-fields'},h(Select,{label:'PCA装置',value:value.unitId,onChange:choose,disabled:disabled||!unit,options:[{value:'',label:'选择装置'},...catalog.units.map(u=>({value:u.id,label:u.name,literal:true}))]}),h(Field,{label:'PCA开始时间',type:'datetime-local',step:'any',value:value.from,onChange:e=>update({from:e.target.value}),disabled}),h(Field,{label:'PCA结束时间',type:'datetime-local',step:'any',value:value.to,onChange:e=>update({to:e.target.value}),disabled}));
  }
  function ModelInfo({baseline}){const m=baseline.model;return h(R.Fragment,null,h(Metrics,{items:[['基准样本',String(m.sampleCount)],['保留主成分',m.n+' / '+m.center.length],['累计解释方差',F(m.ratios.slice(0,m.n).reduce((s,v)=>s+v,0)*100)+'%'],['置信水平',F(m.confidence*100)+'%']]}),h('div',{className:'pca-model-caption'},h('b',{'data-no-localize':true},baseline.unitName+' · '+baseline.name),h('span',null,baseline.from.replace('T',' ')+' — '+baseline.to.replace('T',' ')),h('span',null,'T² UCL '+F(m.limits.t2)+' · SPE UCL '+F(m.limits.spe)),baseline.trainingSelection&&h('span',null,'原始样本 '+baseline.sourceSampleCount+' · 建模时已保存独立筛选'),h('span',null,Surface.t('排除区段样本')+' '+baseline.excludedCount+' · '+Surface.t('缺失样本')+' '+baseline.droppedCount)),h(C.Variance,{baseline}),h(C.Loadings,{baseline}));}
  function Page({refreshKey}){
    const scope=LocalWorkspace.storageKey(),store=WorkspaceMemory.useStore('production'),pointVersion=PointExclusions.useVersion();
    const [tab,setTab]=ViewDefaults.useState('pca-tab-v2','data'),[build,setBuild]=ViewDefaults.useState('pca-build',initial),[choice,setChoice]=ViewDefaults.useState('pca-analysis',()=>({modelId:'',...initial(),follow:false}));
    const [dataId,setDataId]=ViewDefaults.useState('pca-data-selected','');
    const [catalog,setCatalog]=R.useState({units:[],sources:[],models:[],revision:0}),[loading,setLoading]=R.useState(true),[busy,setBusy]=R.useState(false),[error,setError]=R.useState(''),[notice,setNotice]=R.useState(''),[frame,setFrame]=R.useState(null),[sample,setSample]=R.useState(null),[selected,setSelected]=R.useState(null),[generation,refresh]=R.useState(0),[deleteId,setDeleteId]=R.useState('');
    const currentQuery=R.useRef(''),sequence=R.useRef(0),mounted=R.useRef(true);R.useEffect(()=>()=>{mounted.current=false;},[]);
    const updateBuild=change=>setBuild(old=>{const next={...old,...change};if(next.unitId)ViewDefaults.remember('pca-build:'+next.unitId,next);return next;});
    const updateChoice=change=>setChoice(old=>({...old,...change}));
    const selectedModel=catalog.models.find(m=>m.id===choice.modelId),buildSource=catalog.sources.find(s=>s.unitId===build.unitId&&s.id===build.sourceId),latest=catalog.models.filter(m=>m.unitId===build.unitId).at(-1);
    R.useEffect(()=>{let live=true;setLoading(true);api().then(value=>{if(!live)return;setCatalog(value);setError('');}).catch(e=>live&&setError(e.message)).finally(()=>live&&setLoading(false));return()=>{live=false;};},[refreshKey,store.version,generation]);
    R.useEffect(()=>{if(loading)return;setBuild(old=>{const source=catalog.sources.find(s=>s.unitId===old.unitId);if(source?.id===old.sourceId||!source&&!old.sourceId)return old;return {...old,sourceId:source?.id??'',sourceUpdatedAt:source?.updatedAt,keys:[],group:'',allGroups:true};});},[catalog,loading]);
    const today=ViewDefaults.today(),followRange={from:today.from,to:AnalysisMath.local(AnalysisMath.time(today.to)-60000)},params={modelId:choice.modelId,unitId:selectedModel?.unitId??'',sourceId:choice.sourceId,group:'',allGroups:'1',from:choice.follow?followRange.from:choice.from,to:choice.follow?followRange.to:choice.to,exact:!choice.follow&&choice.exact?'1':'0'},query=JSON.stringify(params);currentQuery.current=query;
    const [day,changeDay]=R.useState(today.from);R.useEffect(()=>{if(!choice.follow||tab!=='analysis')return;const timer=setInterval(()=>changeDay(ViewDefaults.today().from),60000);return()=>clearInterval(timer);},[choice.follow,tab]);
    R.useEffect(()=>{
      if(tab!=='analysis'||!selectedModel||!choice.sourceId){setFrame(null);return;}
      let live=true;setFrame(null);setSample(null);setSelected(null);setError('');setLoading(true);
      const timer=setTimeout(()=>api(params).then(value=>{if(live){setFrame({query,value});setSample(value.sample);setSelected(value.points.length?value.points.length-1:null);}}).catch(e=>live&&setError(e.message)).finally(()=>live&&setLoading(false)),160);
      return()=>{live=false;clearTimeout(timer);};
    },[tab,query,catalog.revision,refreshKey,store.version,pointVersion,day,generation]);
    function chooseModel(id){if(!id){updateChoice({modelId:''});return;}const m=catalog.models.find(m=>m.id===id);if(!m)return;const remembered=ViewDefaults.read('pca-analysis:'+id);updateChoice({...{modelId:id,...ViewDefaults.analysis(),follow:false},...remembered,unitId:m.unitId,sourceId:catalog.sources.find(s=>s.unitId===m.unitId)?.id??'',group:'',allGroups:true});setError('');setNotice('');}
    ViewDefaults.useRemember('pca-analysis:'+choice.modelId,choice,!!choice.modelId);
    async function train(){setBusy(true);setError('');setNotice('');try{const value=await api({}, {action:'train',expectedRevision:catalog.revision,config:build});LocalWorkspace.assertWorkspace(scope);if(!mounted.current)return;setCatalog(value);const m=value.models.at(-1);updateChoice({modelId:m.id,unitId:m.unitId,sourceId:catalog.sources.find(s=>s.unitId===m.unitId)?.id??m.sourceId,group:'',allGroups:true,from:m.from,to:m.to,follow:false});setNotice('基准模型已保存。');}catch(e){if(mounted.current)setError(e.message);}finally{if(mounted.current)setBusy(false);}}
    async function remove(){setBusy(true);setError('');try{const value=await api({}, {action:'delete',id:deleteId,expectedRevision:catalog.revision});LocalWorkspace.assertWorkspace(scope);if(!mounted.current)return;setCatalog(value);setDeleteId('');if(choice.modelId===deleteId)updateChoice({modelId:''});setNotice('基准模型已删除。');}catch(e){if(mounted.current)setError(e.message);}finally{if(mounted.current)setBusy(false);}}
    const result=frame?.query===query?frame.value:null;
    async function pick(index){if(!result)return;const token=++sequence.current,signature=query;setSelected(index);setSample(null);try{const value=await api({...params,detail:'1',at:String(result.points[index].time),atGroup:result.points[index].group??''});if(mounted.current&&token===sequence.current&&currentQuery.current===signature)setSample(value.sample);}catch(e){if(mounted.current&&currentQuery.current===signature)setError(e.message);}}
    function zoom(a,b){updateChoice({from:AnalysisMath.exactLocal(a),to:AnalysisMath.exactLocal(b),exact:true,follow:false});}
    function csv(){if(!result||!selectedModel)return;const quote=value=>'"'+String(typeof value==='string'&&/^[=+\-@\t\r]/.test(value)?"'"+value:value??'').replace(/"/g,'""')+'"';const rows=[['时间（北京时间）','T²','SPE','T²控制限','SPE控制限','T²超限','SPE超限'],...result.points.map(p=>[date(p.time),p.t2,p.spe,selectedModel.model.limits.t2,selectedModel.model.limits.spe,p.t2Flag?1:0,p.speFlag?1:0])];AnalysisPlots.download('\ufeff'+rows.map(row=>row.map(quote).join(',')).join('\r\n'),selectedModel.name+'_PCA.csv','text/csv;charset=utf-8');}
    const heading=selectedModel?.unitName??'',normalized=R.useMemo(()=>{if(!result||!selectedModel)return [];const a=selectedModel.model.limits.t2,b=selectedModel.model.limits.spe,ratios=result.points.map(p=>({...p,t2Ratio:p.t2/a,speRatio:b===null?0:p.spe/b}));return ratios.map((p,i)=>{const rows=ratios.slice(Math.max(0,i-3),Math.min(ratios.length,i+3));return {...p,t2Ratio:rows.reduce((s,r)=>s+r.t2Ratio,0)/rows.length,speRatio:rows.reduce((s,r)=>s+r.speRatio,0)/rows.length};});},[result,selectedModel]);
    return h('div',{className:'pca-workspace'},h('div',{className:'pca-tabs',role:'tablist','aria-label':'PCA功能'},...['data','build','analysis'].map(id=>h('button',{key:id,type:'button',role:'tab',id:'pca-tab-'+id,'aria-controls':'pca-panel-'+id,'aria-selected':tab===id,className:tab===id?'active':'',onClick:()=>{setTab(id);setError('');setNotice('');}},id==='data'?'PCA独立数据':id==='build'?'基准建模':'运行分析'))),
      error&&h('p',{role:'alert',className:'error-banner'},error),notice&&h('p',{role:'status',className:'analysis-notice'},notice),loading&&h('p',{role:'status'},'正在读取PCA数据…'),
      tab==='data'?h('div',{id:'pca-panel-data',role:'tabpanel','aria-labelledby':'pca-tab-data'},h(PCADataView.Manager,{selectedId:dataId,onSelect:setDataId,onChanged:()=>refresh(n=>n+1),onUse:async entry=>{const value=await api();setCatalog(value);const rows=PCAData.selected(entry),times=rows.map(p=>p.time);updateBuild({...initial(),unitId:entry.unitId,sourceId:entry.id,sourceUpdatedAt:entry.updatedAt,group:rows[0]?.group??'',from:AnalysisMath.exactLocal(Math.min(...times)),to:AnalysisMath.exactLocal(Math.max(...times)),keys:entry.columns.slice(0,40).map(c=>c.key),name:entry.name+'基准'});setTab('build');}})):tab==='build'?h('div',{id:'pca-panel-build',role:'tabpanel','aria-labelledby':'pca-tab-build'},h('section',{className:'panel analysis-controls'},h('h2',null,'建立基准模型'),h('p',{className:'small muted'},'仅使用PCA独立仓库中已保存筛选的样本。'),h('button',{className:'button',onClick:()=>{if(build.sourceId)setDataId(build.sourceId);setTab('data');}},'导入或调整PCA样本'),h(Parameters,{value:build,update:updateBuild,catalog,disabled:busy}),
        h('div',{className:'analysis-fields'},h(Field,{label:'基准模型名称',value:build.name,maxLength:100,disabled:busy,onChange:e=>updateBuild({name:e.target.value})}),h(Select,{label:'累计解释方差目标',value:String(build.threshold),onChange:value=>updateBuild({threshold:Number(value)}),disabled:busy,options:[.8,.9,.95,.99].map(v=>({value:String(v),label:v*100+'%'}))}),h(Select,{label:'控制限置信水平',value:String(build.confidence),onChange:value=>updateBuild({confidence:Number(value)}),disabled:busy,options:[{value:'.95',label:'95%'},{value:'.99',label:'99%'}].map(o=>({...o,value:String(Number(o.value))}))})),
        h('fieldset',{className:'pca-variables',disabled:busy},h('legend',null,Surface.t('建模变量')+' · '+build.keys.length+' / 40'),...(buildSource?.columns??[]).map(c=>h('label',{key:c.key},h('input',{type:'checkbox',checked:build.keys.includes(c.key),disabled:!build.keys.includes(c.key)&&build.keys.length>=40,'aria-label':'PCA变量：'+c.label,onChange:e=>updateBuild({keys:e.target.checked?[...build.keys,c.key]:build.keys.filter(k=>k!==c.key)})}),h('span',{'data-no-localize':true},c.label),c.unit&&h('small',null,c.unit)))),
        h('details',{className:'pca-exclusions',open:build.exclusions.length>0},h('summary',null,'排除基准区段'),...build.exclusions.map((range,i)=>h('div',{className:'pca-exclusion-row',key:i},h(Field,{label:'排除开始 '+(i+1),type:'datetime-local',value:range.from,disabled:busy,onChange:e=>updateBuild({exclusions:build.exclusions.map((r,j)=>i===j?{...r,from:e.target.value}:r)})}),h(Field,{label:'排除结束 '+(i+1),type:'datetime-local',value:range.to,disabled:busy,onChange:e=>updateBuild({exclusions:build.exclusions.map((r,j)=>i===j?{...r,to:e.target.value}:r)})}),h('button',{type:'button',className:'button',disabled:busy,onClick:()=>updateBuild({exclusions:build.exclusions.filter((_,j)=>i!==j)})},'移除区段'))),h('button',{type:'button',className:'button',disabled:busy||build.exclusions.length>=20,onClick:()=>updateBuild({exclusions:[...build.exclusions,{from:'',to:''}]})},'添加排除区段')),
        h('div',{className:'button-row'},h('button',{className:'button primary',disabled:busy||build.keys.length<2||!build.sourceId,onClick:train},busy?'正在建立模型…':'建立并保存模型'))),latest&&h(ModelInfo,{baseline:latest}),
        h('section',{className:'panel pca-chart'},h('h2',null,'已保存基准'),!catalog.models.length?h('p',{className:'analysis-empty'},'尚未建立基准模型。'):h('div',{className:'pca-model-list'},...catalog.models.map(m=>h('div',{key:m.id,className:'pca-model-row'},h('div',null,h('b',{'data-no-localize':true},m.unitName+' · '+m.name),h('small',null,m.model.sampleCount+' · '+m.model.n+' PC · '+m.from.replace('T',' ')+' — '+m.to.replace('T',' '))),h('div',{className:'button-row'},h('button',{className:'button',onClick:()=>{chooseModel(m.id);setTab('analysis');}},'使用此模型'),h('button',{className:'button',disabled:busy,onClick:()=>setDeleteId(m.id)},'删除模型')))))),
        deleteId&&h('section',{role:'alertdialog','aria-label':'确认删除模型',className:'panel analysis-controls'},h('p',null,'删除基准模型？原始数据保留。'),h('div',{className:'button-row'},h('button',{className:'button',disabled:busy,onClick:()=>setDeleteId('')},'取消'),h('button',{className:'button primary',disabled:busy,onClick:remove},'确认删除')))):
      h('div',{id:'pca-panel-analysis',role:'tabpanel','aria-labelledby':'pca-tab-analysis'},h('section',{className:'panel analysis-controls'},h('div',{className:'analysis-fields'},h(Select,{label:'分析基准模型',value:choice.modelId,onChange:chooseModel,options:[{value:'',label:'选择基准模型'},...catalog.models.map(m=>({value:m.id,label:m.unitName+' · '+m.name,literal:true}))]})),selectedModel&&h(R.Fragment,null,h(Parameters,{value:{...choice,unitId:selectedModel.unitId,...choice.follow?followRange:{}},update:change=>updateChoice({...change,follow:false,exact:false}),catalog,unit:false}),h('div',{className:'button-row'},h('label',{className:'pca-follow'},h('input',{type:'checkbox',checked:choice.follow,onChange:e=>updateChoice({follow:e.target.checked})}),'跟随当天数据'),h('button',{className:'button',onClick:()=>refresh(n=>n+1)},'刷新分析'),h('button',{className:'button',onClick:()=>updateChoice({...ViewDefaults.analysis(),follow:false,exact:false})},'最近一个月'),h('button',{className:'button',disabled:!result?.points.length,onClick:csv},'导出监控数据')))),
        selectedModel&&!PCAData.owns(selectedModel.sourceId)&&h('p',{className:'analysis-notice'},'历史模型基准已保留，请从PCA独立数据仓库选择分析来源。'),!selectedModel&&h('p',{className:'analysis-empty'},'请选择已保存的基准模型。'),selectedModel&&h(Metrics,{items:[['完整样本',String(result?.points.length??0)],['缺失样本',String(result?.droppedCount??0)],['T²超限',result?String(result.t2Count):'—',result?.points.length?F(result.t2Count/result.points.length*100)+'%':null],['SPE超限',selectedModel.model.limits.spe===null?'—':result?String(result.speCount):'—',result?.points.length&&selectedModel.model.limits.spe!==null?F(result.speCount/result.points.length*100)+'%':null]]}),
        result&&!result.points.length&&h('p',{className:'analysis-empty'},'所选时段没有完整样本。'),selectedModel?.model.limits.spe===null&&h('p',{className:'analysis-notice',role:'status'},'模型已保留全部有效变化，SPE控制限不可用。'),
        result&&result.points.length>0&&h(R.Fragment,null,...[{key:'t2',flag:'t2Flag',color:'#078a9b',label:'T²'},{key:'spe',flag:'speFlag',color:'#477be3',label:'SPE'}].map(field=>h(C.Card,{key:field.key,title:heading+' · '+field.label+' '+Surface.t('监控图')},h(C.Timeline,{points:result.points,fields:[field],selected,onPick:pick,onZoom:zoom,title:field.label+'监控图',reference:selectedModel.model.limits[field.key]}))),
          h(C.Card,{title:heading+' · '+Surface.t('标准化监控趋势（6点平滑）')},h(C.Timeline,{points:normalized,fields:[{key:'t2Ratio',label:'T² / UCL',color:'#078a9b'},...selectedModel.model.limits.spe===null?[]:[{key:'speRatio',label:'SPE / UCL',color:'#8b56c3'}]],selected,onPick:pick,onZoom:zoom,title:'标准化监控趋势',reference:1})),
          h('section',{className:'panel analysis-controls'},h('h3',null,'样本贡献分析'),h(Select,{label:'贡献分析样本',value:selected===null?'':String(selected),onChange:value=>pick(Number(value)),options:sampledOptions(result.points,selected)}),sample&&h('div',{className:'pca-sample-status'},h('b',null,date(sample.time)),h('span',null,'T² '+F(sample.t2)),h('span',null,'SPE '+F(sample.spe)),h('span',{className:sample.t2Flag||sample.speFlag?'pca-alarm':'pca-within'},sample.t2Flag||sample.speFlag?[sample.t2Flag?'T²':'',sample.speFlag?'SPE':''].filter(Boolean).join(' / ')+' '+Surface.t('超限'):Surface.t('未超限')))),
          sample&&h('div',{className:'pca-chart-grid'},h(C.Card,{title:heading+' · T² '+Surface.t('变量贡献')},h(C.Bars,{columns:selectedModel.columns,values:sample.t2Contribution,title:'T²变量贡献'})),h(C.Card,{title:heading+' · SPE '+Surface.t('变量贡献率')},h(C.Bars,{columns:selectedModel.columns,values:sample.speContribution,title:'SPE变量贡献率'}))),
          h('div',{className:'pca-chart-grid'},...['t2','spe'].map(key=>h(C.Card,{key,title:heading+' · '+(key==='t2'?'T²':'SPE')+' '+Surface.t('超限贡献帕累托')},result[key+'Count']?h(C.Bars,{columns:selectedModel.columns,values:result[key+'Pareto'],pareto:true,title:key==='t2'?'T²超限贡献帕累托':'SPE超限贡献帕累托'}):h('p',{className:'analysis-empty'},'所选时段没有该类超限样本。'))))),
        selectedModel&&h('details',{className:'pca-model-details'},h('summary',null,'查看当前基准'),h(ModelInfo,{baseline:selectedModel}))));
  }
  function sampledOptions(points,selected){const indices=new Set([0,points.length-1,...points.map((_,i)=>i).filter(i=>i%Math.max(1,Math.ceil(points.length/200))===0)]);if(selected!==null)indices.add(selected);return [...indices].filter(i=>i>=0).sort((a,b)=>a-b).map(i=>({value:String(i),label:date(points[i].time)+(points[i].t2Flag||points[i].speFlag?' ●':''),literal:true}));}
  return {Page};
})();

// One combined I-MR chart. Pointer motion previews; release commits the boundary.
var CapabilitySplitChart = (() => {
  const R=Se(),h=R.createElement,M=AnalysisMath,C=CapabilityMath,P=AnalysisPlots;
  const W=1200,H=650,E=1160,T=66,MID=310,BOTTOM=565;
  function extent(values,zero=false){let lo=Infinity,hi=-Infinity;for(const v of values)if(M.finite(v)){lo=Math.min(lo,v);hi=Math.max(hi,v);}if(!M.finite(lo))return [0,1];const pad=(hi-lo)*.1||Math.max(1,Math.abs(lo)*.05);return [zero?0:lo-pad,hi+pad];}
  const text=(x,y,value,props={})=>Surface.svgText(x,y,value,{fill:"#526a7b",fontSize:13,...props});
  function drawSeries(data,xs,ys){const elements=[];let bucketId=0;const groups=new Map();for(const row of data){const id=JSON.stringify([row.phase,row.group]);if(!groups.has(id))groups.set(id,[]);groups.get(id).push(row);}
    for(const points of groups.values()){
      let segment=0;const tagged=points.filter(p=>!p.excluded).map(p=>{if(!M.finite(p.value))segment++;return {...p,segment};}),step=Math.max(1,Math.ceil(tagged.length/600)),selected=[];
      for(let i=0;i<tagged.length;i+=step){const b=tagged.slice(i,i+step).filter(p=>M.finite(p.value));if(!b.length)continue;selected.push(...[...new Set([b[0],b.at(-1),b.reduce((a,b)=>a.value<b.value?a:b),b.reduce((a,b)=>a.value>b.value?a:b)])].sort((a,b)=>a.time-b.time));}
      let d="",last=null;for(const p of selected){d+=last===p.segment?` L${xs(p.time)} ${ys(p.value)}`:` M${xs(p.time)} ${ys(p.value)}`;last=p.segment;}
      const color=points[0].phase?"#078a9b":"#477be3";elements.push(h("path",{key:"line"+bucketId++,d,stroke:color,strokeWidth:1.6,fill:"none"}));
      for(const [i,p]of selected.entries())elements.push(h("circle",{key:"p"+bucketId+"-"+i,cx:xs(p.time),cy:ys(p.value),r:data.length>200?1.6:2.8,fill:p.signal?"#d75252":color},h("title",null,`${p.phase?"之后":"之前"} · ${p.originalTime!==undefined?P.date(p.originalTime):P.date(p.time)} · ${P.format(p.value)}`)));
    }
    return elements;
  }
  function Chart({rows,column,period,before,after,onChange,onTimeMode,pointQuery}){
    const interactive=period.mode==="split",svgRef=R.useRef(null),drag=R.useRef(null),[preview,setPreview]=R.useState(null),[error,setError]=R.useState("");
    const ordered=R.useMemo(()=>interactive?rows:[...before.map(r=>({...r,originalTime:r.time})),...after.map(r=>({...r,originalTime:r.time}))].map((r,i)=>({...r,time:i})),[interactive,rows,before,after]);
    const candidates=R.useMemo(()=>[...new Set(rows.filter(r=>M.finite(r.values[column.key])).map(r=>r.time))].sort((a,b)=>a-b).slice(1),[rows,column.key]);
    const chosen=interactive?M.time(period.split):before.length,cut=preview??chosen??ordered[Math.floor(ordered.length/2)]?.time??0;
    const all=R.useMemo(()=>C.splitSequence(ordered,column.key,cut),[ordered,column.key,cut]),domains=[extent([...all.points.map(p=>p.value),...all.stats.flatMap(s=>[s.lower,s.upper,s.mean])]),extent([...all.ranges.map(p=>p.value),...all.stats.flatMap(s=>[0,s.mrUpper,s.mrMean])],true)],L=Math.max(...domains.map(d=>ChartAxes.left(ChartAxes.ticks(d[0],d[1],5)))),first=ordered[0]?.time??0,last=ordered.at(-1)?.time??first+1,xs=time=>L+(time-first)/Math.max(1,last-first)*(E-L),divider=Math.max(L,Math.min(E,xs(cut)));
    const nearest=time=>{if(!candidates.length)return null;let lo=0,hi=candidates.length-1;while(lo<hi){const mid=Math.floor((lo+hi)/2);if(candidates[mid]<time)lo=mid+1;else hi=mid;}return lo>0&&Math.abs(candidates[lo-1]-time)<=Math.abs(candidates[lo]-time)?candidates[lo-1]:candidates[lo];};
    const snap=event=>{const svg=svgRef.current,p=svg.createSVGPoint();p.x=event.clientX;p.y=event.clientY;const point=p.matrixTransform(svg.getScreenCTM().inverse());return nearest(first+(point.x-L)/(E-L)*(last-first));};
    function move(event){if(!drag.current)return;const time=snap(event);if(time!==null){drag.current.time=time;setPreview(time);}}
    function finish(event){if(!drag.current)return;const time=drag.current.time;drag.current=null;setPreview(null);if(svgRef.current.hasPointerCapture(event.pointerId))svgRef.current.releasePointerCapture(event.pointerId);if(time!==null)onChange(M.exactLocal(time));}
    function keyDown(event){if(!interactive||!candidates.length)return;const keys=["ArrowLeft","ArrowRight","Home","End"];if(!keys.includes(event.key))return;event.preventDefault();const current=nearest(cut),index=candidates.indexOf(current),step=event.shiftKey?10:1,next=event.key==="Home"?0:event.key==="End"?candidates.length-1:Math.max(0,Math.min(candidates.length-1,index+(event.key==="ArrowLeft"?-step:step)));onChange(M.exactLocal(candidates[next]));}
    function panel(isRange){const top=isRange?MID+45:T,bottom=isRange?BOTTOM:MID-34,values=isRange?all.ranges:all.points,dom=domains[isRange?1:0],ys=value=>bottom-(value-dom[0])/(dom[1]-dom[0])*(bottom-top),children=[];
      children.push(h("rect",{x:L,y:top,width:Math.max(0,divider-L),height:bottom-top,fill:"#f3f7ff"}),h("rect",{x:divider,y:top,width:Math.max(0,E-divider),height:bottom-top,fill:"#effaf8"}));
      for(const [i,tick]of ChartAxes.ticks(dom[0],dom[1],5).entries()){const v=tick.value;children.push(h("line",{key:"g"+i,x1:L,x2:E,y1:ys(v),y2:ys(v),stroke:"#e1ebf1",strokeDasharray:"3 4"}),text(L-10,ys(v)+4,tick.label,{key:"y"+i,"data-axis-tick":"y",textAnchor:"end",fontSize:12}));}
      for(const [phase,s]of all.stats.entries()){const start=phase?divider:L,end=phase?E:divider;for(const [value,label,color]of isRange?[[0,"LCL","#c17b53"],[s.mrMean,"MR̄","#598b80"],[s.mrUpper,"UCL","#c17b53"]]:[[s.lower,"LCL","#c17b53"],[s.mean,"均值","#598b80"],[s.upper,"UCL","#c17b53"]])if(M.finite(value)&&end>start){children.push(h("line",{key:`lim${phase}-${label}`,x1:start,x2:end,y1:ys(value),y2:ys(value),stroke:color,strokeDasharray:"5 4",strokeWidth:1}),text(end-5,ys(value)-4,label+" "+P.format(value),{key:`label${phase}-${label}`,textAnchor:"end",fontSize:10,fill:color}));}}
      const marked=values.map(p=>{const s=all.stats[p.phase];return {...p,signal:M.finite(p.value)&&(isRange?s.mrUpper!==null&&p.value>s.mrUpper:s.lower!==null&&(p.value<s.lower||p.value>s.upper))};});children.push(...drawSeries(marked,xs,ys),text(20,(top+bottom)/2,ChartAxes.label(isRange?"移动极差 MR":"个体值 I"+(column.unit?" / "+column.unit:""),bottom-top),{"data-axis-title":"y",transform:`rotate(-90 20 ${(top+bottom)/2})`,textAnchor:"middle",fontSize:13}));
      for(let i=0;i<5;i++){const t=first+i*(last-first)/4;children.push(text(xs(t),bottom+22,interactive?P.date(t).slice(5):String(Math.round(t)+1),{key:"x"+i,textAnchor:"middle",fontSize:11}));}return h("g",{key:String(isRange)},...children);
    }
    const canDrag=interactive&&candidates.length>0,handleValue=nearest(cut);
    return h("section",{className:"analysis-figure panel capability-comparison"},h("div",{className:"analysis-figure-head"},h("div",null,h("h3",null,Surface.chartTitle(pointQuery,[column])+" · I-MR")),h("div",{className:"button-row"},pointQuery&&h(PointExclusions.Tools,{...pointQuery,title:"I-MR 前后对比",labelled:true}),!interactive&&h("button",{className:"button small-button",onClick:onTimeMode},"按时间划分并拖动"),h("button",{className:"button small-button",onClick:()=>P.saveSvg(svgRef.current,"I-MR前后对比",true).catch(e=>setError(e.message))},"导出 PNG"),h("button",{className:"button small-button",onClick:()=>P.saveSvg(svgRef.current,"I-MR前后对比",false).catch(e=>setError(e.message))},"导出 SVG"))),
      error&&h("p",{role:"alert",className:"error-banner"},error),interactive&&!canDrag&&h("p",{className:"analysis-notice"},"至少需要两个不同采样时间的有效读数，才能拖动分界。"),h("div",{className:"analysis-svg-scroll"},h("svg",{ref:svgRef,xmlns:"http://www.w3.org/2000/svg",viewBox:`0 0 ${W} ${H}`,width:W,height:H,role:"img","aria-label":"I-MR 前后对比控制图","data-complete-chart":"true",style:{maxWidth:"100%",height:"auto",fontFamily:'"Microsoft YaHei",Arial,sans-serif'},onPointerMove:move,onPointerUp:finish,onPointerCancel:()=>{drag.current=null;setPreview(null);}},
        h("rect",{width:W,height:H,fill:"white"}),text(24,25,Surface.chartTitle(pointQuery,[column])+" · I-MR",{textAnchor:"start",fontSize:18,fontWeight:600}),text(L,49,"之前 · n="+all.stats[0].n,{fill:"#477be3"}),text(E,49,"之后 · n="+all.stats[1].n,{fill:"#078a9b",textAnchor:"end"}),panel(false),panel(true),
        h("g",{role:canDrag?"slider":undefined,tabIndex:canDrag?0:undefined,"aria-label":canDrag?"前后分界线":undefined,"aria-orientation":"horizontal","aria-valuemin":candidates[0],"aria-valuemax":candidates.at(-1),"aria-valuenow":handleValue??undefined,"aria-valuetext":interactive?M.exactLocal(cut).replace("T"," ")+"（北京时间）":"两组分界",onKeyDown:keyDown},
          h("line",{x1:divider,x2:divider,y1:T-12,y2:BOTTOM+2,stroke:"#9565c9",strokeDasharray:"7 5",strokeWidth:2}),h("circle",{cx:divider,cy:T-13,r:8,fill:"#9565c9"}),canDrag&&h("rect",{"data-split-handle":"true",x:divider-15,y:T-27,width:30,height:BOTTOM-T+32,fill:"transparent",style:{cursor:"ew-resize",touchAction:"none"},onPointerDown:event=>{event.preventDefault();svgRef.current.setPointerCapture(event.pointerId);drag.current={time:nearest(cut)};event.currentTarget.parentNode.focus({preventScroll:true});move(event);}})),
        text(W/2,615,interactive?"分界："+M.exactLocal(cut).replace("T"," ")+"（北京时间）；分界时刻归入之后":"采样顺序（两组分别按各自时间排序）",{textAnchor:"middle",fontSize:13}))),h("p",{className:"small muted"},"此图固定使用个体值 I-MR，不改变三份报告中的子组大小。虚线只改变前后划分；曲线跨过手动排除点连线，不补值，原始数据保持不变。"));
  }
  return {Chart};
})();

// Three printable capability reports built from the same audited statistics.
var CapabilityReports = (() => {
  const R=Se(),h=R.createElement,M=AnalysisMath,C=CapabilityMath,P=AnalysisPlots;
  const f=(v,d=3)=>!M.finite(v)?"—":v!==0&&Math.abs(v)<.5*10**(-d)?v.toExponential(2):v.toLocaleString("zh-CN",{maximumFractionDigits:d});
  const pText=p=>!M.finite(p)?"不可计算":p<.0001?"< 0.0001":p.toFixed(4);
  const cut=(s,n=42)=>{s=Surface.t(String(s));if(Surface.language()==="en")n=Math.floor(n*1.8);return s.length>n?s.slice(0,n-1)+"…":s;};
  const txt=(x,y,s,props={})=>Surface.svgText(x,y,String(s),{fontSize:15,fill:"#304653",...props});
  const line=(x1,y1,x2,y2,props={})=>h("line",{x1,y1,x2,y2,stroke:"#cad6dd",...props});
  function wrapped(x,y,s,width=500,size=15,color="#4c626e"){
    s=Surface.t(String(s));if(Surface.language()==="en")size=Math.min(size,13);
    const lines=[];let part="",units=0;if(Surface.language()==="en"){const capacity=Math.max(10,Math.floor(width/(size*.56)));for(const word of String(s).split(/\s+/)){if(part&&part.length+word.length+1>capacity){lines.push(part);part="";}part+=(part?" ":"")+word;}}else for(const char of String(s)){const u=char.charCodeAt(0)>255?1.8:1;if(units+u>width/(size*.56)){lines.push(part);part="";units=0;}part+=char;units+=u;}if(part)lines.push(part);
    return h("text",{x,y,fontSize:size,fill:color},...lines.map((s,i)=>h("tspan",{key:i,x,dy:i?size*1.6:0},s)));
  }
  function table(x,y,width,title,fields,before,after){
    const cols=[x+12,x+width*.57,x+width*.77,x+width*.97],step=25,items=[txt(x,y,title,{fontSize:17,fontWeight:600}),...[["统计量",cols[0],"start"],["之前",cols[1],"end"],["之后",cols[2],"end"],["变化量",cols[3],"end"]].map(([s,at,anchor],i)=>txt(at,y+29,s,{key:"head"+i,textAnchor:anchor,fontSize:14})),line(x,y+38,x+width,y+38)];
    fields.forEach(([label,key,digits=3,delta=true],i)=>{const rowY=y+61+i*step,a=before[key],b=after[key];items.push(h("g",{key:key},txt(cols[0],rowY,label,{fontSize:14}),txt(cols[1],rowY,f(a,digits),{textAnchor:"end",fontSize:14}),txt(cols[2],rowY,f(b,digits),{textAnchor:"end",fontSize:14}),txt(cols[3],rowY,delta&&M.finite(a)&&M.finite(b)?f(b-a,digits):"—",{textAnchor:"end",fontSize:14})));});
    return h("g",null,...items);
  }
  function scaleDomain(values){const v=values.filter(M.finite);if(!v.length)return [0,1];let lo=v.reduce((a,b)=>Math.min(a,b),Infinity),hi=v.reduce((a,b)=>Math.max(a,b),-Infinity),pad=(hi-lo)*.06||Math.max(1,Math.abs(lo)*.05);if(!M.finite(hi-lo)||!M.finite(pad))return [0,1];return [lo-pad,hi+pad];}
  function histPair(model,x,y,width,height,potential=false){
    const {a,b,before,after}=model,pooled=[...a.values,...b.values],bins=M.histogram(pooled),elements=[];
    if(!bins.length)return wrapped(x,y+50,"没有有效数值，无法绘制能力直方图。",width);
    const step=bins[0].to-bins[0].from,domain=scaleDomain([bins[0].from,bins.at(-1).to,before.lsl,before.usl]),L=x+48,E=x+width-12,rowH=(height-38)/2;
    const xScale=v=>L+(v-domain[0])/(domain[1]-domain[0])*(E-L);
    const sides=[a,b].map((sample,j)=>{const stats=j?after:before,counts=bins.map(()=>0);for(const v of sample.values)counts[Math.min(bins.length-1,Math.max(0,Math.floor((v-bins[0].from)/step)))]++;
      const density=(v,sigma)=>sigma>0?sample.stats.n*step*Math.exp(-.5*((v-sample.stats.mean)/sigma)**2)/(sigma*Math.sqrt(2*Math.PI)):0;
      const curve=Array.from({length:200},(_,i)=>{const v=domain[0]+i*(domain[1]-domain[0])/199;return {v,overall:density(v,stats.sd),within:potential?density(v,stats.within):0};});return {counts,curve};});
    const max=Math.max(1,...sides.flatMap(s=>[...s.counts,...s.curve.flatMap(c=>[c.overall,c.within])]))*1.08;
    sides.forEach((s,j)=>{const top=y+j*rowH+22,bottom=top+rowH-47,ys=v=>bottom-v/max*(bottom-top);elements.push(txt(x+width/2,top-9,j?"之后":"之前",{key:"label"+j,textAnchor:"middle",fontWeight:600,fontSize:14}),h("rect",{key:"frame"+j,x:L,y:top,width:E-L,height:bottom-top,"data-chart-background":"true",fill:"white",stroke:"#cbd7dd"}));
      for(let i=1;i<=3;i++)elements.push(line(L,ys(max*i/4),E,ys(max*i/4),{key:`grid${j}-${i}`,stroke:"#e4ebef"}));
      s.counts.forEach((count,i)=>{if(count)elements.push(h("rect",{key:`bar${j}-${i}`,x:xScale(bins[i].from)+.5,y:ys(count),width:Math.max(1,xScale(bins[i].to)-xScale(bins[i].from)-1),height:bottom-ys(count),fill:"#7ba5d4",fillOpacity:.8,stroke:"#547eaa",strokeWidth:.6}));});
      for(const [key,color,dash] of [["overall","#c74441",undefined],...potential?[["within","#7c8188","7 5"]]:[]])elements.push(h("path",{key:`curve${j}-${key}`,d:s.curve.map((p,i)=>`${i?"L":"M"}${xScale(p.v)} ${ys(p[key])}`).join(" "),fill:"none",stroke:color,strokeWidth:2,strokeDasharray:dash}));
      for(const [label,v]of [["LSL",before.lsl],["USL",before.usl]])if(M.finite(v))elements.push(h("g",{key:`spec${j}-${label}`},line(xScale(v),top,xScale(v),bottom,{stroke:"#d95854",strokeDasharray:"5 4"}),txt(xScale(v),top-2,label,{fontSize:11,textAnchor:"middle",fill:"#c64e4a"})));
      for(let i=0;i<5;i++){const v=domain[0]+i*(domain[1]-domain[0])/4;elements.push(txt(xScale(v),bottom+17,f(v,1),{key:`tick${j}-${i}`,fontSize:11,textAnchor:"middle"}));}
    });
    elements.push(txt(x+width/2,y+height-3,"测量值 / "+(model.unit||"无单位"),{textAnchor:"middle",fontSize:12}));return h("g",null,...elements);
  }
  function gauge(x,y,width,label,test,conclusion,alpha){
    const L=x+18,E=x+width-18,top=y+35,barH=27,at=p=>L+(Math.min(.5,Math.max(0,p))/.5)*(E-L),parts=[[0,.05,"#146b9b"],[.05,.1,"#79a9d1"],[.1,.5,"#d8e6f2"]];
    return h("g",null,txt(x+width/2,y,label,{textAnchor:"middle",fontSize:17}),...parts.map(([a,b,color],i)=>h("rect",{key:i,x:at(a),y:top,width:at(b)-at(a),height:barH,fill:color})),...[0,.05,.1,.5].map((p,i)=>h("g",{key:"tick"+i},line(at(p),top-5,at(p),top+barH+8,{stroke:"#9babba",strokeDasharray:"3 3"}),txt(at(p),top-10,p===.5?"> 0.5":String(p),{fontSize:12,textAnchor:"middle"}))),
      M.finite(test.p)&&h("g",null,line(at(test.p),top-3,at(test.p),top+barH+9,{stroke:"#e1982e",strokeWidth:3}),txt(Math.min(E-80,Math.max(L,at(test.p)-25)),top+barH+25,"P "+pText(test.p),{fontSize:13,fill:"#9a6621"})),
      wrapped(x+10,y+113,conclusion+"（α="+alpha+"）",width-20,14));
  }
  function control(points,x,y,width,height,label,zero=false){
    const L=x+52,E=x+width-10,T=y+25,B=y+height-30,domain=scaleDomain(points.flatMap(p=>[p.value,p.lower,p.upper]));if(zero)domain[0]=0;
    const xs=i=>L+(i-1)/Math.max(1,(points.at(-1)?.index??1)-1)*(E-L),ys=v=>B-(v-domain[0])/(domain[1]-domain[0])*(B-T),elements=[txt(x+width/2,y+5,label,{textAnchor:"middle",fontSize:14}),h("rect",{x:L,y:T,width:E-L,height:B-T,"data-chart-background":"true",fill:"white",stroke:"#cad6dd"})];
    for(let i=0;i<3;i++){const v=domain[0]+i*(domain[1]-domain[0])/2;elements.push(line(L,ys(v),E,ys(v),{key:"g"+i,stroke:"#e5edf1"}),txt(L-7,ys(v)+4,f(v,1),{key:"t"+i,textAnchor:"end",fontSize:11}));}
    if(!points.some(p=>M.finite(p.value)))return h("g",null,...elements,txt((L+E)/2,(T+B)/2,"有效子组不足",{textAnchor:"middle",fontSize:14}));
    const selected=[],size=Math.max(1,Math.ceil(points.length/260));let segment=0;const tagged=points.filter(p=>!p.excluded).map(p=>{if(!M.finite(p.value))segment++;return {...p,segment};});
    for(let i=0;i<tagged.length;i+=size){const block=tagged.slice(i,i+size).filter(p=>M.finite(p.value));if(!block.length)continue;selected.push(...[...new Set([block[0],block.at(-1),block.reduce((a,b)=>a.value<b.value?a:b),block.reduce((a,b)=>a.value>b.value?a:b),...block.filter(p=>p.signal).slice(0,1)])].sort((a,b)=>a.index-b.index));}
    for(const [key,color]of [["lower","#cb5b55"],["upper","#cb5b55"],["center","#3d9b77"]]){let d="",old=null;for(const p of selected){if(!M.finite(p[key])){old=null;continue;}d+=!old||old.group!==p.group?` M${xs(p.index)} ${ys(p[key])}`:` H${(xs(old.index)+xs(p.index))/2} V${ys(p[key])} H${xs(p.index)}`;old=p;}elements.push(h("path",{key,d,fill:"none",stroke:color,strokeWidth:1.2}));}
    let d="",old=null;for(const p of selected){d+=!old||old.segment!==p.segment||old.group!==p.group?` M${xs(p.index)} ${ys(p.value)}`:` L${xs(p.index)} ${ys(p.value)}`;old=p;}elements.push(h("path",{d,fill:"none",stroke:"#687780",strokeWidth:.8}));
    for(const [i,p]of selected.entries())elements.push(p.signal?h("rect",{key:"p"+i,x:xs(p.index)-3,y:ys(p.value)-3,width:6,height:6,fill:"#e34848"}):h("circle",{key:"p"+i,cx:xs(p.index),cy:ys(p.value),r:2.2,fill:"#303a40"}));
    for(let i=0;i<5;i++){const n=1+Math.round(i*((points.at(-1)?.index??1)-1)/4);elements.push(txt(xs(n),B+18,String(n),{key:"x"+i,textAnchor:"middle",fontSize:11}));}return h("g",null,...elements);
  }
  function probability(prepared,x,y,width,height,label){
    const values=[...prepared.values].sort((a,b)=>a-b),s=prepared.stats,L=x+48,E=x+width-10,T=y+25,B=y+height-30,domain=scaleDomain(values),zs=values.map((_,i)=>C.inverseNormal((i+.625)/(values.length+.25))),zmax=Math.max(2.6,Math.abs(zs[0]??0),Math.abs(zs.at(-1)??0)),xs=v=>L+(v-domain[0])/(domain[1]-domain[0])*(E-L),ys=v=>B-(v+zmax)/(2*zmax)*(B-T),out=[txt(x+width/2,y+5,label,{textAnchor:"middle",fontSize:14}),h("rect",{x:L,y:T,width:E-L,height:B-T,"data-chart-background":"true",fill:"white",stroke:"#cad6dd"})];
    for(const p of [.01,.1,.5,.9,.99]){const z=C.inverseNormal(p);if(Math.abs(z)<=zmax)out.push(line(L,ys(z),E,ys(z),{key:p,stroke:"#e4ebef"}),txt(L-5,ys(z)+3,String(Math.round(p*100))+"%",{key:"t"+p,textAnchor:"end",fontSize:10}));}
    if(s.sd>0){const za=Math.max(-zmax,(domain[0]-s.mean)/s.sd),zb=Math.min(zmax,(domain[1]-s.mean)/s.sd);out.push(line(xs(s.mean+za*s.sd),ys(za),xs(s.mean+zb*s.sd),ys(zb),{stroke:"#c6524c",strokeWidth:1.4}));}
    const step=Math.max(1,Math.ceil(values.length/900));for(let i=0;i<values.length;i++)if(i%step===0||i===values.length-1)out.push(h("circle",{key:"p"+i,cx:xs(values[i]),cy:ys(zs[i]),r:1.8,fill:"#303a40"}));
    for(let i=0;i<3;i++){const v=domain[0]+i*(domain[1]-domain[0])/2;out.push(txt(xs(v),B+18,f(v,1),{key:"x"+i,textAnchor:"middle",fontSize:10}));}return h("g",null,...out);
  }
  const processFields=[["合计 N","n",0,false],["子组大小","subgroupSize",0,false],["有效子组数","subgroups",0,false],["均值","mean",3],["标准差（整体）","sd",4],["标准差（组内）","within",4]];
  const overallFields=[["Pp","Pp"],["Ppk","Ppk"],["基准 Z 值（整体）","Zoverall"],["% 超出规格（观测值）","observedPercent"],["% 超出规格（预测值）","overallPercent"],["PPM（观测值）","observedPPM",1],["PPM（预测值）","estimatedPPM",1]];
  const withinFields=[["Cp","Cp"],["Cpk","Cpk"],["基准 Z 值（组内）","Zwithin"],["% 超出规格（预测值）","withinPercent"],["PPM（预测值）","withinPPM",1]];
  function reportSvg({kind,model}){
    const {a,b,before,after,tests,alpha,target}=model,varianceConclusion=tests.variance.p===null?"无法计算波动差异":tests.variance.p>=alpha?"未检出显著的波动差异":after.sd<before.sd?"之后的波动显著降低":"之后的波动显著增加",meanConclusion=tests.mean.p===null?"无法计算均值差异":tests.mean.p<alpha?"过程均值变化显著":"未检出显著的均值变化";
    const normalWarning=[a,b].some(p=>p.normality.p!==null&&p.normality.p<alpha),title=cut((model.beforeName===model.afterName?model.beforeName:model.beforeName+" 与 "+model.afterName)+" 的之前/之后能力比较",48),children=[h("rect",{width:1200,height:940,fill:"white"}),txt(28,32,title,{textAnchor:"start",fontSize:21,fontWeight:600}),txt(600,61,kind,{textAnchor:"middle",fontSize:18}),txt(30,88,"之前："+cut(model.beforeLabel,36)+"；"+model.beforeRange,{fontSize:12}),txt(30,107,"之后："+cut(model.afterLabel,36)+"；"+model.afterRange,{fontSize:12}),line(24,117,1176,117)];
    if(kind==="汇总报告"){
      const reduction=before.overallPercent>0&&after.overallPercent!==null?(before.overallPercent-after.overallPercent)/before.overallPercent*100:null,color=reduction===null?"#7b8e9b":reduction>=0?"#299c66":"#cf6258";
      children.push(h("polygon",{points:reduction!==null&&reduction<0?"45,225 45,174 25,174 80,130 135,174 115,174 115,225":"45,130 115,130 115,181 135,181 80,225 25,181 45,181",fill:color}),txt(80,182,reduction===null?"—":f(Math.abs(reduction),1)+"%",{textAnchor:"middle",fontSize:20,fontWeight:700,fill:"white"}),txt(155,153,reduction===null?"正态预测超规格变化":"正态预测超规格相对"+(reduction<0?"增加":"减少"),{fontSize:18}),wrapped(155,184,before.overallPercent===null||after.overallPercent===null?"填写规格限并取得有效波动估计后计算。":`由 ${f(before.overallPercent,3)}% 变为 ${f(after.overallPercent,3)}%，相差 ${f(after.overallPercent-before.overallPercent,3)} 个百分点。`,390,15),
        gauge(25,282,530,"过程标准差降低了吗？",tests.variance,varianceConclusion,alpha),gauge(25,440,530,"过程均值发生变化了吗？",tests.mean,meanConclusion,alpha),txt(40,592,"波动：中位数 Levene 双侧；均值：Welch 双侧 t 检验",{fontSize:12}),txt(290,625,"实际（整体）能力分布",{textAnchor:"middle",fontSize:17}),histPair(model,25,634,530,260,false),
        txt(885,143,"客户要求",{textAnchor:"middle",fontSize:17}),...[['规格下限',before.lsl,670],['目标',target,890],['规格上限',before.usl,1100]].map(([label,v,x])=>h("g",{key:label},txt(x,169,label,{textAnchor:"middle",fontSize:14}),txt(x,198,f(v,3),{textAnchor:"middle",fontSize:17}))),line(600,179,1170,179),
        table(600,240,570,"过程特征",[["均值","mean"],["标准差（整体）","sd",4]],before,after),table(600,385,570,"实际（整体）能力",[["Pp","Pp"],["Ppk","Ppk"],["基准 Z 值","Zoverall"],["% 超出规格（预测）","overallPercent"],["PPM（预测）","estimatedPPM",1]],before,after),
        h("rect",{x:600,y:610,width:570,height:280,fill:"#f7fafc",stroke:"#d1dee6",rx:8}),txt(620,639,"注释",{fontSize:17,fontWeight:600}),wrapped(620,670,"• "+varianceConclusion+"，P "+pText(tests.variance.p)+"。",525),wrapped(620,714,"• "+meanConclusion+"，P "+pText(tests.mean.p)+"。",525),wrapped(620,758,"• "+(normalWarning?"正态性检验拒绝正态假设，正态预测能力需谨慎解释。":"正态性未被拒绝不等于已证明服从正态分布。"),525),wrapped(620,812,"• 均值变化不等于工艺变好，需结合规格、目标和实际工况判断。",525));
    }else if(kind==="过程性能报告"){
      children.push(txt(290,150,"能力直方图",{textAnchor:"middle",fontSize:18}),histPair(model,25,166,540,570,true),line(42,770,90,770,{stroke:"#c74441",strokeWidth:2}),txt(105,775,"实际（整体）",{fontSize:14}),line(42,805,90,805,{stroke:"#7c8188",strokeWidth:2,strokeDasharray:"7 5"}),txt(105,810,"潜在（组内）",{fontSize:14}),
        table(600,145,570,"过程特征",processFields,before,after),table(600,385,570,"实际（整体）能力",overallFields,before,after),table(600,652,570,"潜在（组内）能力",withinFields,before,after));
    }else{
      children.push(txt(600,146,model.size===1?"I-MR 控制图":"Xbar-S 控制图",{textAnchor:"middle",fontSize:19}),txt(600,170,"红色方块：超出各自3σ控制限；仅执行单点超限规则",{textAnchor:"middle",fontSize:13}),
        control(a.xChart,25,194,550,170,"之前 · "+(model.size===1?"个体值":"子组均值")),control(b.xChart,625,194,550,170,"之后 · "+(model.size===1?"个体值":"子组均值")),
        control(a.sChart,25,386,550,170,"之前 · "+(model.size===1?"移动极差":"子组标准差"),true),control(b.sChart,625,386,550,170,"之后 · "+(model.size===1?"移动极差":"子组标准差"),true),
        txt(600,595,"正态概率图与 Anderson–Darling 正态性检验",{textAnchor:"middle",fontSize:19}),probability(a,25,630,350,245,"之前"),probability(b,400,630,350,245,"之后"),
        txt(970,648,"正态性检验",{textAnchor:"middle",fontSize:17}),txt(985,680,"之前",{textAnchor:"end",fontSize:14}),txt(1150,680,"之后",{textAnchor:"end",fontSize:14}),line(785,691,1170,691),
        ...[["结果",a.normality.p===null?"不可计算":a.normality.p<alpha?"拒绝正态":"未拒绝正态",b.normality.p===null?"不可计算":b.normality.p<alpha?"拒绝正态":"未拒绝正态"],["AD 统计量",f(a.normality.A2,4),f(b.normality.A2,4)],["P 值",pText(a.normality.p),pText(b.normality.p)],["均值图超限数",String(before.controlSignals),String(after.controlSignals)],["波动图超限数",String(before.sSignals),String(after.sSignals)]].map(([label,av,bv],i)=>h("g",{key:label},txt(790,720+i*27,label,{fontSize:13}),txt(985,720+i*27,av,{textAnchor:"end",fontSize:13}),txt(1150,720+i*27,bv,{textAnchor:"end",fontSize:13}))));
    }

    return h("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 1200 940",width:1200,height:940,role:"img","aria-label":kind,"data-complete-report":"true",style:{fontFamily:'"Microsoft YaHei",Arial,sans-serif',maxWidth:"100%",height:"auto"}},...children);
  }
  function Report({kind,model,pointQuery}){const ref=R.useRef(null),[error,setError]=R.useState("");return h("section",{className:"analysis-figure panel capability-report",ref,"data-report":kind},h("div",{className:"analysis-figure-head"},h("h3",null,model.beforeName+" · "+kind),h("div",{className:"button-row"},h(PointExclusions.Tools,{...pointQuery,title:kind,labelled:kind==="诊断报告"&&model.size===1}),...[false,true].map(png=>h("button",{key:String(png),className:"button small-button",onClick:()=>P.saveSvg(ref.current?.querySelector('svg[role="img"]'),kind,png).catch(e=>setError(e.message))},png?"导出 PNG":"导出 SVG")))),error&&h("p",{role:"alert",className:"error-banner"},error),h("div",{className:"analysis-svg-scroll"},reportSvg({kind,model})),h("p",{className:"analysis-mobile-hint small muted"},"可横向滑动查看完整报告，或导出图片放大。"));}
  function useAfter(id,refreshKey,api){const pointVersion=PointExclusions.useVersion();const [data,setData]=R.useState(null),[error,setError]=R.useState("");R.useEffect(()=>{let live=true;setData(null);setError("");if(id)api("/api/analytics?id="+encodeURIComponent(id)).then(v=>{if(live)setData(v);}).catch(e=>{if(live)setError(e.message);});return()=>{live=false;};},[id,refreshKey,pointVersion]);return {data,error};}
  function Workspace({rows,column,config,update,sourceName,sources,refreshKey,Field,Select,SpecFields,api}){
    const [workspace,setWorkspace]=AnalysisDrafts.usePart("capability","workspace",{period:{mode:"split",split:"",beforeFrom:"",beforeTo:"",afterFrom:"",afterTo:""},size:"10",target:"",alpha:.05,afterChoice:{sourceId:config.sourceId,key:"",group:"",from:"",to:""},splitReady:false,detailsOpen:false}),{period,size,target,alpha,afterChoice}=workspace,root=R.useRef(null),[exportError,setExportError]=R.useState("");
    const change=(key,value)=>setWorkspace(old=>({...old,[key]:typeof value==="function"?value(old[key]):value})),setPeriod=value=>change("period",value),setSize=value=>change("size",value),setTarget=value=>change("target",value),setAlpha=value=>change("alpha",value),setAfterChoice=value=>change("afterChoice",value);
    R.useEffect(()=>{if(rows.length&&!workspace.splitReady)setWorkspace(old=>({...old,splitReady:true,period:{...old.period,split:old.period.split||M.exactLocal(rows[Math.floor(rows.length/2)].time)}}));},[rows,workspace.splitReady]);
    const remote=useAfter(period.mode==="datasets"?afterChoice.sourceId:"",refreshKey,api);
    R.useEffect(()=>{if(!remote.data)return;setAfterChoice(old=>{const key=remote.data.columns.some(c=>c.key===old.key)?old.key:remote.data.columns.find(c=>c.key!==column.key)?.key??remote.data.columns[0]?.key??"",groups=[...new Set(remote.data.points.filter(r=>Object.hasOwn(r.values,key)).map(r=>r.group))];return {...old,key,group:groups.includes(old.group)?old.group:groups[0]??""};});},[remote.data,column.key]);
    const selected=R.useMemo(()=>{try{
      if(period.mode!=="datasets")return {...M.periods(rows,period),error:"",afterLabel:sourceName+" · "+column.label,afterName:column.label};
      if(!remote.data)return {error:remote.error||"正在读取之后数据…",loading:!remote.error};
      const col=remote.data.columns.find(c=>c.key===afterChoice.key);if(!col)return {error:"请选择之后指标。"};
      const same=col.unit===column.unit;if(!same&&!Gl(col.unit,column.unit))throw new Error("之前与之后指标的单位不兼容，不能直接比较能力。请先统一单位。");
      const after=M.select(remote.data.points,{...afterChoice,allGroups:false}).filter(r=>Object.hasOwn(r.values,col.key)).map(r=>({...r,originalValue:r.excludedValues?.[col.key]??r.values[col.key],originalUnit:col.unit,excludedValues:Object.hasOwn(r.excludedValues??{},col.key)?{[column.key]:r.excludedValues[col.key]}:undefined,values:{[column.key]:M.finite(r.values[col.key])?(same?r.values[col.key]:ro(r.values[col.key],col.unit,column.unit)):null}}));
      return {before:rows,after,error:"",afterName:col.label,afterLabel:remote.data.name+" · "+col.label+(same?"":"（"+col.unit+" 已换算为 "+column.unit+"）")};
    }catch(e){return {error:e.message};}},[rows,period,remote.data,remote.error,afterChoice,column.key,column.unit,sourceName]);
    const prepared=R.useMemo(()=>{if(selected.error)return {error:selected.error,loading:selected.loading};try{return {a:C.prepare(selected.before,column.key,Number(size)),b:C.prepare(selected.after,column.key,Number(size)),tests:null,error:""};}catch(e){return {error:e.message};}},[selected,size,column.key]);
    const tests=R.useMemo(()=>prepared.a?C.compare(prepared.a,prepared.b):null,[prepared]);
    const rangeOf=points=>points?.length?P.date(points[0].time)+" — "+P.date(points.at(-1).time):"无记录";
    let model=null,error=prepared.error;try{if(prepared.a){const t=target===""?null:Number(target),bounds=M.limits(config.lsl,config.usl);if(t!==null&&(!M.finite(t)||bounds.lsl!==null&&t<bounds.lsl||bounds.usl!==null&&t>bounds.usl))throw new Error("目标值须为规格范围内的有效数字，也可以留空。");model={...prepared,before:C.evaluate(prepared.a,config.lsl,config.usl),after:C.evaluate(prepared.b,config.lsl,config.usl),tests,alpha,target:t,size:Number(size),unit:column.unit,beforeRange:rangeOf(selected.before),afterRange:rangeOf(selected.after),beforeName:Surface.chartTitle(config,[column]),afterName:period.mode==="datasets"?Surface.chartTitle(afterChoice,[{label:selected.afterName}]):Surface.chartTitle(config,[column]),beforeLabel:sourceName+" · "+column.label,afterLabel:selected.afterLabel};}}catch(e){error=e.message;}
    const fields=[...processFields,["缺失值数","missing",0],["合格率（观测，%）","passRate",2],...overallFields,...withinFields];
    const context=`之前：${sourceName} · ${column.label}；之后：${selected.afterLabel??"待选择"}；统一单位：${column.unit||"无单位"}；${period.mode==="datasets"?"两组数据直接比较":period.mode==="split"?"调整时间 "+period.split:"之前 "+period.beforeFrom+" 至 "+period.beforeTo+"；之后 "+period.afterFrom+" 至 "+period.afterTo}；子组大小 ${size}；α=${alpha}。`;
    function exportHtml(){try{const reports=[...root.current.querySelectorAll('.capability-comparison svg,.capability-report svg')].map(svg=>`<section>${svg.outerHTML}</section>`).join(""),table=root.current.querySelector('.capability-table')?.outerHTML??"";P.download(`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>前后能力分析报告</title><style>body{max-width:1200px;margin:24px auto;padding:16px;font:14px/1.7 Arial,'Microsoft YaHei',sans-serif;color:#304653}svg{width:100%;height:auto}section{break-inside:avoid;page-break-after:always}table{border-collapse:collapse;width:100%}th,td{padding:8px;border:1px solid #ccd8df;text-align:left}@media print{body{margin:0}section{break-after:page}}</style><h1>前后能力分析</h1><p>${P.escape(context)}</p><p>导出时间：${P.escape(P.date(Date.now()))}（北京时间）</p>${reports}<h2>完整统计表</h2>${table}<p>均值比较：Welch 双侧 t 检验；波动比较：中位数 Levene 双侧检验。两组数据按独立样本处理，不做配对。正态性：参数估计修正的 Anderson–Darling 检验，P值为近似值。子组大小1使用 I-MR，其余使用合并子组方差并作c4修正。缺失读数所在子组及不足2个读数的尾组不参与组内估计；总体统计使用全部有效个体。控制图仅使用3σ单点超限规则。分组不能替代实际的合理子组设计；显著变化不能单独证明因果关系。</p></html>`,"前后能力分析_三份报告.html","text/html;charset=utf-8");}catch(e){setExportError(e.message);}}
    function exportStats(){const quote=v=>'"'+String(v??"").replace(/"/g,'""')+'"',values=[["统计量","之前","之后","变化量"],...fields.map(([label,key])=>[label,model.before[key],model.after[key],M.finite(model.before[key])&&M.finite(model.after[key])?model.after[key]-model.before[key]:""]),["Welch均值检验P",tests.mean.p],["Levene波动检验P",tests.variance.p],["之前AD统计量",model.a.normality.A2],["之前AD检验P",model.a.normality.p],["之后AD统计量",model.b.normality.A2],["之后AD检验P",model.b.normality.p],["子组大小",size],["显著性水平",alpha],["之前来源",model.beforeLabel],["之前样本时段",model.beforeRange],["之后来源",model.afterLabel],["之后样本时段",model.afterRange],["统一比较单位",column.unit],["规格下限",model.before.lsl],["规格上限",model.before.usl],["目标值",model.target]];P.download("\ufeff"+values.map(r=>r.map(v=>quote(typeof v==="string"&&/^[=+\-@]/.test(v)?"'"+v:v)).join(",")).join("\r\n"),"前后能力分析_统计数据.csv","text/csv;charset=utf-8");}
    function exportRaw(){const quote=v=>'"'+String(typeof v==="string"&&/^[=+\-@\t\r]/.test(v)?"'"+v:v??"").replace(/"/g,'""')+'"',records=[["时间（北京时间）","阶段","指标来源","采样分组","原始值","原单位","比较值","统一比较单位"],...selected.before.map(r=>[P.date(r.time),"之前",model.beforeLabel,r.group,r.excludedValues?.[column.key]??r.values[column.key],column.unit,r.values[column.key],column.unit]),...selected.after.map(r=>[P.date(r.time),"之后",model.afterLabel,r.group,Object.hasOwn(r,"originalValue")?r.originalValue:r.values[column.key],r.originalUnit??column.unit,r.values[column.key],column.unit])];P.download("\ufeff"+records.map(r=>r.map(quote).join(",")).join("\r\n"),"前后能力分析_原始与比较数据.csv","text/csv;charset=utf-8");}
    const pointQuery={...config,keys:[column.key],queries:period.mode==="datasets"?[{...config,keys:[column.key]},{...afterChoice,keys:[afterChoice.key],allGroups:false}]:undefined};
    const afterGroups=[...new Set(remote.data?.points.filter(r=>Object.hasOwn(r.values,afterChoice.key)).map(r=>r.group)??[])];
    return h("div",{className:"capability-workspace",ref:root},h("section",{className:"panel analysis-controls"},h("h3",null,"定义之前 / 之后"),h("div",{className:"analysis-fields"},
      h(Select,{label:"对比划分方式",value:period.mode,onChange:mode=>setPeriod({...period,mode}),options:[{value:"split",label:"按调整时间划分"},{value:"periods",label:"指定两个时段"},{value:"datasets",label:"两组数据 / 不同指标"}]}),
      period.mode==="split"?h(Field,{label:"调整时间（北京时间）",type:"datetime-local",step:"0.001",value:period.split,onChange:e=>setPeriod({...period,split:e.target.value})}):period.mode==="periods"?[["之前开始","beforeFrom"],["之前结束","beforeTo"],["之后开始","afterFrom"],["之后结束","afterTo"]].map(([label,key])=>h(Field,{key,label:label+"（北京时间）",type:"datetime-local",value:period[key],onChange:e=>setPeriod({...period,[key]:e.target.value})})):h(R.Fragment,null,
        h(Select,{label:"之后数据来源",value:afterChoice.sourceId,onChange:sourceId=>setAfterChoice({...afterChoice,sourceId,key:"",group:""}),options:sources.map(s=>({value:s.id,label:s.name}))}),h(Select,{label:"之后分析指标",value:afterChoice.key,onChange:key=>setAfterChoice({...afterChoice,key,group:remote.data?.points.find(r=>Object.hasOwn(r.values,key))?.group??""}),options:(remote.data?.columns??[]).map(c=>({value:c.key,label:c.label+(c.unit?" / "+c.unit:"")}))}),h(Select,{label:"之后采样分组",value:afterChoice.group,onChange:group=>setAfterChoice({...afterChoice,group}),options:afterGroups.map(g=>({value:g,label:g||"未分组"}))}),h(Field,{label:"之后开始（北京时间）",type:"datetime-local",value:afterChoice.from,onChange:e=>setAfterChoice({...afterChoice,from:e.target.value})}),h(Field,{label:"之后结束（北京时间）",type:"datetime-local",value:afterChoice.to,onChange:e=>setAfterChoice({...afterChoice,to:e.target.value})})),
      h(Field,{label:"子组大小",type:"number",min:1,max:100,step:1,value:size,onChange:e=>setSize(e.target.value)}),h(SpecFields,{config,update}),h(Field,{label:"目标值（可选）",type:"number",step:"any",value:target,onChange:e=>setTarget(e.target.value)}),h(Select,{label:"显著性水平 α",value:String(alpha),onChange:v=>setAlpha(Number(v)),options:[{value:"0.01",label:"0.01"},{value:"0.05",label:"0.05"},{value:"0.1",label:"0.10"}]})),
      h("p",{className:"small muted"},"之前数据使用上方所选来源、指标、采样点和时间范围。子组按同一采样分组的时间顺序连续取样；大小1为 I-MR，大小2–100为 Xbar-S。请按实际合理子组设置，不能把无关工况硬分成子组。"),h("p",{className:"small muted"},"明确空读数所在子组不参与组内估计；尾组至少2个有效值时参与，并按实际大小计算控制限。调整时刻归入之后；指定时段结束分钟包含整分钟且不能重叠。两组比较使用独立样本检验。")),
      error&&h("p",{role:prepared.loading?"status":"alert",className:prepared.loading?"analysis-notice":"error-banner"},error),exportError&&h("p",{role:"alert",className:"error-banner"},exportError),model&&h(R.Fragment,null,
        h("section",{className:"panel capability-results"},h("div",{className:"analysis-figure-head"},h("h3",null,"能力对比结果"),h("div",{className:"button-row"},h(PointExclusions.Tools,pointQuery),h("button",{className:"button primary",onClick:exportHtml},"导出分析报告"),h("button",{className:"button",onClick:exportStats},"导出统计数据"),h("button",{className:"button",onClick:exportRaw},"导出对比数据"))),
          h("p",{className:"small muted"},context),
          (model.before.n<30||model.after.n<30)&&h("p",{className:"analysis-notice"},"至少一组少于30个有效样本，结果仅作探索参考；空数据、零波动或估计自由度不足时，相应指标显示“—”。"),
          (model.a.normality.p!==null&&model.a.normality.p<alpha||model.b.normality.p!==null&&model.b.normality.p<alpha)&&h("p",{className:"analysis-notice"},"至少一组 AD 正态性检验拒绝正态假设：正态预测超规格、Z值和能力指数仅作参考，观测超规格仍按实际数据计算。"),
          h("p",{className:"small muted"},`之前有效子组 ${model.a.size===1?model.before.n:model.a.groups.length} 个，排除 ${model.a.invalidGroups} 个无效/单值尾组（其中有效个体 ${model.a.unassigned} 个）；之后有效子组 ${model.b.size===1?model.after.n:model.b.groups.length} 个，排除 ${model.b.invalidGroups} 个（其中有效个体 ${model.b.unassigned} 个）。总体统计使用全部有效个体。`),
          h("details",{className:"capability-stat-details",open:workspace.detailsOpen,onToggle:e=>change("detailsOpen",e.currentTarget.open)},h("summary",null,"完整统计表（可复制）"),h("div",{className:"table-wrap"},h("table",{className:"data-table capability-table"},h("thead",null,h("tr",null,...["统计量","之前","之后","变化量"].map(s=>h("th",{key:s},s)))),h("tbody",null,...fields.map(([label,key,digits=3])=>h("tr",{key,"data-stat":key},h("th",null,label),h("td",{"data-side":"before"},f(model.before[key],digits)),h("td",{"data-side":"after"},f(model.after[key],digits)),h("td",{"data-side":"delta"},M.finite(model.before[key])&&M.finite(model.after[key])?f(model.after[key]-model.before[key],digits):"—")))))))),
        h(CapabilitySplitChart.Chart,{rows,column,period,pointQuery,before:selected.before,after:selected.after,onChange:split=>setPeriod(old=>({...old,split})),onTimeMode:()=>setPeriod(old=>({...old,mode:"split"}))}),
        ...["汇总报告","诊断报告","过程性能报告"].map(kind=>h(Report,{key:kind,kind,model,pointQuery})),
        h("p",{className:"analysis-method small"},"均值：Welch 双侧 t 检验；波动：中位数 Levene 双侧检验，显著差异需结合标准差变化方向解释。AD 检验使用参数估计修正的近似P值。控制图只执行3σ单点超限规则，不能代替完整稳定性判断；显著变化也不能单独证明因果关系。基准Z由正态预测总超规格概率反算，不简单等于3×Cpk。")));
  }
  return {Workspace};
})();

// One-process capability over the same selection used by the time-series charts.
var ProcessCapability = (() => {
  const R=Se(),h=R.createElement,M=AnalysisMath,C=CapabilityMath,P=AnalysisPlots;
  function Panel({rows,column,config,update,Field}){
    const prepared=R.useMemo(()=>{try{return {value:C.prepare(rows,column.key,config.capabilitySize??1)};}catch(e){return {error:e.message};}},[rows,column.key,config.capabilitySize]);
    let result=null,error=prepared.error;try{if(prepared.value)result=C.evaluate(prepared.value,config.lsl,config.usl);}catch(e){error=e.message;}
    const fields=[["有效样本","n"],["缺失 / 已排除读数","missing"],["均值","mean"],["标准差（整体）","sd"],["标准差（组内）","within"],["Cp","Cp"],["Cpk","Cpk"],["Pp","Pp"],["Ppk","Ppk"],["超规格（观测，%）","observedPercent"],["超规格（整体预测，PPM）","estimatedPPM"],["超规格（组内预测，PPM）","withinPPM"]];
    const normality=prepared.value?.normality;
    function exportStats(){const quote=v=>'"'+String(v??"").replace(/"/g,'""')+'"';const records=[["统计量","数值"],...fields.map(([label,key])=>[label,result[key]]),["规格下限 LSL",result.lsl],["规格上限 USL",result.usl],["子组大小",config.capabilitySize??1],["Anderson–Darling A²",normality.A2],["正态性检验 P",normality.p]];P.download("\ufeff"+records.map(r=>r.map(quote).join(",")).join("\r\n"),"过程能力分析.csv","text/csv;charset=utf-8");}
    return h("section",{className:"process-capability"},h("section",{className:"panel analysis-controls"},h("div",{className:"analysis-figure-head"},h("div",null,h("h3",null,"过程能力分析"),h("p",{className:"small muted"},"使用上方相同的数据来源、指标、采样分组、时间范围和规格限。")),result&&h("button",{className:"button",onClick:exportStats},"导出过程能力数据")),
      h(Field,{label:"过程能力子组大小",type:"number",min:1,max:100,step:1,value:config.capabilitySize??1,onChange:e=>update({capabilitySize:e.target.value===""?"":Number(e.target.value)})}),
      h("p",{className:"small muted"},"1 使用 I-MR 估计组内标准差；2–100 按同一采样分组的时间顺序划分子组，合并子组方差并作 c4 修正。请按实际取样方式选择；上方时序 I-MR 图始终按个体值绘制。"),
      error&&h("p",{className:"error-banner",role:"alert"},error),result&&h(R.Fragment,null,
        result.lsl===null&&result.usl===null&&h("p",{className:"analysis-notice"},"请在上方填写规格下限或上限，以计算能力指数和超规格比例。单边规格可计算 Cpk / Ppk，Cp / Pp 需要双边规格。"),
        h("div",{className:"table-wrap"},h("table",{className:"data-table capability-table process-capability-table"},h("thead",null,h("tr",null,h("th",null,"统计量"),h("th",null,"当前过程"))),h("tbody",null,...fields.map(([label,key])=>h("tr",{key,"data-process-stat":key},h("th",null,label),h("td",null,P.format(result[key]))))))),
        h("p",{className:"small muted","data-process-normality":"true"},normality.p===null?"正态性检验："+normality.reason:`Anderson–Darling 正态性检验：A²=${P.format(normality.A2)}，P=${normality.p<.0001?"< 0.0001":P.format(normality.p)}。`),
        (normality.p!==null&&normality.p<.05)&&h("p",{className:"analysis-notice"},"正态性检验未通过（P < 0.05），正态预测超规格比例和能力指数仅供参考，请同时查看实际观测超规格比例。"),
        h("p",{className:"small muted"},`组内估计采用 ${prepared.value.size===1?prepared.value.movingRangeCount+" 对相邻读数":prepared.value.groups.length+" 个有效子组"}；无效子组 ${prepared.value.invalidGroups} 个。少于2个有效值或零波动时，相应指数显示“—”。`),
        h("p",{className:"analysis-method small"},"能力指数应结合过程稳定性、独立性和分布形态解释。控制限反映过程波动，规格限反映要求；两者用途不同。图形跨过手动排除点连线，但不补值；移动极差估计仍不跨越被排除的读数。"))),
      result&&h(P.Figure,{config:{...config,keys:[column.key],type:"histogram",normalized:false,title:"过程能力分布 · "+column.label},rows,columns:[column],references:[{label:"LSL",value:result.lsl},{label:"USL",value:result.usl}],normalCurves:[{mean:result.mean,sd:result.sd,label:"整体正态拟合",color:"#c94343"},{mean:result.mean,sd:result.within,label:"组内正态拟合",color:"#727b8c",dashed:true}],subtitle:"直方图使用全部有效读数；实线为整体拟合，虚线为组内拟合。"}));
  }
  return {Panel};
})();

// Daily values are computed from unique retained Excel sample timestamps,
// never from the number of polling rounds. Raw PI and daily groups stay separate.
var PIDaily = (() => {
  const offset=28800000,day=time=>Math.floor((time+offset)/86400000)*86400000-offset;
  const id=r=>JSON.stringify([r.unitId,r.group,r.time]);
  function options(value={}) {
    if(!value||typeof value!=='object'||typeof (value.group??'PI日均值')!=='string'||(value.group??'PI日均值').length>80)throw new Error('日均汇总设置无效。');
    return {enabled:value.enabled===true,group:value.group??'PI日均值',overwrite:value.overwrite===true};
  }
  function normalize(rows=[]) {
    if(!Array.isArray(rows)||rows.length>100000)throw new Error('日均值写入记录无效。');
    const seen=new Set();
    return rows.map(row=>{
      if(!row||typeof row.unitId!=='string'||!/^[\w-]{1,40}$/.test(row.unitId)||typeof row.group!=='string'||row.group.length>80||typeof row.rawGroup!=='string'||row.rawGroup.length>80||!Number.isSafeInteger(row.time)||!row.values||typeof row.values!=='object'||Array.isArray(row.values)||Object.keys(row.values).length>100)throw new Error('日均值来源记录无效。');
      const key=id(row);if(seen.has(key))throw new Error('日均值来源记录重复。');seen.add(key);
      for(const [key,value]of Object.entries(row.values))if(!/^c_\d+$/.test(key)||!AnalysisMath.finite(value))throw new Error('日均值来源记录无效。');
      return {unitId:row.unitId,group:row.group,rawGroup:row.rawGroup,time:row.time,values:{...row.values}};
    });
  }
  function update(state,job,now) {
    const config=options(job.target.daily),record=state.excelSync??{},ownership=normalize(record.dailyRows),result={days:0,added:0,updated:0,conflicts:0};
    if(!config.enabled)return {result,ownership};
    if(config.group===job.target.group)throw new Error('日均汇总与PI实时数据必须选择不同分组。');
    if(job.target.source==='lims')throw new Error('PI日均汇总请使用生产指标来源；LIMS检验位点保持各自采样口径。');
    const entry=state.datasets['ds_unit_'+job.target.unitId],columns=entry.dataset.columns.filter(c=>!c.formula&&c.source!=='lims'&&job.columns.some(input=>dwe(c,input))),keys=new Set(columns.map(c=>c.key)),wanted=new Set(job.rows.map(r=>day(r.time))),today=day(Date.now()),buckets=new Map(),oldRows=new Map(),owned=new Map(ownership.map(row=>[id(row),row]));
    for(const row of entry.points){
      const date=day(row.time);if(!wanted.has(date)||date>today)continue;
      if(row.group===config.group){if(oldRows.has(date))throw new Error('所选历史分组在同一天有多行，请选择每天一行的历史表或新建日均分组。');oldRows.set(date,row);}
      if(row.group!==job.target.group)continue;
      const sums=buckets.get(date)??new Map();
      for(const [key,value]of Object.entries(row.values))if(keys.has(key)&&AnalysisMath.finite(value)){const s=sums.get(key)??{mean:0,count:0};s.count++;s.mean+=(value-s.mean)/s.count;sums.set(key,s);}
      buckets.set(date,sums);
    }
    for(const [date,sums]of buckets){
      if(!sums.size)continue;
      let row=oldRows.get(date),fresh=!row;if(!row)row={unit:job.target.unitId,time:date,group:config.group,values:{}};
      const token=id({unitId:row.unit,group:row.group,time:row.time}),previous=owned.get(token),tracked=previous??{unitId:row.unit,group:row.group,rawGroup:job.target.group,time:row.time,values:{}};
      if(previous&&previous.rawGroup!==job.target.group)throw new Error('此日均分组已用于另一PI采样分组，请分别建立汇总分组。');
      let wrote=false;
      for(const [key,s]of sums){
        if(!AnalysisMath.finite(s.mean))throw new Error('日均值超出数值范围，本轮未写入。');
        const current=row.values[key],own=Object.hasOwn(tracked.values,key)&&current===tracked.values[key];
        if(AnalysisMath.finite(current)&&!own&&!config.overwrite){if(current!==s.mean)result.conflicts++;continue;}
        if(current!==s.mean){row.values[key]=s.mean;if(!fresh)result.updated++;wrote=true;}
        tracked.values[key]=s.mean;
      }
      if(fresh&&wrote){entry.points.push(row);result.added++;}
      if(Object.keys(tracked.values).length)owned.set(token,tracked);
      result.days++;
    }
    entry.points=Ho(entry.dataset.columns,entry.points).sort((a,b)=>a.time-b.time||a.group.localeCompare(b.group));
    if(entry.points.length>100000)throw new Error('装置历史超过100000个时间点，请先备份并缩减范围。');
    const times=entry.points.map(p=>p.time);entry.dataset={...entry.dataset,count:times.length,expectedCount:times.length,start:Math.min(...times),end:Math.max(...times),groups:[...new Set(entry.points.map(p=>p.group))].sort(),updatedAt:now};
    return {result,ownership:[...owned.values()]};
  }
  function view(state,selected){
    const config=options(selected.daily),entry=state.datasets['ds_unit_'+selected.unitId],today=day(Date.now());
    if(!entry)return {groups:[],columns:[],rows:[]};
    const groups=[...new Set(entry.points.filter(p=>p.group!==selected.group).map(p=>p.group))].sort(),columns=entry.dataset.columns.filter(c=>c.enabled&&c.source!=='lims'&&c.kind!=='limit'),owners=new Map(normalize(state.excelSync?.dailyRows).map(row=>[id(row),row])),counts=new Map();
    for(const row of entry.points){const key=JSON.stringify([row.group,day(row.time)]);counts.set(key,(counts.get(key)??0)+1);}
    const rows=config.enabled?entry.points.filter(p=>p.group===config.group).sort((a,b)=>b.time-a.time).slice(0,366).map(p=>{
      const owner=owners.get(id({unitId:p.unit,group:p.group,time:p.time}));
      return {time:p.time,values:p.values,provisional:day(p.time)===today,rawGroup:owner?.rawGroup??null,samples:owner?(counts.get(JSON.stringify([owner.rawGroup,day(p.time)]))??0):null};
    }):[];
    return {groups,columns,rows};
  }
  return {options,normalize,update,view,day};
})();

// Keep a full day of real minute readings; sample larger series without inventing data.
var LiveSeries = (() => {
  function sample(rows,key,limit=1441) {
    let segment=0,valid=0,missing=0,latest=null,min=Infinity,max=-Infinity;
    const tagged=[];
    for(const row of rows){
      if(Number.isFinite(row.excludedValues?.[key]))continue;
      if(!Object.hasOwn(row.values,key))continue;
      const value=row.values[key];
      if(!Number.isFinite(value)){segment++;missing++;continue;}
      const point={time:row.time,value,segment};tagged.push(point);valid++;latest=point;min=Math.min(min,value);max=Math.max(max,value);
    }
    // 24 hours of minute data (including an exact end point) must remain lossless.
    // Dense/longer selections keep the existing 1,000-point drawing budget.
    if(tagged.length<=limit)return {points:tagged,valid,missing,latest,min:valid?min:null,max:valid?max:null};
    const points=[],width=Math.max(1,Math.ceil(tagged.length/Math.max(1,Math.floor(Math.min(limit,1000)/4))));
    for(let i=0;i<tagged.length;i+=width){
      const end=Math.min(i+width,tagged.length);let lo=tagged[i],hi=lo;
      for(let j=i+1;j<end;j++){if(tagged[j].value<lo.value)lo=tagged[j];if(tagged[j].value>hi.value)hi=tagged[j];}
      points.push(...[...new Set([tagged[i],lo,hi,tagged[end-1]])].sort((a,b)=>a.time-b.time));
    }
    return {points,valid,missing,latest,min:valid?min:null,max:valid?max:null};
  }
  function nearest(points,time){let lo=0,hi=points.length;while(lo<hi){const mid=(lo+hi)>>>1;if(points[mid].time<time)lo=mid+1;else hi=mid;}const a=points[lo-1],b=points[lo];return a?b?time-a.time<=b.time-time?a:b:a:b;}
  return {sample,nearest};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=LiveSeries;

// Calendar/time selection math for OEE. All intervals are half-open [from,to).
var OEEMath=(()=>{
 const DAY=86400000,finite=Number.isFinite;
 function monthRange(month,now=Date.now()){
  if(typeof month!=='string'||!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)||Number(month.slice(0,4))<1900)throw new Error('OEE统计月份无效。');
  const from=Date.parse(month+'-01T00:00:00+08:00'),next=new Date(from+28800000);next.setUTCMonth(next.getUTCMonth()+1);
  const end=next.getTime()-28800000,to=Math.max(from,Math.min(end,now));return {month,from,to,end,days:(to-from)/DAY,complete:now>=end};
 }
 function union(ranges){
  if(!Array.isArray(ranges)||ranges.length>128)throw new Error('OEE时段最多128段。');
  const sorted=ranges.map(r=>{if(!r||!Number.isSafeInteger(r.from)||!Number.isSafeInteger(r.to)||r.to<=r.from||Math.abs(r.from)>8640000000000000||Math.abs(r.to)>8640000000000000)throw new Error('OEE时段起止时间无效。');return {from:r.from,to:r.to};}).sort((a,b)=>a.from-b.from),result=[];
  for(const r of sorted){const last=result.at(-1);if(last&&r.from<=last.to)last.to=Math.max(last.to,r.to);else result.push(r);}return result;
 }
 const clip=(ranges,bounds)=>union(ranges).map(r=>({from:Math.max(r.from,bounds.from),to:Math.min(r.to,bounds.to)})).filter(r=>r.to>r.from);
 function summarize({mdc,bounds,losses=[],integrate}){
  const part=bounds.days>0?integrate(bounds):{value:null,coveredHours:0},actual=bounds.days>0?(finite(part.value)?part.value:0):null,coveredHours=part.coveredHours,hours=(bounds.to-bounds.from)/3600000,target=finite(mdc)&&mdc>0?mdc*bounds.days:null;
  const items=losses.map(loss=>{
   const [range]=clip([loss],bounds);if(!range)return {...loss,tonnes:null,coverage:0};
   const data=integrate(range),durationHours=(range.to-range.from)/3600000,coverage=Math.min(1,data.coveredHours/durationHours),actual=finite(data.value)?data.value:0,tonnes=Math.max(0,mdc*durationHours/24-actual);
   return {...loss,tonnes,coverage,actual,zeroFilledHours:Math.max(0,durationHours-data.coveredHours)};
  });
  const checked=items.filter(loss=>loss.counted),countedLoss=checked.some(loss=>!finite(loss.tonnes))?null:checked.reduce((sum,loss)=>sum+loss.tonnes,0),excludedLoss=items.filter(loss=>!loss.counted&&finite(loss.tonnes)).reduce((sum,loss)=>sum+loss.tonnes,0);
  const net=target===null||countedLoss===null?null:target-countedLoss,tolerance=Math.max(Math.abs(target??0),Math.abs(countedLoss??0))*Number.EPSILON*16;
  return {days:bounds.days,actual,target,coveredHours,requestedHours:hours,zeroFilledHours:Math.max(0,hours-coveredHours),coverage:hours?Math.min(1,coveredHours/hours):null,losses:items,countedLoss,excludedLoss,oee:actual!==null&&target>0&&net!==null?(Math.abs(net)<=tolerance?0:net)/target*100:null};
 }
 return {DAY,monthRange,union,clip,summarize};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=OEEMath;

// MDC belongs to a device; OEE loss records belong to an account/month/binding.
var OEEWorkspace=(()=>{
 const M=OEEMath;
 function unit(value){
  if(value===undefined)return {mdc:null,sourceId:'',key:'',group:''};
  if(!value||typeof value!=='object'||Array.isArray(value))throw new Error('MDC设置无效。');
  const mdc=value.mdc===null||value.mdc===undefined||value.mdc===''?null:Number(value.mdc),sourceId=value.sourceId??'',key=value.key??'',group=value.group??'';
  if(mdc!==null&&(!['number','string'].includes(typeof value.mdc)||!Number.isFinite(mdc)||mdc<=0||mdc>Number.MAX_SAFE_INTEGER))throw new Error('MDC须为大于0的有效数字，单位为吨/天。');
  if(typeof sourceId!=='string'||sourceId&&!/^ds_[\w-]{1,180}$/.test(sourceId)||typeof key!=='string'||key&&!/^\w{1,100}$/.test(key)||typeof group!=='string'||group.length>80||!!sourceId!==!!key)throw new Error('OEE出料流量配置无效。');
  return {mdc,sourceId,key,group};
 }
 const signature=value=>JSON.stringify([value.unitId,value.month,value.sourceId,value.key,value.group]);
 function normalize(value){
  if(value===undefined)return {version:1,revision:0,edits:[]};
  if(!value||value.version!==1||!Number.isSafeInteger(value.revision)||value.revision<0||!Array.isArray(value.edits)||value.edits.length>2000)throw new Error('OEE筛选记录无效。');
  const seen=new Set(),edits=value.edits.map(edit=>{
   if(!edit||!/^[-\w]{1,40}$/.test(edit.unitId??''))throw new Error('OEE筛选装置无效。');
   const binding=unit(edit),bounds=M.monthRange(edit.month,Date.now());
   if(!binding.sourceId)throw new Error('OEE筛选配置无效。');
   if(!Array.isArray(edit.losses)||edit.losses.length>128)throw new Error('每个装置每月最多128项OEE损失。');
   const lossIds=new Set(),losses=edit.losses.map(loss=>{
    if(!loss||!/^loss_[\w-]{1,80}$/.test(loss.id??'')||lossIds.has(loss.id)||typeof loss.name!=='string'||!loss.name.trim()||loss.name.length>80||typeof loss.counted!=='boolean'||loss.kind!=='range')throw new Error('OEE损失项目须选择出料流量时段。');
    lossIds.add(loss.id);const base={id:loss.id,name:loss.name.trim(),counted:loss.counted,kind:loss.kind};
    const [range]=M.union([loss]);if(range.from<bounds.from||range.to>bounds.end)throw new Error('损失时段须在当前统计月份内。');return {...base,...range};
   });
   const ranges=losses.filter(loss=>loss.kind==='range').sort((a,b)=>a.from-b.from);if(ranges.some((range,i)=>i>0&&range.from<ranges[i-1].to))throw new Error('损失时段不能重叠，以免重复计算损失。');
   const result={unitId:edit.unitId,month:edit.month,sourceId:binding.sourceId,key:binding.key,group:binding.group,losses},id=signature(result);
   if(seen.has(id))throw new Error('OEE筛选记录重复。');seen.add(id);return result;
  });return {version:1,revision:value.revision,edits};
 }
 function metadata(column){const rate=xr(column.unit),mass=rate?.totalUnit?xr(rate.totalUnit):null;return column.source!=='lims'&&column.kind!=='counter'&&column.kind!=='limit'&&mass?.dimension==='mass'?{...rate,totalUnit:mass.unit}:null;}
 function choices(state){
  const result=[];
  for(const entry of Object.values(state.datasets)){
   const d=entry.dataset;if(d.status!=='ready'||d.role!=='ledger')continue;
   for(const unitId of d.unitIds){
    if(!state.settings.units.some(u=>u.id===unitId&&!u.archived))continue;
    for(const c of d.columns.filter(metadata)){
     const groups=[...new Set(entry.points.filter(p=>p.unit===unitId&&Object.hasOwn(p.values,c.key)).map(p=>p.group))].sort();
     result.push({unitId,sourceId:d.id,key:c.key,label:c.label,unit:c.unit,groups});
    }
   }
  }return result;
 }
 function frame(state,device,month,edit,now,plot=false,selectedBounds){
  const config=unit(device.oee),bounds=selectedBounds??M.monthRange(month,now),base={unitId:device.id,name:device.name,mdc:config.mdc,config,bounds,edit:edit??{losses:[]}},entry=state.datasets[config.sourceId],column=entry?.dataset.columns.find(c=>c.key===config.key),meta=column?metadata(column):null;
  let status=!config.mdc?'未设置MDC':!config.sourceId?'未选择出料流量':!entry||entry.dataset.role!=='ledger'||entry.dataset.status!=='ready'||!entry.dataset.unitIds.includes(device.id)||!meta?'出料流量来源不可用':null;
  if(status)return {...base,status,actual:null,target:null,oee:null,points:[]};
  // Use the exact selected sampling group once, even if it is also hidden in
  // Overview. Readings, sibling columns, source statistics and masks stay intact.
  const sourceRows=column.formula?FormulaDailyData.view(state,config.sourceId,entry.points,{columns:[column]}):entry.points,flowColumn=column.formula&&!FormulaFrequency.isSampled(column.formula)?{...column,flowBasis:'daily'}:column;
  const rows=PointExclusions.apply(config.sourceId,sourceRows.filter(p=>p.unit===device.id&&p.group===config.group&&Object.hasOwn(p.values,column.key))).sort((a,b)=>a.time-b.time),gaps=rows.slice(1).map((p,i)=>p.time-rows[i].time).filter(v=>v>0).sort((a,b)=>a-b),cadence=gaps.length?gaps[Math.floor((gaps.length-1)/2)]/3600000:null,integrationColumn=cadence?{...flowColumn,maxGapHours:Math.min(flowColumn.maxGapHours??24,cadence*1.5)}:flowColumn,integrate=range=>{const result=HK(rows,integrationColumn,range);return {...result,value:result.value===null?null:ro(result.value,meta.totalUnit,'t')};},summary=M.summarize({mdc:config.mdc,bounds,losses:base.edit.losses,integrate});
  status=!bounds.days?'该月份尚未开始':!summary.losses.some(loss=>loss.counted)?'未计入损失（按100%显示）':summary.oee<0?'损失超过理论产能，请核对流量':summary.coverage<.999999?'已按所选损失计算，缺失时段按0产量计':'已按所选损失计算';
  let points=[];
  if(plot&&rows.length){
   let before,after;for(const row of rows){if(row.time<bounds.from)before=row;else if(row.time>bounds.to){after=row;break;}}
   const selected=rows.filter(p=>p.time>=bounds.from&&p.time<=bounds.to),plotRows=[...before?[before]:[],...selected,...after?[after]:[]],gap=HK(rows,integrationColumn,bounds).maxGapHours*3600000,daily=new Set(DailyFlow.split(rows,flowColumn).daily),tagged=[],day=time=>Math.floor((time+28800000)/M.DAY);
   // Daily averages cover calendar days, independent of an instant-sampling
   // gap limit. Missing dates and masked values still break the displayed line.
   for(const p of plotRows){const previous=tagged.at(-1),missing=previous&&(daily.has(previous)&&daily.has(p)?day(p.time)-day(previous.time)>1:gap&&p.time-previous.time>gap);if(missing)tagged.push({time:previous.time+1,values:{[column.key]:null}});tagged.push(p);}
   points=LiveSeries.sample(tagged.map(p=>({time:p.time,values:{[column.key]:p.values[column.key]}})),column.key).points;
  }
  return {...base,...summary,status,mdcRate:ro(config.mdc,'t',meta.totalUnit)*(meta.seconds??3600)/86400,column:{key:column.key,label:column.label,unit:column.unit},points};
 }
 function compute(state,month,unitId,now=Date.now()){
  const saved=normalize(state.analytics?.oee),devices=state.settings.units.filter(u=>!u.archived),selected=devices.find(u=>u.id===unitId)??devices[0];
  const results=devices.map(device=>{const config=unit(device.oee),edit=saved.edits.find(e=>signature(e)===signature({...config,unitId:device.id,month}));return frame(state,device,month,edit,now,device===selected);});
  return {month,now,revision:saved.revision,units:results.map(({points,...rest})=>rest),chart:results.find(r=>r.unitId===selected?.id)??null};
 }
 // Overview periods may cross months. Deduct only the intersecting portion of
 // checked losses from the current outlet binding; do not average daily OEE.
 function period(state,unitId,range,now=Date.now()){
  const device=state.settings.units.find(u=>u.id===unitId&&!u.archived);if(!device)throw new Error('OEE装置不可用。');
  const previousRange=PeriodMath.previous(range),empty={count:0,mean:null};
  if(!previousRange)return {unitId,name:device.name,current:null,previous:null,comparison:{range:null,previousRange:null,current:empty,previous:empty,status:'no-range'}};
  const config=unit(device.oee),saved=normalize(state.analytics?.oee),edits=saved.edits.filter(e=>e.unitId===unitId&&e.sourceId===config.sourceId&&e.key===config.key&&e.group===config.group);
  const calculate=selected=>{
   const to=Math.max(selected.from,Math.min(selected.to,now)),bounds={from:selected.from,to,days:(to-selected.from)/M.DAY},losses=edits.flatMap(e=>e.losses.filter(l=>l.from<to&&l.to>bounds.from));
   return frame(state,device,null,{losses},now,false,bounds);
  },current=calculate(range),previous=calculate(previousRange),stats=value=>({count:value.oee!==null?1:0,mean:value.oee}),comparison={range:current.bounds,previousRange:previous.bounds,current:stats(current),previous:stats(previous),status:current.oee===null?'no-current':previous.oee===null?'no-previous':'ok'};
  return {unitId,name:device.name,current,previous,comparison};
 }
 async function request(req){
  const state=$r().state,url=new URL(req.url);
  if(req.method==='GET'){
   if(url.searchParams.get('view')==='card')return Response.json(period(state,url.searchParams.get('unitId'),yr(url.searchParams.get('from')??'',url.searchParams.get('to')??'')));
   return Response.json(url.searchParams.has('catalog')?{choices:choices(state)}:compute(state,url.searchParams.get('month')??br().slice(0,7),url.searchParams.get('unitId')));
  }
  if(req.method!=='PUT')throw new Error('OEE操作无效。');
  const body=await Ha(req),saved=normalize(state.analytics?.oee);
  if(body.expectedRevision!==saved.revision)throw new Error('OEE筛选已在其他窗口更新，请刷新后重试。');
  const device=state.settings.units.find(u=>u.id===body.unitId&&!u.archived);if(!device)throw new Error('OEE装置不可用。');
  const config=unit(device.oee),entry=state.datasets[config.sourceId],column=entry?.dataset.columns.find(c=>c.key===config.key);
  if(!config.mdc||!entry||entry.dataset.status!=='ready'||entry.dataset.role!=='ledger'||!entry.dataset.unitIds.includes(device.id)||!column||!metadata(column))throw new Error('请先在指标设置中指定MDC和有效的生产出料流量。');
  if(JSON.stringify(unit(body.expectedConfig))!==JSON.stringify(config))throw new Error('MDC或出料流量设置已变化，请刷新OEE后重新选择损失时段。');
  const edit=normalize({version:1,revision:0,edits:[{...body.edit,...config,unitId:device.id,month:body.month}]}).edits[0],edits=saved.edits.filter(e=>signature(e)!==signature(edit));
  if(edit.losses.some(loss=>loss.to>M.monthRange(body.month).to))throw new Error('损失时段不能超过当前统计截止时间。');
  if(edit.losses.length)edits.push(edit);
  const next=normalize({...saved,revision:saved.revision+1,edits});qt().analytics={...state.analytics,oee:next};
  return Response.json(compute(state,body.month,device.id));
 }
 return {unit,normalize,metadata,choices,compute,period,request};
})();

var OEEView=(()=>{
 const R=Se(),h=R.createElement,M=OEEMath,P=AnalysisPlots,fmt=value=>P.format(value),stamp=time=>AnalysisMath.exactLocal(time).replace('T',' ');
 async function api(url,method='GET',body){const response=await T0(url,{method,headers:body?{'Content-Type':'application/json'}:undefined,body:body?JSON.stringify(body):undefined}),data=await response.json();if(!response.ok)throw new Error(data.error);return data;}
 function Settings({unit,onChange,disabled}){
  const [catalog,setCatalog]=R.useState(null),[error,setError]=R.useState(''),[retry,setRetry]=R.useState(0),memory=WorkspaceMemory.useStore('oee-settings'),config=unit.oee??{mdc:null,sourceId:'',key:'',group:''};
  R.useEffect(()=>{let live=true;api('/api/oee?catalog=1').then(v=>{if(live){setCatalog(v);setError('');}}).catch(e=>live&&setError(e.message));return()=>{live=false;};},[retry,unit.id,memory.version]);
  const options=catalog?.choices.filter(c=>c.unitId===unit.id)??[],selected=options.find(c=>c.sourceId===config.sourceId&&c.key===config.key),value=config.sourceId?JSON.stringify([config.sourceId,config.key]):'',update=patch=>onChange({oee:{...config,...patch}});
  const metric=h('select',{'aria-label':'OEE出料流量',value,onChange:e=>{const choice=options.find(c=>JSON.stringify([c.sourceId,c.key])===e.target.value);update(choice?{sourceId:choice.sourceId,key:choice.key,group:choice.groups.includes(config.group)?config.group:choice.groups[0]??''}:{sourceId:'',key:'',group:''});}},h('option',{value:''},'请选择出料流量'),value&&!selected&&h('option',{value},'原出料指标已不可用'),...options.map(c=>h('option',{key:JSON.stringify([c.sourceId,c.key]),value:JSON.stringify([c.sourceId,c.key])},c.label+' / '+c.unit)));
  const group=h('select',{'aria-label':'OEE采样分组',value:config.group??'',disabled:!selected,onChange:e=>update({group:e.target.value})},!selected&&h('option',{value:config.group??''},'请先选择出料流量'),selected&&!selected.groups.includes(config.group)&&h('option',{value:config.group??''},'原分组已不可用'),...(selected?.groups??[]).map(group=>h('option',{key:group,value:group},group||'未分组')));
  return h('fieldset',{className:'oee-settings',disabled,'aria-label':'OEE / MDC设置'},h('legend',null,'月度 OEE / MDC'),h('div',{className:'mapping-grid'},h('label',{className:'form-label'},'单日最大产能 MDC（t/d）',h('input',{type:'number',min:0,step:'any','aria-label':'单日最大产能 MDC（t/d）',value:config.mdc??'',placeholder:'吨/天',onChange:e=>update({mdc:e.target.value})})),h('label',{className:'form-label'},'出料流量（生产指标）',metric),h('label',{className:'form-label'},'OEE采样分组',group)),h('div',{className:'note-line'},'随本页保存设置生效。仅选择生产质量流量，例如 kg/h 或 t/h；累计产量统一换算为吨。'),error&&h('div',{role:'alert'},error,h('button',{type:'button',className:'text-button',onClick:()=>setRetry(v=>v+1)},'重试')));
 }
 function Card({unitId,from='',to=''}){
  const [data,setData]=R.useState(null),[error,setError]=R.useState(''),[tick,setTick]=R.useState(0),memory=WorkspaceMemory.useStore('oee-card'),pointsVersion=PointExclusions.useVersion(),query=new URLSearchParams({view:'card',unitId,from,to}).toString();
  R.useEffect(()=>{const timer=setInterval(()=>setTick(v=>v+1),60000);return()=>clearInterval(timer);},[]);
  R.useEffect(()=>{let live=true;setError('');api('/api/oee?'+query).then(value=>live&&setData({...value,query})).catch(e=>live&&setError(e.message));return()=>{live=false;};},[query,tick,memory.version,pointsVersion]);
  const active=data?.query===query?data:null,current=active?.current,device=$r().state.settings.units.find(u=>u.id===unitId),number=PeriodComparison.number;
  return h('section',{className:'kpi-card kpi-0 oee-period-card','aria-label':(device?.name??'')+' · OEE','data-oee-period-card':unitId},
   h('div',{className:'kpi-top'},h('span',null,(device?.name??'')+' · OEE'),h(OverviewCards.Tools)),
   h('div',{className:'kpi-value kpi-period-value'},h('span',{'data-oee-period-value':current?.oee??''},current?number(current.oee):'—',h('small',null,'%')),active&&h(PeriodComparison.Values,{result:active.comparison,unit:'%',basis:'OEE按所选时段理论产能与已勾选损失计算，上期使用相同口径。'})),
   h('div',{className:'kpi-bottom'},h('div',null,h('span',null,'所选时段 OEE'),current?.target!=null&&h('small',null,Surface.t('计入损失')+' '+number(current.countedLoss)+' t / '+Surface.t('理论产能')+' '+number(current.target)+' t'),h('div',{className:'oee-period-status',role:error?'alert':undefined},error||current?.status||(active?'请选择起止时间':'正在读取OEE…')))));
 }
 function Page({unitId,refreshKey}){
  const [month,setMonth]=R.useState(()=>br().slice(0,7)),[selected,setSelected]=R.useState(unitId),[data,setData]=R.useState(null),[error,setError]=R.useState(''),[busy,setBusy]=R.useState(false),[tick,setTick]=R.useState(0),[mode,setMode]=R.useState('view'),[draft,setDraft]=R.useState(null),[pendingCount,setPendingCount]=R.useState(null),serial=R.useRef(0),lock=R.useRef(false),memory=WorkspaceMemory.useStore('oee'),pointsVersion=PointExclusions.useVersion();
  R.useEffect(()=>setSelected(unitId),[unitId]);
  R.useEffect(()=>{const timer=setInterval(()=>setTick(v=>v+1),60000);return()=>clearInterval(timer);},[]);
  R.useEffect(()=>{if(lock.current)return;let live=true;const request=++serial.current;api('/api/oee?'+new URLSearchParams({month,unitId:selected??''})).then(value=>{if(live&&request===serial.current){setData(value);setError('');}}).catch(e=>live&&request===serial.current&&setError(e.message));return()=>{live=false;};},[month,selected,refreshKey,memory.version,pointsVersion,tick]);
  async function saveLosses(losses){
   if(lock.current||!data?.chart)return false;lock.current=true;setBusy(true);setError('');const request=++serial.current;
   try{const value=await api('/api/oee','PUT',{unitId:data.chart.unitId,month,edit:{losses},expectedRevision:data.revision,expectedConfig:data.chart.config});if(request===serial.current)setData(value);return true;}catch(e){if(request===serial.current){setError(e.message);setTick(v=>v+1);}throw e;}finally{lock.current=false;setBusy(false);}
  }
  const matching=data?.month===month&&(!selected||data.chart?.unitId===selected||!data.units.some(row=>row.unitId===selected)),active=matching?data?.chart:null,losses=active?.losses??[];
  const scope=()=>({unitId:active.unitId,month,revision:data.revision,config:active.config});
  function newLoss(range){setDraft({id:'loss_'+crypto.randomUUID(),name:'损失'+(losses.length+1),kind:'range',counted:true,from:range.from,to:range.to,_scope:scope()});}
  function store(loss){if(JSON.stringify(loss._scope)!==JSON.stringify(scope()))return Promise.reject(new Error('OEE数据或设置已更新，请关闭窗口并重新选择损失时段。'));const next=losses.filter(l=>l.id!==loss.id).map(cleanLoss);next.push(cleanLoss(loss));return saveLosses(next);}
  function toggleLoss(loss,counted){setPendingCount({id:loss.id,counted});saveLosses(losses.map(l=>cleanLoss(l.id===loss.id?{...l,counted}:l))).catch(()=>{}).finally(()=>setPendingCount(null));}
  return h('section',{className:'panel oee-overview','aria-label':'装置月度OEE'},h('div',{className:'section-heading'},h('h2',null,'装置月度 OEE'),h('div',{className:'button-row'},h('label',{className:'form-label'},'OEE统计月份',h('input',{type:'month','aria-label':'OEE统计月份',value:month,disabled:busy||!!draft,onChange:e=>e.target.value&&setMonth(e.target.value)})),h('button',{className:'button small-button',disabled:busy,onClick:()=>setTick(v=>v+1)},'刷新OEE'))),
   h('div',{className:'note-line'},'OEE =（月度理论最大产能 − 已勾选的损失量）÷ 月度理论最大产能 ×100%。'),h('div',{className:'note-line'},'本月按月初到当前的实际时长折算天数；历史月份按完整自然月。'),error&&h('div',{role:'alert',className:'error-banner'},error),
   data?.month===month&&h('div',{className:'table-wrap'},h('table',{className:'data-table oee-table'},h('thead',null,h('tr',null,...['装置','MDC（t/d）','实际出料量（t）','计入损失（t）','理论产能（t）','统计天数','OEE','数据覆盖','状态','查看'].map(label=>h('th',{key:label},label)))),h('tbody',null,...data.units.map(row=>h('tr',{key:row.unitId,'data-oee-unit':row.unitId},
    h('th',null,row.name),h('td',null,fmt(row.mdc)),h('td',{'data-oee-stat':'actual'},fmt(row.actual)),h('td',{'data-oee-stat':'countedLoss'},fmt(row.countedLoss)),h('td',{'data-oee-stat':'target'},fmt(row.target)),h('td',{'data-oee-stat':'days'},fmt(row.days)),h('td',{'data-oee-stat':'oee'},row.oee===null?'—':fmt(row.oee)+'%'),h('td',null,row.coverage===null||row.coverage===undefined?'—':fmt(row.coverage*100)+'%'),h('td',null,row.status),h('td',null,h('button',{type:'button',className:'text-button',disabled:busy||!!draft,onClick:()=>setSelected(row.unitId),'aria-label':'查看'+row.name+'的OEE出料流量'},'查看'))))))),
   active&&h(R.Fragment,null,h('div',{className:'oee-chart-tools'},h('label',{className:'form-label'},'OEE查看装置',h('select',{'aria-label':'OEE查看装置',value:active.unitId,disabled:busy||!!draft,onChange:e=>setSelected(e.target.value)},...data.units.map(row=>h('option',{key:row.unitId,value:row.unitId},row.name)))),h('div',{className:'segmented','aria-label':'OEE曲线操作'},...[['view','查看曲线'],['select','框选损失时段']].map(([value,label])=>h('button',{key:value,type:'button','aria-pressed':mode===value,className:mode===value?'active':'',disabled:busy||!active.column,onClick:()=>setMode(value)},label)))),
    active.column?h(Chart,{frame:active,month,mode,busy:busy||!!draft,onRange:newLoss}):h('div',{className:'analysis-empty'},active.status+'。请到指标设置配置本装置的MDC及出料流量。'),
    active.column&&h('div',{className:'oee-losses'},h('div',{className:'section-heading'},h('h3',null,'损失项目'),h('span',null,'取消勾选的损失不计入OEE')),h('div',{className:'note-line'},'框选时段后，按该时段MDC对应产量减实际出料量计算损失。仅勾选的损失扣减OEE；其他时段不扣减，原始数据保留。'),h('div',{className:'table-wrap'},h('table',{className:'data-table oee-loss-table'},h('thead',null,h('tr',null,...['损失项目','时段 / 来源','损失量（t）','计入OEE','操作'].map(label=>h('th',{key:label},label)))),h('tbody',null,...losses.map(loss=>h('tr',{key:loss.id,'data-oee-loss':loss.id},h('th',null,loss.name),h('td',null,stamp(loss.from)+' — '+stamp(loss.to)),h('td',null,loss.tonnes===null?'待补齐数据':fmt(loss.tonnes)),h('td',null,h('input',{type:'checkbox','aria-label':'计入OEE：'+loss.name,checked:pendingCount?.id===loss.id?pendingCount.counted:loss.counted,disabled:busy,onChange:e=>toggleLoss(loss,e.target.checked)})),h('td',null,h('button',{type:'button',className:'text-button',disabled:busy,onClick:()=>setDraft({...cleanLoss(loss),_scope:scope()}),'aria-label':'编辑损失：'+loss.name},'编辑'),h('button',{type:'button',className:'text-button',disabled:busy,onClick:()=>saveLosses(losses.filter(l=>l.id!==loss.id).map(cleanLoss)).catch(()=>{}),'aria-label':'移除损失：'+loss.name},'移除'))))))),!losses.length&&h('div',{className:'note-line'},'尚未登记损失。按当前口径，未计入损失时OEE显示100%；请选择需要计入的损失时段。'),active.coverage<.999999&&h('div',{className:'note-line'},'所选时段没有数据的部分按0产量计；仅勾选的损失项目扣减OEE，数据覆盖率仍按实际覆盖计算。')),
    busy&&h('div',{role:'status'},'正在保存并重算OEE…')),draft&&active&&h(LossEditor,{key:draft.id,value:draft,busy,onClose:()=>!lock.current&&setDraft(null),onSave:async loss=>{if(await store(loss))setDraft(null);}}),!matching&&!error&&h('div',{role:'status'},'正在读取OEE…'));
 }
 function cleanLoss(loss){return {id:loss.id,name:loss.name,kind:'range',counted:loss.counted,from:loss.from,to:loss.to};}
 function LossEditor({value,busy,onClose,onSave}){
  const [draft,setDraft]=R.useState(value),[times,setTimes]=R.useState({from:AnalysisMath.exactLocal(value.from),to:AnalysisMath.exactLocal(value.to)}),[error,setError]=R.useState(''),update=patch=>setDraft(v=>({...v,...patch}));
  async function submit(event){event.preventDefault();setError('');try{if(!draft.name.trim())throw new Error('请填写损失项目名称。');const from=AnalysisMath.time(times.from),to=AnalysisMath.time(times.to);if(from===null||to===null||to<=from)throw new Error('请填写有效的损失起止时间。');await onSave({...draft,from,to});}catch(e){setError(e.message);}}
  return h(Vr,{title:'OEE损失项目',onClose,dismissOnBackdrop:false,closeDisabled:busy},h('form',{onSubmit:submit},h('div',{className:'modal-body'},h('label',{className:'form-label'},'损失名称',h('input',{'aria-label':'损失名称',value:draft.name,maxLength:80,disabled:busy,onChange:e=>update({name:e.target.value})})),...[["from","损失开始时间"],["to","损失结束时间"]].map(([key,label])=>h('label',{key,className:'form-label'},label,h('input',{type:'datetime-local',step:1,'aria-label':label,value:times[key],disabled:busy,onChange:e=>{const text=e.target.value;setTimes(v=>({...v,[key]:text}));}}))),h('div',{className:'note-line'},'损失量 = 该时段MDC对应产量 − 实际出料量；实际产量超过MDC时，该时段损失记为0。保存后使用完整采样数据计算。'),h('label',{className:'oee-counted-option'},h('input',{type:'checkbox','aria-label':'该损失计入OEE',checked:draft.counted,disabled:busy,onChange:e=>update({counted:e.target.checked})}),'计入OEE'),error&&h('div',{role:'alert',className:'error-banner'},error)),h('div',{className:'modal-footer'},h('button',{type:'button',className:'button',disabled:busy,onClick:onClose},'取消'),h('button',{type:'submit',className:'button primary',disabled:busy},'保存损失项目'))));
 }
 function Chart({frame,month,mode,busy,onRange}){
  const ref=R.useRef(null),svgRef=R.useRef(null),drag=R.useRef(null),[box,setBox]=R.useState(null),[hover,setHover]=R.useState(null),[error,setError]=R.useState(''),width=ChartAxes.useWidth(ref,1000,true),W=Math.max(320,width),H=360,T=52,B=290;
  const annual=YearlyMeans.use({sourceId:frame.config.sourceId,unitId:frame.unitId,keys:[frame.column.key],group:frame.config.group},[frame.column],frame.column.unit,{period:'raw',range:frame.bounds});
  const ticks=ChartAxes.ticks(...(()=>{const values=[frame.mdcRate,...frame.points.map(p=>p.value),...annual.refs.map(r=>r.value)].filter(Number.isFinite);return values.length?[Math.min(...values),Math.max(...values)]:[0,1];})(),5),L=ChartAxes.left(ticks),E=W-25,from=frame.bounds.from,to=frame.bounds.to,span=Math.max(1,to-from),x=time=>L+(time-from)/span*(E-L),low=ticks[0]?.value??0,high=ticks.at(-1)?.value??1,y=value=>B-(value-low)/Math.max(1e-12,high-low)*(B-T),clipId=R.useId().replace(/:/g,'');
  let path='',previous=null;for(const p of frame.points){path+=(p.segment===previous?'L':'M')+x(p.time).toFixed(2)+','+y(p.value).toFixed(2);previous=p.segment;}
  // SVG move commands do not paint. Give isolated samples a visible marker
  // within the same path, preserving true gaps and both export formats.
  for(const [i,p]of frame.points.entries())if(frame.points[i-1]?.segment!==p.segment&&frame.points[i+1]?.segment!==p.segment){const px=x(p.time),py=y(p.value);path+=`M${(px-2).toFixed(2)},${py.toFixed(2)}a2,2 0 1,0 4,0a2,2 0 1,0 -4,0`;}
  const position=event=>{const point=svgRef.current.createSVGPoint();point.x=event.clientX;point.y=event.clientY;return Math.max(L,Math.min(E,point.matrixTransform(svgRef.current.getScreenCTM().inverse()).x));};
  function cancel(){drag.current=null;setBox(null);}
  function down(event){if(busy||mode==='view'||event.button!==0)return;event.preventDefault();event.currentTarget.focus({preventScroll:true});const at=position(event);drag.current={at,clientX:event.clientX};setBox([at,at]);event.currentTarget.setPointerCapture(event.pointerId);}
  function move(event){const at=position(event);if(drag.current)setBox([drag.current.at,at]);else setHover(LiveSeries.nearest(frame.points,from+(at-L)/(E-L)*span)??null);}
  function up(event){const start=drag.current,at=position(event);cancel();if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);if(!start||Math.abs(event.clientX-start.clientX)<5)return;const a=from+(Math.min(start.at,at)-L)/(E-L)*span,b=from+(Math.max(start.at,at)-L)/(E-L)*span,range={from:Math.max(from,Math.round(a/60000)*60000),to:Math.min(to,Math.round(b/60000)*60000)};if(range.to>range.from)onRange(range);}
  R.useEffect(()=>{cancel();setHover(null);},[frame.unitId,month,mode]);
  const title=frame.name+' · '+frame.column.label+' · OEE · '+month;
  const timeTicks=[{value:from,label:stamp(from).slice(5)},...ChartAxes.timeTicks(from,Math.max(from+1,to),E-L,4).filter(tick=>x(tick.value)>L+80&&x(tick.value)<E-80),...to>from?[{value:to,label:stamp(to).slice(5)}]:[]];
  return h('section',{className:'analysis-figure oee-chart',ref},h('div',{className:'analysis-figure-head'},h('h3',null,title),h(YearlyMeans.Header,{model:annual},...[true,false].map(png=>h('button',{key:String(png),className:'button small-button',onClick:()=>P.saveSvg(svgRef.current,title,png).catch(e=>setError(e.message))},png?'导出 PNG':'导出 SVG')))),error&&h('div',{role:'alert'},error),
   h('svg',{ref:svgRef,xmlns:'http://www.w3.org/2000/svg',role:'img','aria-label':'OEE出料流量折线图',viewBox:`0 0 ${W} ${H}`,width:W,height:H,'data-complete-chart':'true',style:{maxWidth:'100%',height:'auto'}},h('rect',{width:W,height:H,fill:'white'}),h('text',{x:24,y:25,fontSize:14},title),h('text',{x:L,y:44,fontSize:11,fill:'#976524'},Surface.t('MDC对应流量')+'：'+fmt(frame.mdcRate)+' '+frame.column.unit),h('defs',null,h('clipPath',{id:clipId},h('rect',{x:L,y:T,width:E-L,height:B-T}))),
    h('g',{clipPath:'url(#'+clipId+')'},...frame.losses.filter(loss=>loss.kind==='range').map(loss=>h('rect',{key:loss.id,'data-oee-range':loss.counted?'counted':'not-counted',x:x(loss.from),y:T,width:x(loss.to)-x(loss.from),height:B-T,fill:loss.counted?'#d75252':'#c58d2d',fillOpacity:.13})),...ticks.map(tick=>h('line',{key:tick.value,x1:L,x2:E,y1:y(tick.value),y2:y(tick.value),stroke:'#e1ebef',strokeDasharray:'3 5'})),h('line',{'data-oee-mdc':'true',x1:L,x2:E,y1:y(frame.mdcRate),y2:y(frame.mdcRate),stroke:'#b6751e',strokeDasharray:'6 4'}),...annual.refs.map((r,i)=>h('g',{key:r.id,'data-yearly-reference':r.kind},h('line',{x1:L,x2:E,y1:y(r.value),y2:y(r.value),stroke:r.color,strokeDasharray:r.dash}),h('text',{x:E-4,y:Math.max(T+12,Math.min(B-3,y(r.value)+(i%2?13:-5))),textAnchor:'end',fontSize:10,fill:r.color},YearlyMeans.caption(r)))),h('path',{d:path,fill:'none',stroke:'#078a9b',strokeWidth:2,'data-oee-series':'true'})),
    ...ticks.map(tick=>h('text',{key:tick.value,x:L-9,y:y(tick.value)+4,textAnchor:'end',fontSize:11,'data-axis-tick':'y'},tick.label)),h('text',{x:18,y:(T+B)/2,transform:`rotate(-90 18 ${(T+B)/2})`,textAnchor:'middle',fontSize:11},frame.column.unit),...timeTicks.map(tick=>h('text',{key:tick.value,x:x(tick.value),y:B+23,textAnchor:x(tick.value)>E-30?'end':x(tick.value)<L+30?'start':'middle',fontSize:10},tick.label)),h('text',{x:(L+E)/2,y:H-12,textAnchor:'middle',fontSize:11},'时间（北京时间）'),
    h('g',{'data-live-overlay':'true',pointerEvents:'none'},box&&h('rect',{'data-oee-selection':'true',x:Math.min(...box),y:T,width:Math.abs(box[1]-box[0]),height:B-T,fill:'#d75252',fillOpacity:.18,stroke:'#d75252',strokeDasharray:'5 3'}),hover&&!box&&h('g',null,h('line',{x1:x(hover.time),x2:x(hover.time),y1:T,y2:B,stroke:'#7d8e89',strokeDasharray:'4 4'}),h('text',{x:L+8,y:T+18,fontSize:11},stamp(hover.time)+' · '+fmt(hover.value)+' '+frame.column.unit))),
    h('rect',{'data-live-interaction':'true','data-oee-interaction':'true',x:L,y:T,width:E-L,height:B-T,fill:'transparent',tabIndex:0,'aria-label':'拖动选择OEE时段',style:{cursor:busy?'wait':mode==='view'?'crosshair':'ew-resize',touchAction:mode==='view'?'pan-y':'none'},onPointerDown:down,onPointerMove:move,onPointerUp:up,onPointerCancel:cancel,onLostPointerCapture:cancel,onPointerLeave:()=>{if(!drag.current)setHover(null);},onKeyDown:e=>{if(e.key==='Escape'){e.preventDefault();cancel();}}})),!frame.points.length&&h('div',{className:'note-line'},'所选月份暂无出料流量曲线。'));
 }
 return {Settings,Page,Card};
})();

// One SVG path per metric, with pointer overlays instead of thousands of DOM points.
var LiveChart = (() => {
  const R=Se(),h=R.createElement,H=400,T=45,B=315;
  const date=t=>AnalysisMath.exactLocal(t).replace('T',' '),format=AnalysisPlots.format;
  function geometry(series,config={},references=[]){
    const W=config.width??(config.compact?720:1000),E=W-24;
    const first=series.points[0]?.time??0,last=series.points.at(-1)?.time??first;
    const from=AnalysisMath.time(config.from??''),to=AnalysisMath.time(config.to??''),bounded=from!==null&&to!==null&&to>from,x0=bounded?Math.min(from,first):first===last?first-60000:first,x1=bounded?Math.max(to,last):first===last?last+60000:last;
    const values=references.map(r=>r.value).filter(AnalysisMath.finite),min=Math.min(series.min??0,...values),max=Math.max(series.max??1,...values),axis=ChartAxes.numeric(min,max),y0=axis.min,y1=axis.max;
    const ticks=axis.ticks,L=ChartAxes.left(ticks,config.compact);
    const x=v=>L+(v-x0)/(x1-x0)*(E-L),y=v=>B-(v-y0)/(y1-y0)*(B-T);let previous=null,path='';
    for(const p of series.points){path+=(previous===p.segment?' L':' M')+x(p.time)+' '+y(p.value);previous=p.segment;}
    return {W,E,L,ticks,x,y,x0,x1,y0,y1,path,time:at=>x0+(at-L)/(E-L)*(x1-x0)};
  }
  function Chart({series,config,color,onZoom,disabled=false,title:customTitle,subtitle='',pin=true,references=[],bare=false,showPoints=false,yearlyModel=null}) {
    const ownAnnual=YearlyMeans.use(yearlyModel?{}:config,[series.column],series.column.unit,{period:'raw'}),annual=yearlyModel??ownAnnual;references=[...references,...annual.refs];const ref=R.useRef(null),drag=R.useRef(null),[hover,setHover]=R.useState(null),[selection,setSelection]=R.useState(null),[error,setError]=R.useState(''),width=ChartAxes.useWidth(ref,config.compact?720:1000,!!config.compact),g=R.useMemo(()=>geometry(series,{...config,width},references),[series,config.from,config.to,config.compact,width,JSON.stringify(references)]);
    R.useEffect(()=>{drag.current=null;setHover(null);setSelection(null);},[series,width]);
    const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
    function position(event){const box=event.currentTarget.ownerSVGElement.getBoundingClientRect();return {x:clamp((event.clientX-box.left)/box.width*g.W,g.L,g.E),y:clamp((event.clientY-box.top)/box.height*H,T,B)};}
    function move(event){const p=position(event);if(drag.current){setSelection({...drag.current,...p});return;}const point=LiveSeries.nearest(series.points,g.time(p.x));setHover(point??null);}
    function down(event){if(disabled||event.button!==0)return;const p=position(event);drag.current={startX:p.x,startY:p.y};setSelection({...drag.current,...p});setHover(null);event.currentTarget.setPointerCapture(event.pointerId);}
    function cancel(){drag.current=null;setSelection(null);setHover(null);}
    function up(event){if(!drag.current)return;const end=position(event),start=drag.current;cancel();if(event.currentTarget.hasPointerCapture?.(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);if(Math.abs(end.x-start.startX)<8)return;
      const from=Math.round(g.time(Math.min(start.startX,end.x))),to=Math.round(g.time(Math.max(start.startX,end.x)));if(to>from)onZoom({from:AnalysisMath.exactLocal(from),to:AnalysisMath.exactLocal(to),exact:true});
    }
    const title=customTitle??series.column.label+' · PI实时',heading=Surface.chartTitle(config,[series.column],title),tooltipWidth=Math.min(285,g.W-20),tooltipX=hover?clamp(g.x(hover.time)+12,10,g.W-tooltipWidth-10):10,tooltipY=hover?clamp(g.y(hover.value)-72,T,B-62):T;
    return h('section',{className:bare?'interval-daily-plot':'analysis-figure panel',ref},!bare&&h('div',{className:'analysis-figure-head'},h('div',null,h('h3',null,heading),h('p',{className:'small muted latest-reading'},'最新有效值：'+(series.latest?format(series.latest.value)+' '+series.column.unit+' · '+date(series.latest.time):'当前时段暂无有效值'))),h(YearlyMeans.Header,{model:annual},pin&&h(Dashboard.Pin,{kind:'live',config:{...config,type:'line',title,palette:Object.entries(AnalysisPlots.palettes).find(([,colors])=>colors[0]===color)?.[0]??'coast'},unitId:config.sourceId?.startsWith('ds_unit_')?config.sourceId.slice(8):'',rangeMode:config.from===ViewDefaults.today().from&&config.to===ViewDefaults.today().to?'today':'fixed'}),h(PointExclusions.Tools,{...config,title}),...[false,true].map(png=>h('button',{key:String(png),className:'button small-button',onClick:()=>AnalysisPlots.saveSvg(ref.current?.querySelector('svg[role="img"]'),heading,png).catch(e=>setError(e.message))},png?'导出 PNG':'导出 SVG')))),error&&h('p',{className:'error-banner',role:'alert'},error),
      !bare&&series.comparison&&h(PeriodComparison.Mean,{result:series.comparison,unit:series.column.unit}),
      !series.points.length?h('p',{className:'analysis-empty'},'当前时段暂无有效数值。'):h('div',{className:'analysis-svg-scroll'},h('svg',{xmlns:'http://www.w3.org/2000/svg',viewBox:`0 0 ${g.W} ${H}`,width:g.W,height:H,role:'img','aria-label':title,style:{maxWidth:'100%',height:'auto',fontFamily:'"Microsoft YaHei",Arial,sans-serif'}},
        h('rect',{width:g.W,height:H,fill:'white'}),...g.ticks.map(({value,label},i)=>h('g',{key:'y'+i},h('line',{x1:g.L,x2:g.E,y1:g.y(value),y2:g.y(value),stroke:'#e5edf1',strokeDasharray:'3 5'}),h('text',{'data-axis-tick':'y',x:g.L-10,y:g.y(value)+4,textAnchor:'end',fontSize:12,fill:'#587180'},label))),
        ...ChartAxes.timeTicks(g.x0,g.x1,g.E-g.L,config.compact?4:6).map(({value,label},i)=>h('text',{key:'x'+i,'data-axis-tick':'x',x:g.x(value),y:B+24,textAnchor:g.x(value)>g.E-25?'end':g.x(value)<g.L+25?'start':'middle',fontSize:11,fill:'#587180'},label)),
        h('line',{x1:g.L,x2:g.E,y1:B,y2:B,stroke:'#9db8c4'}),h('path',{'data-live-series':'',d:g.path,fill:'none',stroke:color,strokeWidth:2,strokeLinejoin:'round'}),
        ...references.filter(r=>AnalysisMath.finite(r.value)).map(r=>h('g',{key:r.label,'data-chart-reference':r.label,'data-yearly-reference':r.kind},h('line',{x1:g.L,x2:g.E,y1:g.y(r.value),y2:g.y(r.value),stroke:r.color??'#af7850',strokeDasharray:r.dash??'5 4'}),h('text',{x:g.E-4,y:g.y(r.value)+(r.kind==='previous'?13:-4),textAnchor:'end',fontSize:10,fill:r.color??'#af7850'},r.kind?YearlyMeans.caption(r):r.label+' '+format(r.value)))),
        (showPoints&&series.points.length<=80?series.points:series.points.length===1?series.points:[]).map(p=>h('circle',{key:p.time,'data-daily-mean-point':showPoints?p.time:undefined,'data-daily-mean-value':showPoints?p.value:undefined,cx:g.x(p.time),cy:g.y(p.value),r:3,fill:color})),
        h('text',{x:(g.L+g.E)/2,y:H-20,textAnchor:'middle',fontSize:12,fill:'#587180'},'时间（北京时间）'),h('text',{'data-axis-title':'y',x:20,y:(T+B)/2,textAnchor:'middle',fontSize:12,fill:'#587180',transform:`rotate(-90 20 ${(T+B)/2})`},h('title',null,series.column.label+(series.column.unit?' / '+series.column.unit:'')),series.column.unit),
        h('rect',{'data-live-interaction':'',x:g.L,y:T,width:g.E-g.L,height:B-T,fill:'transparent',role:'group','aria-label':'拖动框选时间段放大',tabIndex:0,style:{cursor:disabled?(bare?'default':'wait'):'crosshair',touchAction:'pan-y'},onPointerMove:move,onPointerDown:down,onPointerUp:up,onPointerCancel:cancel,onLostPointerCapture:()=>{drag.current=null;setSelection(null);},onPointerLeave:()=>{if(!drag.current)setHover(null);},onKeyDown:e=>{if(e.key==='Escape')cancel();}}),
        h('g',{'data-live-overlay':'',pointerEvents:'none'},selection&&h('rect',{'data-live-selection':'',x:Math.min(selection.startX,selection.x),y:Math.min(selection.startY,selection.y),width:Math.abs(selection.x-selection.startX),height:Math.max(2,Math.abs(selection.y-selection.startY)),fill:'#167ac2',fillOpacity:.15,stroke:'#167ac2',strokeDasharray:'5 3'}),hover&&h('g',null,h('line',{'data-live-crosshair':'time',x1:g.x(hover.time),x2:g.x(hover.time),y1:T,y2:B,stroke:'#477c96',strokeDasharray:'5 4'}),h('line',{'data-live-crosshair':'value',x1:g.L,x2:g.E,y1:g.y(hover.value),y2:g.y(hover.value),stroke:'#477c96',strokeDasharray:'5 4'}),h('circle',{cx:g.x(hover.time),cy:g.y(hover.value),r:4,fill:color,stroke:'white',strokeWidth:2}),h('g',{'data-live-tooltip':'',role:'status'},h('rect',{x:tooltipX,y:tooltipY,width:tooltipWidth,height:60,rx:7,fill:'white',stroke:'#b9d5df'}),h('text',{x:tooltipX+10,y:tooltipY+22,fontSize:12,fill:'#325363'},date(hover.time)),h('text',{x:tooltipX+10,y:tooltipY+44,fontSize:13,fill:color},format(hover.value)+' '+(series.column.unit??''))))))),
      null);
  }
  return {Chart,geometry};
})();

var LivePage = (() => {
  const R=Se(),h=R.createElement;
  const key=scope=>'workbench-live-selection:'+scope;
  function remembered(scope){try{const value=JSON.parse(localStorage.getItem(key(scope))||'{}');return {unitId:typeof value.unitId==='string'?value.unitId:'',groups:value.groups&&typeof value.groups==='object'?value.groups:{}};}catch{return {unitId:'',groups:{}};}}
  function remember(scope,unitId,group){try{LocalWorkspace.assertWorkspace(scope);const old=remembered(scope);localStorage.setItem(key(scope),JSON.stringify({unitId,groups:{...old.groups,[unitId]:group}}));}catch{}}
  async function api(params={},body){const response=await T0('/api/live-data'+(body?'':'?'+new URLSearchParams(params)),{method:body?'POST':'GET',headers:body?{'Content-Type':'application/json'}:undefined,body:body?JSON.stringify(body):undefined}),data=await response.json();if(!response.ok)throw new Error(data.error);return data;}
  function Page({refreshKey}) {
    const scope=LocalWorkspace.storageKey(),saved=R.useRef(remembered(scope)),[units,setUnits]=R.useState([]),[unit,setUnit]=R.useState(''),[group,setGroup]=R.useState(''),[range,setRange]=R.useState(()=>ViewDefaults.read('live-data:'+saved.current.unitId)?.range??ViewDefaults.today()),[frame,setFrame]=R.useState(null),[limit,setLimit]=R.useState(()=>ViewDefaults.read('live-data:'+saved.current.unitId)?.limit??6),[history,setHistory]=R.useState(()=>ViewDefaults.read('live-data:'+saved.current.unitId)?.history??[]),[error,setError]=R.useState(''),[notice,setNotice]=R.useState(''),[loading,setLoading]=R.useState(true),[busy,setBusy]=R.useState(false),[deleteMode,setDeleteMode]=R.useState('range'),[localVersion,refresh]=R.useState(0),version=PointExclusions.useVersion(),follow=R.useRef(ViewDefaults.read('live-data:'+saved.current.unitId)?.follow??true);
    function restoreTime(id){const old=ViewDefaults.read('live-data:'+id);follow.current=old?.follow??true;setRange(follow.current?ViewDefaults.today():old.range);setHistory(old?.history??[]);setLimit(old?.limit??6);}
    ViewDefaults.useRemember('live-data:'+unit,{range,follow:follow.current,history,limit},!!unit);
    R.useEffect(()=>{let live=true;api().then(data=>{if(!live)return;setUnits(data.units);const chosen=data.units.find(u=>u.id===saved.current.unitId)??data.units.find(u=>u.groups.length)??data.units[0];if(chosen){restoreTime(chosen.id);setUnit(chosen.id);setGroup(chosen.groups.includes(saved.current.groups[chosen.id])?saved.current.groups[chosen.id]:chosen.groups[0]??'');}else setLoading(false);}).catch(e=>{if(live){setError(e.message);setLoading(false);}});return()=>{live=false;};},[]);
    R.useEffect(()=>{if(unit)remember(scope,unit,group);},[unit,group]);
    R.useEffect(()=>{if(follow.current)setRange(ViewDefaults.today());},[refreshKey]);
    R.useEffect(()=>{const timer=setInterval(()=>{if(follow.current)setRange(ViewDefaults.today());},60000);return()=>clearInterval(timer);},[]);
    const params={unitId:unit,group,from:range.from,to:range.to,exact:range.exact?'1':'0',exclusive:range.exclusive?'1':'0',limit:String(limit)},query=JSON.stringify(params);let rangeError='';try{const a=AnalysisMath.time(range.from),b=AnalysisMath.time(range.to);if(a!==null&&b!==null&&a>b)throw new Error('开始时间不能晚于结束时间。');}catch(e){rangeError=e.message;}
    R.useEffect(()=>{if(!unit||rangeError)return;let live=true;setLoading(true);const timer=setTimeout(()=>api(params).then(data=>{
      if(!live)return;setUnits(data.units??units);setFrame({...data,query});setError('');
      if(data.unavailable){const chosen=data.units.find(u=>u.groups.length)??data.units[0];setUnit(chosen?.id??'');setGroup(chosen?.groups[0]??'');}
      else {const choices=data.units.find(u=>u.id===unit)?.groups??[];if(!choices.includes(group)&&choices.length)setGroup(choices[0]);}
    }).catch(e=>live&&setError(e.message)).finally(()=>live&&setLoading(false)),140);return()=>{live=false;clearTimeout(timer);};},[query,refreshKey,version,localVersion]);
    const current=frame?.query===query?frame:null,choices=units.find(u=>u.id===unit)?.groups??[],series=current?.series??[];
    function chooseUnit(id){const choice=units.find(u=>u.id===id),old=remembered(scope),next=choice?.groups.includes(old.groups[id])?old.groups[id]:choice?.groups[0]??'';remember(scope,id,next);setUnit(id);setGroup(next);setNotice('');restoreTime(id);}
    function zoom(next){follow.current=false;setHistory(old=>[...old,range].slice(-30));setRange(next);setNotice('已放大所选时间段，可继续框选，或返回上一级。');}
    function back(){const previous=history.at(-1);if(!previous)return;follow.current=false;setHistory(old=>old.slice(0,-1));setRange(previous);}
    async function csv(){setBusy(true);setError('');try{const data=await api({...params,mode:'export'});if(!Array.isArray(data.points))throw new Error('装置或采样分组已变化，请重新选择后导出。');const quote=v=>'"'+String(typeof v==='string'&&/^[=+\-@\t\r]/.test(v)?"'"+v:v??'').replace(/"/g,'""')+'"',date=t=>AnalysisMath.exactLocal(t).replace('T',' ');AnalysisPlots.download('\ufeff'+[['时间（北京时间）','分组',...data.columns.map(c=>c.label+(c.unit?' / '+c.unit:''))],...data.points.map(p=>[date(p.time),p.group,...data.columns.map(c=>p.values[c.key]??'')])].map(r=>r.map(quote).join(',')).join('\r\n'),'PI实时原始数据.csv','text/csv;charset=utf-8');}catch(e){setError(e.message);}finally{setBusy(false);}}
    async function remove(){setBusy(true);setError('');setNotice('');try{const selected={unitId:unit,group,mode:deleteMode,from:range.from,to:range.to,exact:!!range.exact,exclusive:!!range.exclusive},review=await api({}, {...selected,action:'review-delete'});
      if(!window.confirm(`删除“${review.unitName} / ${group||'未分组'}”${deleteMode==='all'?'全部':'当前时段'}的 ${review.count} 个PI采样时间点？\n这会实际删除原始采样及对应计算值，并停止此分组的同步。日均值、历史汇总和其他装置保留。\n再次开启同步后，Excel中仍存在的记录可能重新导入。`))return;
      const result=await api({}, {...selected,action:'delete',token:review.token});setNotice(`已删除 ${result.deleted} 个PI采样时间点；对应同步已停止，日均和历史汇总保留。`);refresh(v=>v+1);
    }catch(e){setError(e.message);}finally{setBusy(false);}}
    return h('div',{className:'analysis-workbench'},h('section',{className:'panel analysis-controls'},h('h2',null,'PI实时数据'),h('p',{className:'muted'},'独立查看PI采样和计算指标。日均值与历史汇总在运行总览查看。'),h('div',{className:'analysis-fields'},
      h('label',{className:'analysis-field'},h('span',null,'实时数据装置'),h('select',{'aria-label':'实时数据装置',value:unit,disabled:busy,onChange:e=>chooseUnit(e.target.value)},...units.map(u=>h('option',{key:u.id,value:u.id},u.name)))),
      h('label',{className:'analysis-field'},h('span',null,'PI采样分组'),h('select',{'aria-label':'PI采样分组',value:group,disabled:busy,onChange:e=>{setGroup(e.target.value);setHistory([]);setLimit(6);setNotice('');}},...choices.map(g=>h('option',{key:g,value:g},g||'未分组')))),
      ...[['实时开始时间','from'],['实时结束时间','to']].map(([label,name])=>h('label',{className:'analysis-field',key:name},h('span',null,label),h('input',{'aria-label':label,type:'datetime-local',step:'0.001',disabled:busy,value:range[name],onChange:e=>{follow.current=false;setHistory([]);setRange({...range,[name]:e.target.value,exact:false,exclusive:false});}})))),
      h('div',{className:'button-row'},h('button',{className:'button',disabled:busy,onClick:()=>{follow.current=true;setHistory([]);setRange(ViewDefaults.today());}},'今天24小时'),h('button',{className:'button',disabled:!history.length||busy,onClick:back},'返回上一级'),h('button',{className:'button',disabled:busy||!current?.count,onClick:csv},'导出原始数据 CSV')),
      h('p',{className:'small muted'},`当前范围 ${current?.count??0} 个采样时间点，展示 ${series.length} / ${current?.columns?.length??0} 个指标。默认显示北京时间当天00:00至次日00:00（24小时），跨日自动切换；框选或手动修改时间后暂停跟随。`),
      h('p',{className:'small muted'},'悬停显示参考线、采样时间和数值；按住鼠标左键画框放大时间段。大数据保留极值抽样绘图，放大后显示更细数据；CSV导出所选时段完整原始记录。')),
      loading&&h('p',{role:'status'},'正在读取所选时段图表…'),[error,rangeError].filter(Boolean).map(m=>h('p',{key:m,role:'alert',className:'error-banner'},m)),notice&&h('p',{role:'status',className:'analysis-notice'},notice),
      !loading&&!current?.count&&h('section',{className:'panel analysis-controls'},h('p',null,'当前装置、分组或时段暂无PI采样。请调整时段或在数据中心导入数据。')),
      ...series.map((item,index)=>h(AnalysisPlots.Boundary,{key:item.column.key,signature:query+item.points.length+':'+item.min+':'+item.max},h(LiveChart.Chart,{series:item,config:{...range,sourceId:current.sourceId,keys:[item.column.key],group,allGroups:false},color:Object.values(AnalysisPlots.palettes)[index%12][0],onZoom:zoom,disabled:busy||loading}))),
      !!current&&current.columns.length>series.length&&h('button',{className:'button',disabled:loading||busy,onClick:()=>setLimit(n=>Math.min(100,n+6))},'显示更多指标（剩余'+(current.columns.length-series.length)+'个）'),
      !!choices.length&&h('section',{className:'panel analysis-controls'},h('h3',null,'删除已导入的PI采样'),h('p',{className:'small muted'},'实际删除当前装置和分组的原始采样；保留日均值与历史汇总。删除时会停止对应同步，重新开启同步可能再次导入Excel中仍有的记录。'),h('div',{className:'button-row'},h('select',{'aria-label':'PI数据删除范围',value:deleteMode,disabled:busy,onChange:e=>setDeleteMode(e.target.value)},h('option',{value:'range'},'当前所选时段'),h('option',{value:'all'},'当前PI分组全部采样')),h('button',{className:'button',disabled:busy||!!rangeError||deleteMode==='range'&&!current?.count,onClick:remove},busy?'正在处理…':'删除PI采样数据'))));
  }
  return {Page};
})();

// PI is identified by persisted import provenance, never by guessing group names.
var LiveData = (() => {
  const R=Se(),h=R.createElement,identity=p=>JSON.stringify([p.unitId,p.group]);let seeded={scope:null,groups:[]};
  const pages=[{id:'live-data',label:'实时数据',en:'PI LIVE DATA',icon:Pm}];
  function groups(value=[]) {
    if(!Array.isArray(value)||value.length>2048)throw new Error('实时分组记录无效。');
    const map=new Map();for(const pair of value){if(!pair||!/^[-\w]{1,40}$/.test(pair.unitId??'')||typeof pair.group!=='string'||pair.group.length>80)throw new Error('实时分组记录无效。');map.set(identity(pair),{unitId:pair.unitId,group:pair.group});}if(map.size>1000)throw new Error('实时分组超过1000个。');return [...map.values()];
  }
  function provenance(state){const summary=new Set([...(state.excelSync?.dailyRows??[]),...(state.excelSync?.sources??[]).filter(s=>s.daily?.enabled).map(s=>({unitId:s.unitId,group:s.daily.group}))].map(identity));return groups([...(state.excelSync?.liveGroups??[]),...new Map((state.excelSync?.dailyRows??[]).map(r=>{const p={unitId:r.unitId,group:r.rawGroup};return [identity(p),p];})).values(),...(state.excelSync?.sources??[]).map(s=>({unitId:s.unitId,group:s.group}))]).filter(p=>!summary.has(identity(p)));}
  function seed(state){seeded={scope:LocalWorkspace.storageKey(),groups:provenance(state)};}
  function summary(workspace){
    if(seeded.scope!==LocalWorkspace.storageKey())return workspace;
    const pairs=new Set(seeded.groups.map(identity)),points=workspace.points.filter(p=>!pairs.has(identity({unitId:p.unit,group:p.group}))),allPoints=workspace.allPoints.filter(p=>!pairs.has(identity({unitId:p.unit,group:p.group}))),available=new Set(points.flatMap(p=>Object.keys(p.values)));
    return {...workspace,points,allPoints,dataset:workspace.dataset?{...workspace.dataset,columns:workspace.dataset.columns.filter(c=>available.has(c.key)),groups:[...new Set(points.map(p=>p.group))]}:null};
  }
  function catalog(state,pairs){
    const units=state.settings.units.filter(u=>!u.archived),byUnit=new Map(units.map(u=>[u.id,new Set()]));
    for(const entry of Object.values(state.datasets))if(entry.dataset.status==='ready'&&entry.dataset.role==='ledger'){
      const raw=new Set(entry.dataset.columns.filter(c=>!c.formula).map(c=>c.key));
      for(const p of entry.points)if(byUnit.has(p.unit)&&pairs.has(identity({unitId:p.unit,group:p.group}))&&Object.keys(p.values).some(k=>raw.has(k)))byUnit.get(p.unit).add(p.group);
    }
    return units.map(u=>({id:u.id,name:u.name,groups:[...byUnit.get(u.id)].sort()}));
  }
  function bounds(value){
    const from=AnalysisMath.time((value.from??'').replace(' ','T')),to=AnalysisMath.time((value.to??'').replace(' ','T'));
    if(from!==null&&to!==null&&from>to)throw new Error('开始时间不能晚于结束时间。');
    return {from:from??-Infinity,to:to===null?Infinity:to+(value.exclusive===true?0:value.exact===true?1:60000)};
  }
  function selection(state,value){
    const unitId=value.unitId,group=value.group;if(!state.settings.units.some(u=>u.id===unitId&&!u.archived)||!provenance(state).some(p=>p.unitId===unitId&&p.group===group))throw new Error('请选择已有PI采样分组。');
    if(!['range','all'].includes(value.mode))throw new Error('请选择删除当前时段或当前PI分组全部采样。');
    const range=value.mode==='all'?{from:-Infinity,to:Infinity}:bounds(value);
    if(value.mode==='range'&&(!value.from||!value.to))throw new Error('请明确要删除的起止时间。');
    const entry=state.datasets['ds_unit_'+unitId];if(!entry)throw new Error('PI数据已不存在。');
    const match=p=>p.unit===unitId&&p.group===group&&p.time>=range.from&&p.time<range.to;
    const raw=new Set(entry.dataset.columns.filter(c=>!c.formula).map(c=>c.key)),rows=entry.points.filter(p=>match(p)&&Object.keys(p.values).some(k=>raw.has(k)));
    const token=vC(JSON.stringify([unitId,group,value.mode,value.from,value.to,value.exact,entry.dataset.updatedAt,rows]));
    return {unitId,group,entry,rows,match,token};
  }
  async function remove(req){
    const state=$r().state,body=await Ha(req),selected=selection(state,body);
    if(!selected.rows.length)throw new Error('所选范围没有可删除的PI采样。');
    if(body.action==='review-delete')return Response.json({token:selected.token,count:selected.rows.length,unitName:state.settings.units.find(u=>u.id===selected.unitId).name});
    if(body.action!=='delete'||body.token!==selected.token)throw new Error('数据已变化，请重新预览删除范围后确认。');
    const staged=structuredClone(state),now=new Date().toISOString();
    for(const [id,entry]of Object.entries(staged.datasets)){
      if(entry.dataset.status!=='ready')continue;
      const points=entry.points.filter(p=>!selected.match(p));if(points.length===entry.points.length)continue;
      if(!points.length&&entry.dataset.role!=='ledger'){delete staged.datasets[id];continue;}
      entry.points=points;const times=points.map(p=>p.time);
      entry.dataset={...entry.dataset,count:points.length,expectedCount:points.length,start:times.length?Math.min(...times):0,end:times.length?Math.max(...times):0,groups:points.length?[...new Set(points.map(p=>p.group))].sort():[''],updatedAt:now};
    }
    FormulaHealth.recalculate(staged);
    const validated=DC({format:'process-studio-offline',version:1,state:staged});
    Object.assign(qt(),validated);
    return Response.json({deleted:selected.rows.length,unitId:selected.unitId,group:selected.group});
  }
  async function request(req){
    if(req.method==='POST')return remove(req);if(req.method!=='GET')throw new Error('实时数据操作无效。');
    const state=$r().state,query=new URL(req.url).searchParams,pairs=new Set(provenance(state).map(identity)),units=catalog(state,pairs),unitId=query.get('unitId');
    if(!unitId)return Response.json({units});
    if(!units.some(u=>u.id===unitId))return Response.json({units,unavailable:true,columns:[],series:[],count:0});
    const entry=state.datasets['ds_unit_'+unitId],group=query.get('group')??units.find(u=>u.id===unitId).groups[0]??'',range=bounds({from:query.get('from')??'',to:query.get('to')??'',exact:query.get('exact')==='1',exclusive:query.get('exclusive')==='1'});
    if(!entry||!pairs.has(identity({unitId,group})))return Response.json({units,unitId,group,columns:[],series:[],count:0});
    const rawKeys=new Set(entry.dataset.columns.filter(c=>!c.formula).map(c=>c.key));
    const source=entry.points.filter(p=>p.unit===unitId&&p.group===group&&p.time>=range.from&&p.time<range.to&&Object.keys(p.values).some(k=>rawKeys.has(k))).sort((a,b)=>a.time-b.time);
    const keys=new Set();for(const row of source)for(const key of Object.keys(row.values))keys.add(key);const columns=entry.dataset.columns.filter(c=>c.enabled&&c.kind!=='limit'&&keys.has(c.key));
    if(query.get('mode')==='export')return Response.json({sourceId:entry.dataset.id,unitId,group,columns,points:source});
    const count=Number(query.get('limit')??6);if(!Number.isInteger(count)||count<1||count>100)throw new Error('指标数量无效。');
    const rows=PointExclusions.apply(entry.dataset.id,source),prior=PeriodMath.previous(range),previousRows=prior?PointExclusions.apply(entry.dataset.id,entry.points.filter(p=>p.unit===unitId&&p.group===group&&p.time>=prior.from&&p.time<prior.to)):[],comparisonRows=[...rows,...previousRows],series=columns.slice(0,count).map(column=>({column,...LiveSeries.sample(rows,column.key),comparison:PeriodMath.compare(comparisonRows,column.key,range)}));
    return Response.json({units,unitId,group,sourceId:entry.dataset.id,columns,series,count:source.length});
  }
  return {pages,groups,provenance,seed,summary,request,Page:LivePage.Page};
})();

// Repair stale derived values without changing formulas or copying recipes between devices.
var FormulaHealth = (() => {
  const R=Se(),h=R.createElement,checked=new Map();
  function recalculate(state) {
    if(!Object.values(state.datasets).some(e=>e.dataset.status==='ready'&&e.dataset.role==='ledger'&&e.dataset.columns.some(c=>c.formula)))return [];
    const before=new Map(Object.values(state.datasets).filter(e=>e.dataset.status==='ready'&&e.dataset.role==='ledger').map(e=>[e.dataset.id,JSON.stringify(e.points)]));
    for(const entry of Object.values(state.datasets))if(entry.dataset.status==='ready'&&entry.dataset.role==='ledger'&&entry.dataset.columns.some(c=>c.formula))entry.points=Ho(entry.dataset.columns,entry.points);
    CrossUnit.recalculate(state);
    const changed=[];
    for(const [id,old]of before){const entry=state.datasets[id];if(JSON.stringify(entry.points)!==old){entry.dataset.updatedAt=new Date().toISOString();changed.push(id);}}
    return changed;
  }
  function ensure(revision) {
    const scope=LocalWorkspace.storageKey();if(checked.get(scope)===revision)return;
    if(!Object.values($r().state.datasets).some(e=>e.dataset.status==='ready'&&e.dataset.role==='ledger'&&e.dataset.columns.some(c=>c.formula))){checked.set(scope,revision);return;}
    const state=structuredClone($r().state),changed=recalculate(state);if(changed.length)Object.assign(qt(),state);
    checked.set(scope,changed.length?revision+1:revision);
  }
  function diagnostic(state,unitId,range={}) {
    const entry=Object.values(state.datasets).find(e=>e.dataset.role==='ledger'&&e.dataset.status==='ready'&&e.dataset.unitIds.includes(unitId));
    if(!entry)return [];
    const from=AnalysisMath.time(range.from?.replace(' ','T')),to=AnalysisMath.time(range.to?.replace(' ','T')),selected=p=>(from===null||p.time>=from)&&(to===null||p.time<=to+59999)&&(range.group===undefined||p.group===range.group);
    return entry.dataset.columns.filter(c=>c.formula).map(column=>{
      if(IntervalFormulas.is(column)){const result=IntervalFormulas.evaluate(column,yr(range.from,range.to),state),valid=Number.isFinite(result.value)?1:0;return {key:column.key,label:column.label,unit:column.unit,source:column.source??'production',valid:'按区间计算',inRange:valid,missing:1-valid,reasons:[result.reason??'先累计所选时段输入量，再代入公式。'],status:column.enabled?'区间计算':'已隐藏'};}
      const rows=entry.points.filter(p=>Object.hasOwn(p.values,column.key)),valid=rows.filter(p=>AnalysisMath.finite(p.values[column.key])),visible=valid.filter(selected),issues=new Map();
      for(const row of entry.points){const issue=row.calculationIssues?.[column.key];if(issue)issues.set(issue.message,(issues.get(issue.message)??0)+1);}
      const reasons=[...issues].sort((a,b)=>b[1]-a[1]).slice(0,3).map(([reason,count])=>reason+'（'+count+'条）');
      for(const [name,binding]of Object.entries(column.formula.bindings)){
        const source=state.datasets[binding.datasetId??entry.dataset.id],input=source?.dataset.columns.find(c=>c.key===binding.key);
        if(!input)reasons.push('引用“'+name+'”对应的指标不存在；请编辑公式重新选择。');
        else if(!source.points.some(p=>Object.hasOwn(p.values,binding.key)&&AnalysisMath.finite(p.values[binding.key])))reasons.push('输入“'+name+'”没有有效数值。');
      }
      if(!valid.length&&!reasons.length)reasons.push('没有满足条件的输入组合；请检查公式引用分组、LIMS时间轴、覆盖范围和匹配时间差。');
      if(valid.length&&!visible.length)reasons.unshift('已有计算结果，当前时间或分组筛选未覆盖。');
      if(!column.enabled)reasons.unshift('此计算指标已隐藏，请在指标设置中启用。');
      return {key:column.key,label:column.label,unit:column.unit,source:column.source??'production',valid:valid.length,inRange:visible.length,missing:rows.length-valid.length,reasons,status:!column.enabled?'已隐藏':valid.length?visible.length?'已计算':'筛选外有结果':'暂无有效结果'};
    });
  }
  async function request(req) {
    const state=$r().state,query=new URL(req.url).searchParams;
    if(req.method==='POST'){
      const body=await Ha(req);if(body.action!=='recalculate'||!state.settings.units.some(u=>!u.archived&&u.id===body.unitId))throw new Error('请选择有效装置。');
      const staged=structuredClone(state),changed=recalculate(staged);if(changed.length)Object.assign(qt(),staged);return Response.json({changed:changed.length,rows:diagnostic(staged,body.unitId)});
    }
    if(req.method!=='GET')throw new Error('公式检查操作无效。');
    const unitId=query.get('unitId')??'',units=state.settings.units.filter(u=>!u.archived);
    return Response.json({units:units.map(u=>({id:u.id,name:u.name,formulas:diagnostic(state,u.id).length})),rows:diagnostic(state,unitId,{from:query.get('from')??'',to:query.get('to')??'',...query.has('group')?{group:query.get('group')}:{} })});
  }
  function Panel({unitId,from='',to='',group,refreshKey,onChanged}) {
    const [result,setResult]=R.useState({units:[],rows:[]}),[error,setError]=R.useState(''),[notice,setNotice]=R.useState(''),[busy,setBusy]=R.useState(false);
    async function load(){const q=new URLSearchParams({unitId,from,to,...group!==undefined?{group}:{}}),r=await T0('/api/formula-health?'+q),data=await r.json();if(!r.ok)throw new Error(data.error);setResult(data);}
    R.useEffect(()=>{let live=true;load().catch(e=>live&&setError(e.message));return()=>{live=false;};},[unitId,from,to,group,refreshKey]);
    async function calculate(){setBusy(true);setError('');try{const r=await T0('/api/formula-health',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'recalculate',unitId})}),v=await r.json();if(!r.ok)throw new Error(v.error);await load();setNotice(v.changed?'已按各装置已有公式重新计算，并更新相关引用结果。':'已检查，保存的计算结果与当前输入一致。');onChanged?.();}catch(e){setError(e.message);}finally{setBusy(false);}}
    return h('section',{className:'panel analysis-controls'},h('h3',null,'公式运行检查'),h('p',{className:'muted'},'各装置使用各自创建的公式。输入更新和打开数据时会检查重算；无结果时查看引用、分组和时间条件。'),h('p',{className:'small muted'},result.units.map(u=>u.name+'：'+u.formulas+'条公式').join('；')),h('button',{className:'button',disabled:busy,onClick:calculate},busy?'正在检查公式…':'重新计算本装置公式'),error&&h('p',{className:'error-banner',role:'alert'},error),notice&&h('p',{role:'status'},notice),!result.rows.length?h('p',{className:'muted'},'当前装置没有已保存的计算公式。'):h('div',{className:'table-wrap'},h('table',{className:'data-table','aria-label':'公式运行状态'},h('thead',null,h('tr',null,...['计算指标','状态 / 来源','全部有效结果','当前范围有效结果','原因 / 提示'].map(s=>h('th',{key:s},s)))),h('tbody',null,...result.rows.map(row=>h('tr',{key:row.key},h('td',null,row.label),h('td',null,row.status+' / '+(row.source==='lims'?'LIMS检验':'生产')),h('td',null,row.valid),h('td',null,row.inRange),h('td',null,row.reasons.join('；')||'计算正常。')))))));
  }
  return {recalculate,ensure,diagnostic,request,Panel,confirm:revision=>checked.set(LocalWorkspace.storageKey(),revision)};
})();

// Validate import provenance from previously saved workspace files.
var ImportProvenance=(()=>{
  function text(value,max,label){if(typeof value!=='string'||value.length>max)throw new Error(label+'无效。');return value;}
  function target(value={}){const unitId=text(value.unitId??'',40,'目标装置'),group=text(value.group??'PI',80,'采样分组');if(unitId&&!/^[\w-]+$/.test(unitId))throw new Error('目标装置无效。');return {unitId,group,source:value.source==='lims'?'lims':'production',daily:PIDaily.options(value.daily)};}
  function normalize(value){if(value===undefined)return {version:1,target:target(),sources:[],dailyRows:[],targets:{},liveGroups:[]};if(Object.keys(value?.targets??{}).length>200)throw new Error('装置同步设置过多。');if(!value||value.version!==1||!Array.isArray(value.sources)||value.sources.length>64)throw new Error('Excel同步记录无效。');return {version:1,target:target(value.target),liveGroups:LiveData.groups(value.liveGroups??value.sources.map(s=>({unitId:s.unitId,group:s.group}))),targets:Object.fromEntries(Object.entries(value.targets??(value.target?.unitId?{[value.target.unitId]:value.target}:{})).map(([id,v])=>{const t=target(v);if(t.unitId!==id)throw new Error('装置同步设置无效。');return [id,t];})),dailyRows:PIDaily.normalize(value.dailyRows),sources:value.sources.map(s=>{
    if(!s||!/^xs_[a-f0-9]{1,32}$/.test(s.id)||!Number.isFinite(Date.parse(s.importedAt))||!Number.isSafeInteger(s.lastDataTime)||!Number.isInteger(s.count)||s.count<1||s.count>20000)throw new Error('Excel同步来源记录无效。');return {id:s.id,...target(s),filename:text(s.filename,200,'工作簿名'),sheet:text(s.sheet,100,'工作表名'),importedAt:s.importedAt,lastDataTime:s.lastDataTime,count:s.count};})};}
  return {normalize};
})();

// Read-only analysis over account-local data; saved chart recipes live in backups.
var DataAnalysis = (() => {
  const R=Se(),h=R.createElement,M=AnalysisMath,P=AnalysisPlots;
  const groups=[{id:"operations",label:"运行概览",items:["dashboard","overview","oee","live-data","trends","lims"]},
    {id:"analytics",label:"数据分析",items:["pca","timeseries","capability","plotting","charts","comparison","analysis"]},
    {id:"data",label:"数据管理",items:["data","settings"]},{id:"personal",label:"文档与个人",items:["files","profile"]}];
  const pages=[{id:"oee",label:"OEE统计",en:"OEE",icon:jo},{id:"pca",label:"PCA监控",en:"PCA",icon:jo},{id:"timeseries",label:"时序分析",en:"TIME SERIES",icon:Pm},{id:"capability",label:"前后能力分析",en:"BEFORE / AFTER",icon:jo},{id:"plotting",label:"自由作图",en:"CHART WORKSPACE",icon:Mn}];
  function Nav({items,current,onSelect,reportCount}){
    const active=groups.find(g=>g.items.includes(current))?.id,[open,setOpen]=R.useState(()=>new Set([active]));
    R.useEffect(()=>setOpen(old=>new Set([...old,active])),[active]);
    return h("nav",{className:"grouped-nav","aria-label":"工作空间导航"},...groups.map(group=>{const expanded=open.has(group.id);return h("section",{key:group.id,className:"nav-group"},
      h("button",{className:"nav-group-toggle","aria-expanded":expanded,"aria-controls":"nav-"+group.id,onClick:()=>setOpen(old=>{const next=new Set(old);next.has(group.id)?next.delete(group.id):next.add(group.id);return next;})},h("span",null,group.label),h("span",{"aria-hidden":true},expanded?"−":"+")),
      h("div",{id:"nav-"+group.id,"data-open":expanded,"aria-hidden":!expanded,inert:!expanded,className:"nav-group-items"},h("div",{className:"nav-group-clip"},h("div",{className:"nav-group-inner"},...group.items.map(id=>{const item=items.find(i=>i.id===id);return item&&h("button",{key:id,onClick:()=>onSelect(id),className:current===id?"nav-item nav-child active":"nav-item nav-child","aria-current":current===id?"page":undefined},h(item.icon,{size:17}),h("span",null,item.label),id==="reports"&&reportCount>0&&h("small",null,reportCount),current===id&&h("i"));})))));}));
  }
  const text=(value,max,label)=>{if(typeof value!=="string"||value.length>max)throw new Error(label+"格式无效。");return value;};
  function chartConfig(value){
    if(!value||typeof value!=="object"||!Object.hasOwn(P.types,value.type))throw new Error("请选择支持的图表类型。");
    const sourceId=text(value.sourceId,200,"来源"),keys=value.keys;
    if(!/^(ds_[\w-]+|raw:[a-zA-Z0-9_-]{1,40})$/.test(sourceId)||!Array.isArray(keys)||keys.length<1||keys.length>6||keys.some(k=>typeof k!=="string"||!/^\w{1,100}$/.test(k))||new Set(keys).size!==keys.length)throw new Error("请选择数据来源和1至6个指标。");
    const title=text(value.title??"",120,"标题").trim()||P.types[value.type],group=text(value.group??"*",100,"分组"),from=text(value.from??"",23,"开始时间"),to=text(value.to??"",23,"结束时间");
    const a=M.time(from),b=M.time(to);if(a!==null&&b!==null&&a>b)throw new Error("开始时间不能晚于结束时间。");
    const xKey=text(value.xKey??"",100,"横轴指标");if(value.type==="scatter"&&!/^\w{1,100}$/.test(xKey))throw new Error("请选择散点图横轴指标。");
    const {lsl,usl}=M.limits(value.lsl,value.usl);
    return {sourceId,keys,title,type:value.type,group,allGroups:value.allGroups===true||value.allGroups===undefined&&group==="*",from,to,xKey,normalized:value.normalized===true,
      palette:Object.hasOwn(P.palettes,value.palette)?value.palette:"coast",period:["day","week","month","all"].includes(value.period)?value.period:"day",
      aggregation:value.aggregation==="sum"?"sum":"mean",boxBy:value.boxBy==="group"?"group":"metric",capabilitySize:Number.isInteger(value.capabilitySize)&&value.capabilitySize>=1&&value.capabilitySize<=100?value.capabilitySize:1,bins:Number.isInteger(value.bins)&&value.bins>=5&&value.bins<=100?value.bins:0,lsl,usl};
  }
  function normalize(value){
    if(value===undefined)return {version:1,revision:0,charts:[],drafts:{},exclusionRevision:0,excludedPoints:[],dashboard:Dashboard.normalize(),pca:PCAWorkspace.normalize(),pcaData:PCAData.normalize()};
    if(!value||value.version!==1||!Number.isSafeInteger(value.revision)||value.revision<0||!Array.isArray(value.charts)||value.charts.length>24)throw new Error("作图区备份格式无效，最多保存24张图表。");
    if(value.exclusionRevision!==undefined&&(!Number.isSafeInteger(value.exclusionRevision)||value.exclusionRevision<0))throw new Error("异常点版本无效。");
    const pcaData=PCAData.normalize(value.pcaData),ids=new Set();return {version:1,...(value.yearlyMeans===undefined?{}:{yearlyMeans:YearlyMeans.normalize(value.yearlyMeans)}),...(value.oee===undefined?{}:{oee:OEEWorkspace.normalize(value.oee)}),pca:PCAWorkspace.normalize(value.pca),pcaData,dashboard:Dashboard.normalize(value.dashboard),revision:value.revision,exclusionRevision:value.exclusionRevision??0,excludedPoints:PCAData.migrateExclusions(pcaData,AnalysisPointMath.normalize(value.excludedPoints)),drafts:AnalysisDrafts.normalize(value.drafts),charts:value.charts.map(chart=>{
      if(!chart||!/^chart_[\w-]{1,80}$/.test(chart.id)||ids.has(chart.id))throw new Error("图表编号无效或重复。");ids.add(chart.id);
      for(const key of ["createdAt","updatedAt"])if(typeof chart[key]!=="string"||!Number.isFinite(Date.parse(chart[key])))throw new Error("图表保存时间无效。");
      return {...chartConfig(chart),id:chart.id,createdAt:chart.createdAt,updatedAt:chart.updatedAt};
    })};
  }
  function sources(state){
    const active=state.settings.units.filter(u=>!u.archived),units=new Map(active.map(u=>[u.id,u]));
    const datasets=Object.values(state.datasets).filter(e=>e.dataset.status==="ready"&&e.dataset.role==="ledger"&&e.dataset.unitIds.some(id=>units.has(id))).map(e=>({id:e.dataset.id,name:(units.get(e.dataset.unitIds[0])?.name??e.dataset.name)+" · 完整指标",columns:e.dataset.columns.filter(c=>c.enabled&&c.kind!=="limit"),groups:e.dataset.groups})).filter(d=>d.columns.length);
    const raw=active.filter(u=>state.records.some(r=>r.unit===u.id)).map(u=>({id:"raw:"+u.id,name:u.name+" · 日报指标",groups:[""],columns:yf(state.settings,u).map(m=>({key:m.id,label:m.label,unit:m.unit,source:"production"}))})).filter(d=>d.columns.length);
    return [...datasets,...raw,...PCAData.sources(state)];
  }
  function series(state,id,options={}){
    if(PCAData.owns(id)){const own=PCAData.series(state,id,{raw:options.raw===true});return {...own.dataset,points:own.points};}
    const meta=sources(state).find(s=>s.id===id);if(!meta)throw new Error("来源装置已停用、指标已隐藏或数据集不存在，请重新选择。");
    if(id.startsWith("raw:")){
      const unit=state.settings.units.find(u=>u.id===id.slice(4)),metrics=yf(state.settings,unit);
      return {...meta,points:state.records.filter(r=>r.unit===unit.id).map(r=>({unit:unit.id,time:St(r.date),group:"",values:Object.fromEntries(metrics.map(m=>[m.id,jmCore([r],m,unit)]))})).sort((a,b)=>a.time-b.time)};
    }
    return {...meta,points:FormulaDailyData.view(state,id,structuredClone(state.datasets[id].points),{raw:options.raw===true,columns:meta.columns})};
  }
  async function request(req){
    const state=$r().state,u=new URL(req.url),saved=normalize(state.analytics);
    if(req.method==="GET"){if(!u.searchParams.has("id"))return Response.json({sources:sources(state),...saved});const data=series(state,u.searchParams.get("id"),{raw:u.searchParams.get("raw")==="1"});return Response.json(u.searchParams.get("raw")==="1"?data:{...data,points:AnalysisPointMath.apply(data.id,data.points,saved.excludedPoints)});}
    if(req.method!=="PUT")throw new Error("分析操作无效。");
    const body=await Ha(req);
    if(["exclude-points","restore-points"].includes(body.action)){
      if(body.expectedExclusionRevision!==saved.exclusionRevision)throw new Error("异常点记录已在其他窗口更新，请关闭并重新打开选点窗口。");
      const points=AnalysisPointMath.normalize(body.points);if(!points.length)throw new Error("请先选择读数。");
      const current=new Map(saved.excludedPoints.map(p=>[AnalysisPointMath.identity(p),p]));
      if(body.action==="exclude-points"){
        const bySource=new Map();for(const p of points){const scope=p.sourceId+":"+(p.basis??"raw");if(!bySource.has(scope))bySource.set(scope,new Set(series(state,p.sourceId,{raw:p.basis!=="daily-formula"}).points.flatMap(row=>Object.keys(row.values).filter(k=>M.finite(row.values[k])).map(k=>AnalysisPointMath.identity(AnalysisPointMath.observation(p.sourceId,row,k))))));if(!bySource.get(scope).has(AnalysisPointMath.identity(p)))throw new Error("所选原始读数已变化，请重新打开选点窗口核对。");current.set(AnalysisPointMath.identity(p),p);}
      }else for(const p of points)current.delete(AnalysisPointMath.identity(p));
      const result={...saved,exclusionRevision:saved.exclusionRevision+1,excludedPoints:AnalysisPointMath.normalize([...current.values()])};qt().analytics=result;return Response.json(result);
    }
    if(body.action==="draft"){if(!["timeseries","capability","plotting"].includes(body.mode))throw new Error("分析页面无效。");if(!AnalysisDrafts.accepts(body.clientEpoch))return Response.json({discarded:true});const draft=AnalysisDrafts.normalize({[body.mode]:body.draft})[body.mode];qt().analytics={...saved,drafts:{...saved.drafts,[body.mode]:draft}};return Response.json({draft});}if(body.expectedRevision!==saved.revision)throw new Error("作图区已被其他操作更新，请刷新列表后重试。");
    let charts=[...saved.charts],id=body.id;
    if(body.action==="delete"){if(!charts.some(c=>c.id===id))throw new Error("图表已不存在，请刷新列表。");charts=charts.filter(c=>c.id!==id);}
    else if(body.action==="save"){
      const config=chartConfig(body.config),data=series(state,config.sourceId);
      if(config.keys.some(key=>!data.columns.some(c=>c.key===key))||config.type==="scatter"&&!data.columns.some(c=>c.key===config.xKey))throw new Error("所选指标已变化，请重新选择后保存。");
      const index=charts.findIndex(c=>c.id===id);if(id&&index<0)throw new Error("要修改的图表已不存在，请重新载入。");
      const now=new Date().toISOString(),chart={...config,id:id??"chart_"+crypto.randomUUID(),createdAt:index>=0?charts[index].createdAt:now,updatedAt:now};
      if(index>=0)charts[index]=chart;else charts.push(chart);
    }else throw new Error("作图区操作无效。");
    const result=normalize({...saved,revision:saved.revision+1,charts});qt().analytics=result;return Response.json(result);
  }
  async function api(url,method="GET",body){const r=await T0(url,{method,headers:body?{"Content-Type":"application/json"}:undefined,body:body?JSON.stringify(body):undefined}),data=await r.json();if(!r.ok)throw new Error(data.error);return data;}
  const defaults={sourceId:"",keys:[],title:"",type:"line",group:"",allGroups:false,from:"",to:"",xKey:"",normalized:false,palette:"coast",period:"day",aggregation:"mean",boxBy:"metric",bins:0,lsl:"",usl:"",capabilitySize:1};
  const refs=config=>[{label:"规格下限",value:config.lsl===""?null:config.lsl===null?null:Number(config.lsl),color:"#d36a5b"},{label:"规格上限",value:config.usl===""?null:config.usl===null?null:Number(config.usl),color:"#d36a5b"}];
  function Field({label,children,...props}){return h("label",{className:"analysis-field"},h("span",null,label),children??h("input",{"aria-label":label,...props}));}
  function Select({label,value,onChange,options}){return h(Field,{label},h("select",{"aria-label":label,value,onChange:e=>onChange(e.target.value)},...options.map(o=>h("option",{key:o.value,value:o.value},o.label))));}
  function SpecFields({config,update}){return h(R.Fragment,null,h(Field,{label:"规格下限 LSL",type:"number",step:"any",placeholder:"可留空",value:config.lsl??"",onChange:e=>update({lsl:e.target.value})}),h(Field,{label:"规格上限 USL",type:"number",step:"any",placeholder:"可留空",value:config.usl??"",onChange:e=>update({usl:e.target.value})}));}
  function useData(sourceId,refreshKey){const pointVersion=PointExclusions.useVersion();const [data,setData]=R.useState(null),[error,setError]=R.useState("");
    R.useEffect(()=>{let live=true;setData(null);setError("");if(sourceId)api("/api/analytics?id="+encodeURIComponent(sourceId)).then(d=>{if(live)setData(d);}).catch(e=>{if(live)setError(e.message);});return()=>{live=false;};},[sourceId,refreshKey,pointVersion]);return {data,error};}
  function csv(rows,columns,extra=()=>[""]){
    const quote=v=>'"'+String(typeof v==="string"&&/^[=+\-@\t\r]/.test(v)?"'"+v:v??"").replace(/"/g,'""')+'"';
    return "\ufeff"+[["时间（北京时间）","分组",...columns.map(c=>c.label+(c.unit?" ("+c.unit+")":"")),"时段","已排除读数（原始值）"],...rows.map(r=>[P.date(r.time),r.group,...columns.map(c=>r.values[c.key]??""),...extra(r),columns.filter(c=>Object.hasOwn(r.excludedValues??{},c.key)).map(c=>c.label+"="+r.excludedValues[c.key]).join("；")])].map(row=>row.map(quote).join(",")).join("\r\n");
  }
  function exportReport(element,title,extra=""){
    const figures=[...element.querySelectorAll(".analysis-figure")].filter(el=>el.querySelector('svg[role="img"]')).map(el=>`<section><h2>${P.escape(el.querySelector("h3")?.textContent??"")}</h2><p>${P.escape(el.querySelector(".analysis-figure-head p")?.textContent??"")}</p>${el.querySelector('svg[role="img"]').outerHTML}</section>`).join("");
    const table=element.querySelector(".capability-table")?.outerHTML??"";
    P.download(`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>${P.escape(title)}</title><style>body{max-width:1100px;margin:32px auto;padding:20px;font:14px/1.7 Arial,'Microsoft YaHei',sans-serif;color:#294454}svg{width:100%;height:auto}section{break-inside:avoid;margin:28px 0}table{border-collapse:collapse;width:100%}td,th{border:1px solid #d9e4ea;padding:9px;text-align:left}h1{font-size:26px}.muted{color:#647987}@media print{button{display:none}}</style><h1>${P.escape(title)}</h1><p>导出时间：${P.escape(P.date(Date.now()))}（北京时间）</p><p>${P.escape(extra)}</p>${table}${figures}<p>能力指数采用个体值 I-MR 估计组内标准差（相邻有效个体的移动极差均值 / 1.128），总体标准差使用 n−1。缺失值不补零，且打断移动极差。统计使用全部选中记录，图形可能抽样。能力指数基于稳定、近似独立且近似正态过程的解释假设；时序分析中的过程能力表另附 Anderson–Darling 正态性检验。不能据此单独判定改善原因。</p></html>`,title+".html","text/html;charset=utf-8");
  }
  function SavedChart({chart,sources,refreshKey,onLoad,onDelete}){
    const [expanded,setExpanded]=R.useState(false),{data,error}=useData(expanded?chart.sourceId:"",refreshKey);let rows=[],failure=error;
    try{if(data)rows=M.select(data.points,chart);}catch(e){failure=e.message;}
    return h("section",{className:"analysis-saved-card"},h("div",{className:"analysis-saved-head"},h("div",null,h("b",null,chart.title),h("p",{className:"small muted"},P.types[chart.type]+" · "+(sources.find(s=>s.id===chart.sourceId)?.name??"来源已不可用"))),h("div",{className:"button-row"},h("button",{className:"button small-button","aria-expanded":expanded,onClick:()=>setExpanded(!expanded)},expanded?"收起图表":"展开图表"),h("button",{className:"button small-button",onClick:()=>onLoad(chart)},"载入编辑"),h("button",{className:"button small-button",onClick:()=>{if(window.confirm("删除保存的图表“"+chart.title+"”？原始数据会保留。"))onDelete(chart.id);}},"删除图表"))),
      expanded&&(failure?h("p",{role:"alert",className:"error-banner"},failure):data?h(P.Figure,{config:chart,rows,columns:data.columns,references:refs(chart),subtitle:data.name+"；分组 "+(chart.allGroups?"全部":chart.group||"未分组")+"；时间 "+(chart.from||"全部起始")+" 至 "+(chart.to||"全部结束")+"。读取当前数据，后续追加会反映在图中。"}):h("p",{role:"status"},"正在读取图表数据…")));
  }
  function Capability(props){return h(CapabilityReports.Workspace,{...props,Field,Select,SpecFields,api});}
  function Page({mode,refreshKey,onImport}){
    const [catalog,setCatalog]=R.useState({sources:[],charts:[],revision:0}),[config,setConfig]=AnalysisDrafts.usePart(mode,"config",{...defaults,...ViewDefaults.analysis()}),[error,setError]=R.useState(""),[notice,setNotice]=R.useState(""),[loading,setLoading]=R.useState(true),[editing,setEditing]=AnalysisDrafts.usePart(mode,"editing",null),[busy,setBusy]=R.useState(false),root=R.useRef(null);
    const update=patch=>{setConfig(old=>{const next={...old,...patch};if(next.sourceId)ViewDefaults.remember('analysis:'+mode+':'+next.sourceId,{from:next.from,to:next.to});return next;});setError("");setNotice("");};
    async function reload(){const value=await api("/api/analytics");AnalysisDrafts.seed(value.drafts);setCatalog(value);setConfig(old=>old.sourceId?old:{...old,sourceId:value.sources[0]?.id??""});return value;}
    R.useEffect(()=>{let live=true;setLoading(true);api("/api/analytics").then(value=>{if(live){AnalysisDrafts.seed(value.drafts);setCatalog(value);setConfig(old=>({...old,sourceId:old.sourceId||value.sources[0]?.id||""}));}}).catch(e=>{if(live)setError(e.message);}).finally(()=>{if(live)setLoading(false);});return()=>{live=false;};},[refreshKey]);
    ViewDefaults.useRemember('analysis:'+mode+':'+config.sourceId,{from:config.from,to:config.to},!!config.sourceId);
    const {data,error:dataError}=useData(config.sourceId,refreshKey);
    R.useEffect(()=>{if(!data)return;setConfig(old=>{const keys=old.keys.filter(k=>data.columns.some(c=>c.key===k)),first=keys[0]??data.columns[0]?.key;
      const available=[...new Set(data.points.filter(r=>first&&Object.hasOwn(r.values,first)).map(r=>r.group))];
      return {...old,keys:keys.length?keys:first?[first]:[],group:available.includes(old.group)||old.allGroups?old.group:available[0]??"",xKey:data.columns.some(c=>c.key===old.xKey)?old.xKey:data.columns.find(c=>c.key!==first)?.key??first??""};});},[data]);
    const column=data?.columns.find(c=>c.key===config.keys[0]);
    const groupOptions=[...new Set(data?.points.filter(r=>!column||Object.hasOwn(r.values,column.key)).map(r=>r.group)??[])];
    const selection=R.useMemo(()=>{try{let rows=data?M.select(data.points,config):[];if(mode!=="plotting"&&column)rows=rows.filter(r=>Object.hasOwn(r.values,column.key));return {rows,error:""};}catch(e){return {rows:[],error:e.message};}},[data,config.group,config.allGroups,config.from,config.to,column?.key,mode]);
    const rows=selection.rows,rangeError=selection.error,summary=R.useMemo(()=>column?M.capability(rows,column.key):null,[rows,column?.key]);
    async function save(asNew=false){setBusy(true);setError("");try{await Ei();const value=await api("/api/analytics","PUT",{action:"save",id:asNew?undefined:editing??undefined,config,expectedRevision:catalog.revision});setCatalog(old=>({...old,...value}));setEditing(asNew||!editing?value.charts.at(-1).id:editing);setNotice("图表配置已保存到作图区，也会包含在保存的工作台文件中。");}catch(e){setError(e.message);await reload().catch(()=>{});}finally{setBusy(false);}}
    async function remove(id){setError("");try{const value=await api("/api/analytics","PUT",{action:"delete",id,expectedRevision:catalog.revision});setCatalog(old=>({...old,...value}));if(editing===id)setEditing(null);}catch(e){setError(e.message);await reload().catch(()=>{});}}
    function load(chart){setConfig({...chart,lsl:chart.lsl??"",usl:chart.usl??""});setEditing(chart.id);setNotice("已载入“"+chart.title+"”，修改后点击“保存修改”。");root.current?.scrollIntoView({behavior:"smooth",block:"start"});}
    const figureConfig={...config,title:config.title||(mode==="timeseries"?"时序分析 · "+(column?.label??""):P.types[config.type]),type:mode==="timeseries"?"line":config.type};
    const references=mode==="timeseries"&&summary?[{label:"均值",value:summary.mean,color:"#477be3"},{label:"I图上控制限",value:summary.upperControl,color:"#b08b48"},{label:"I图下控制限",value:summary.lowerControl,color:"#b08b48"},...refs(config)]:refs(config);
    return h("div",{className:"analysis-workbench",ref:root},h(AnalysisDrafts.Notice,{mode}),loading&&h("p",{role:"status"},"正在读取分析数据…"),
      h("section",{className:"panel analysis-controls"},h("div",{className:"analysis-figure-head"},h("div",null,h("h2",null,mode==="capability"?"前后能力分析":mode==="timeseries"?"时序分析":"自由作图"),h("p",{className:"muted"},"可选择生产、LIMS、日报或PCA独立数据，分析过程不修改原始数据。")),h("button",{className:"button",onClick:onImport},"导入分析数据")),
        !loading&&!catalog.sources.length?h("p",{className:"analysis-empty"},"还没有可分析的数据。请先导入表格，再选择装置和指标。"):h(R.Fragment,null,h("div",{className:"analysis-fields"},
          h(Select,{label:"分析数据来源",value:config.sourceId,onChange:sourceId=>{setEditing(null);update({sourceId,keys:[],group:"",allGroups:false,...(ViewDefaults.read('analysis:'+mode+':'+sourceId)??ViewDefaults.analysis()),xKey:"",lsl:"",usl:"",normalized:false});},options:catalog.sources.map(s=>({value:s.id,label:s.name}))}),
          h(Select,{label:mode==="plotting"?"主要指标 / 纵轴":"分析指标",value:config.keys[0]??"",onChange:key=>update({keys:[key],group:data?.points.find(r=>Object.hasOwn(r.values,key))?.group??"",allGroups:false,normalized:false,lsl:"",usl:""}),options:(data?.columns??[]).map(c=>({value:c.key,label:(c.source==="lims"?"LIMS · ":"")+c.label+(c.unit?" / "+c.unit:"")}))}),
          h(Select,{label:"采样分组",value:config.allGroups?"*":JSON.stringify(config.group),onChange:value=>update(value==="*"?{allGroups:true}:{group:JSON.parse(value),allGroups:false}),options:[...groupOptions.map(g=>({value:JSON.stringify(g),label:g||"未分组"})),{value:"*",label:"全部分组（合并分析）"}]}),
          h(Field,{label:"分析开始（北京时间）",type:"datetime-local",value:config.from,onChange:e=>update({from:e.target.value})}),h(Field,{label:"分析结束（北京时间）",type:"datetime-local",value:config.to,onChange:e=>update({to:e.target.value})})),
          config.allGroups&&groupOptions.length>1&&h("p",{className:"analysis-notice small"},"当前选择了全部分组：统计会合并不同采样点，时序线仍按分组分别绘制。能力分析建议使用同一工况、同一采样点。"),
          data&&h("p",{className:"small muted"},`选中 ${rows.length} 条记录，主要指标 ${summary?.n??0} 个有效值、${summary?.missing??0} 个缺失值。缺失不补零；大数据图形会抽样，统计及数据导出使用全部选中记录。`))),
      [error,dataError,rangeError].filter(Boolean).map((message,i)=>h("p",{key:i,role:"alert",className:"error-banner"},message)),notice&&h("p",{role:"status",className:"analysis-notice"},notice),
      data&&column&&!rangeError&&h(R.Fragment,null,mode==="capability"?h(Capability,{key:config.sourceId+":"+column.key,rows,column,config,update,root,sourceName:data.name,sources:catalog.sources,refreshKey}):h(R.Fragment,null,
        h("section",{className:"panel analysis-controls"},mode==="plotting"?h(R.Fragment,null,h("div",{className:"analysis-fields"},
          h(Field,{label:"图表标题",value:config.title,maxLength:120,placeholder:column.label,onChange:e=>update({title:e.target.value})}),
          h(Select,{label:"图表类型",value:config.type,onChange:type=>update({type,...["scatter","histogram"].includes(type)?{keys:config.keys.slice(0,1),normalized:false}:{}}),options:Object.entries(P.types).map(([value,label])=>({value,label}))}),
          h(Select,{label:"图表配色",value:config.palette,onChange:palette=>update({palette}),options:Object.entries(P.paletteNames).map(([value,label])=>({value,label}))}),
          config.type==="scatter"&&h(Select,{label:"散点横轴指标",value:config.xKey,onChange:xKey=>update({xKey}),options:data.columns.map(c=>({value:c.key,label:c.label+(c.unit?" / "+c.unit:"")}))}),
          config.type==="bar"&&h(R.Fragment,null,h(Select,{label:"柱状图汇总周期",value:config.period,onChange:period=>update({period}),options:[{value:"day",label:"按日"},{value:"week",label:"按周（周一开始）"},{value:"month",label:"按月"},{value:"all",label:"按采样分组"}]}),h(Select,{label:"柱状图汇总方法",value:config.aggregation,onChange:aggregation=>update({aggregation}),options:[{value:"mean",label:"有效值均值"},{value:"sum",label:"有效值求和"}]})),
          config.type==="histogram"&&h(Select,{label:"直方图分箱",value:String(config.bins),onChange:bins=>update({bins:Number(bins)}),options:[{value:"0",label:"自动（四分位距规则）"},...[5,10,15,20,30,50,100].map(n=>({value:String(n),label:n+"箱"}))]}),
          config.type==="box"&&h(Select,{label:"箱线图分组",value:config.boxBy,onChange:boxBy=>update({boxBy}),options:[{value:"metric",label:"按指标"},{value:"group",label:"按采样分组（单个指标）"}]}),h(SpecFields,{config,update})),
          h("details",{className:"analysis-palette-picker"},h("summary",null,"预览全部12组配色"),h("div",{className:"analysis-palette-grid"},...Object.entries(P.palettes).map(([id,colors])=>h("button",{key:id,type:"button","aria-pressed":config.palette===id,onClick:()=>update({palette:id}),className:"palette-choice"},h("span",null,P.paletteNames[id]),h("span",{className:"palette-stripes","aria-hidden":true},...colors.map(color=>h("i",{key:color,style:{background:color}}))))))),
          ["line","area","bar","box"].includes(config.type)&&h("fieldset",{className:"analysis-metrics"},h("legend",null,"同图指标（最多6个）"),...data.columns.map(c=>h("label",{key:c.key},h("input",{type:"checkbox",checked:config.keys.includes(c.key),disabled:!config.keys.includes(c.key)&&config.keys.length>=6,"aria-label":"同图指标："+c.label,onChange:e=>{const keys=e.target.checked?[...config.keys,c.key]:config.keys.filter(k=>k!==c.key);if(keys.length)update({keys});}}),c.label+(c.unit?" / "+c.unit:""))),h("label",{className:"analysis-normalize"},h("input",{type:"checkbox",checked:config.normalized,onChange:e=>update({normalized:e.target.checked})}),"各指标归一化到0–1（比较变化形态）")),
          config.type==="scatter"&&h("p",{className:"small muted"},"散点图只配对同一条记录中的横、纵轴数值。跨装置或不同采样时间的配对请使用左侧“关系分析”。"),
          config.type==="bar"&&config.aggregation==="sum"&&h("p",{className:"analysis-notice small"},"求和不等于时间积分。流量、含量和统计量请按用途选择均值；仅对适合累加的数据求和。"),
          h("div",{className:"button-row"},h("button",{className:"button primary",disabled:busy,onClick:()=>save(false)},editing?"保存修改":"保存到作图区"),editing&&h("button",{className:"button",disabled:busy,onClick:()=>save(true)},"另存为新图表"))) :h(R.Fragment,null,h("div",{className:"analysis-fields"},h(SpecFields,{config,update})),h("div",{className:"analysis-stat-strip"},...[['有效样本',summary.n],['均值',summary.mean],['标准差',summary.sd],['3σ外点',summary.controlSignals]].map(([label,v])=>h("div",{key:label},h("small",null,label),h("b",null,P.format(v))))),h("p",{className:"small muted"},"I图控制限=均值±3×组内标准差，组内标准差=移动极差均值/1.128。MR图按同一分组相邻记录计算，缺失读数打断配对；0个超限点不代表过程已通过完整稳定性检验。"))),
        h("div",{className:"button-row analysis-export-row"},h(PointExclusions.Tools,{...config,title:figureConfig.title}),h("button",{className:"button",onClick:()=>P.download(csv(rows,data.columns.filter(c=>config.keys.includes(c.key)||config.type==="scatter"&&c.key===config.xKey)),(config.title||"分析数据")+".csv","text/csv;charset=utf-8")},"导出分析数据"),h("button",{className:"button",onClick:()=>exportReport(root.current,figureConfig.title,`${data.name}；分组 ${config.allGroups?"全部":config.group||"未分组"}；时间 ${config.from||"全部起始"} 至 ${config.to||"全部结束"}；有效样本 ${summary.n}。`)},"导出分析报告")),
        h(P.Figure,{config:figureConfig,rows,columns:data.columns,references,subtitle:data.name+" · "+(config.allGroups?"全部分组":config.group||"未分组")}),
        mode==="timeseries"&&h(ProcessCapability.Panel,{rows,column,config,update,Field}),
        mode==="timeseries"&&h(P.Figure,{config:{...config,keys:["range"],type:"line",title:"移动极差 MR",normalized:false},pointQuery:{...config,keys:[column.key]},rows:M.movingRanges(rows,column.key),columns:[{key:"range",label:"相邻个体移动极差",unit:column.unit}],references:[{label:"MR均值",value:summary.mrbar,color:"#477be3"},{label:"MR上控制限",value:summary.mrbar===null?null:summary.mrbar*3.267,color:"#b08b48"},{label:"MR下控制限",value:0,color:"#b08b48"}],subtitle:"移动极差使用相邻有效读数的绝对差；不同分组分别计算。"}))),
      mode==="plotting"&&h("section",{className:"panel analysis-board"},h("div",{className:"analysis-figure-head"},h("div",null,h("h2",null,"我的作图区"),h("p",{className:"small muted"},"保存图表条件，后续打开自动读取当前数据；配置随账号隔离并包含在保存的工作台文件中。最多24张。")),h("button",{className:"button",onClick:()=>reload().catch(e=>setError(e.message))},"刷新图表列表")),!catalog.charts.length?h("p",{className:"analysis-empty"},"选好数据和图形后，点击“保存到作图区”，在这里积累常用图表。"):catalog.charts.map(chart=>h(SavedChart,{key:chart.id,chart,sources:catalog.sources,refreshKey,onLoad:load,onDelete:remove}))));
  }
  return {Nav,pages,Page,request,normalize,chartConfig,sources,series};
})();

// Totals use the existing unit-aware integration / interval / counter engine.
var DashboardTotals=(()=>{
 const R=Se(),h=R.createElement,M=AnalysisMath;
 function normalize(v={}){if(!['month','today','fixed'].includes(v.rangeMode??'month')||!Array.isArray(v.hidden??[])||(v.hidden??[]).length>2000)throw new Error('汇总设置无效。');const from=v.from??'',to=v.to??'';if(typeof from!=='string'||typeof to!=='string'||from.length>23||to.length>23||M.time(from)!==null&&M.time(to)!==null&&M.time(from)>M.time(to))throw new Error('汇总时间无效。');return {rangeMode:v.rangeMode??'month',from,to,hidden:[...new Set(v.hidden??[])].filter(s=>typeof s==='string'&&s.length<250)};}
 const clean=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,'');
 // Overview prefers each device's complete ledger, falling back to ready
 // legacy datasets only when that device has no ledger. Archive batches stay out.
 function sources(state,units){
  const active=new Set(units.map(u=>u.id)),entries=Object.values(state.datasets).filter(e=>e.dataset.status==='ready'&&e.dataset.role!=='archive'),ledgerUnits=new Set(entries.filter(e=>e.dataset.role==='ledger').flatMap(e=>e.dataset.unitIds));
  const imported=entries.map(e=>({...e.dataset,unitIds:e.dataset.unitIds.filter(id=>active.has(id)&&(e.dataset.role==='ledger'||!ledgerUnits.has(id)))})).filter(d=>d.unitIds.length&&d.columns.some(c=>c.enabled&&c.kind!=='limit')).sort((a,b)=>Number(b.role==='ledger')-Number(a.role==='ledger')||b.createdAt.localeCompare(a.createdAt)||a.id.localeCompare(b.id));
  return [...imported,...DataAnalysis.sources(state).filter(s=>s.id.startsWith('raw:'))];
 }
 function compute(state,board){
  const settings=normalize(board.statistics),mode=board.rangeMode==='cards'?settings.rangeMode:board.rangeMode,range=mode==='today'?ViewDefaults.today():mode==='month'?ViewDefaults.analysis():{from:board.rangeMode==='fixed'?board.from:settings.from,to:board.rangeMode==='fixed'?board.to:settings.to},from=M.time(range.from),end=M.time(range.to),bounds={from:from??-Infinity,to:end===null?Infinity:end+(range.exclusive?0:60000)},units=state.settings.units.filter(u=>!u.archived),provenance=LiveData.provenance(state),chosen=new Map();
  const available=sources(state,units);
  for(const source of available){
   const raw=source.id.startsWith('raw:'),entry=raw?DataAnalysis.series(state,source.id):state.datasets[source.id],points=PointExclusions.apply(source.id,entry.points);
   for(const unitId of raw?[source.id.slice(4)]:source.unitIds){
    const unit=units.find(u=>u.id===unitId);if(!unit)continue;
    const columns=raw?source.columns.filter(c=>{const u=xr(c.unit),metric=yf(state.settings,unit).find(m=>m.id===c.key);return u?.totalUnit||['mass','volume','normal-volume','energy'].includes(u?.dimension)||!u&&metric?.mode==='sum';}).map(c=>({...c,kind:xr(c.unit)?.totalUnit?'rate':'quantity',aggregation:xr(c.unit)?.totalUnit?'auto':'sum',showTotal:true})):entry.dataset.columns.filter(c=>c.enabled&&c.kind!=='limit'),pi=new Set(provenance.filter(p=>p.unitId===unitId).map(p=>p.group));
    for(const column of columns){
     if(IntervalFormulas.is(column))continue;
     const input=xr(column.unit),method=input?.totalUnit&&column.kind!=='counter'?'integral':column.aggregation==='auto'?lc(column).method:column.aggregation,totalUnit=method==='integral'?input?.totalUnit:column.unit;
     if(column.source==='lims'||!['sum','integral','difference'].includes(method)||!totalUnit||xr(totalUnit)?.totalUnit)continue;
     // Prefer one history/daily group per Beijing day; PI fills uncovered days.
     // A blank-only group cannot suppress another group with valid values.
     // Keep every reading within that chosen group: no artificial resampling.
     const candidates=points.filter(p=>p.unit===unitId&&Object.hasOwn(p.values,column.key)),daily=new Map(),score=p=>(Number.isFinite(p.values[column.key])?0:3)+(/日均|日报|daily/i.test(p.group)?0:pi.has(p.group)?2:1);
     for(const p of candidates){const day=new Date(p.time+28800000).toISOString().slice(0,10),old=daily.get(day);if(!old||score(p)<old.score)daily.set(day,{group:p.group,score:score(p)});}
     const selected=candidates.filter(p=>daily.get(new Date(p.time+28800000).toISOString().slice(0,10)).group===p.group).sort((a,b)=>a.time-b.time),stats=Qs(selected,{...column,aggregation:method},bounds);
     if(!stats.canTotal)continue;
     // Qs may show a mean in the original rate unit when no integral exists.
     // Summary cards must retain the cumulative dimension, even without data.
     const meta=xr(totalUnit),dimension=meta?.dimension??clean(totalUnit),id=source.id+':'+column.key+(!raw&&unitId!==entry.dataset.unitIds[0]?':'+unitId:''),key=clean(column.label)+':'+dimension,dedup=unitId+':'+key,value=method==='integral'?stats.coverage?.value:stats.sourceValue,base=Number.isFinite(value)?value*(meta?.factor??1):null,rank=(base===null?2:0)+(method==='integral'?1:0),old=chosen.get(dedup);
     // A recorded interval quantity / counter takes precedence over a derived
     // flow integral. An unavailable quantity may fall back to a valid integral.
     if(old&&old.rank<=rank)continue;
     chosen.set(dedup,{id,key,unitId,unitName:unit.name,label:column.label,sourceId:source.id,dimension,base,unit:totalUnit,rank,groups:[...new Set(candidates.filter(p=>p.time>=bounds.from&&p.time<bounds.to&&daily.get(new Date(p.time+28800000).toISOString().slice(0,10)).group===p.group).map(p=>p.group))],hidden:settings.hidden.includes(id),reason:base!==null?null:!stats.count?'所选时段无有效数据':method==='integral'?'有效采样不足以累计':stats.detail||'累计量暂不可用'});
    }
   }
  }
  const rows=[...chosen.values()];
  const grouped=new Map();for(const row of rows.filter(r=>!r.hidden)){if(!grouped.has(row.key))grouped.set(row.key,{key:row.key,label:row.label,dimension:row.dimension,rows:[]});grouped.get(row.key).rows.push(row);}
  const groups=[...grouped.values()].map(g=>{const available=g.rows.filter(r=>Number.isFinite(r.base)),total=available.length?available.reduce((n,r)=>n+r.base,0):null,display=g.dimension==='mass'?(Math.abs(total??0)>=1000?{unit:'t',factor:1000}:{unit:'kg',factor:1}):g.dimension==='energy'?{unit:'kWh',factor:1}:g.dimension==='volume'?{unit:'m³',factor:1}:g.dimension==='normal-volume'?{unit:'Nm³',factor:1}:{unit:g.rows[0].unit,factor:1};return {...g,total:total===null?null:total/display.factor,unit:display.unit,rows:units.map(u=>{const own=g.rows.filter(r=>r.unitId===u.id),valid=own.filter(r=>Number.isFinite(r.base));return {unitId:u.id,unitName:u.name,value:valid.length?valid.reduce((s,r)=>s+r.base,0)/display.factor:null,groups:[...new Set(own.flatMap(r=>r.groups))],reason:valid.length?null:own.length?own.find(r=>r.reason)?.reason??'累计量暂不可用':rows.some(r=>r.unitId===u.id&&r.key===g.key&&r.hidden)?'汇总设置中未勾选':'未找到可用的同名累计指标'};})};});
  return {settings,range,groups,choices:rows.map(({base,rank,...r})=>r),units:units.map(u=>({id:u.id,name:u.name}))};
 }
 function View({data,busy,onSave}){
  const [open,setOpen]=ViewDefaults.useState('dashboard-total-settings',false),[draft,setDraft]=R.useState(null);R.useEffect(()=>setDraft(data?.settings),[JSON.stringify(data?.settings)]);if(!data)return null;const config=draft??data.settings,update=p=>setDraft(c=>({...c,...p}));
  return h('section',{className:'dashboard-totals'},h('div',{className:'section-heading'},h('h2',null,'全装置消耗与累计'),h('button',{className:'button',onClick:()=>setOpen(v=>!v)},'汇总设置')),open&&h('form',{className:'panel totals-settings',onSubmit:e=>{e.preventDefault();onSave({action:'statistics',statistics:config});}},h('div',{className:'analysis-fields'},h('label',null,'统计时段',h('select',{'aria-label':'统计时段',value:config.rangeMode,onChange:e=>update({rangeMode:e.target.value,...e.target.value==='fixed'&&!config.from?ViewDefaults.analysis():{}})},h('option',{value:'month'},'最近一个月'),h('option',{value:'today'},'当天24小时'),h('option',{value:'fixed'},'固定时间段'))),config.rangeMode==='fixed'&&['from','to'].map(k=>h('label',{key:k},k==='from'?'统计开始时间':'统计结束时间',h('input',{type:'datetime-local','aria-label':k==='from'?'统计开始时间':'统计结束时间',value:config[k],onChange:e=>update({[k]:e.target.value})})))),h('div',{className:'totals-choices'},...data.choices.map(row=>h('label',{key:row.id},h('input',{type:'checkbox',checked:!config.hidden.includes(row.id),onChange:e=>update({hidden:e.target.checked?config.hidden.filter(id=>id!==row.id):[...config.hidden,row.id]})}),h('span',null,row.unitName+' · '+row.label)))),h('button',{type:'submit',className:'button primary',disabled:busy},'应用汇总设置')),h('div',{className:'totals-period'},data.range.from.replace('T',' ')+' — '+data.range.to.replace('T',' ')),h('div',{className:'totals-grid'},...data.groups.map(g=>h('article',{className:'panel total-card',key:g.key},h('div',{className:'total-title'},h('h3',null,'全部装置 · '+g.label),h('span',null,'已录入合计')),h('div',{className:'total-value'},AnalysisPlots.format(g.total),h('small',null,g.unit)),h('details',null,h('summary',null,'装置明细'),h('table',null,h('thead',null,h('tr',null,...['装置','累计','分组'].map(c=>h('th',{key:c},c)))),h('tbody',null,...g.rows.map(row=>h('tr',{key:row.unitId},h('td',null,row.unitName),h('td',null,AnalysisPlots.format(row.value)+' '+g.unit,row.reason&&h('div',{className:'small muted','data-total-missing-reason':true},row.reason)),h('td',null,row.groups.map(group=>group||'未分组').join(' / ')||'—'))))))))),!data.groups.length&&h('div',{className:'panel analysis-empty'},'暂无累计指标'));
 }
 return {normalize,compute,View};
})();

// A combined card stores references to source cards, never merged measurements.
var DashboardOverlay=(()=>{
 const R=Se(),h=R.createElement,M=AnalysisMath;
 function layers(item){return item.kind==='overlay'?item.layers:[item];}
 function frame(state,board,item){
  const lines=[];for(const layer of item.layers){
   const {source,unitId}=Dashboard.validate(state,layer),unitName=state.settings.units.find(u=>u.id===unitId).name,selected=Dashboard.range(board.rangeMode==='cards'&&item.rangeMode!=='sources'?{...board,rangeMode:item.rangeMode,from:item.config.from,to:item.config.to}:board,layer),from=M.time(selected.from),to=M.time(selected.to),end=to===null?Infinity:to+(selected.exclusive?0:selected.exact?1:60000),all=layer.kind==='live'?state.datasets[source.id].points:DataAnalysis.series(state,source.id).points,points=PointExclusions.apply(source.id,all.filter(p=>p.unit===unitId&&(from===null||p.time>=from)&&p.time<end&&(layer.config.allGroups||p.group===layer.config.group)));
   for(const key of layer.config.keys){const column=source.columns.find(c=>c.key===key);for(const group of layer.config.allGroups?[...new Set(points.filter(p=>Object.hasOwn(p.values,key)).map(p=>p.group))]:[layer.config.group]){
    if(lines.length>=12)throw new Error('叠图最多12条指标曲线，请减少指标或分组。');
    lines.push({id:source.id+':'+key+':'+group+':'+lines.length,label:unitName+' · '+column.label+(group?' · '+group:''),unitName,sourceId:source.id,unitId,column,group,...LiveSeries.sample(points.filter(p=>p.group===group).sort((a,b)=>a.time-b.time),key),range:selected});
   }}
  }
  const ranges=lines.flatMap(line=>[M.time(line.range.from),M.time(line.range.to)]).filter(Number.isFinite),from=ranges.length?Math.min(...ranges):null,to=ranges.length?Math.max(...ranges):null;
  return {kind:'overlay',lines,config:{...item.config,from:from===null?'':M.exactLocal(from),to:to===null?'':M.exactLocal(to)},title:lines.map(l=>l.unitName+' · '+l.column.label).filter((v,i,a)=>a.indexOf(v)===i).join(' + '),normalized:item.normalized===true};
 }
 function Plot({frame,onZoom,disabled}){
  const ref=R.useRef(null),drag=R.useRef(null),[error,setError]=R.useState(''),[hover,setHover]=R.useState(null),[selection,setSelection]=R.useState(null),[normalized,setNormalized]=ViewDefaults.useState('overlay-normalized:'+frame.title,frame.normalized),lines=frame.lines,units=[...new Set(lines.map(l=>l.column.unit))],norm=normalized||units.length>2,W=ChartAxes.useWidth(ref,900),H=430,T=40,B=320,all=lines.flatMap(l=>l.points).filter(p=>Number.isFinite(p.value)),a=M.time(frame.config.from)??Math.min(...all.map(p=>p.time)),b=Math.max(M.time(frame.config.to)??-Infinity,...all.map(p=>p.time)),span=b>a?b-a:60000,x=t=>L+(t-a)/span*(E-L),colors=[...AnalysisPlots.palettes.bright,...AnalysisPlots.palettes.sunset];
  const annual=YearlyMeans.useOverlay(lines,norm);
  const domain=(values,padded=true)=>{let min=Infinity,max=-Infinity;for(const n of values){min=Math.min(min,n);max=Math.max(max,n);}if(!Number.isFinite(min))return [0,1];if(!padded)return min===max?[min-.5,max+.5]:[min,max];const axis=ChartAxes.numeric(min,max,{count:5});return [axis.min,axis.max];},domains=Object.fromEntries(units.map(u=>[u,domain(lines.filter(l=>l.column.unit===u).flatMap(l=>l.points.filter(p=>Number.isFinite(p.value)).map(p=>p.value)).concat(annual.refs.filter(r=>r.unit===u).map(r=>r.value)))])),own=Object.fromEntries(lines.map(l=>[l.id,domain(l.points.filter(p=>Number.isFinite(p.value)).map(p=>p.value),false)])),y=(line,v)=>{const d=norm?own[line.id]:domains[line.column.unit];return B-(v-d[0])/(d[1]-d[0])*(B-T);},leftTicks=norm?[0,25,50,75,100].map(value=>({value,label:value+'%'})):ChartAxes.numeric(...(domains[units[0]]??[0,1]),{count:5,padding:0}).ticks,rightTicks=units.length===2&&!norm?ChartAxes.numeric(...domains[units[1]],{count:5,padding:0}).ticks:[],L=ChartAxes.left(leftTicks,true),E=W-(rightTicks.length?ChartAxes.left(rightTicks,true):24),coord=e=>{const box=e.currentTarget.getBoundingClientRect();return Math.max(L,Math.min(E,L+(e.clientX-box.left)/box.width*(E-L)));};
  if(!all.length)return h('section',{className:'panel analysis-figure',ref},h('h3',null,frame.title),h('p',null,'当前时段暂无有效数值。'));
  function down(e){if(disabled||e.button!==0)return;const at=coord(e);drag.current=at;setSelection([at,at]);e.currentTarget.setPointerCapture(e.pointerId);}
  function move(e){const at=coord(e);if(drag.current!==null)setSelection([drag.current,at]);else setHover(a+(at-L)/(E-L)*span);}
  function up(e){if(drag.current===null)return;const start=drag.current,end=coord(e);drag.current=null;setSelection(null);if(Math.abs(start-end)>6)onZoom({from:M.exactLocal(Math.round(a+(Math.min(start,end)-L)/(E-L)*span)),to:M.exactLocal(Math.round(a+(Math.max(start,end)-L)/(E-L)*span)),exact:'1'});}
  return h('section',{className:'analysis-figure panel overlay-figure',ref},h('div',{className:'analysis-figure-head'},h('h3',null,frame.title),h(YearlyMeans.Header,{model:annual},h('label',{className:'overlay-normalize'},h('input',{type:'checkbox','aria-label':'归一化',checked:norm,disabled:units.length>2,onChange:e=>setNormalized(e.target.checked)}),'归一化'),...[false,true].map(png=>h('button',{key:String(png),className:'button small-button',onClick:()=>AnalysisPlots.saveSvg(ref.current.querySelector('svg[role="img"]'),frame.title,png).catch(e=>setError(e.message))},png?'导出 PNG':'导出 SVG')))),error&&h('p',{role:'alert'},error),h('svg',{xmlns:'http://www.w3.org/2000/svg',viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':frame.title},h('rect',{width:W,height:H,fill:'#fff'}),...leftTicks.map(({value,label},i)=>{const d=norm?[0,100]:domains[units[0]],at=B-(value-d[0])/(d[1]-d[0])*(B-T);return h('g',{key:'y'+i},h('line',{x1:L,x2:E,y1:at,y2:at,stroke:'#e5eceb',strokeDasharray:'3 5'}),h('text',{x:L-12,y:at+4,textAnchor:'end','data-axis-tick':'y',fontSize:11,fill:'#000'},label));}),...rightTicks.map(({value,label},i)=>{const d=domains[units[1]],at=B-(value-d[0])/(d[1]-d[0])*(B-T);return h('text',{key:'r'+i,x:E+12,y:at+4,fontSize:11,'data-axis-tick':'right',fill:'#000'},label);}),h('text',{x:18,y:(T+B)/2,transform:`rotate(-90 18 ${(T+B)/2})`,textAnchor:'middle','data-axis-title':'y',fontSize:11},norm?'归一化（%）':units[0]),units.length===2&&!norm&&h('text',{x:W-15,y:(T+B)/2,transform:`rotate(90 ${W-15} ${(T+B)/2})`,textAnchor:'middle',fontSize:11},units[1]),...ChartAxes.timeTicks(a,a+span,E-L,4).map(({value,label},i)=>h('text',{key:'x'+i,'data-axis-tick':'x',x:x(value),y:B+25,textAnchor:x(value)>E-25?'end':x(value)<L+25?'start':'middle',fontSize:11,fill:'#000'},label)),h('text',{x:(L+E)/2,y:410,textAnchor:'middle',fontSize:11},'时间（北京时间）'),...lines.map((line,j)=>{let path='';const pieces=new Map();for(const p of line.points)if(Number.isFinite(p.value)){if(!pieces.has(p.segment))pieces.set(p.segment,[]);pieces.get(p.segment).push(p);}for(const points of pieces.values()){if(points.length===1){const p=points[0],px=x(p.time),py=y(line,p.value);path+=`M${px-2},${py}a2,2 0 1,0 4,0a2,2 0 1,0 -4,0`;}else points.forEach((p,i)=>path+=(i?'L':'M')+x(p.time).toFixed(2)+','+y(line,p.value).toFixed(2));}return h('path',{key:line.id,d:path,fill:'none',stroke:colors[j%colors.length],strokeWidth:2,'data-overlay-series':line.id});}),...annual.refs.map(r=>{const line=lines.find(l=>l.id===r.lineId),at=y(line,r.value);return h('g',{key:r.id,'data-yearly-reference':r.kind},h('line',{x1:L,x2:E,y1:at,y2:at,stroke:r.color,strokeDasharray:r.dash}),h('text',{x:E-4,y:at+(r.kind==='previous'?13:-5),textAnchor:'end',fontSize:10,fill:r.color},YearlyMeans.caption(r)));}),selection&&h('rect',{'data-live-overlay':true,x:Math.min(...selection),y:T,width:Math.abs(selection[1]-selection[0]),height:B-T,fill:'#14a08a',opacity:.12}),hover!==null&&h('line',{'data-live-overlay':true,x1:x(hover),x2:x(hover),y1:T,y2:B,stroke:'#7d8e89',strokeDasharray:'4 4'}),h('rect',{'data-live-interaction':true,x:L,y:T,width:E-L,height:B-T,fill:'transparent',style:{cursor:'crosshair',touchAction:'pan-y'},onPointerDown:down,onPointerMove:move,onPointerUp:up,onPointerCancel:()=>{drag.current=null;setSelection(null);},onPointerLeave:()=>setHover(null)})),h('div',{className:'overlay-legend'},...lines.map((line,i)=>{const nearest=hover===null?null:line.points.reduce((best,p)=>Number.isFinite(p.value)&&(!best||Math.abs(p.time-hover)<Math.abs(best.time-hover))?p:best,null);return h('span',{key:line.id},h('i',{style:{background:colors[i%colors.length]}}),line.label,' ',nearest?AnalysisPlots.format(nearest.value)+' '+line.column.unit:line.column.unit);})))
 }
 return {layers,frame,Plot};
})();

// Account-local chart references and layout; saving never copies or deletes data.
var Dashboard = (() => {
  const R=Se(),h=R.createElement,M=AnalysisMath,P=AnalysisPlots,eventName='workbench-dashboard-change';
  const pages=[{id:'dashboard',label:'Dashboard',en:'MY DASHBOARD',icon:Mn}];
  const string=(v,max,label)=>{if(typeof v!=='string'||v.length>max)throw new Error(label+'无效。');return v;};
  function card(value){
    if(value?.kind==='overlay'){if(!Array.isArray(value.layers)||value.layers.length<2||value.layers.length>6||value.layers.some(l=>l.kind==='overlay'))throw new Error('叠图需包含2至6张来源图。');const layers=value.layers.map(card),config=DataAnalysis.chartConfig(value.config);if(!['sources','today','month','fixed'].includes(value.rangeMode??'sources'))throw new Error('叠图时间无效。');return {kind:'overlay',layers,config,unitId:'',rangeMode:value.rangeMode??'sources',wide:value.wide!==false,normalized:value.normalized===true};}
    if(!value||!['live','chart'].includes(value.kind))throw new Error('看板图表类型无效。');
    const config=DataAnalysis.chartConfig(value.config),unitId=string(value.unitId??'',40,'装置');if(unitId&&!/^[-\w]+$/.test(unitId))throw new Error('看板装置无效。');
    if(value.kind==='live'&&(config.type!=='line'||config.keys.length!==1||config.allGroups||!unitId))throw new Error('PI看板请选择一个装置、分组和指标。');
    const rangeMode=value.rangeMode??'month';if(!['today','month','fixed'].includes(rangeMode))throw new Error('看板时间范围无效。');
    return {kind:value.kind,unitId,config,rangeMode,wide:value.wide===true,exact:value.exact===true,exclusive:value.exclusive===true,control:value.control===true};
  }
  function normalize(value){
    if(value===undefined)return {version:1,revision:0,columns:2,rangeMode:'cards',from:'',to:'',statistics:DashboardTotals.normalize(),cards:[]};
    if(!value||value.version!==1||!Number.isSafeInteger(value.revision)||value.revision<0||![1,2,3].includes(value.columns)||!Array.isArray(value.cards)||value.cards.length>24)throw new Error('Dashboard备份无效，最多24张图表。');
    if(!['cards','today','month','fixed'].includes(value.rangeMode))throw new Error('看板时间设置无效。');
    const from=string(value.from??'',23,'开始时间'),to=string(value.to??'',23,'结束时间'),a=M.time(from),b=M.time(to);if(a!==null&&b!==null&&a>b)throw new Error('开始时间不能晚于结束时间。');
    const ids=new Set();return {version:1,revision:value.revision,columns:value.columns,rangeMode:value.rangeMode,from,to,statistics:DashboardTotals.normalize(value.statistics),cards:value.cards.map(item=>{
      if(!/^dash_[\w-]{1,80}$/.test(item?.id??'')||ids.has(item.id))throw new Error('看板卡片编号无效或重复。');ids.add(item.id);return {...card(item),id:item.id};})};
  }
  const identity=p=>JSON.stringify([p.unitId,p.group]);
  function catalog(state){
    const pairs=new Set(LiveData.provenance(state).map(identity)),units=state.settings.units.filter(u=>!u.archived),sources=DataAnalysis.sources(state).map(source=>({...source,unitId:source.id.startsWith('raw:')?source.id.slice(4):state.datasets[source.id]?.dataset.unitIds[0]??'',piGroups:source.groups.filter(group=>pairs.has(identity({unitId:state.datasets[source.id]?.dataset.unitIds[0],group})))}));
    return {units:units.map(u=>({id:u.id,name:u.name})),sources,recipes:DataAnalysis.normalize(state.analytics).charts};
  }
  function validate(state,item){
    const source=DataAnalysis.sources(state).find(s=>s.id===item.config.sourceId);if(!source)throw new Error('图表来源已停用或不可用，请重新选择。');
    const unitId=item.config.sourceId.startsWith('raw:')?item.config.sourceId.slice(4):state.datasets[item.config.sourceId]?.dataset.unitIds[0];
    if(item.unitId&&item.unitId!==unitId)throw new Error('图表来源与装置不一致。');
    const keys=[...item.config.keys,...item.config.type==='scatter'?[item.config.xKey]:[]];if(keys.some(key=>!source.columns.some(c=>c.key===key)))throw new Error('图表指标已隐藏或不存在，请重新选择。');
    if(!item.config.allGroups&&!source.groups.includes(item.config.group))throw new Error('图表分组已不可用，请重新选择。');
    if(item.kind==='live'&&!LiveData.provenance(state).some(p=>p.unitId===item.unitId&&p.group===item.config.group))throw new Error('请选择有PI同步来源的分组。');
    return {source,unitId};
  }
  function range(board,item){
    const mode=board.rangeMode==='cards'?item.rangeMode:board.rangeMode;
    if(mode==='today')return ViewDefaults.today();if(mode==='month')return {...ViewDefaults.analysis(),exact:false,exclusive:false};
    return board.rangeMode==='fixed'?{from:board.from,to:board.to,exact:false,exclusive:false}:{from:item.config.from,to:item.config.to,exact:item.exact,exclusive:item.exclusive};
  }
  function frame(state,board,item,budget){
    if(item.kind==='overlay')return DashboardOverlay.frame(state,board,item);
    const {source,unitId}=validate(state,item),selected=range(board,item),from=M.time(selected.from),to=M.time(selected.to),end=to===null?Infinity:to+(selected.exclusive?0:selected.exact?1:60000);
    const original=item.kind==='live'?state.datasets[source.id].points:DataAnalysis.series(state,source.id).points;
    const wanted=new Set([...item.config.keys,...item.config.type==='scatter'?[item.config.xKey]:[]]);
    const filtered=original.filter(p=>Object.keys(p.values).some(k=>wanted.has(k))&&p.unit===unitId&&(item.config.allGroups||p.group===item.config.group)&&(from===null||p.time>=from)&&p.time<end).sort((a,b)=>a.time-b.time);
    const rows=PointExclusions.apply(source.id,filtered),config={...item.config,...selected},columns=source.columns.filter(c=>config.keys.includes(c.key)||config.type==='scatter'&&c.key===config.xKey),name=state.settings.units.find(u=>u.id===unitId).name;
    const references=[{label:'规格下限',value:config.lsl,color:'#d36a5b'},{label:'规格上限',value:config.usl,color:'#d36a5b'}].filter(r=>M.finite(r.value));
    if(columns.some(IntervalFormulas.is)){
      if(columns.length!==1||!IntervalFormulas.is(columns[0]))throw new Error('区间公式请使用单独的结果卡片。');
      const column=columns[0],bounds={from:from??-Infinity,to:end};
      const daily=IntervalFormulas.trendStats(column,bounds,state);
      return {kind:'interval',column,range:bounds,daily,meanComparison:IntervalFormulas.meanComparison(column,bounds,state),config,sourceName:source.name,unitName:name,count:daily.count};
    }
    if(item.control&&config.type==='line'&&config.keys.length===1&&!config.normalized){const stats=M.capability(rows,config.keys[0]);references.push(...[{label:'均值',value:stats.mean,color:'#477be3'},{label:'I图上控制限',value:stats.upperControl,color:'#b08b48'},{label:'I图下控制限',value:stats.lowerControl,color:'#b08b48'}].filter(r=>M.finite(r.value)));}
    if(config.type==='line'&&config.keys.length===1&&!config.allGroups&&!config.normalized){const column=columns[0],bounds={from:from??-Infinity,to:end},prior=PeriodMath.previous(bounds),previousRows=prior?PointExclusions.apply(source.id,original.filter(p=>p.unit===unitId&&p.group===config.group&&p.time>=prior.from&&p.time<prior.to)):[];return {kind:'series',series:{column,...LiveSeries.sample(rows,column.key),comparison:PeriodMath.compare([...rows,...previousRows],column.key,bounds)},sourceName:source.name,unitName:name,config,references,count:rows.length};}
    if(rows.length>5000||rows.length>budget.left)throw new Error('当前图表时段数据较多，请编辑卡片缩短范围，或把指标分别添加为折线卡片。统计图不会用抽样代替完整数据。');
    budget.left-=rows.length;
    return {kind:'figure',rows:rows.map(p=>({unit:p.unit,time:p.time,group:p.group,values:Object.fromEntries(Object.entries(p.values).filter(([key])=>wanted.has(key))),...(p.excludedValues?{excludedValues:Object.fromEntries(Object.entries(p.excludedValues).filter(([key])=>wanted.has(key)))}:{})})),columns,sourceName:source.name,unitName:name,config,references,count:rows.length};
  }
  async function request(req){
    const state=$r().state,analytics=DataAnalysis.normalize(state.analytics),board=normalize(analytics.dashboard),query=new URL(req.url).searchParams;
    if(req.method==='GET'){
      if(query.has('focus')){const stored=board.cards.find(c=>c.id===query.get('focus'));if(!stored)throw new Error('看板卡片已不存在。');const focused=card({...stored,rangeMode:'fixed',exact:query.get('exact')==='1',exclusive:false,config:{...stored.config,from:query.get('from')??'',to:query.get('to')??''}});try{return Response.json({frame:frame(state,stored.kind==='overlay'?{...board,rangeMode:'fixed',from:query.get('from')??'',to:query.get('to')??''}:{...board,rangeMode:'cards'},focused,{left:20000})});}catch(e){return Response.json({frame:{error:e.message}});}}
      const out={board};if(query.get('statistics')==='1')out.statistics=DashboardTotals.compute(state,board);if(query.get('catalog')==='1')out.catalog=catalog(state);
      if(query.get('render')==='1'){const limit=Number(query.get('limit')??6);if(!Number.isInteger(limit)||limit<1||limit>24)throw new Error('看板展示数量无效。');const budget={left:20000};out.frames=Object.fromEntries(board.cards.slice(0,limit).map(item=>{try{return [item.id,frame(state,board,item,budget)];}catch(e){return [item.id,{error:e.message}];}}));}
      return Response.json(out);
    }
    if(req.method!=='POST')throw new Error('看板操作无效。');const body=await Ha(req);if(body.expectedRevision!==board.revision)throw new Error('Dashboard已在其他窗口更新，请刷新后重试。');
    let next={...board,cards:[...board.cards]};
    if(body.action==='add'){
      const item=card(body.card);if(item.kind==='overlay')item.layers.forEach(layer=>validate(state,layer));else item.unitId=validate(state,item).unitId;
      const signature=c=>JSON.stringify({...c,id:undefined});if(next.cards.some(c=>signature(c)===signature(item)))return Response.json({board,duplicate:true});
      next.cards.push({...item,id:'dash_'+crypto.randomUUID()});
    }else if(body.action==='merge'){
      if(body.id===body.targetId)throw new Error('请选择另一张图表。');const source=next.cards.find(c=>c.id===body.id),target=next.cards.find(c=>c.id===body.targetId);if(!source||!target)throw new Error('图表已发生变化，请重试。');
      const layers=[...DashboardOverlay.layers(target),...DashboardOverlay.layers(source)].map(c=>card(c)),unique=layers.filter((c,i,a)=>a.findIndex(x=>JSON.stringify(x)===JSON.stringify(c))===i);if(unique.length<2)throw new Error('这两张图的数据相同。');if(unique.length>6||unique.reduce((n,l)=>n+l.config.keys.length,0)>12)throw new Error('最多叠加6张来源图和12个指标。');unique.forEach(l=>validate(state,l));
      const combined={kind:'overlay',layers:unique,config:{...target.config,title:'叠加图表'},rangeMode:'sources',wide:true,normalized:false,id:target.id};next.cards=next.cards.filter(c=>c.id!==source.id).map(c=>c.id===target.id?combined:c);
    }else if(body.action==='statistics'){
      next.statistics=DashboardTotals.normalize(body.statistics);
    }else if(body.action==='settings'){
      next={...next,columns:body.columns,rangeMode:body.rangeMode,from:body.from??'',to:body.to??''};
    }else {
      const index=next.cards.findIndex(c=>c.id===body.id);if(index<0)throw new Error('看板卡片已不存在，请刷新。');
      if(body.action==='split'){const item=next.cards[index];if(item.kind!=='overlay')throw new Error('这张图表未叠加。');if(next.cards.length-1+item.layers.length>24)throw new Error('拆分后超过24张图表。');next.cards.splice(index,1,...item.layers.map((layer,i)=>({...layer,id:i?'dash_'+crypto.randomUUID():item.id})));}
      else if(body.action==='remove')next.cards.splice(index,1);
      else if(body.action==='move'){if(!Number.isInteger(body.index)||body.index<0||body.index>=next.cards.length)throw new Error('卡片位置无效。');next.cards.splice(body.index,0,next.cards.splice(index,1)[0]);}
      else if(body.action==='edit'){const item=card(body.card);if(item.kind==='overlay')item.layers.forEach(layer=>validate(state,layer));else item.unitId=validate(state,item).unitId;next.cards[index]={...item,id:body.id};}
      else if(body.action==='width')next.cards[index]={...next.cards[index],wide:body.wide===true};
      else throw new Error('看板操作无效。');
    }
    next=normalize({...next,revision:board.revision+1});qt().analytics={...analytics,dashboard:next};return Response.json({board:next});
  }
  async function api(params={},body){const response=await T0('/api/dashboard'+(body?'':'?'+new URLSearchParams(params)),{method:body?'POST':'GET',headers:body?{'Content-Type':'application/json'}:undefined,body:body?JSON.stringify(body):undefined}),data=await response.json();if(!response.ok)throw new Error(data.error);return data;}
  function notify(){window.dispatchEvent(new CustomEvent(eventName,{detail:{scope:LocalWorkspace.storageKey()}}));}
  function Pin({kind='chart',config,unitId='',rangeMode,control=false}){
    const [busy,setBusy]=R.useState(false),[notice,setNotice]=R.useState('');if(PCAData.owns(config?.sourceId))return null;
    async function pin(){setBusy(true);setNotice('');try{const scope=LocalWorkspace.storageKey(),{board}=await api();LocalWorkspace.assertWorkspace(scope);const result=await api({}, {action:'add',expectedRevision:board.revision,card:{kind,unitId,config,rangeMode:rangeMode??(config.from||config.to?'fixed':'month'),exact:config.exact,exclusive:config.exclusive,control}});LocalWorkspace.assertWorkspace(scope);setNotice(result.duplicate?'已在Dashboard中':'已加入Dashboard');notify();}catch(e){setNotice(e.message);}finally{setBusy(false);}}
    return h('span',{className:'dashboard-pin'},h('button',{className:'button small-button',disabled:busy,onClick:pin},busy?'正在加入…':'加入Dashboard'),notice&&h('span',{role:'status',className:'small'},notice));
  }
  function LegacyPin({url,title}){try{const q=new URL(url,'http://offline.local').searchParams,id=q.get('id'),key=q.get('column');if(!id?.startsWith('ds_')||!key||id==='demo')return null;return h(Pin,{config:{sourceId:id,keys:[key],title,type:'line',group:q.get('group')??'',allGroups:q.get('allGroups')==='1',from:(q.get('from')??'').replace(' ','T'),to:(q.get('to')??'').replace(' ','T'),palette:'coast'}});}catch{return null;}}
  return {pages,normalize,range,validate,request,api,notify,eventName,Pin,LegacyPin,Page:props=>h(DashboardPage.Page,props)};
})();

var DashboardPage = (() => {
  const R=Se(),h=R.createElement,P=AnalysisPlots;
  const base={type:'line',sourceId:'',keys:[],title:'',group:'',allGroups:false,from:'',to:'',palette:'coast',xKey:'',period:'day',aggregation:'mean',boxBy:'metric',normalized:false};
  const field=(label,child)=>h('label',{className:'analysis-field'},h('span',null,label),child);
  const select=(label,value,change,options,disabled=false)=>field(label,h('select',{'aria-label':label,value,onChange:e=>change(e.target.value),disabled},...options.map(o=>h('option',{key:o.value,value:o.value},o.label))));
  const input=(label,value,change,props={})=>field(label,h('input',{'aria-label':label,value,onChange:e=>change(e.target.value),...props}));
  const groupOptions=(source,kind)=>kind==='live'?source?.piGroups??[]:[...(source?.groups??[]).filter(g=>!source.piGroups?.includes(g)),...(source?.groups??[]).filter(g=>source.piGroups?.includes(g))];
  function initial(catalog,value){
    if(value)return {...structuredClone(value),unitId:value.unitId||catalog.sources.find(s=>s.id===value.config.sourceId)?.unitId||''};
    const source=catalog.sources.find(s=>s.piGroups.length)??catalog.sources[0],kind=source?.piGroups.length?'live':'chart';
    return {kind,unitId:source?.unitId??catalog.units[0]?.id??'',rangeMode:kind==='live'?'today':'month',wide:false,config:{...base,sourceId:source?.id??'',keys:source?.columns[0]?[source.columns[0].key]:[],group:groupOptions(source,kind)[0]??'',xKey:source?.columns[1]?.key??'',...ViewDefaults.analysis()}};
  }
  function Editor({catalog,value,onSave,onClose}){
    const form=R.useRef(null);R.useEffect(()=>{const previous=document.activeElement;form.current?.focus();return()=>previous?.focus?.();},[]);
    const [item,setItem]=R.useState(()=>initial(catalog,value)),[choice,setChoice]=R.useState(value?.kind??initial(catalog).kind),[recipeId,setRecipe]=R.useState(''),[busy,setBusy]=R.useState(false),[error,setError]=R.useState('');
    const config=item.config,source=catalog.sources.find(s=>s.id===config.sourceId),sources=catalog.sources.filter(s=>s.unitId===item.unitId&&(item.kind==='live'?s.piGroups.length:groupOptions(s,'chart').length));
    const patch=values=>{setItem(old=>({...old,...values}));setError('');},update=values=>{setItem(old=>({...old,config:{...old.config,...values}}));setError('');};
    function chooseSource(id,kind=item.kind,unitId=item.unitId){const s=catalog.sources.find(s=>s.id===id),key=s?.columns[0]?.key;patch({kind,unitId,config:{...config,sourceId:id,keys:key?[key]:[],group:groupOptions(s,kind)[0]??'',allGroups:false,type:kind==='live'?'line':config.type,xKey:s?.columns[1]?.key??key??''}});}
    function chooseKind(kind){setChoice(kind);if(kind==='recipe')return;const s=catalog.sources.find(s=>s.unitId===item.unitId&&(kind==='live'?s.piGroups.length:groupOptions(s,kind).length));chooseSource(s?.id??'',kind);patch({rangeMode:kind==='live'?'today':'month'});}
    async function save(e){e.preventDefault();setBusy(true);setError('');try{if(choice==='recipe'&&!recipeId)throw new Error('请选择已保存的图表。');await onSave(item);}catch(e){setError(e.message);}finally{setBusy(false);}}
    return h('div',{className:'point-editor-backdrop',onMouseDown:e=>{if(e.target===e.currentTarget&&!busy)onClose();}},h('form',{className:'panel point-editor dashboard-editor',role:'dialog','aria-modal':true,'aria-label':value?'编辑Dashboard卡片':'添加Dashboard图表',tabIndex:-1,ref:form,onKeyDown:e=>{if(e.key==='Escape'&&!busy){e.preventDefault();onClose();}},onSubmit:save},
      h('div',{className:'analysis-figure-head'},h('div',null,h('h2',null,value?'编辑卡片':'添加图表到Dashboard'),h('p',{className:'muted'},'可混放不同装置的PI实时图、Excel指标图和自由作图区已保存图表。')),h('button',{className:'button',type:'button',disabled:busy,onClick:onClose},'关闭')),
      h('fieldset',{disabled:busy},h('div',{className:'analysis-fields'},select('看板数据类型',choice,chooseKind,[{value:'live',label:'PI实时数据'},{value:'chart',label:'Excel / 日报指标'},{value:'recipe',label:'自由作图区已保存图表'}]),
        choice==='recipe'?select('已保存的图表',recipeId,id=>{setRecipe(id);const recipe=catalog.recipes.find(c=>c.id===id),s=catalog.sources.find(s=>s.id===recipe?.sourceId);if(recipe)patch({kind:'chart',unitId:s?.unitId??'',config:{...recipe},rangeMode:recipe.from||recipe.to?'fixed':'month'});},[{value:'',label:'请选择图表'},...catalog.recipes.map(c=>({value:c.id,label:c.title}))]):h(R.Fragment,null,
        select('看板装置',item.unitId,id=>{const s=catalog.sources.find(s=>s.unitId===id&&(item.kind==='live'?s.piGroups.length:groupOptions(s,item.kind).length));chooseSource(s?.id??'',item.kind,id);},catalog.units.map(u=>({value:u.id,label:u.name}))),
        select('看板数据来源',config.sourceId,id=>chooseSource(id),[{value:'',label:'请选择来源'},...sources.map(s=>({value:s.id,label:s.name}))]),
        select('看板采样分组',config.allGroups?'*':JSON.stringify(config.group),v=>update(v==='*'?{allGroups:true}:{group:JSON.parse(v),allGroups:false}),[...groupOptions(source,item.kind).map(g=>({value:JSON.stringify(g),label:g||'未分组'})),...item.kind==='chart'?[{value:'*',label:'全部分组'}]:[]]),
        select('看板指标',config.keys[0]??'',key=>update({keys:[key]}),(source?.columns??[]).map(c=>({value:c.key,label:c.label+(c.unit?' / '+c.unit:'')}))),
        item.kind==='chart'&&select('看板图表类型',config.type,type=>update({type,xKey:config.xKey||source?.columns.find(c=>c.key!==config.keys[0])?.key||config.keys[0]||''}),Object.entries(P.types).map(([value,label])=>({value,label}))),
        config.type==='scatter'&&select('看板散点横轴',config.xKey,xKey=>update({xKey}),(source?.columns??[]).map(c=>({value:c.key,label:c.label})))),
        input('看板图表标题',config.title,title=>update({title}),{maxLength:120,placeholder:source?.columns.find(c=>c.key===config.keys[0])?.label??'我的图表'}),
        select('卡片时间范围',item.rangeMode,rangeMode=>patch({rangeMode}),[{value:'today',label:'当天24小时（自动跟随）'},{value:'month',label:'最近一个月（自动跟随）'},{value:'fixed',label:'固定时间段'}]),
        item.rangeMode==='fixed'&&h(R.Fragment,null,input('卡片开始时间',config.from,from=>{patch({exact:false,exclusive:false});update({from});},{type:'datetime-local',step:'0.001'}),input('卡片结束时间',config.to,to=>{patch({exact:false,exclusive:false});update({to});},{type:'datetime-local',step:'0.001'})),
        select('看板图表配色',config.palette,palette=>update({palette}),Object.entries(P.paletteNames).map(([value,label])=>({value,label}))))),
      config.type==='line'&&config.keys.length===1&&!config.normalized&&h('label',{className:'dashboard-control-choice'},h('input',{type:'checkbox',checked:!!item.control,disabled:busy,onChange:e=>patch({control:e.target.checked})}),'显示均值与I图控制限（按当前时段计算）'),
      error&&h('p',{className:'error-banner',role:'alert'},error),h('div',{className:'button-row'},h('button',{className:'button primary',type:'submit',disabled:busy||!config.sourceId||!config.keys.length},busy?'正在保存…':value?'保存卡片':'添加到Dashboard'),h('button',{className:'button',type:'button',disabled:busy,onClick:onClose},'取消'))));
  }
  function OverlayEditor({value,onSave,onClose,catalog}){
    const [draft,setDraft]=R.useState(()=>structuredClone(value)),[busy,setBusy]=R.useState(false),[error,setError]=R.useState('');const patch=p=>setDraft(v=>({...v,...p})),config=p=>setDraft(v=>({...v,config:{...v.config,...p}}));
    return h('div',{className:'point-editor-backdrop'},h('form',{role:'dialog','aria-modal':true,'aria-label':'叠图设置',className:'panel point-editor',onSubmit:async e=>{e.preventDefault();setBusy(true);try{await onSave(draft);}catch(e){setError(e.message);}finally{setBusy(false);}}},h('h2',null,'叠图设置'),h('div',{className:'analysis-fields'},input('看板图表标题',draft.config.title,title=>config({title})),select('卡片时间范围',draft.rangeMode,rangeMode=>patch({rangeMode}),[{value:'sources',label:'沿用各来源时段'},{value:'today',label:'当天24小时'},{value:'month',label:'最近一个月'},{value:'fixed',label:'固定时间段'}]),draft.rangeMode==='fixed'&&h(R.Fragment,null,input('卡片开始时间',draft.config.from,from=>config({from}),{type:'datetime-local'}),input('卡片结束时间',draft.config.to,to=>config({to}),{type:'datetime-local'}))),...draft.layers.map((layer,i)=>h('div',{className:'overlay-source-row',key:i},catalog.units.find(u=>u.id===layer.unitId)?.name??'', ' · ',catalog.sources.find(s=>s.id===layer.config.sourceId)?.columns.filter(c=>layer.config.keys.includes(c.key)).map(c=>c.label).join(' / '),h('button',{type:'button',className:'button',disabled:busy||draft.layers.length<=2,onClick:()=>patch({layers:draft.layers.filter((_,n)=>i!==n)})},'移除此曲线'))),error&&h('p',{role:'alert'},error),h('div',{className:'button-row'},h('button',{className:'button primary',disabled:busy},'保存卡片'),h('button',{type:'button',className:'button',onClick:onClose},'取消'))));
  }
  function Settings({board,busy,onSave}){
    const signature=JSON.stringify([board.columns,board.rangeMode,board.from,board.to]),initial=()=>({columns:board.columns,rangeMode:board.rangeMode,from:board.from,to:board.to}),[saved,setSaved]=ViewDefaults.useState('dashboard-settings',()=>({signature,draft:initial()})),draft=saved.signature===signature?saved.draft:initial(),setDraft=change=>setSaved({signature,draft:typeof change==='function'?change(draft):change});
    R.useEffect(()=>{if(saved.signature!==signature)setSaved({signature,draft:initial()});},[signature]);
    const patch=values=>setDraft(old=>({...old,...values}));
    return h('form',{className:'dashboard-settings',onSubmit:e=>{e.preventDefault();onSave({action:'settings',columns:draft.columns,rangeMode:draft.rangeMode,from:draft.from,to:draft.to});}},h('fieldset',{disabled:busy},h('div',{className:'analysis-fields'},
      select('看板显示列数',String(draft.columns),columns=>patch({columns:Number(columns)}),[1,2,3].map(n=>({value:String(n),label:n+'列'}))),
      select('看板统一时段',draft.rangeMode,rangeMode=>patch({rangeMode,...rangeMode==='fixed'&&!draft.from?ViewDefaults.analysis():{}}),[{value:'cards',label:'沿用各卡片时段'},{value:'today',label:'当天24小时'},{value:'month',label:'最近一个月'},{value:'fixed',label:'指定统一时段'}]),
      draft.rangeMode==='fixed'&&h(R.Fragment,null,input('看板统一开始时间',draft.from,from=>patch({from}),{type:'datetime-local',step:'0.001'}),input('看板统一结束时间',draft.to,to=>patch({to}),{type:'datetime-local',step:'0.001'}))),h('button',{className:'button',type:'submit'},'应用布局与时段')));
  }
  function Card({item,frame,revision,rangeVersion,index,total,busy,onMove,onEdit,onRemove,onWidth,onDragStart,onDrop,onSplit}){
    const signature=JSON.stringify([item.config,item.layers,item.rangeMode,rangeVersion]),[selection,setSelection]=ViewDefaults.useState('dashboard-zoom:'+item.id,()=>({signature,zoom:null})),zoom=selection.signature===signature?selection.zoom:null,setZoom=zoom=>setSelection({signature,zoom}),[detail,setDetail]=R.useState(null),[zoomError,setError]=R.useState('');
    R.useEffect(()=>{if(selection.signature!==signature)setSelection({signature,zoom:null});},[signature]);
    R.useEffect(()=>{if(!zoom){setDetail(null);return;}let live=true;setDetail(null);setError('');Dashboard.api({focus:item.id,...zoom}).then(v=>live&&setDetail(v.frame)).catch(e=>live&&setError(e.message));return()=>{live=false;};},[JSON.stringify(zoom),revision,frame]);
    const data=zoom?detail:frame,title=item.config.title;
    return h('article',{className:'dashboard-card'+(item.wide?' dashboard-card-wide':''),'data-dashboard-card':item.id,onDragOver:e=>{e.preventDefault();e.currentTarget.classList.add('dashboard-drop-ready');},onDragLeave:e=>{if(!e.currentTarget.contains(e.relatedTarget))e.currentTarget.classList.remove('dashboard-drop-ready');},onDrop:e=>{e.preventDefault();e.currentTarget.classList.remove('dashboard-drop-ready');onDrop(index,!!e.target.closest('.dashboard-card-tools'));}},
      h('div',{className:'dashboard-card-tools'},h('span',{className:'dashboard-card-badge'},item.kind==='overlay'?'叠加图表':item.kind==='live'?'PI实时':'Excel / 指标'),h('div',{className:'button-row'},h('button',{className:'button small-button dashboard-action',draggable:!busy,onDragStart:e=>{e.dataTransfer.setData('text/plain',item.id);onDragStart(item.id);},'aria-label':'拖动排序 '+title,title:'拖到图表上叠加；拖到工具栏排序'},'↕'),h('button',{className:'button small-button dashboard-action','aria-label':'上移 '+title,disabled:busy||index===0,onClick:()=>onMove(item.id,index-1)},'上移'),h('button',{className:'button small-button dashboard-action','aria-label':'下移 '+title,disabled:busy||index===total-1,onClick:()=>onMove(item.id,index+1)},'下移'),h('button',{className:'button small-button dashboard-action',disabled:busy,onClick:onWidth},item.wide?'恢复普通宽度':'跨列显示'),h('button',{className:'button small-button dashboard-action',disabled:busy,onClick:onEdit},'编辑卡片'),item.kind==='overlay'&&h('button',{className:'button small-button dashboard-action',disabled:busy,onClick:onSplit},'拆分图表'),h('button',{className:'button small-button dashboard-action',disabled:busy,onClick:onRemove},'移除卡片'))),
      zoom&&h('div',{className:'dashboard-zoom'},h('button',{className:'button small-button',onClick:()=>setZoom(null)},'恢复卡片时段'),h('span',{className:'small muted'},'当前为临时放大，原看板配置保留。')),
      zoomError&&h('p',{className:'error-banner',role:'alert'},zoomError),
      !data?h('p',{className:'analysis-empty',role:'status'},'正在读取看板图表…'):data.error?h('div',{className:'dashboard-unavailable'},h('h3',null,title),h('p',{role:'status'},data.error)):
      h(P.Boundary,{signature:item.id+revision+JSON.stringify(data.config)},data.kind==='interval'?h(IntervalFormulas.Card,{column:data.column,range:data.range,frame:data,onZoom:next=>setZoom({...next,exact:'1'})}):data.kind==='overlay'?h(DashboardOverlay.Plot,{frame:data,disabled:busy,onZoom:next=>setZoom(next)}):data.kind==='series'?h(LiveChart.Chart,{series:data.series,config:{...data.config,compact:true},color:(P.palettes[item.config.palette]??P.palettes.coast)[0],title,subtitle:data.unitName+' · '+(data.config.group||'未分组'),pin:false,references:data.references,onZoom:next=>setZoom({...next,exact:'1'}),disabled:busy}):h(P.Figure,{config:{...data.config,compact:true},rows:data.rows,columns:data.columns,pin:false,references:data.references,subtitle:data.unitName+' · '+(data.config.allGroups?'全部分组':data.config.group||'未分组')})));
  }
  function Page({refreshKey}){
    const [view,setView]=R.useState(null),[limit,setLimit]=ViewDefaults.useState('dashboard-limit',6),[revision,refresh]=R.useState(0),[loading,setLoading]=R.useState(true),[busy,setBusy]=R.useState(false),[editor,setEditor]=R.useState(null),[error,setError]=R.useState(''),[notice,setNotice]=R.useState(''),drag=R.useRef(null),version=PointExclusions.useVersion();
    R.useEffect(()=>{let live=true;setLoading(true);Dashboard.api({render:'1',catalog:'1',limit:String(limit),statistics:'1'}).then(v=>{if(live){setView(v);setError('');}}).catch(e=>live&&setError(e.message)).finally(()=>live&&setLoading(false));return()=>{live=false;};},[refreshKey,revision,limit,version]);
    R.useEffect(()=>{const scope=LocalWorkspace.storageKey(),changed=e=>{if(e.detail.scope===scope)refresh(v=>v+1);},visible=()=>{if(!document.hidden)refresh(v=>v+1);},timer=setInterval(visible,60000);window.addEventListener(Dashboard.eventName,changed);document.addEventListener('visibilitychange',visible);return()=>{clearInterval(timer);window.removeEventListener(Dashboard.eventName,changed);document.removeEventListener('visibilitychange',visible);};},[]);
    async function mutate(body){setBusy(true);setError('');setNotice('');try{const result=await Dashboard.api({}, {...body,expectedRevision:view.board.revision});setView(old=>({...old,board:result.board,frames:body.action==='edit'?{...old.frames,[body.id]:undefined}:old.frames}));if(body.action==='add')setLimit(n=>Math.max(n,result.board.cards.length));refresh(v=>v+1);setNotice(result.duplicate?'这张图表已在Dashboard中。':'Dashboard已保存。');return result;}catch(e){setError(e.message);refresh(v=>v+1);throw e;}finally{setBusy(false);}}
    const run=body=>mutate(body).catch(()=>{}),board=view?.board;
    return h('div',{className:'analysis-workbench dashboard-workbench'},h('section',{className:'panel analysis-controls'},h('div',{className:'analysis-figure-head'},h('div',null,h('h2',null,'我的Dashboard'),h('p',{className:'muted'},'把需要关注的图表放在同一个画面。图表和布局自动保存，随工作台文件一起备份。')),h('div',{className:'button-row'},h('button',{className:'button primary',disabled:busy||!view?.catalog||board?.cards.length>=24,onClick:()=>setEditor({add:true})},'添加图表'),h('button',{className:'button',disabled:loading||busy,onClick:()=>refresh(v=>v+1)},'刷新Dashboard'))),board&&h(Settings,{board,busy,onSave:run}),board&&h('p',{className:'small muted'},`共 ${board.cards.length} 张图表，当前展示前 ${Math.min(limit,board.cards.length)} 张。拖动 ↕ 或点击上移、下移排序。数据更新会反映在看板中；较窄窗口会自动改为单列。`)),
      loading&&h('p',{role:'status'},'正在更新Dashboard…'),error&&h('p',{className:'error-banner',role:'alert'},error),notice&&h('p',{role:'status',className:'analysis-notice'},notice),
      board&&h(DashboardTotals.View,{data:view.statistics,busy,onSave:run}),
      board&&!board.cards.length&&h('section',{className:'panel analysis-empty'},h('h3',null,'还没有图表'),h('p',null,'点击“添加图表”选择装置、指标和分组，或在PI、Excel图表上点击“加入Dashboard”。')),
      board&&h('div',{className:'dashboard-grid','data-columns':board.columns,style:{'--dashboard-columns':board.columns}},...board.cards.slice(0,limit).map((item,index)=>h(Card,{key:item.id,item,index,rangeVersion:JSON.stringify([board.rangeMode,board.from,board.to]),total:board.cards.length,frame:view.frames?.[item.id],revision:refreshKey+':'+revision+':'+version,busy,onMove:(id,index)=>run({action:'move',id,index}),onEdit:()=>setEditor({card:item}),onWidth:()=>run({action:'width',id:item.id,wide:!item.wide}),onRemove:()=>{if(window.confirm('从Dashboard移除“'+item.config.title+'”？原始数据和已保存的图表会保留。'))run({action:'remove',id:item.id});},onDragStart:id=>{drag.current=id;},onSplit:()=>run({action:'split',id:item.id}),onDrop:(index,reorder)=>{if(drag.current&&drag.current!==item.id)run(reorder?{action:'move',id:drag.current,index}:{action:'merge',id:drag.current,targetId:item.id});drag.current=null;}}))),
      board&&limit<board.cards.length&&h('button',{className:'button',onClick:()=>setLimit(n=>Math.min(24,n+6))},'展示更多图表'),
      editor&&view?.catalog&&h(editor.card?.kind==='overlay'?OverlayEditor:Editor,{catalog:view.catalog,value:editor.card,onClose:()=>setEditor(null),onSave:async card=>{await mutate({action:editor.card?'edit':'add',id:editor.card?.id,card});setEditor(null);}}));
  }
  return {Page};
})();

/* data-analysis:end */

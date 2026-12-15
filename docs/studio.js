"use strict";
const works = [
  [
    "UmbraTile",
    "#9e4127",
    "#ffdfbf",
    [
      "双影浮雕",
      "3D PRINT",
      "用两张像素图设计一块浮雕，移动两侧的光源检查影子，再导出 STL。",
      "切换左侧光和右侧光，比较同一块浮雕投出的两幅影子。拖动预览可以旋转模型。",
    ],
    [
      "Shadow reliefs",
      "3D PRINT",
      "Design a 3D relief for two different shadows. Edit both pixel targets and export the printable geometry.",
      "Switch the light between left and right, then drag the relief to inspect the column heights.",
    ],
  ],
  [
    "SortStitch",
    "#116654",
    "#c3ece4",
    [
      "错列复原",
      "TABLES",
      "对照旧表查找误排序的列，核对行间移动，选定范围后导出修复表和撤销补丁。",
      "在示例中点一条连线，追踪一个数值去了哪一行，再核对其他列是否需要保留。",
    ],
    [
      "Sort recovery",
      "TABLES",
      "Find a partial-column sort by comparing two spreadsheet snapshots. Trace movements and export a reversible patch.",
      "Click a line in the example to trace a cell across rows. Inspect the surrounding edits before exporting.",
    ],
  ],
  [
    "RoomSlate",
    "#5e49b0",
    "#e6dfff",
    [
      "断录对齐",
      "AUDIO",
      "将两份同场录音按声音内容对齐，查看断录与时钟漂移，导出分轨 WAV。",
      "切换原始和已对齐试听，观察中断前后两份录音的时间偏移。",
    ],
    [
      "Audio alignment",
      "AUDIO",
      "Align two interrupted recordings of the same event, inspect the timing evidence and export a two-channel WAV.",
      "Compare the original and aligned tracks. Check how the offset changes after an interruption.",
    ],
  ],
  [
    "AislePact",
    "#244bce",
    "#d2e3ff",
    [
      "拣货预案",
      "LOGISTICS",
      "提前分拣订单，模拟单段封路后每车的往返路线，打印当前路况的拣货清单。",
      "先切换畅通和 B3 封路，再比较稳健分单与畅通优先。注意各车订单在切换路况时保持不变。",
    ],
    [
      "Cart planning",
      "LOGISTICS",
      "Assign orders before an aisle closure is known. Adapt each route at dispatch and print the resulting pick lists.",
      "Compare open and B3 closure routes for a fixed cart. Switch strategies to see how order assignments change.",
    ],
  ],

  [
    "FoldGap",
    "#be3917",
    "#fcdfcc",
    [
      "海报避缝",
      "PRINT",
      "大图分张打印时，别让拼缝穿过主角。框出需要保护的区域，比较等距和避缝方案，再导出带裁切标记的 PDF。",
      "切换到等距参考，看看接缝怎样穿过太阳和帆船。切回智能避缝，纸张数量保持 4 张。",
    ],
    [
      "Poster tiling",
      "PRINT",
      "Keep paper seams away from the focus of a poster. Mark protected areas, compare grids and export a tiled PDF with cut guides.",
      "Toggle the spacing mode. Both seams move off the sun and boat without adding a fifth sheet.",
    ],
  ],
  [
    "DriftSplice",
    "#6540b2",
    "#e1d8ff",
    [
      "定长循环",
      "SOUND",
      "一段海浪声里有一声不想剪掉的铃。圈选保留片段，指定循环时长，试听不同接缝的声音，再导出浮点 WAV。",
      "打开示例，比较普通与所选两种淡化。勾选单声道，听听声道混合后有什么变化。",
    ],
    [
      "Sound loops",
      "SOUND",
      "Keep the bell in a wave recording while making an exact-length loop. Explore a seam map, listen to the transitions and export float WAV.",
      "Switch between the plain and selected fades. Try the mono monitor to hear how the channels combine.",
    ],
  ],
  [
    "CourtPatch",
    "#1843c4",
    "#dae5ff",
    [
      "球局补位",
      "SPORT",
      "羽毛球双打临时少了人或场地，已打完的轮次不动。选择更均衡或换人更少的排表，导出可发给球友的变动清单。",
      "在示例中切换 3 个换位和 8 个换位，比较两种排表里每个人最后打了几轮。",
    ],
    [
      "Doubles rotation",
      "SPORT",
      "Repair a posted doubles lineup after a player leaves or a court closes. Lock completed rounds and compare fair play with fewer edits.",
      "Switch between three and eight changes, then compare everyone's final play counts in the attendance grid.",
    ],
  ],
  [
    "OhmPair",
    "#0d6954",
    "#cfeadd",
    [
      "双点诊断",
      "CIRCUITS",
      "用两个测点分辨电阻错件。改变电源波动和元件公差，观察两个电压的联合范围怎样改变判断。适用于电路仿真教学。",
      "先看正常与 R4 偏高的默认案例，比较虚线框与彩色区域。两读数共享同一供电值。",
    ],
    [
      "Circuit lab",
      "CIRCUITS",
      "Pick two test pads to distinguish a misplaced resistor. Explore shared supply drift and component tolerances in a teaching simulation.",
      "Compare the dashed boxes and colored regions in the default R4 example. Both readings share one supply.",
    ],
  ],
];
const $ = (id) => document.getElementById(id);
let en = false;
const label = (cn, eng) => (en ? eng : cn);
function render() {
  const selected = Math.max(
    0,
    works.findIndex((w) => w[0] === location.hash.slice(1)),
  );
  const [n, ink, paper] = works[selected],
    k = en ? 4 : 3;
  const [title, category, summary, detail] = works[selected][k];
  document.documentElement.lang = en ? "en" : "zh-CN";
  $("lang").textContent = label("English", "中文");
  $("title").textContent = label("八件工具，打开即用。", "Eight tools. No install.");
  $("line").textContent = label(
    "可以在线试用，也可以下载一个 HTML 文件离线使用。应用在你的浏览器里处理文件和输入。",
    "Try them here or keep a single HTML file. All eight tools run locally and have Chinese interfaces.",
  );
  document.querySelectorAll("[data-n]").forEach((a, i) => {
    a.setAttribute("aria-current", String(i === selected));
    a.style.setProperty("--ink", works[i][1]);
    a.querySelector("b").textContent = works[i][k][0];
  });
  const section = document.querySelector("section");
  section.style.setProperty("--ink", ink);
  section.style.setProperty("--paper", paper);
  $("category").textContent = "0" + (selected + 1) + "　/　" + category + "　·　v0.1.0";
  $("name").textContent = title;
  $("summary").textContent = summary;
  $("detail").textContent = detail;
  $("tip").textContent = label("试一试", "Try this");
  $("go").textContent = label("立即使用　↗", "Launch　↗");
  $("download").textContent = label("离线下载 ↓", "Download ↓");
  $("repo").textContent = label("查看源码 ↗", "Source code ↗");
  $("go").href = $("download").href = $("view").href = "apps/" + n + ".html";
  $("download").download = n + ".html";
  $("repo").href = "https://github.com/wangjiajie265-svg/" + n;
  $("shot").src = "images/" + n + ".png";
  $("shot").alt = title + " · " + n;
  $("note").textContent = label(
    "八个项目均使用 MIT 许可。关闭前请保存结果。",
    "MIT licensed. Save your results before leaving.",
  );
}
window.addEventListener("hashchange", render);
$("lang").onclick = () => {
  en = !en;
  render();
};
render();

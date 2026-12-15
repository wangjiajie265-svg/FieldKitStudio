"use strict";
const works = [
  [
    "MoireRail",
    "#184d55",
    "#bde9e8",
    [
      "LED 屏机位预演",
      "CAMERA",
      "保持主体构图，试算 LED 屏与相机的距离和角度，比较摩尔纹风险，导出机位对照图。",
      "切换中心波纹和最差波纹两种选位方式，再点图中的其他机位，观察屏幕纹理。",
    ],
    [
      "LED camera planner",
      "CAMERA",
      "Compare simulated moiré at different camera distances and angles while keeping the subject framed.",
      "Switch between center and worst-case placement, then click the field to try your own camera position.",
    ],
  ],
  [
    "WrapTreaty",
    "#353ac0",
    "#e5e5ff",
    [
      "网页换行校准",
      "TYPE",
      "比较主字体和备用字体的换行差异，逐像素复核标题宽度，导出 CSS 和例外区间。",
      "选择一格看标题如何换行。再点逐像素复核，找出哪段宽度会多占一行。",
    ],
    [
      "Fallback typesetting",
      "TYPE",
      "Test how headlines wrap with a fallback font and export CSS plus a list of widths to check.",
      "Select a cell and compare the line breaks. Run the full width audit to find intervals that change the line count.",
    ],
  ],
  [
    "PlaidSpare",
    "#8c332e",
    "#f5ead8",
    [
      "格纹余地",
      "SEWING",
      "在有破损的格纹余布上裁一对贴袋。锁定第一片，给第二片留一个避开新污渍的备选位置。",
      "锁定 A，再点「试放在 B」，检查第二片换到 C 后花纹是否对齐。",
    ],
    [
      "Matched pockets",
      "SEWING",
      "Plan two matching pockets on damaged plaid with a second location in case a new stain appears.",
      "Lock A, try a stain on B and watch the second piece move to C.",
    ],
  ],
  [
    "ArcWitness",
    "#19515e",
    "#c3e5df",
    [
      "陶片口径比对",
      "CERAMICS",
      "分别给两张口沿照片定标，查看共同可行的口径和需要复量的点，导出圆心记录。",
      "点击「试一处偏点」，定位 B 片第 5 个测点，再撤回观察共同口径范围。",
    ],
    [
      "Rim comparison",
      "CERAMICS",
      "Calibrate two rim images separately, compare compatible diameters and export checkable circle centers.",
      "Try the offset example. Inspect point five on B, then undo to recover the shared diameter range.",
    ],
  ],
  [
    "TapLoom",
    "#17585a",
    "#c0f0e6",
    [
      "逻辑探针规划",
      "FPGA",
      "接入不同场景的 VCD 波形，比较探针宽度和采样深度，找到能分辨故障的信号组合。",
      "切换到高翻转率方案，观察正常传输和写入位翻转何时无法区分。换回优化选线，定位相反读数。",
    ],
    [
      "Probe planner",
      "FPGA",
      "Pick FPGA trace probes with independent trigger shifts. Compare channel width and capture depth on simulated VCDs.",
      "Switch to toggle-based selection to find an ambiguous pair. Return to optimized probes and inspect the differing bit.",
    ],
  ],
  [
    "HemAgain",
    "#175c4f",
    "#efe2c8",
    [
      "双面绣续针",
      "TEXTILES",
      "记录正反面已经走过的针迹，找出最少要拆的针数，打印接续用的针谱。",
      "看燕尾蝶触角被隔开的两段线。退回 6 针，按绿色孔位继续，检查镜像背面。",
    ],
    [
      "Stitch repair",
      "TEXTILES",
      "Find the shortest suffix to unpick from a reversible embroidery pattern. Keep the rest and print continuation steps.",
      "Unpick six stitches in the butterfly and inspect the next viable hole. Flip to the mirrored back.",
    ],
  ],
  [
    "HoldoutCut",
    "#5f40d5",
    "#e6dfff",
    [
      "图像划分审查",
      "DATASETS",
      "比对训练集和验证集的近重复图片，锁定重要样本，导出可独立核验的隔离清单。",
      "切换保训练集和保验证集，观察哪些样本必须隔离，哪些允许交换。锁定重要图片后再查看代价。",
    ],
    [
      "Dataset review",
      "DATASETS",
      "Review possible image overlap between training and validation. Export a minimum-cost quarantine with an independent verifier.",
      "Switch priorities and see which images are interchangeable at the same cost. Lock a keeper and compare.",
    ],
  ],
  [
    "BarHinge",
    "#ae431a",
    "#ffe3d1",
    [
      "钢琴翻页规划",
      "PIANO",
      "按练习速度估算左右手空档，试听翻页附近的音符，将分页提示写入 MusicXML 副本。",
      "对比两种五页安排。试听第 9 小节前的片段，看看左手的空档能否留出 1.25 秒。",
    ],
    [
      "Piano turns",
      "PIANO",
      "Rehearse printed piano page turns. Explore hand-specific rests, audition timing and export MusicXML page hints.",
      "Compare two five-page plans. Hear the left-hand rest before measure nine and try a 1.25 second turn.",
    ],
  ],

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
  $("title").textContent = label(
    works.length + " 件工具，打开即用。",
    works.length + " tools. No install.",
  );
  $("line").textContent = label(
    "可以在线试用，也可以下载一个 HTML 文件离线使用。应用在你的浏览器里处理文件和输入。",
    "Try them here or keep a single HTML file. All tools run locally and have Chinese interfaces.",
  );
  document.querySelectorAll("[data-n]").forEach((a, i) => {
    a.hidden = Math.floor(selected / 4) !== Math.floor(i / 4);
    a.querySelector("i").textContent = String((i % 4) + 1).padStart(2, "0");
    a.setAttribute("aria-current", String(i === selected));
    a.style.setProperty("--ink", works[i][1]);
    a.querySelector("b").textContent = works[i][k][0];
  });
  const volume = works.length / 4 + 2;
  $("volume").textContent =
    "OPEN SOURCE COLLECTION　 /　 " + String(volume - Math.floor(selected / 4)).padStart(2, "0");
  $("editions").replaceChildren();
  for (let i = 0; i < works.length; i += 4) {
    const a = document.createElement("a");
    a.textContent = label("第 ", "Vol. ") + String(volume - i / 4).padStart(2, "0") + label(" 辑", "");
    a.href = "#" + works[i][0];
    a.setAttribute("aria-current", String(Math.floor(selected / 4) === i / 4));
    $("editions").append(a);
  }
  $("browse").replaceChildren(new Option(label("全部项目", "All projects"), ""));
  works.forEach((v) => $("browse").add(new Option(v[0] + " · " + v[k][0], v[0])));
  $("browse").value = n;
  const section = document.querySelector("section");
  section.style.setProperty("--ink", ink);
  section.style.setProperty("--paper", paper);
  $("category").textContent = "0" + ((selected % 4) + 1) + "　/　" + category + "　·　v0.1.0";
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
    "所有项目均使用 MIT 许可。关闭前请保存结果。",
    "MIT licensed. Save your results before leaving.",
  );
}
$("browse").onchange = (e) => {
  if (e.target.value) location.hash = e.target.value;
  else render();
};
window.addEventListener("hashchange", render);
$("lang").onclick = () => {
  en = !en;
  render();
};
render();

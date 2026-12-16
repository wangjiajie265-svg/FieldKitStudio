"use strict";
const works = [
  [
    "DuetPatch",
    "#251f2b",
    "#ffad8b",
    [
      "双轨补音室",
      "AUDIO",
      "用另一声道重建短暂断音，遮住附近的完好录音检验效果，试听后逐处采用。",
      "试听第一段修补，再切到第三处，查看它为何保留原样。",
    ],
    [
      "Stereo dropout repair",
      "AUDIO",
      "Use the intact channel to estimate a short dropout. Validate on nearby audio and approve each edit.",
      "Audition the first repair. Jump to the third gap to see why it was left untouched.",
    ],
  ],
  [
    "PetalProof",
    "#142f2c",
    "#ff9666",
    [
      "微距选片台",
      "PHOTO",
      "框选微距照片里的主体，挑出能保住最弱区域细节的几帧，逐块查看清晰度上限。",
      "把预算调到八张，打开上限证明，再框选花芯比较结果。",
    ],
    [
      "Macro focus planner",
      "PHOTO",
      "Select a compact focus stack for a marked area and inspect the tiles that limit its weakest retained detail.",
      "Set the budget to eight, open the proof and then mark just the center of the flower.",
    ],
  ],
  [
    "LineLantern",
    "#191a25",
    "#ffaf80",
    [
      "追词灯台",
      "STAGE",
      "演出跳词后用重复台词的下一句找回进度，确认后送到观众屏，并记录排练字幕。",
      "点击「追听下一句」，输入「把蓝色的」，确认后按回车。",
    ],
    [
      "Live caption recovery",
      "STAGE",
      "Find the right repeated line after a skipped scene. Advance a separate audience window and record rehearsal timings.",
      "Click the follow button, type 把蓝色的 and press Enter to send the matching cue.",
    ],
  ],
  [
    "ByteMarquee",
    "#192624",
    "#def48f",
    [
      "OLED 动画编译台",
      "HARDWARE",
      "给单色 OLED 规划每帧要写的区域，限定随机跳帧字节数，导出能直接编译的 C99 头文件。",
      "打开写入窗口，切到行驶模式，再拖动跳帧上限观察全帧位置。",
    ],
    [
      "OLED loop compiler",
      "HARDWARE",
      "Choose OLED write windows and a cyclic keyframe schedule for a seek budget, then export C99.",
      "Show write windows and switch to the moving train. Drag the seek budget to move the keyframes.",
    ],
  ],

  [
    "HaloDrift",
    "#182121",
    "#c6fa81",
    [
      "横纹校正台",
      "VIDEO",
      "从短视频中估算横纹相位，用独立采样列复核校正结果，导出无声短片。",
      "点击播放，拖动分隔线比较磁带两侧。调低校正强度，观察留出列的残差。",
    ],
    [
      "Rolling band correction",
      "VIDEO",
      "Fit a moving band from partial cycles, check separate image columns and export a silent preview.",
      "Play the tape and drag the split line. Reduce correction strength and check the held-out residual.",
    ],
  ],
  [
    "MossCensus",
    "#1a4939",
    "#efefd3",
    [
      "两访名录",
      "FIELD",
      "为辨认不清的观察记录保留多个候选，计算两次调查的所有重合结果并追溯每种归类。",
      "比较最低与最高重合度。点物种名追溯观察记录，再锁定一个候选。",
    ],
    [
      "Two-visit census",
      "FIELD",
      "Enumerate possible overlaps for ambiguous species lists and inspect a record assignment for each outcome.",
      "Compare maximum and minimum overlap. Trace a species to its observations and lock an identification.",
    ],
  ],
  [
    "FoldUlp",
    "#192440",
    "#a6eff1",
    [
      "求和分岔台",
      "GPU",
      "保持输入顺序，找出会让浮点求和判定翻转的两棵树，逐步复核舍入误差。",
      "把层数降到 3，再点「首次翻转」。检查两棵树中产生舍入误差的加法。",
    ],
    [
      "Reduction tree explorer",
      "GPU",
      "Find two ordered floating-point reductions that flip a decision and replay each rounding error.",
      "Lower the height cap to 3 and jump to the first flip. Inspect the highlighted additions in both trees.",
    ],
  ],
  [
    "DappleDial",
    "#241b41",
    "#ddfa81",
    [
      "九格动卡",
      "PAPER",
      "移动透明方孔片切换九幅画面，分别补偿纸张与孔片上的打印比例，导出 A4 图纸。",
      "用方向键换九种表情。打开「看孔位」，在放大图里观察方孔移动。",
    ],
    [
      "Two-axis paper card",
      "PAPER",
      "Slide an aperture mask over nine interlaced poses. Compensate for unequal media scales and export two A4 sheets.",
      "Use arrow keys to switch poses. Open the magnifier and move the mask between adjacent cells.",
    ],
  ],
  [
    "QuarterKey",
    "#284ebf",
    "#e3ecff",
    [
      "旋转判卷卡",
      "CLASSROOM",
      "给四个版本的选择题生成一张可旋转的透明判卷卡，对齐批改并核对 A4 输出。",
      "点一个答题格，转动 90°，观察同一张教师透明片怎样批改不同版本。",
    ],
    [
      "Rotating answer key",
      "CLASSROOM",
      "Balance four exam variants around a single transparent grading overlay and verify the A4 output.",
      "Select an answer and rotate the key by 90° to see how one overlay grades a different version.",
    ],
  ],
  [
    "RankHarrier",
    "#191921",
    "#ccfa73",
    [
      "LoRA 合并预算",
      "GPU",
      "在给定字节上限下压缩两组适配器，比较逐层秩、两组校准数据和未见输入上的误差。",
      "拖动存储上限，再点「下一档」，看两组输入里较大的误差怎样变化。",
    ],
    [
      "LoRA merge budget",
      "GPU",
      "Compress two signed adapters under a byte limit and compare layer ranks, calibration error and holdout results.",
      "Drag the storage limit and advance to the next budget that reduces the worse of the two calibration errors.",
    ],
  ],
  [
    "MallowMoor",
    "#252f4a",
    "#ffca72",
    [
      "风中花邮",
      "GAME",
      "驾驶飞艇托着种子拜访六条航线，在横风中控制吊篮摆动，保存和回看航程。",
      "点击第一朵亮花，接近时按住空格减摆。稳住 0.6 秒，再前往下一朵。",
    ],
    [
      "Airship seed courier",
      "GAME",
      "Pilot a swinging seed basket through six floating gardens, match moving flowers and replay each flight.",
      "Click the bright flower. Hold Space as the basket approaches and stay steady for 0.6 seconds.",
    ],
  ],
  [
    "PourGlyph",
    "#41212b",
    "#ffd29c",
    [
      "杯中刻度",
      "KITCHEN",
      "给异形杯制作配方刻度尺，计算累计误差，找出下一次最值得量水的高度。",
      "在建议的 88 mm 处录入 296 mL，比较最上方刻度和新的误差上限。",
    ],
    [
      "Recipe ruler",
      "KITCHEN",
      "Turn a glass profile into a printable recipe ruler and choose one more water measurement to reduce uncertainty.",
      "Enter 296 mL at the suggested 88 mm. Check the new top mark and worst cumulative error.",
    ],
  ],
  [
    "CuePollen",
    "#292638",
    "#ffd667",
    [
      "音效定位台",
      "AUDIO",
      "用一个目标音和一个相似反例定位重复提示音，导出剪辑标签，附 Intel NPU 实测。",
      "关掉「排除相似音」，试听多出的四段，再开启筛选并下载六条标签。",
    ],
    [
      "Cue finder",
      "AUDIO",
      "Pair a sound with a near miss, locate recurring cues, audition the matches and export edit labels.",
      "Turn off negative filtering to hear the four near misses, then restore it and export the six labels.",
    ],
  ],
  [
    "TrapToucan",
    "#133d48",
    "#ff753c",
    [
      "双色套印预检",
      "PRINT",
      "拖动两块色版模拟套印偏差，以有限扩边面积降低接缝露白，导出 1 位 PNG 并用 CUDA 复核。",
      "拖动圆点观察两张接缝图。把暖版预算拉满，再看剩余的白缝。",
    ],
    [
      "Two-ink registration",
      "PRINT",
      "Simulate plate drift, spend an overprint budget on high-risk seams and export 1-bit print plates.",
      "Drag the registration dot and compare the two lenses. Raise the budget to cover all modeled seams.",
    ],
  ],
  [
    "ShardSatchel",
    "#3049cb",
    "#ffe39a",
    [
      "分卷行囊",
      "STORAGE",
      "按不同容量分卷，模拟丢失任意两卷后还原，网页与命令行能互读并逐字节核对。",
      "点 V02 和 V05 模拟丢卷，再点「试还原」，逐字节检查明信片。",
    ],
    [
      "Unequal volume packing",
      "STORAGE",
      "Pack a file onto different-sized volumes and recover from two erasures in a browser or the portable CLI.",
      "Toggle V02 and V05, then run the recovery trial to check every byte of the postcard.",
    ],
  ],
  [
    "TideMirror",
    "#11232c",
    "#7ae7cf",
    [
      "水波时间反演",
      "PHYSICS",
      "绘制反射挡板，倒放阵元记录，比较两种驱动的聚焦效果并旋转查看立体波场。",
      "在空池里画一道上下贯通的墙，再擦开一个小口，观察目标点振幅。",
    ],
    [
      "Time reversal tank",
      "PHYSICS",
      "Draw reflecting obstacles and compare the focus of independent and shared waveforms on a rotatable 3D mesh.",
      "Draw a wall from top to bottom in the empty tank. Erase a gap and watch the target response return.",
    ],
  ],
  [
    "WingRelay",
    "#1c1e24",
    "#ff926b",
    [
      "后台换麦表",
      "THEATRE",
      "按登台时段和后台工位安排手持麦，检查临时停工的影响，导出交接单。",
      "点击工位行第 5 格，观察最少用麦量如何从 5 支变成 6 支。",
    ],
    [
      "Backstage mic planner",
      "THEATRE",
      "Fit handoffs into staffed slots, test closures and print a running order with a mic plot.",
      "Close the preparation slot at minute five and watch the minimum rise from five units to six.",
    ],
  ],
  [
    "BankFugue",
    "#222339",
    "#c0ff59",
    [
      "共享内存布局",
      "CUDA",
      "追踪线程和存储体映射，搜索 2²⁵ 种变换，导出 CUDA 索引并独立穷举复核。",
      "选「副对角」，在补一列与搜索结果之间切换，观察 32 条线程如何分流。",
    ],
    [
      "Shared memory layout",
      "CUDA",
      "Trace warp-to-bank mappings, search 2²⁵ XOR layouts, export CUDA and independently verify the result.",
      "Pick the anti-diagonal read and compare a padded tile with the synthesized layout.",
    ],
  ],
  [
    "LumaSweep",
    "#291828",
    "#ffbf80",
    [
      "长曝光光绘",
      "LIGHT",
      "从紫色光迹估算手的移动速度，重排发光顺序并补偿亮度，用手机画出长曝光图案。",
      "切到未校正观察鱼尾，再用示例紫线模拟拍摄时的挥动速度。",
    ],
    [
      "Motion-corrected light painting",
      "LIGHT",
      "Read a rising calibration trace, adjust geometry and light output, and paint a long exposure with a phone.",
      "Compare the koi tail before correction and sample the magenta calibration trace.",
    ],
  ],
  [
    "PinchScope",
    "#3f49df",
    "#e6eafd",
    [
      "响应式遮挡检查",
      "QA",
      "逐像素检查按钮命中情况，标出短暂遮挡，给出覆盖所有连续问题区间的最少复现宽度。",
      "选 724 px 查看「下一集」被挡住的位置，再增加一个像素检查变化。",
    ],
    [
      "Responsive hit testing",
      "QA",
      "Locate narrow hit-test failures and compute the fewest integer widths needed to reproduce all observed intervals.",
      "Inspect the next-episode button at 724 px and advance one pixel to see the overlap disappear.",
    ],
  ],
  [
    "ReplayContour",
    "#102343",
    "#d9e5ff",
    [
      "训练显存规划",
      "PYTORCH",
      "对照多种输入形状的显存峰值，安排重算区间，导出 PyTorch 代码并复核梯度。",
      "取消竖图勾选，查看横图和竖图的预计峰值，再点一个块禁止重算。",
    ],
    [
      "Training memory planner",
      "PYTORCH",
      "Choose PyTorch checkpoint regions across several input shapes, export Python and verify gradients.",
      "Uncheck the tall input and compare both peaks. Pin a block to keep it outside recomputation.",
    ],
  ],
  [
    "PearlCanon",
    "#12364a",
    "#ffe1a7",
    [
      "潮汐钟琴",
      "PUZZLE",
      "移动水下音桥，用延迟与相消还原 18 段旋律，静音也能玩，可导出 WAV。",
      "点 D 和 E 之间的虚线，播放落珠，观察 E 钟在哪几拍响起。",
    ],
    [
      "Pearl chimes",
      "PUZZLE",
      "Slide bridges, copy pearls and cancel echoes in 18 original music puzzles. Play silently or export WAV.",
      "Move the bridge between D and E, then play the falling pearls to see when E strikes.",
    ],
  ],
  [
    "GlyphToll",
    "#b72c1d",
    "#fff5d9",
    [
      "字渡",
      "WEB FONT",
      "按访客会连续打开的页面分配汉字包，实测 WOFF2 文件大小并生成配套 CSS。",
      "把单页请求上限调到 2，看看哪些页面开始共用同一个字体包。",
    ],
    [
      "Han font planner",
      "WEB FONT",
      "Plan disjoint web font subsets around shared page visits. Use real WOFF2 sizes and rebuild matching CSS.",
      "Lower the cap to two requests and inspect which pages start sharing a font file.",
    ],
  ],
  [
    "VersoVeil",
    "#29283e",
    "#c9bfff",
    [
      "纸背",
      "SCAN",
      "对齐双面扫描件，按背面投影减轻透印，涂画保护浅色笔迹，导出 PNG。",
      "拖动分隔线检查叶脉，再切换「背面投影」确认透印与背面文字重合。",
    ],
    [
      "Duplex scan cleanup",
      "SCAN",
      "Align reverse-side ink, reduce show-through, protect faint annotations with a brush and export PNG.",
      "Drag the divider across the leaves and check the projection against the ghost text.",
    ],
  ],
  [
    "RillRoll",
    "#183f36",
    "#e3ead3",
    [
      "滚筒印章工坊",
      "3D PRINT",
      "一起调整起印角和筒径，让图案避开两端裁线。试滚后导出带对位槽的 STL 与 SVG 样张。",
      "点试滚，比较原始位置和联动筒径，看两端裁线是否碰到图案。",
    ],
    [
      "Rolling stamp studio",
      "3D PRINT",
      "Fit a repeated design to two paper cuts, roll it in 3D and export a keyed STL and a millimetre SVG.",
      "Press play, then compare the original and joint fits at both cut lines.",
    ],
  ],
  [
    "OrderCoda",
    "#352478",
    "#ded7ff",
    [
      "歌单合并室",
      "MERGE",
      "合并两份曲序改稿，查看冲突路径，锁定重要顺序，在同分方案间切换并导出歌单。",
      "点第一条保留，看 8 种并列曲序如何变成 4 种，再检查冲突路径。",
    ],
    [
      "Three-way set list merge",
      "MERGE",
      "Combine two playlist edits, trace conflicting orders and explore every tied solution.",
      "Pin the first missed change and watch the eight optimal orders narrow to four.",
    ],
  ],
  [
    "KickTrace",
    "#202126",
    "#ff8354",
    [
      "动作连拍合成",
      "VIDEO",
      "从视频抽取 21 帧，锁定关键动作，减少叠放遮挡。检查每帧被盖住的部分并导出 PNG。",
      "点等时对比，观察腾空时的遮挡，再锁定第 11 帧重新合成。",
    ],
    [
      "Action sequence composer",
      "VIDEO",
      "Select poses from video to protect the most obscured foreground mask. Compare timing and inspect overlaps.",
      "Compare equal-time sampling with visibility-first selection, then pin frame 11.",
    ],
  ],
  [
    "LinkLedger",
    "#17363b",
    "#c8ec78",
    [
      "硬链接空间账本",
      "STORAGE",
      "扫描硬链接归属，比较目录如何共同影响计入量。按代价和保留条件挑选组合，只读模拟。",
      "点 24 GiB 矩形，把 R02 设为保留，观察归属和最低代价的变化。",
    ],
    [
      "Hard-link planner",
      "STORAGE",
      "Inspect joint ownership and outside links. Compare the minimum cost of meeting a logical byte target.",
      "Select the 24 GiB rectangle, protect R02 and compare the new folder selection.",
    ],
  ],
  [
    "PrefixFerry",
    "#192524",
    "#c9fb78",
    [
      "提示词缓存排程",
      "LLM",
      "在队列位移限制下复用提示词前缀，查看每条命中情况，导出 JSONL 和还原顺序。",
      "先把最大位移调到零，再逐步放宽，比较省下的前缀计算量。",
    ],
    [
      "Prompt queue optimizer",
      "LLM",
      "Reorder requests within a displacement limit for a single prefix cache and export the permutation.",
      "Start with zero movement, then relax the limit and compare the number of reused prefix tokens.",
    ],
  ],
  [
    "IndigoHours",
    "#123d61",
    "#f4db99",
    [
      "蓝晒花时",
      "PUZZLE",
      "在钟盘上叠加植物影子，解开十六页原创蓝晒图案，自制短码谜题和明信片。",
      "试着转动钟盘上的植物，让影子拼出目标花纹，再导出蓝晒明信片。",
    ],
    [
      "Cyanotype puzzles",
      "PUZZLE",
      "Layer botanical silhouettes around a clock in 16 original puzzles. Share a custom puzzle or a print.",
      "Match the target by placing stems around the dial, then save a cyanotype postcard.",
    ],
  ],
  [
    "CupLattice",
    "#8c331e",
    "#ffe1b4",
    [
      "盲评复核台",
      "DATA",
      "评分卡杯号被遮住时，复核两杯分差，导出可达的完整评分表，并挑选下一张需核对的卡。",
      "点一张杯号残缺的卡，查看分差两端对应的评分表，再选择下一张复核卡。",
    ],
    [
      "Blind tasting review",
      "DATA",
      "Bound the score gap with partially illegible cup labels and choose which scorecard to check next.",
      "Inspect a damaged label and export both complete tables that attain the extreme score differences.",
    ],
  ],
  [
    "BandDuet",
    "#123634",
    "#6debcf",
    [
      "双模式 FIR 设计",
      "FPGA",
      "设计共用系数的低通滤波器，检查连续频带最坏误差，导出 Verilog 与自检测试台。",
      "在 0 组和 3 组切换之间比较两条曲线，导出电路和自检测试台。",
    ],
    [
      "Dual-mode FIR design",
      "FPGA",
      "Co-design two low-pass responses with shared coefficients and export Verilog with a self-checking bench.",
      "Compare zero and three switchable lanes, check the worst amplitude error and export both HDL files.",
    ],
  ],
  [
    "ShoalCrank",
    "#15324c",
    "#85e0cb",
    [
      "鲸游手摇剧场",
      "MECHANICS",
      "编排三只鲸鱼的动作，自动分配同轴凸轮转角，比较等拍升程并导出原尺寸剪裁图。",
      "点击播放，再把第二拍锁回 60°，比较升程后导出纸模。",
    ],
    [
      "Whale automata studio",
      "MECHANICS",
      "Time three paper whales on one shaft and export full-size cam profiles.",
      "Press play, lock beat two to 60° and compare the available stroke before printing the cams.",
    ],
  ],
  [
    "ReelWeft",
    "#202125",
    "#bdff89",
    [
      "录屏转竖版",
      "VIDEO",
      "框选代码与演示区域，在切镜预算下放大画面，预览上下分屏并导出 WebM 和 FFmpeg 滤镜。",
      "点对比单窗，看一处切镜如何兼顾代码和效果，再导出视频。",
    ],
    [
      "Portrait tutorial editor",
      "VIDEO",
      "Keep code and its output legible in portrait video with a limited number of cuts and an adaptive split.",
      "Compare the stacked preview with one window. Try reducing the cut budget to zero.",
    ],
  ],
  [
    "LampSieve",
    "#ae3f1b",
    "#f1e5cc",
    [
      "换灯比色实验室",
      "COLOR",
      "生成日光下同色的两块虚拟布料，挑选复检灯以缩小换灯后的最坏通道偏差。",
      "切换现场灯和日光，点选复检灯查看仍可能漏掉的色差。",
    ],
    [
      "Metamer inspection lab",
      "COLOR",
      "Explore daylight-matched fabrics, compare LED inspection lamps and bound the remaining XYZ mismatch.",
      "Toggle daylight and site lighting, then select a second inspection lamp and examine its worst pair.",
    ],
  ],
  [
    "OrbitPatch",
    "#4d42cf",
    "#e3e5fb",
    [
      "三维扫描补拍",
      "3D SCANNING",
      "导入 STL，分配补拍机位，在三维模型上预演丢失一张照片后的双视角覆盖。",
      "转动兔子，选择一张照片失效，比较两种补拍目标的覆盖率。",
    ],
    [
      "Scan view planner",
      "3D SCANNING",
      "Plan extra camera positions around a mesh and see which surfaces stay paired after any one photo is lost.",
      "Rotate the hare, switch objectives and choose one missing image to replay the coverage.",
    ],
  ],
  [
    "MattePrism",
    "#4b2698",
    "#eee7fc",
    [
      "双底色透明还原",
      "GRAPHICS",
      "从两张纯色背景图还原透明素材，标出哪些像素有多种解，导出透明 PNG 与诊断图。",
      "切换黑白底示例，再查看不确定区域，点一个像素核对透明度范围。",
    ],
    [
      "Two-background matte recovery",
      "GRAPHICS",
      "Recover transparent RGBA from two solid-color renders and flag ambiguous or impossible pixels.",
      "Try the black and white example, switch to the ambiguity map and inspect individual pixels.",
    ],
  ],
  [
    "CountQuill",
    "#c34122",
    "#f9eacb",
    [
      "报表追问单",
      "DATA",
      "从行百分比与合计求每格范围，生成最少追问清单，导入准确回复还原整张整数表。",
      "对比两张相容表，生成最少提问清单，填回数量后重新计算。",
    ],
    [
      "Rounded report reconstruction",
      "DATA",
      "Request the fewest exact counts to resolve a table of rounded row percentages with known margins.",
      "Compare two possible tables and export the smallest questionnaire. Reimport the answers as CSV.",
    ],
  ],
  [
    "SlipPost",
    "#15364c",
    "#ffda73",
    [
      "漂流邮局",
      "PUZZLE",
      "设计一条漏掉任意一条指令仍能进港的航线，逐次回放，挑战十二座岛或自制地图。",
      "先连续发四次向右，再点其中一步试试漏收。通过后也可以自己造岛。",
    ],
    [
      "Lost-signal island puzzle",
      "PUZZLE",
      "Plan a route that reaches the pier despite any one dropped command. Explore twelve islands or design your own.",
      "Send four rightward commands on the first island, then choose one to drop and replay the trip.",
    ],
  ],
  [
    "BenchTandem",
    "#096a5b",
    "#c8f2e5",
    [
      "跑分顺序实验室",
      "BENCHMARK",
      "编排对照测试，复核漏记和漂移的影响，支持本机访问速度比较与 CSV 导入。",
      "点选一次记录模拟漏记，比较三种顺序，再用本机实测逐行和逐列访问。",
    ],
    [
      "Benchmark order lab",
      "BENCHMARK",
      "Plan balanced A/B benchmarks, model drift, recover from a lost timing and run a local memory test.",
      "Click a slot to lose one measurement and compare designs, then benchmark row and column scans.",
    ],
  ],
  [
    "DawnRoster",
    "#134539",
    "#f7e6bc",
    [
      "晨鸣排班",
      "ECOLOGY",
      "按日出对齐多日鸟鸣标注，安排短时录音，逐日留出复测并与等距采样比较。",
      "导入同一地点的多日标注，切换至等距对照，再点留出的样日查看复测。",
    ],
    [
      "Dawn recording planner",
      "ECOLOGY",
      "Fit short recording windows to sunrise-aligned bird calls. Check each held-out day against even spacing.",
      "Load annotations, adjust margins and select a withheld day to inspect its result.",
    ],
  ],
  [
    "MuralDock",
    "#30256b",
    "#e8fc6f",
    [
      "墙面投影校准",
      "PROJECTION",
      "从一张网格照片校正墙面，自动避开开关和挂框，求最大画幅并导出投影 PNG。",
      "下载校准网格，实拍投影外框和墙角，在正视图框出开关位置。",
    ],
    [
      "Projector placement",
      "PROJECTION",
      "Fit the largest upright artwork around wall fixtures using one calibration photo and export a prewarped PNG.",
      "Photograph a projected grid, mark the wall and projection, then draw exclusions in the rectified view.",
    ],
  ],
  [
    "SkewAtlas",
    "#2139cb",
    "#e4eaff",
    [
      "跨设备时序复核",
      "TRACING",
      "给出跨设备事件的时差上下界、两端时间线和冲突闭环，导出可独立验证的证明。",
      "拖动时差标尺查看两种顺序，导出证明或加载矛盾示例定位冲突。",
    ],
    [
      "Clock order proofs",
      "TRACING",
      "Bound event order across drifting clocks. Explore alternative timelines or trace a contradiction and verify the result offline.",
      "Move the time ruler or load the conflicting example to test single-bound repairs.",
    ],
  ],
  [
    "BeadReserve",
    "#af3527",
    "#ffdfc2",
    [
      "拼豆余量工坊",
      "CRAFT",
      "按每色现有库存给拼豆图配色，比较只加一包的十种方案，导出字母色号图纸。",
      "设置十种颜色和库存，点选同色位置，试算加一包哪种颜色效果最好。",
    ],
    [
      "Fuse bead inventory",
      "CRAFT",
      "Build a bead chart under exact stock limits and compare every single-color refill before buying a bag.",
      "Import an image and colors, enter bead counts and compare a proposed refill with your current stock.",
    ],
  ],
  [
    "SeekShelter",
    "#5233b6",
    "#e6e0ff",
    [
      "片段预缓存",
      "VIDEO",
      "从视频样本表计算多个播放起点共用的最小预缓存，导出文件区间与本地缓存包。",
      "把带宽改为 2.5 Mbps，比较共享缓存与分别准备的大小，再点波形添加起点。",
    ],
    [
      "Shared video cache",
      "VIDEO",
      "Plan the smallest shared video cache for alternative playback cues and extract the selected ranges from an MP4.",
      "Set the bandwidth to 2.5 Mbps, compare shared and separate storage and add a cue on the graph.",
    ],
  ],
  [
    "FolioRoom",
    "#973414",
    "#f6e8cc",
    [
      "藏书留位",
      "BOOKS",
      "为未知到货顺序预留空间，计算最少换层册数，逐步演练并打印搬书单。",
      "点现状，查看放不下的组合，再切回新排法。点演练，按箭头逐组搬运。",
    ],
    [
      "Growing bookcase",
      "BOOKS",
      "Keep series together, reserve space for any k incoming volumes and rehearse a minimum-move shelf plan.",
      "Try the overflow example on the original shelves, switch to the plan and rehearse the transfers.",
    ],
  ],
  [
    "TineOrbit",
    "#78394b",
    "#f9dfba",
    [
      "环形纸带作曲",
      "MUSIC",
      "检查八音盒纸带首尾重复音间距，整体微调和弦并留出接缝，导出 SVG 和循环音频。",
      "在原谱和调整后之间切换，看看第 32 格和第 1 格的重复音，再试听一个完整循环。",
    ],
    [
      "Looped paper music",
      "MUSIC",
      "Repair repeat spacing across a music box splice while keeping chords together. Export a paper strip and a periodic WAV.",
      "Check the repeated pitch between steps 32 and 1. Compare the original and adjusted timing by ear.",
    ],
  ],
  [
    "SillSky",
    "#116b61",
    "#deeee8",
    [
      "窗前观星计划",
      "SKY",
      "画出楼顶轮廓，考虑指南针误差，筛出能连续观测的时段并导出日历。",
      "拖动白点改变楼顶轮廓，然后增加方位误差，看看还有哪些时段能持续观测 45 分钟。",
    ],
    [
      "Skyline visibility",
      "SKY",
      "Plan a continuous observing window above an editable skyline with a bound on compass error. Export a calendar event.",
      "Drag a white skyline point, widen the heading uncertainty and check which 45-minute windows remain.",
    ],
  ],
  [
    "MipHarbor",
    "#223fcc",
    "#e3e8ff",
    [
      "图集分层工坊",
      "WEBGL",
      "保留图块原始坐标，计算防止缩小时串色所需的纹理层，导出 WebGL 2 纹理包。",
      "把缩小级别从 L3 改成 L2，看看需要的纹理层数，再切回 L3 查看帆船的边缘变化。",
    ],
    [
      "Sprite mip layers",
      "WEBGL",
      "Keep sprite UVs fixed while separating conflicting mip footprints into WebGL 2 texture layers.",
      "Switch from L3 to L2 to check the layer count, then inspect Sail at L3.",
    ],
  ],
  [
    "TraceFork",
    "#104e42",
    "#f4e5bb",
    [
      "双曲线取数",
      "DATA",
      "从黑白折线图提取两列数据，保留交叉后的候选解释，推荐最能缩小歧义的核对区段。",
      "先看原图，再标注第 6 段 A 在上方，对照待核对列数的变化。",
    ],
    [
      "Curve identities",
      "DATA",
      "Extract two dark traces from a chart, preserve ambiguous assignments and prioritize the next identity check.",
      "Inspect the raw chart and mark A above in run six. Check how many ambiguous columns remain.",
    ],
  ],
  [
    "InkRejoin",
    "#b13517",
    "#f3e5cc",
    [
      "双版漏印",
      "PRINT",
      "生成互补的两张纸模板，逐格测试套印偏移，检查漏印与越界，导出带对位标记的 SVG。",
      "点击最差偏移，查看花猫轮廓上的漏印和越界，再点中心格把补版对齐。",
    ],
    [
      "Stencil registration",
      "PRINT",
      "Create two connected paper stencils and inspect missed or spilled ink as the second sheet shifts.",
      "Inspect the worst offset on the cat, then select the center cell to bring both sheets into register.",
    ],
  ],
  [
    "StepQuilt",
    "#52631e",
    "#dff3bf",
    [
      "微批次规划",
      "ML",
      "在同一训练更新内重新分组图片，给定单批像素上限，精确求填充后总像素最少的方案。",
      "点击压低峰值和最小总量，比较两种方案下的总像素数，再点图片编号追踪去向。",
    ],
    [
      "Microbatch planner",
      "ML",
      "Regroup images inside fixed training updates to minimize padded pixels under a peak cap.",
      "Compare the lowest peak and minimum total plans, then select an image to trace its new group.",
    ],
  ],
  [
    "CellTuck",
    "#5148d8",
    "#e7e5ff",
    [
      "笔记本重排",
      "PYTHON",
      "比较 Jupyter 文档顺序和执行编号，找出读取了不同赋值的变量，导出交换次数最少的副本。",
      "点击第 5 格看票价来源，在两种最优顺序之间切换。固定第 3 格，查看为何无法重排。",
    ],
    [
      "Notebook order",
      "PYTHON",
      "Review explicit Python variable bindings and choose a minimum-swap Jupyter cell order without running the notebook.",
      "Inspect the price read in cell five. Switch between two optimal orders and try pinning cell three.",
    ],
  ],
  [
    "TwinTreat",
    "#a72947",
    "#fce4e5",
    [
      "双份甜点",
      "FOOD",
      "按人数给蛋糕分块，每盘搭配两块，平衡两种水果的数量，尽量少挪动水果。",
      "比较三种方案，再点 A 盘看它分到哪两块、需要补哪颗水果。",
    ],
    [
      "Paired cake slices",
      "FOOD",
      "Assign two equal wedges per guest. Balance two kinds of whole berries and minimize topping transfers.",
      "Compare all three layouts and select plate A to see which two slices and extra berry it gets.",
    ],
  ],
  [
    "PhaseParcel",
    "#29576c",
    "#d9e4e8",
    [
      "单声道补偿台",
      "AUDIO",
      "定位双声道合并时被抵消的声音，分段试听，导出独立补偿轨和合成后的 WAV。",
      "点选第二段并播放，在普通单声道与补偿版之间切换，再单独听补偿轨。",
    ],
    [
      "Mono audition",
      "AUDIO",
      "Find time-frequency regions that vanish in mono. Audition each one and export an additive WAV stem.",
      "Loop region two, compare the ordinary mono mix with the corrected one and listen to the patch on its own.",
    ],
  ],
  [
    "RiseLedger",
    "#15513d",
    "#dcecc9",
    [
      "累计爬升复核",
      "GPX",
      "设置海拔误差，定位影响最大的连续失真窗口，计算 GPX 全程爬升下界并导出核验记录。",
      "把连续失真点数从 7 改为 0，比较检测出的尖峰对全程爬升下界的影响。",
    ],
    [
      "Ascent bounds",
      "GPX",
      "Test GPS elevation gain against measurement error and one suspect window. Export a checkable GPX ascent certificate.",
      "Change the suspect window from seven readings to zero and inspect the change in the total lower bound.",
    ],
  ],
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
  $("title").textContent = label(works.length + " 个应用，打开即用。", works.length + " apps. No install.");
  $("line").textContent = label(
    "可以在线试用，也可以下载一个 HTML 文件离线使用。应用在你的浏览器里处理文件和输入。",
    "Try them here or keep a single HTML file. All apps run locally and have Chinese interfaces.",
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
  const edition = volume - Math.floor(selected / 4);
  const serial = String(edition).padStart(2, "0");
  $("bundle").textContent = label("下载第 " + serial + " 辑 ZIP ↓", "Vol. " + serial + " ZIP ↓");
  $("bundle").href =
    "https://github.com/wangjiajie265-svg/FieldKitStudio/releases/download/v0." +
    (edition - 2) +
    ".0/FieldKit-" +
    serial +
    ".zip";
  $("editions").replaceChildren();
  for (let i = 0; i < works.length; i += 4) {
    const a = document.createElement("a");
    a.textContent = label("第 ", "Vol. ") + String(volume - i / 4).padStart(2, "0") + label(" 辑", "");
    a.href = "#" + works[i][0];
    a.setAttribute("aria-current", String(Math.floor(selected / 4) === i / 4));
    $("editions").append(a);
  }
  $("browse").replaceChildren(
    new Option(label(`全部 ${works.length} 个应用`, `All ${works.length} apps`), ""),
  );
  works.forEach((v) => $("browse").add(new Option(v[0] + " · " + v[k][0], v[0])));
  $("browse").value = "";
  $("moreRecent").setAttribute("aria-label", label("较新期数", "Newer editions"));
  $("older").setAttribute("aria-label", label("较早期数", "Older editions"));
  syncPaging();
  $("search").placeholder = label("搜索全部应用", "Search all apps");
  $("search").setAttribute("aria-label", $("search").placeholder);
  $("matches").hidden = true;
  $("search").value = "";
  const selectedEdition = $("editions").querySelector('[aria-current="true"]');
  if (selectedEdition) {
    const box = selectedEdition.getBoundingClientRect(),
      outer = $("editions").getBoundingClientRect();
    if (box.right > outer.right || box.left < outer.left) $("editions").scrollLeft += box.left - outer.left;
  }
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
    n === "LampSieve" ? "代码 MIT，CIE 光谱数据 CC BY-SA 4.0。" : "代码使用 MIT 许可。关闭前请保存结果。",
    n === "LampSieve"
      ? "MIT code. CIE tables under CC BY-SA 4.0."
      : "MIT code. Save your results before leaving.",
  );
}
$("browse").onchange = (e) => {
  if (e.target.value) location.hash = e.target.value;
  else render();
};
function syncPaging() {
  const strip = $("editions");
  $("moreRecent").disabled = strip.scrollLeft <= 1;
  $("older").disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 1;
}
function pageIssues(direction) {
  const strip = $("editions");
  const anchors = Array.from(strip.children),
    left = strip.getBoundingClientRect().left;
  const i = anchors.findIndex((a) => a.getBoundingClientRect().left >= left - 1);
  const page = Math.max(1, Math.floor(strip.clientWidth / (anchors[0].offsetWidth + 7)));
  const target = anchors[Math.max(0, Math.min(anchors.length - 1, i + direction * page))];
  strip.scrollLeft += target.getBoundingClientRect().left - left;
  syncPaging();
}
$("moreRecent").onclick = () => pageIssues(-1);
$("older").onclick = () => pageIssues(1);
$("editions").addEventListener("scroll", syncPaging);
window.addEventListener("resize", syncPaging);
window.addEventListener("hashchange", render);
$("lang").onclick = () => {
  en = !en;
  render();
};
render();

const input = $("search"),
  matches = $("matches");
const normalize = (value) => value.normalize("NFKC").toLowerCase().trim();
function lookup() {
  const key = normalize(input.value);
  matches.replaceChildren();
  matches.hidden = !key;
  if (!key) return;
  const parts = key.split(/\s+/u);
  const results = [];
  for (const w of works) {
    const names = [w[0], w[3][0], w[4][0]].map(normalize);
    const headings = names.join(" ");
    const text = normalize([w[0], ...w[3], ...w[4]].join(" "));
    if (!parts.every((p) => text.includes(p))) continue;
    const relevance = names.includes(key)
      ? parts.length + 2
      : headings.includes(key)
        ? parts.length + 1
        : parts.filter((p) => headings.includes(p)).length;
    results.push({ w, relevance });
  }
  // Prefer a title over a passing mention. Preserve release order among ties.
  results.sort((a, b) => b.relevance - a.relevance);
  for (const { w } of results) {
    const a = document.createElement("a");
    a.href = "#" + w[0];
    a.textContent = w[0];
    const title = document.createElement("span");
    title.textContent = w[en ? 4 : 3][0];
    a.append(title);
    matches.append(a);
  }
  if (!matches.childElementCount) {
    const empty = document.createElement("p");
    empty.textContent = label("没有匹配结果，试试其他关键词。", "No matches. Try another word.");
    matches.append(empty);
  }
}
input.oninput = input.onfocus = lookup;
document.querySelector(".finder").addEventListener("keydown", (e) => {
  if (e.isComposing) return;
  if (e.key === "Escape") {
    input.value = "";
    matches.hidden = true;
    input.focus();
    return;
  }
  const links = [...matches.querySelectorAll("a")];
  if (matches.hidden || !links.length) return;
  if (e.key === "Enter" && e.target === input) {
    e.preventDefault();
    links[0].click();
  }
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    const i = links.indexOf(e.target);
    if (e.key === "ArrowUp" && i <= 0) {
      input.focus();
      return;
    }
    links[(i + (e.key === "ArrowDown" ? 1 : -1)) % links.length].focus();
  }
});
matches.onclick = (e) => {
  if (e.target.closest("a")) {
    input.value = "";
    matches.hidden = true;
  }
};
document.addEventListener("pointerdown", (e) => {
  if (!e.target.closest(".finder")) matches.hidden = true;
});
document.addEventListener("focusin", (e) => {
  if (!e.target.closest(".finder")) matches.hidden = true;
});

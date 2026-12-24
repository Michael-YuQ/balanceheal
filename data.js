// Page copy and settings. All images, scripts and fonts ship with this page.
const BALANCE = {
  VIDEO_EMBED_URL: "",
  sampleRate: 25,
  // Illustrative loads in gram-force. The firmware provides estimates via ch[i].g.
  lab: {
    pins: [0, 1, 3, 4], symmetry: 80, backMin: 180, seatMin: 150, kneeMin: 40,
    presets: [
      {id: "balanced", status: "PASS", load: [470, 1160, 760, 747]},
      {id: "left", status: "ALERT", load: [430, 1210, 1120, 380]},
      {id: "slouch", status: "ALERT", load: [62, 1560, 550, 538]},
      {id: "active", status: "ACTIVE", load: [405, 1050, 710, 710]}
    ]
  },
  bom: {prototype:165, batch:1000, projected:120, price:299, kit:49, subscription:4.99},
  photos: {
    hero: ["real-prototype-full", "hero-studio", "innovation-blueprint"],
    highlights: ["hero-studio", "footrest-macro", "lab-4ch-wiring", "real-prototype-full"],
    cad: ["cad-deployed", "cad-stowed", "cad-exploded", "lab-footrest-deployed"],
    film: ["hero-studio", "lab-waveform-test", "cad-exploded", "team-soldering"],
    lab: ["lab-waveform-test", "lab-bench-pass", "lab-kneeling-posture"],
    team: ["team-group", "team-frame-build", "team-soldering"],
    members: ["member-ethan", "member-siyuan", "member-zhanquan", "member-bella", "member-xinyi"]
  },
  chapters: [0, 38, 125, 175],
  links: [
    [["WHO · 2023", "https://www.who.int/news-room/fact-sheets/detail/low-back-pain"],
     ["GBD 2021 · PMID 37273833", "https://pubmed.ncbi.nlm.nih.gov/37273833/"]],
    [["Castro et al. · 2020 · PMID 31975312", "https://pubmed.ncbi.nlm.nih.gov/31975312/"]],
    [["Oliveira et al. · 2026 · PMID 42010722", "https://pubmed.ncbi.nlm.nih.gov/42010722/"]],
    [["Grand View Research", "https://www.grandviewresearch.com/industry-analysis/ergonomic-chair-market-report"]],
    [["PMID 18810008", "https://pubmed.ncbi.nlm.nih.gov/18810008/"], ["PMID 25956202", "https://pubmed.ncbi.nlm.nih.gov/25956202/"]],
    [["ESP32-C3 · PDF", "https://documentation.espressif.com/ESP32-C3_Datasheet_en.pdf"],
     ["FSR 400 Series · PDF", "https://www.interlinkelectronics.com/downloads/datasheets/fsr-400-series-datasheet.pdf#page=6"],
     ["Conrad Challenge · Student Guide", "https://conrad.spacecenter.org/prepare/student-innovators/"],
     ["Health & Nutrition", "https://conrad.spacecenter.org/health-nutrition/"]],
    [["CSV · n = 60", "./assets/study-summary.csv"]]
  ],
  en: {
    title:"BalanceHeal — Active Kneeling Chair | Team Vital Balance",
    nav:["Overview","How It Works","Sensor Lab","Safety & Build","Business","Team"],
    skip:"Skip to content", menu:"Navigation", lang:"Language", tryDemo:"Try Sensor Demo",
    event:"CONRAD CHALLENGE 2026–2027 · HEALTH & NUTRITION · TEAM VITAL BALANCE",
    tested:"1:1 PROTOTYPE BENCH-TESTED DEC 6, 2026", material:"Birch frame · Dual-mode seating",
    headline:"<span>A kneeling chair</span> <em>built for balance.</em>",
    pitch:"Four feet and two wheels steady the chair for typing. The feet fold up 68° for supervised balance trials. Four pads check posture 25 times a second.",
    demo:"Explore Live Sensor Demo", watch:"View 4-Min Film Storyboard", downloadRefs:"Download References (PDF) ›",
    notice:"Student wellness prototype. Core benefits remain unverified. This is not a medical device.",
    proofBar:"Bench-tested with one adult for fit, lock stability and live alerts.",
    seeBuild:"See 1:1 build ›",
    annotations:["Open hip angle","4 pressure sensors","Upward fold angle","Self-balancing base"],
    heroGroup:"Product view", hero:["Real 1:1 Build · Dec 6","Concept Render (CAD-Based)","Innovation Image"],
    summary:[
      ["Who It's For","Office workers, engineers and students who sit for 8–10 hours a day, plus workplace wellness teams and physical therapy studios."],
      ["Why Move at Work?","A backrest holds you up, but gives you little reason to move. Stretching at a shared desk feels awkward, and workouts take time."],
      ["What We Built","A full-size birch chair on a 10-inch base. We fitted a nine-part lock and tested all four pressure pads in the workshop."]
    ],
    why:"Why BalanceHeal",
    highlights:[
      ["Sit upright without slouching.","The kneeling seat opens the hip angle to 120°–135°. Shin supports limit ankle movement so small tilts reach the pelvis, inviting your core to steady you.","Kneeling geometry","Verified: Fitted and checked on the 1:1 adult prototype (Dec 6, 2026)."],
      ["Rock-solid for typing. Active on demand.","Four folding feet and two wheels form a 386 × 374 mm stance. Release the pins and fold each support 68° upward flush against the chassis for supervised balance breaks.","Dual-mode base","Verified: 386 × 374 mm stance in CAD; 9-part lock fitted on 1:1 build."],
      ["25 Hz 4-channel posture guard.","One FSR402B on the backrest, one on the seat and one under each knee. The ESP32-C3 reads them 25 times a second to flag a lean or lost back contact.","Pressure sensing","Verified: Four channels streamed at 25 Hz to browser console (Dec 6, 2026)."],
      ["Built 1:1, priced for real desks.","We built an adult-size chair. Our target is $299 for the complete model or $49 for the sensor kit, compared with $800–$1,500 for premium passive chairs.","Full-size prototype","Verified: 1:1 birch frame, 9 printed lock parts, 4 FSR402B pads, ESP32-C3."]
    ],
    previous:"Previous highlight", nextSlide:"Next highlight", pauseSlides:"Pause slideshow", playSlides:"Play slideshow", slide:"Highlight",
    problemLabel:"The sitting problem", problem:["A backrest can support you.","How often does it get you moving?"],
    stats:[
      ["619M","people worldwide experienced low back pain in 2020, according to WHO and the Global Burden of Disease study.",1],
      ["8–10 hrs","of sitting per day is the routine we designed for, from writing code to studying for exams (Castro et al., 2020; Oliveira et al., 2026).",[2,3]],
      ["28.3% / 16.7%","of the public posts and comments we reviewed mentioned low back discomfort (17 of 60) or neck and shoulder stiffness (10 of 60), respectively.",7]
    ],
    research:"We reviewed 34 posts and 26 comments on Douyin and Xiaohongshu from August to October 2026. People felt awkward exercising at work, doubted passive supports were worth the money and struggled to find time. Limits: n = 60 across two platforms (convenience sample); these are exploratory observations, not representative survey data.",
    workflow:"Three steps at the desk",
    steps:[
      ["Work Lock Mode (Default)","Intended for roughly 95% of desk time (typing, reading or exams). Four locked supports plus two wheels make six floor contacts across 386 × 374 mm."],
      ["Active Balance Break (Optional)","For an optional, supervised 5–10 minute break, put on a helmet and elbow pads, fold each support 68° upward flush against the chassis, and stop if unsteady."],
      ["25 Hz Posture Guard","A screen alert, tone or vibration flags uneven knee load or lost backrest contact. Recenter and check for green PASS."]
    ],
    engineering:"How it works", design:["Six points for desk work.","Two wheels for balance breaks."],
    cadGroup:"Compare the base and prototype",
    models:[
      ["Work Lock (6-Point CAD)","386 × 374 mm","Six contacts on the floor","In Work Lock Mode, the powered base holds both wheels at zero speed, while the four folding supports brace the chassis against tilt and wobble. Why a powered base? The four supports lock the chair for desk work, while the powered base tunes balance assist in firmware across body weights and, in the planned wireless PCB, logs tilt alongside the four-channel pressure stream."],
      ["Active Balance (68° Folded)","68°","Two wheels in contact","Front supports fold 68° upward and rear supports fold 68° upward the opposite way until flush against the 10-inch chassis for supervised micro-balance breaks."],
      ["DFAM Exploded (9 Parts)","19 → 9","Fewer printed parts","We redesigned the folding lock for additive manufacturing. Snap-fit parts measure at most 113.5 mm each and fit a desktop printer."],
      ["Real 1:1 Build","1:1","From CAD to the workshop","The white printed supports are mounted on the adult-size chassis. This photograph shows the front pair deployed during assembly."]
    ],
    bento:[
      ["Kneeling geometry","The sloped seat opens the hips from roughly 90° to 120°–135°. The knee pads limit ankle compensation. Our aim is to support the natural lower-back curve as the pelvis moves."],
      ["Designed for 3D printing","Nine interlocking parts replace 19 at 113.5 mm or less per piece for glue-free desktop printing. At 1,000 units, the same 9-part geometry shifts to molded or batch-manufactured parts; desktop-printer limits apply only to prototyping."],
      ["Three layers of protection","Six-point locking handles routine desk work; the helmet and elbow-pad kit covers supervised onboarding; 25 Hz sensors flag contact shifts. Planned custom PCB safety controls (Q1–Q2 2027): tilt-angle cut-off and speed limiter, 10-minute auto-return prompt to Work Lock, low-battery/BMS warning, and UL 2272 / UL 962 pre-compliance review before commercial sale."],
      ["What we took out","Heat, massage and blood oxygen sensing added wiring across moving joints. We removed all three so we could test the lock and pressure feedback first."]
    ],
    cinema:"Pitch film · 4:00", film:"See the chair we built.", preview:"4-minute pitch · Storyboard preview",
    blueprintKicker:"Innovation Image",
    blueprintTitle:["Inside the chair.","What we tested."],
    blueprintCaption:"Open the image to inspect the six-point lock, four pressure pads and the limits of our bench test. Choose 100% to read the fine print.",
    chapters:[
      ["Problem & Reveal","Long study sessions left us sitting still. We joined a birch kneeling frame to a self-balancing base to fit short movement breaks into the same space."],
      ["Dual-Mode & 25 Hz Lab","Four supports lock the base for work. Fold them up for balance practice. On the bench, we followed contact at the backrest, seat and both knees."],
      ["Market & 4 Iterations","Four rounds took us from public feedback and a scale model to a nine-part lock and an adult-size prototype for shared workspaces."],
      ["Pricing, BOM & Team","Our five-person team is targeting a $49 kit and a $299 chair. At 1,000 units, an integrated circuit board could bring the materials bill to $120 per chair."]
    ],
    lab:"Sensor Lab · FSR402B", labTitle:["Four pressure pads.","One live posture check."],
    labIntro:"Try a simulated posture, or connect the ESP32-C3 to see your own readings at 25 Hz.",
    labGroup:"Choose a simulated posture", presets:["Balanced Sitting","Left Lean Asymmetry","Slouching / C-Curve","Active Micro-Balance Wave"],
    channels:["Backrest","Seat","Left Knee","Right Knee"], symmetryLabel:"knee symmetry", now:"Now",
    chart:"Rolling six-second pressure traces in gram-force, backrest, seat, left knee and right knee",
    map:"Select a pressure pad on the kneeling chair", padHint:"Select a pad to see its channel",
    pause:"Pause readings", play:"Resume readings", muted:"Enable tone and vibration", sounding:"Mute tone and vibration",
    demoSource:"Simulation", deviceSource:"ESP32-C3", paused:"Paused", waiting:"Waiting for data",
    coach:{
      balanced:["Pressure is even.","Both knees share the load and the backrest is in contact."],
      left:["More weight on the left knee.","Shift gently toward center until the knee readings match."],
      right:["More weight on the right knee.","Shift gently toward center until the knee readings match."],
      slouch:["Backrest contact dropped.","Check your seat position and bring your back to the pad."],
      active:["Alternating knee pressure.","The two knee traces move in opposite directions as you balance."],
      unloaded:["Check seat and knee contact.","Make sure the pads and wiring are in place before reading symmetry."],
      waiting:["No live readings yet.","Check the USB cable and the four-channel firmware."]
    },
    rule:"How the demo reads the sensors",
    ruleDetail:"A 12-bit ADC reads four 10 kΩ dividers at 3.3 V. Values are estimated gram-force (gf). Knee symmetry = 100 × (1 − |L − R| / (L + R)). Below 80% symmetry or 180 gf at the backrest triggers ALERT. A seat below 150 gf or combined knee load below 40 gf indicates insufficient contact. These illustrative thresholds are unvalidated. One seat pad cannot locate the pelvis. Sound and vibration are optional on supported devices.",
    connect:"Connect Hardware via Web Serial", disconnect:"Disconnect ESP32-C3", connecting:"Choose a serial port…",
    thresholdLegend:"Dashed line shows illustrative CH1 backrest floor (180 gf); symmetry floor is 80% (unvalidated).",
    exportCsv:"Export session CSV",
    serialHint:"Desktop Chrome or Edge only",
    summaryLabels:["Duration","PASS share","Alerts","Mean symmetry"],
    serial:{
      unsupported:"Use Chrome or Edge on a desktop over HTTPS or localhost with a USB-connected ESP32-C3. The simulation works without a board.",
      canceled:"No port selected. You can keep exploring the simulation or plug in an ESP32-C3 and try again.",
      failed:"The port could not be read. Check the USB connection and close any other serial monitor. Simulation is available.",
      opened:"Reading the ESP32-C3 at 115200 baud. Disconnect to try simulated postures again.",
      ended:"Hardware disconnected. The simulated readings have resumed."
    },
    validation:"Safety & build", build:["Four rounds of testing.","From a sketch to a full-size chair."],
    iterations:[
      ["Needs & trade-offs","We reviewed 60 public items and dropped heat, massage and blood oxygen sensing."],
      ["1:5 scale model","PID simulations and the V6–V8 models let us test balance control and folding links separately."],
      ["A simpler lock","Design for additive manufacturing cut the lock from 19 parts to nine. No piece exceeds 113.5 mm."],
      ["1:1 bench test","On December 6, 2026, we tested the adult-size assembly. The four-channel console displayed PASS."]
    ],
    boundaries:[
      ["What we verified","On Dec 5, 2026, we ran a brief spotted adult glide test on the stock 10-inch balancing base (before folding legs were added), which motivated our six-point lock and safety kit. On Dec 6, 2026, we verified the fitted 9-part lock, adult kneeling fit and live 25 Hz four-channel console. Bench PASS covers workshop fit and sensor signals only."],
      ["What we still need to test","Instrumented 1:1 balance-mode trials with a custom tilt-limited controller (reporting time-to-balance, max tilt and fall events), a 50-user 8-week workplace pilot, independent EMG core-activation tests, a custom wireless battery PCB and UL 2272 / UL 962 / CE safety certification remain pending."]
    ],
    business:"Business model", businessTitle:["A $49 sensor kit.","A $299 complete chair."],
    businessIntro:"We plan to sell directly to desk users, then pilot workplace and clinic purchases. Owners could add monthly posture reports.",
    prices:[
      ["Smart Retrofit Kit","Add pressure feedback to a compatible chair you already own.","Four FSR402B pads","ESP32-C3 controller","Entry-level hardware"],
      ["BalanceHeal Complete Chair","An adult-size dual-mode chair with four sensors, a helmet and elbow pads.","Six-point folding lock & safety kit","BOM at 1,000 units: $165 → $120","Materials margin ≈ 60% (~45–48% after fulfillment)"],
      ["Posture Analytics Plus & B2B","Optional reports and guided core sessions for individual users and teams.","Monthly posture trends","Guided 5–10 min balance routines","Workplace & clinic bundles: from $249/seat (20+ units)"]
    ],
    unit:"/ mo", pricingLabels:["Retrofit","Flagship","Subscription"],
    marginNote:"Hand-built prototype parts cost about $165. At 1,000 units with an integrated wireless PCB, batch lock parts and basic onboarding gear, projected BOM is $120. That leaves $179 per $299 chair (59.9% materials margin), or roughly $139 (45–48% contribution) after ~$40 assembly, freight and support. Across ~$60,000 in Year-1 seed development ($25,000) plus preorder-funded tooling and UL/CE certification (~$35,000), break-even is roughly 430 chairs. At the $249 B2B starting price (20+ seats), the same $120 BOM and ~$40 fulfillment leave ~$89 contribution per seat (36%). All prices are USD targets.",
    compare:"How the solutions compare",
    comparisons:[
      ["Solution","Price","Support","Lock / Balance","Pressure alerts"],
      ["Standard Office Chair","$150","Flat seat","No / No","No"],
      ["Premium Passive Ergonomic Chair","$800–$1,500","Adjustable lumbar","No / No","No"],
      ["Static Kneeling Chair","$100–$500","Seat and shins","No / No","No"],
      ["Active Sitting Stool (e.g., Swopper)","$450–$800","Spring / 3D rocker","No lock / Always moving","No"],
      ["Posture Wearable (e.g., Upright GO)","~$80","Adhesive upper-back tag","No / No","1-point wearable"],
      ["BalanceHeal","$299 / $49 Kit","Knees, seat and back","6-pt lock / 68° active","4 pads · 25 Hz"]
    ],
    assumptions:"Illustrative categories and target prices. The retrofit kit adds sensing only. TAM: $12.4B global ergonomic chair market (Grand View Research, 2026); SAM: ~$248M (est. 2% active/kneeling smart-posture segment, a planning assumption); Year-3 SOM: ~$0.52M (1,100 chairs, 3,000 kits, 800 subscribers).",
    next:"Development and funding plan",
    roadmap:[
      ["Custom wireless PCB · Q1 2027","Combine the battery, BMS, tilt cut-off and sensor electronics to simplify assembly."],
      ["Utility patent · Q1 2027","Pursue protection for the six-point lock after prior-art review."],
      ["50-user pilot · Q2–Q3 2027","Run an 8-week workplace study tracking comfort, alert accuracy and repeat use (60% active target)."],
      ["Crowdfunding & B2B · Q3 2027","Use 300 preorders and employer partnerships to fund the 1,000-unit run."]
    ],
    story:"Five high school makers", mission:"We often finish a study session without moving once. When desk workers told the same story online, we set out to build a chair that fits a balance break between two tasks. We keep the controls simple and show what we’ve tested.",
    advisor:"We are seeking a licensed physiotherapist and mechanical-safety advisor to review our onboarding limits prior to our 50-user pilot.",
    members:[
      ["Ethan Wang","Team Lead","Led the pitch, assembled the chair and soldered the 10 kΩ voltage-divider circuits."],
      ["Siyuan Zhou","Hardware & CAD","Designed the folding lock and integrated the 10-inch chassis."],
      ["Zhanquan Wu","Validation Lead","Debugged circuits and firmware and compared competing chairs."],
      ["Bella Pan","Web & Research","Studied customer needs and designed the website and demo interface."],
      ["Xinyi Peng","Business & BOM","Built the Lean Canvas, cost model and production materials list."]
    ],
    references:"References",
    refs:[
      ["Low back pain global burden (WHO / GBD 2021)","WHO, Low back pain (2023), and Ferreira et al., The Lancet Rheumatology (2023), GBD 2021. The 619 million estimate covers all causes of low back pain in 2020."],
      ["University student sedentary time (Castro et al., 2020)","Device-measured daily sedentary time among university students informing our 8–10 hour daily sitting use case."],
      ["Office worker weekday sitting (Oliveira et al., 2026)","Self-reported weekday sitting among office workers informing our workplace routine context (DOI: 10.1097/JOM.0000000000003741)."],
      ["Global ergonomic chair market · $12.4B (2026)","Grand View Research, Ergonomic Chair Market, 2023–2030. Its 2026 global category estimate is $12.4 billion (TAM). Our initial audience is a focused subset of this market."],
      ["Kneeling chairs and lumbar curvature","Bettany-Saltikov et al. (2008) and a radiographic pilot by Vaucher et al. (2015) compared lumbar curvature on kneeling and conventional chairs. Neither evaluated BalanceHeal or established long-term muscle training benefits."],
      ["Hardware datasheets & Conrad Challenge guidelines","Espressif ESP32-C3 (12-bit ADC), Interlink FSR 400 Series (Model 402 voltage dividers; FSR402B is our project label), and the Conrad Challenge 2026–2027 Student Guide (Health & Nutrition, p. 7; Website, p. 12; Judging, p. 13)."],
      ["Team exploratory study · 60 public items","Vital Balance reviewed 34 posts and 26 comments from Douyin and Xiaohongshu, August 15 to October 2, 2026. Topics could overlap. The downloadable summary contains counts only. Convenience sampling and platform bias limit generalization."]
    ],
    medical:"BalanceHeal is a student wellness prototype. It does not diagnose, treat or prevent disease. The studio view and folding support detail are AI-assisted concept illustrations. The build photos show the physical prototype. The prototype photo in our Innovation Image has an AI-retouched background; the physical chair is unaltered. Dynamic tests require supervision, a helmet and elbow pads.",
    privacy:"All readings stay in your browser; no upload, no account. Exported CSVs contain time-series sensor data only with no personal information. Public research results are aggregated without usernames or raw posts.",
    back:"Back to top ↑", zoom:"Enlarge", close:"Close", fullSize:"View at 100%", fit:"Fit to screen",
    alt:{
      "hero-studio":"Studio concept of the BalanceHeal kneeling chair in use",
      "real-prototype-full":"Full-size birch frame, wired pressure pads and 10-inch chassis",
      "footrest-macro":"Studio detail of the folding supports",
      "lab-footrest-deployed":"White 3D-printed feet mounted on the chassis",
      "lab-4ch-wiring":"Four FSR402B sensors wired to the back, seat and knee pads",
      "lab-waveform-test":"Live waveforms during a seated test",
      "lab-bench-pass":"Bench console showing PASS on December 6",
      "lab-kneeling-posture":"Side view of the seated fit test",
      "cad-deployed":"Chassis CAD with four feet deployed",
      "cad-stowed":"Folding legs tucked against the chassis",
      "cad-exploded":"Exploded view of the chassis and supports",
      "cad-dfam-plate":"Desktop printer layout for the folding supports",
      "team-frame-build":"Assembling the birch chair frame",
      "team-soldering":"Soldering the pressure sensor wiring",
      "innovation-blueprint":"BalanceHeal prototype with pressure pads, folding feet and wheel marked. The bench test covered fit, work lock and live alerts. Seated balance trials are planned.",
      "team-group":"Team Vital Balance standing with the full-size BalanceHeal prototype",
      "member-ethan":"Ethan Wang testing electronics with a multimeter",
      "member-siyuan":"Siyuan Zhou working on CAD and firmware at his laptop",
      "member-zhanquan":"Zhanquan Wu, Validation Lead",
      "member-bella":"Bella Pan, Web and Research",
      "member-xinyi":"Xinyi Peng, Business and BOM"
    }
  },
  zh: {
    title:"衡愈 BalanceHeal 智能跪姿平衡椅 | Team Vital Balance",
    nav:["概览","原理与结构","压感实测","安全与迭代","商业模式","团队"],
    skip:"跳至正文", menu:"导航菜单", lang:"语言切换", tryDemo:"体验压感控制台",
    event:"康莱德创新挑战赛 2026–2027 · 健康与营养 · TEAM VITAL BALANCE",
    tested:"2026 年 12 月 6 日完成 1:1 原型台架实测", material:"衡愈 · 双模式智能跪姿平衡椅",
    headline:"<span>一把桦木跪椅，</span><em>动静两种模式。</em>",
    pitch:"四只折叠脚与双轮形成六点支撑，打字时座椅稳固。支撑脚上折 68° 后，可在看护下开展平衡试验。四片压感垫每秒检测 25 次，提醒你留意偏坐或离背。",
    demo:"体验四路压感演示", watch:"查看 4 分钟路演分镜", downloadRefs:"下载完整参考文献 PDF ›",
    notice:"学生健康创新原型，非医疗器械。核心肌群激活效果尚待验证。",
    proofBar:"1 名成人参与台架实测，验证了坐姿适配、六点锁定与实时提醒。",
    seeBuild:"查看 1:1 实机 ›",
    annotations:["跪姿髋角","四路压感采样","向上折叠角","自平衡底盘"],
    heroGroup:"产品视图", hero:["1:1 实机 · 12月6日","概念渲染图（CAD）","创新成果图"],
    summary:[
      ["给谁用","日坐 8–10 小时的上班族、工程师和学生，也面向企业员工健康项目与物理治疗工作室。"],
      ["解决什么问题","靠背托住身体，却很少让人主动活动。工位拉伸怕尴尬，忙起来也很难专门抽出时间锻炼。"],
      ["我们做出了什么","全尺寸桦木跪椅装在 10 寸底盘上。我们在工坊装好了 9 件式折叠锁，实测了四片压感垫。"]
    ],
    why:"四大核心亮点",
    highlights:[
      ["跪姿打开髋角，减少含胸塌腰。","跪姿将髋角打开至 120°–135°。膝垫限制脚踝代偿，让底盘的细微倾斜传到骨盆，引导核心肌群参与平衡。","跪姿结构","已验证：2026 年 12 月 6 日完成 1:1 成人实机跪姿适配。"],
      ["打字时稳固，休息时微动。","四只脚蹬和双轮形成 386 × 374 mm 的六点支撑。拔出锁销，每只脚蹬向上折起 68° 贴合底盘，即可在看护下切换微平衡模式。","双模底盘","已验证：CAD 验证 386 × 374 mm 六点接地，9 件锁实机装车。"],
      ["四路压感，每秒看护 25 次。","椅背、座垫和左右膝各有一片 FSR402B。ESP32-C3 每秒读取 25 组数据，提示左右偏载或身体离背。","坐姿提醒","已验证：12 月 6 日四路信号以 25 Hz 实测接入网页台架。"],
      ["全尺寸实机，定价面向日常工位。","高端被动工学椅的参考价格为 $800–$1,500。衡愈整机目标价 $299，也可以用 $49 的套件给合适的座椅加装压感。","1:1 成人实机","已验证：1:1 桦木椅架、9 件 3D 折叠锁、4 片 FSR402B 与 ESP32-C3。"]
    ],
    previous:"上一张亮点", nextSlide:"下一张亮点", pauseSlides:"暂停轮播", playSlides:"播放轮播", slide:"亮点",
    problemLabel:"久坐的困扰", problem:["靠背能托住腰。","坐久了，谁提醒你动一动？"],
    stats:[
      ["6.19 亿","据世界卫生组织与全球疾病负担研究估计，2020 年全球约有这么多人经历下腰痛。",1],
      ["8–10 小时","是我们关注的每日久坐时长，参考大学生与办公人群研究（Castro 等，2020；Oliveira 等，2026）。",[2,3]],
      ["28.3% / 16.7%","在我们分析的 60 条公开反馈中，有 17 条提及腰背酸痛，10 条提及颈肩僵硬。",7]
    ],
    research:"我们整理了 2026 年 8–10 月抖音与小红书的 34 篇帖子和 26 条评论。工位锻炼尴尬、怀疑被动护具不值这个价、没时间专门运动，是反复出现的三种顾虑。局限：60 条跨双平台样本属便利抽样，仅为探索性观察，不代表整体人群统计。",
    workflow:"工位上的三个使用步骤",
    steps:[
      ["稳固办公态（默认）","设计面向约 95% 的办公、阅读与考试时间使用锁定态。四只支撑脚加双轮构成 386 × 374 mm 六点稳定接地。"],
      ["微动核心态（可选）","在有人看护时，戴好安全帽与护肘，每只支撑脚向上折起 68° 贴合底盘，安排 5–10 分钟微平衡练习。不稳即停。"],
      ["四路压感守护","25 Hz 压感检测到膝部偏载或离背，屏幕弹出提示，可选蜂鸣或振动。调整坐姿，查看状态是否回到绿色 PASS。"]
    ],
    engineering:"原理与结构", design:["办公时六点支撑。","微动时双轮平衡。"],
    cadGroup:"底盘结构与实机对照",
    models:[
      ["办公锁定 · 六点 CAD","386 × 374 mm","四只撑脚加双轮，六点接地","办公锁定态下，动力底盘保持双轮零速，四只折叠支撑架稳车身防倾倒与晃动。为什么选动力底盘？四只折叠支撑负责办公态刚性锁定，动力底盘则用于按体重在固件中调节平衡辅助，并在计划中的定制无线 PCB 上同步记录倾角与四路压感数据。"],
      ["微动平衡 · 上折 68°","68°","只保留双轮接地","前脚蹬向上折起 68°、后撑脚反向向上折起 68° 贴合 10 寸底盘，在看护下开展短时微平衡练习。"],
      ["DFAM 爆炸图 · 9 件","19 → 9","减少打印零件","针对增材制造重构折叠锁，单件最大尺寸不超过 113.5 mm，桌面级打印机即可制作，卡扣装配免胶。"],
      ["1:1 实机装车","1:1","白色脚蹬装上成人底盘","实拍记录了白色 3D 打印脚蹬安装到全尺寸底盘后的状态。画面中的前脚蹬已放下。"]
    ],
    bento:[
      ["跪姿生物力学","前倾座面将髋角从约 90° 打开到 120°–135°。膝垫限制脚踝代偿，设计目标是在骨盆微动时帮助维持腰椎的自然前凸。"],
      ["为桌面 3D 打印优化","折叠锁从 19 件缩减到 9 件，单件不超过 113.5 mm 免胶卡扣组装。千台量产时将沿用同一 9 件几何转为注塑或批量件，桌面打印尺寸限制仅适用于原型阶段。"],
      ["三重安全防护与防摔规划","办公时六点机械锁定；微平衡练习须佩戴安全帽与护肘并由他人看护；四路压感每秒检查 25 次接触变化。计划在定制 PCB（2027 Q1–Q2）中落实：硬件倾角断电与限速、10 分钟自动回落锁定提示、低电/BMS 保护，以及上市前 UL 2272 / UL 962 预合规评审。"],
      ["为什么取消三个功能","加热、按摩和血氧模块都要在活动关节附近增加线束。删掉它们，团队能优先验证锁止机构和压感反馈的可靠性。"]
    ],
    cinema:"团队路演 · 4:00", film:"四分钟，看我们的实机。", preview:"4 分钟路演 · 分镜预览",
    blueprintKicker:"创新成果图",
    blueprintTitle:["一张总图，","看清锁定、压感与安全边界。"],
    blueprintCaption:"打开总图，查看六点折叠锁、四片压感垫和实机台架验证的范围。选择 100% 可查看原图细节。",
    chapters:[
      ["久坐问题与产品亮相","长时间学习让我们常常一坐不动。把桦木跪姿椅接上自平衡底盘，就能在原来的工位上安排一次短暂的活动。"],
      ["双模结构与 25 Hz 压感","放下脚蹬，六点支撑底盘。收起脚蹬，进入平衡练习。台架上，我们检查椅背、座垫、左膝与右膝的四路信号。"],
      ["市场与四轮迭代","从久坐者的公开反馈到微缩模型，再到 9 件折叠锁和成人全尺寸原型。四轮迭代都围绕日常工位的需求展开。"],
      ["定价、成本与团队","五名成员共同核算了 $49 套件与 $299 整机的目标价。集成电路板后，千台量产的单台物料成本预计为 $120。"]
    ],
    lab:"压感实测 · FSR402B", labTitle:["四个压力点，","实时看懂坐姿变化。"],
    labIntro:"切换四种模拟坐姿，或连接 ESP32-C3，查看每秒 25 次采样的真实读数。",
    labGroup:"选择模拟坐姿", presets:["均衡坐姿","向左歪斜","驼背或塌腰","动态微平衡"],
    channels:["椅背","座垫","左膝","右膝"], symmetryLabel:"双膝对称度", now:"现在",
    chart:"最近六秒的椅背、座垫、左膝与右膝四路压感波形，单位为克力",
    map:"在跪姿椅上选择压感垫片", padHint:"选择点位，查看对应通道",
    pause:"暂停读数", play:"继续读数", muted:"开启蜂鸣与振动", sounding:"关闭蜂鸣与振动",
    demoSource:"模拟演示", deviceSource:"ESP32-C3", paused:"已暂停", waiting:"等待数据",
    coach:{
      balanced:["双膝受力均衡。","椅背保持接触，左右膝压力相近。"],
      left:["左膝压力偏高。","向中间轻移，观察左右膝读数是否接近。"],
      right:["右膝压力偏高。","向中间轻移，观察左右膝读数是否接近。"],
      slouch:["椅背压力下降。","检查座垫上的位置，坐直并让背部重新接触靠垫。"],
      active:["左右膝交替受力。","随重心微调，两条膝部波形交替起伏。"],
      unloaded:["请检查座垫和膝垫接触。","确认垫片和接线位置正确后，再查看对称度。"],
      waiting:["尚未收到实时数据。","请检查 USB 连接和四路采集固件。"]
    },
    rule:"压感读数与演示阈值",
    ruleDetail:"12 位 ADC 采集四路 3.3 V、10 kΩ 分压信号，估计力值以克力（gf）显示。双膝对称度 = 100 ×（1 − |左 − 右| /（左 + 右））。对称度低于 80% 或椅背低于 180 gf 时提示 ALERT。座垫低于 150 gf 或双膝合计低于 40 gf 时提示接触不足。阈值仅用于演示，尚未验证。单个座垫传感器无法定位骨盆。设备支持时可开启蜂鸣与振动。",
    connect:"通过 Web Serial 连接硬件", disconnect:"断开 ESP32-C3", connecting:"请选择串口…",
    thresholdLegend:"虚线为演示用 CH1 椅背下限（180 gf）；双膝对称度下限 80%（尚未临床验证）。",
    exportCsv:"导出会话 CSV",
    serialHint:"仅桌面端 Chrome / Edge",
    summaryLabels:["会话时长","PASS 占比","告警次数","平均对称度"],
    serial:{
      unsupported:"请使用桌面版 Chrome 或 Edge，通过 HTTPS 或本机服务打开页面，并用 USB 接入 ESP32-C3。没有板卡也可体验模拟演示。",
      canceled:"尚未选择串口。可继续体验模拟演示，或插入 ESP32-C3 后重试。",
      failed:"未能读取串口。请检查 USB 接线并关闭其他占用串口的程序。仍可体验模拟演示。",
      opened:"已连接 ESP32-C3，串口波特率为 115200。断开后即可切回模拟坐姿。",
      ended:"硬件已断开，已恢复模拟读数。"
    },
    validation:"安全与迭代", build:["四轮验证，","从草图做到成人实机。"],
    iterations:[
      ["需求与功能减法","梳理 60 条公开反馈，决定去掉加热、按摩和血氧检测。"],
      ["PID 仿真与 1:5 微缩原型","通过 PID 仿真与 V6–V8 模型，分别检查平衡控制与折叠连杆。"],
      ["精简折叠锁","按增材制造要求改进结构，19 件缩减为 9 件，单件最大尺寸 ≤ 113.5 mm。"],
      ["1:1 成人实机联调","2026 年 12 月 6 日，完成全尺寸实机试坐和四路信号联调，控制台显示 PASS。"]
    ],
    boundaries:[
      ["已完成验证","12 月 5 日在原装 10 寸平衡底盘（未装脚蹬前）完成有看护成人短时试滑，直接推动六点锁与头盔护肘防护包升级；12 月 6 日验证了 9 件折叠锁装车、跪姿适配与 25 Hz 四路台架信号。PASS 仅代表工坊装配与传感联调通过。"],
      ["下一步验证","尚待完成带限倾角控制器的 1:1 平衡实测（记录起平衡时间、最大倾角与跌倒次数）、50 人 8 周办公试点、独立 EMG 核心肌电测试、定制无线电池 PCB 以及 UL 2272 / UL 962 / CE 安规认证。"]
    ],
    business:"商业模式", businessTitle:["$49 升级压感。","$299 拥有整椅。"],
    businessIntro:"计划先向久坐人群直销，再与企业和理疗工作室试点合作。个人用户可以按月订阅坐姿报告。",
    prices:[
      ["智能改装套件","给现有兼容座椅加装压感，以较低成本体验坐姿反馈。","4 片 FSR402B 压力传感器","ESP32-C3 控制板","入门硬件方案"],
      ["衡愈双模智能整椅","成人全尺寸双模平衡椅，标配四路坐姿监测、安全帽和护肘。","六点折叠锁与安全护具包","千台量产物料成本：$165 → $120","物料毛利 ≈ 60%（履约后约 45–48%）"],
      ["坐姿分析 Plus 与企业合作","为个人与团队提供坐姿报告、核心练习课程与批量采购方案。","每月坐姿趋势","5–10 分钟微平衡指导课程","企业与理疗批量：$249/套起（20 套起订）"]
    ],
    unit:"/ 月", pricingLabels:["改装套件","主推整机","订阅服务"],
    marginNote:"手工原型物料约 $165。按 1,000 台集成无线 PCB、批量锁件及基础护具包测算，单台 BOM 约 $120；对应 $299 售价物料差额 $179（59.9%），扣除约 $40 组装、运输与售后后贡献毛利约 $139（45–48%）。叠加首年约 $60,000 研发与模具认证固定投入（种子 $25,000 + 预购覆盖模具认证约 $35,000），盈亏平衡约 430 台整椅。按 $249/套的企业批量起售价（20 套起订），同一 $120 物料与约 $40 履约成本下，每套贡献约 $89（36%）。所有定价均为美元目标价。",
    compare:"六类方案怎么选",
    comparisons:[
      ["方案类型","参考价","支撑方式","锁定 / 平衡","压感提醒"],
      ["普通办公椅","$150","平面座垫","无 / 无","无"],
      ["高端被动工学椅","$800–$1,500","可调节腰托","无 / 无","无"],
      ["静态跪姿椅","$100–$500","座垫与膝垫","无 / 无","无"],
      ["主动坐姿凳（如 Swopper）","$450–$800","弹簧 / 3D 摇摆","无法锁定 / 持续晃动","无"],
      ["姿势提醒穿戴（如 Upright GO）","约 $80","上背粘贴提示","无 / 无","单点穿戴"],
      ["衡愈 BalanceHeal","$299 / 套件 $49","双膝、座垫与椅背","6 点锁定 / 上折 68°","四路 · 25 Hz"]
    ],
    assumptions:"各品类及价格为团队对照示例。改装套件仅提供传感功能。TAM：全球人体工学椅市场 $124 亿（Grand View Research，2026）；SAM：约 $2.48 亿（按 2% 主动/跪姿智能细分估算，属规划假设）；第 3 年 SOM：约 $52 万（1,100 台整椅 + 3,000 套件 + 800 订阅用户）。",
    next:"研发里程碑与融资计划",
    roadmap:[
      ["定制无线 PCB · Q1 2027","集成供电、BMS、限倾断电与传感电路，减少装配工序。"],
      ["六点锁止机构专利 · Q1 2027","完成在先检索后，为 9 件卡扣锁止结构申请实用专利。"],
      ["50 人办公试点 · Q2–Q3 2027","开展 8 周办公试点，跟踪舒适度、告警准确度与 60% 周活目标。"],
      ["众筹与企业合作 · Q3 2027","以 300 单预购和企业采购覆盖首批 1,000 台量产资金。"]
    ],
    story:"五名高中创客", mission:"自习时，我们常常在同一个姿势里坐完一整节课。看到上班族分享工位拉伸的尴尬，我们决定把活动的机会放进座椅里，让人在两个任务之间就能练习平衡。我们在意操作够不够简单，也坚持把每一项实测和仍待验证的设想说清楚。",
    advisor:"我们正在寻求执业物理治疗师与机械安全顾问，在 50 人试点前共同复核安全上限与新手流程。",
    members:[
      ["王晨宇 · Ethan Wang","队长","统筹产品路演，参与椅架装配及 10 kΩ 分压电路焊接。"],
      ["周思源 · Siyuan Zhou","硬件与 CAD","设计折叠锁，负责 10 寸双模底盘和整机集成。"],
      ["吴霑权 · Zhanquan Wu","验证负责人","调试电路与固件，参与整机验证和竞品分析。"],
      ["潘乐儿 · Bella Pan","网站与调研","分析用户需求，负责官网与交互演示界面。"],
      ["彭欣怡 · Xinyi Peng","商业与物料","负责精益画布、单位经济测算和量产物料清单。"]
    ],
    references:"参考资料",
    refs:[
      ["下腰痛全球疾病负担（WHO / GBD 2021）","世界卫生组织《下腰痛》事实清单（2023）及 Ferreira 等发表于《柳叶刀·风湿病学》的 GBD 2021 研究（2023）。6.19 亿为 2020 年各种原因导致的下腰痛总人数估计。"],
      ["大学生每日久坐时长（Castro 等，2020）","基于设备测量的大学生每日久坐时长研究，支撑本项目的 8–10 小时久坐场景设定。"],
      ["办公人群工作日久坐（Oliveira 等，2026）","办公室职员工作日久坐自报研究，支撑本项目职场使用场景背景。"],
      ["全球人体工学椅市场 · $124 亿（2026）","Grand View Research《人体工学椅市场 2023–2030》估计，2026 年全球品类规模（TAM）为 124 亿美元。我们的初期目标市场是其中聚焦的子集。"],
      ["跪姿椅生物力学与腰椎前凸","Bettany-Saltikov 等（2008）的坐姿对比研究和 Vaucher 等（2015）的影像学先导研究比较了跪姿椅与传统座椅上的腰椎曲度。两项研究都未测试衡愈，也未证实长期核心训练效果。"],
      ["硬件数据手册与康莱德官方指南","乐鑫 ESP32-C3（12 位 ADC）、Interlink FSR 400 系列（402 型分压电路；FSR402B 为本项目标记），以及康莱德 2026–2027 学生指南（健康与营养第 7 页、网站第 12 页、评审标准第 13 页）。"],
      ["团队久坐探索性调研 · 60 条公开反馈","2026 年 8 月 15 日至 10 月 2 日，团队整理了抖音与小红书的 34 篇帖子和 26 条评论。单条内容可有多个标签。公开下载仅包含汇总数据，便利抽样与平台推荐都可能带来偏差。"]
    ],
    medical:"衡愈为学生健康创新原型，不用于诊断、治疗或预防疾病。棚拍视图与脚蹬特写为 AI 辅助概念图，实机照片记录实际制作成果。创新图中的实机主图仅用 AI 清理了杂乱背景，原型本体未经改动。动态测试须有人看护并佩戴安全帽和护肘。",
    privacy:"所有传感读数均在当前浏览器中处理，不上传、无需登录。导出的 CSV 仅含时间序列传感数据，不包含任何个人信息。公开调研结果已汇总脱敏，不含用户名或原始帖子。",
    back:"回到顶部 ↑", zoom:"查看大图", close:"关闭", fullSize:"查看原图 100%", fit:"适应屏幕",
    alt:{
      "hero-studio":"衡愈跪姿平衡椅使用场景棚拍概念图",
      "real-prototype-full":"全尺寸桦木椅架、压感布线和 10 寸平衡底盘实拍",
      "footrest-macro":"折叠支撑脚蹬概念特写",
      "lab-footrest-deployed":"白色 3D 打印脚蹬实机安装",
      "lab-4ch-wiring":"椅背、座垫和双膝四片 FSR402B 的布线",
      "lab-waveform-test":"实人试坐与实时波形同框",
      "lab-bench-pass":"12 月 6 日台架联调显示 PASS",
      "lab-kneeling-posture":"跪姿适配实人侧面测试",
      "cad-deployed":"底盘与四只脚蹬的展开状态",
      "cad-stowed":"折叠腿收起后贴合底盘",
      "cad-exploded":"底盘与折叠脚蹬的爆炸图",
      "cad-dfam-plate":"桌面打印机上的脚蹬排版",
      "team-frame-build":"三人协作安装桦木椅架",
      "team-soldering":"协作焊接压感电路线束",
      "innovation-blueprint":"衡愈实机图标出了压感垫、折叠脚与车轮。台架测试验证了适配、锁定和实时提醒，坐姿平衡试验尚待进行。",
      "team-group":"Team Vital Balance 五名成员与 1:1 衡愈实机合影",
      "member-ethan":"王晨宇使用万用表测试电路",
      "member-siyuan":"周思源在电脑上调试 CAD 与固件",
      "member-zhanquan":"吴霑权，验证负责人",
      "member-bella":"潘乐儿，网站与调研",
      "member-xinyi":"彭欣怡，商业与物料"
    }
  }
};
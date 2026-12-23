(() => {
  "use strict";
  const $ = (selector, node = document) => node.querySelector(selector);
  const $$ = (selector, node = document) => Array.from(node.querySelectorAll(selector));
  const {photos, lab, sampleRate, bom} = BALANCE;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const path = key => `./assets/img/${key}.jpg`;
  const fill = (selector, markup) => { $(selector).innerHTML = markup; };
  const label = (el, value) => el.setAttribute("aria-label", value);
  const pressed = (el, active) => el.setAttribute("aria-pressed", String(active));
  const list = (items, renderer) => items.map(renderer).join("");
  const twoDigits = n => String(n).padStart(2,"0");
  const timestamp = secs => `${Math.floor(secs/60)}:${twoDigits(secs%60)}`;
  const languageButtons = $$("[data-lang]");
  const dialog = $("#viewer");
  let t = BALANCE.en, hero = 0, model = 0;

  const symbols = {
    play:'<path d="M6.5 4.4Q6.5 2.6 8.3 3.6L21 11Q22.6 12 21 13L8.3 20.4Q6.5 21.4 6.5 19.6Z" stroke="none" fill="currentColor"/>',
    pause:'<g stroke-width="4"><path d="M8 5v14M16 5v14"/></g>',
    prev:'<path d="m15 5-7 7 7 7"/>', next:'<path d="m9 5 7 7-7 7"/>',
    close:'<path d="m5 5 14 14M19 5 5 19"/>',
    plus:'<path d="M4 12h16M12 4v16"/>',
    mute:'<path d="M3 9h3l5-4v14l-5-4H3Zm12 1 5 5m0-5-5 5"/>',
    audio:'<path d="M3 9h3l5-4v14l-5-4H3Zm12 0a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12"/>',
    check:'<path d="m4 13 5 5 11-12"/>',
    lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
    balance:'<path d="m2 16 20-6M8 21l4-7 4 7Z"/><circle cx="6" cy="9" r="2.8"/><circle cx="17" cy="5.6" r="2.8"/>',
    wave:'<path d="M1 12h5l3-8 4 16 3-12 2 4h5"/>',
    chip:'<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 2v3m6-3v3m4 4h3m-3 6h3m-7 4v3m-6-3v3M2 15h3M2 9h3"/><rect x="9" y="9" width="6" height="6" rx="1"/>',
    chair:'<path d="M18 3v10H9l4 7m5-7 3 7m-9-7-6 7M2 13l5 3m7-6h7V4h-7Z"/>'
  };
  const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${symbols[name]}</svg>`;
  function control(selector, symbol, title) {
    const el=$(selector);
    el.innerHTML = icon(symbol);
    label(el,title);
    el.title=title;
  }
  function zoomImage(key, className="") {
    return `<button class="zoom ${className}" data-zoom="${key}" aria-label="${t.zoom} · ${t.alt[key]}">
      <img src="${path(key)}" alt="${t.alt[key]}" decoding="async"><span class="extend">${icon("plus")}</span>
    </button>`;
  }
  const figure = key => `<figure>${zoomImage(key)}<figcaption>${t.alt[key]}</figcaption></figure>`;
  function segments(selector, options, selected, title) {
    label($(selector),title);
    fill(selector, list(options,(item,i)=>`<button data-index="${i}" aria-pressed="${selected===i}">${item}</button>`));
  }
  function mark(selector, index) {
    $$(selector+" button").forEach((el,i)=>pressed(el,i===index));
  }
  function setView(selector, key) {
    const btn=$(selector);
    btn.dataset.zoom=key;
    label(btn, t.zoom+" · "+t.alt[key]);
    const img=$("img",btn);
    if(img.getAttribute("src")!==path(key)) img.src=path(key);
    img.alt=t.alt[key];
  }
  function setHero(i) {
    hero=i;
    setView("#hero-view",photos.hero[i]);
    $("#hero-view").classList.toggle("show-annotations",photos.hero[i]==="hero-studio");
    mark(".hero-switch",i);
  }
  function setModel(i) {
    model=i;
    const [,number,head,copy]=t.models[i];
    setView(".cad-photo",photos.cad[i]);
    fill(".cad-copy",`<strong>${number}</strong><h3>${head}</h3><p>${copy}</p>`);
    mark(".models",model);
  }

  // Native scrolling covers touch, trackpad and keyboard. Keep the timer in sync with the nearest card.
  const track=$("#slides");
  let slide=0, autoplay=!reduced.matches, elapsed=0, inView=false, lastTime=0;
  const interval=8000;
  function updateCarousel() {
    $$(".dots button").forEach((el,i)=>pressed(el,i===slide));
    control("#toggle-slides",autoplay?"pause":"play",autoplay?t.pauseSlides:t.playSlides);
    track.setAttribute("aria-live",autoplay?"off":"polite");
  }
  function goToSlide(n, instant=false) {
    slide=(n+track.children.length)%track.children.length;
    elapsed=0;
    const left=track.children[slide].offsetLeft-track.firstElementChild.offsetLeft;
    track.scrollTo({left,behavior:instant||reduced.matches?"instant":"smooth"});
    updateCarousel();
  }
  function drawHighlights() {
    label(track,t.why);
    fill("#slides",list(t.highlights,([title,copy,category,proof],i)=>`
      <article class="slide slide-${i}" aria-label="${t.slide} ${i+1} / 4">
        <div class="slide-copy"><span>${twoDigits(i+1)} &nbsp; / &nbsp; ${category}</span><h3>${title}</h3><p>${copy}</p>${proof?`<small class="slide-proof">${proof}</small>`:""}</div>
        <img src="${path(photos.highlights[i])}" alt="${t.alt[photos.highlights[i]]}" decoding="async">
      </article>`));
    fill(".dots",list(t.highlights,([title],i)=>`<button data-to="${i}" aria-label="${title}"><span></span></button>`));
    label($(".dots"),t.why);
    control("#prev-slide","prev",t.previous);
    control("#next-slide","next",t.nextSlide);
    goToSlide(slide,true);
  }
  track.addEventListener("scroll",()=>{
    const stride=track.children[1].offsetLeft-track.children[0].offsetLeft;
    const i=Math.max(0,Math.min(track.children.length-1,Math.round(track.scrollLeft/stride)));
    if(i!==slide){slide=i;elapsed=0;updateCarousel();}
  },{passive:true});
  track.addEventListener("keydown",ev=>{
    if(["ArrowLeft","ArrowRight"].includes(ev.key)) {
      ev.preventDefault();
      goToSlide(slide+(ev.key==="ArrowLeft"?-1:1));
    }
  });
  $("#toggle-slides").onclick=()=>{autoplay=!autoplay;updateCarousel();};
  $("#prev-slide").onclick=()=>goToSlide(slide-1);
  $("#next-slide").onclick=()=>goToSlide(slide+1);
  function tickCarousel(now) {
    if(!inView) return;
    if(autoplay&&!document.hidden&&!dialog.open&&!track.matches(":active")) {
      elapsed+=Math.min(now-lastTime,80);
      if(elapsed>=interval) goToSlide(slide+1);
    }
    lastTime=now;
    $(".dots").style.setProperty("--progress",elapsed/interval);
    requestAnimationFrame(tickCarousel);
  }
  new IntersectionObserver(([entry])=>{
    if(!inView&&entry.isIntersecting) {lastTime=performance.now();requestAnimationFrame(tickCarousel);}
    inView=entry.isIntersecting;
  },{threshold:.12}).observe(track);
  new ResizeObserver(()=>goToSlide(slide,true)).observe(track);

  // The empty embed URL selects the local bilingual storyboard. No remote iframe is created on page load.
  function chapterBar(index=-1) {
    return list(t.chapters,([title],i)=>`<button data-film="${i}" aria-pressed="${index===i}">
       <span>${timestamp(BALANCE.chapters[i])}</span>${title}</button>`);
  }
  function openViewer(mode,html) {
    dialog.className=mode;
    fill("#viewer-content",html);
    if(!dialog.open) dialog.showModal();
    dialog.scrollTop=0;
    document.body.classList.add("modal-open");
  }
  function showFilm(index) {
    const [name,copy]=t.chapters[index], key=photos.film[index], sec=BALANCE.chapters[index];
    const url=BALANCE.VIDEO_EMBED_URL.trim();
    const preview=`<div class="still"><img src="${path(key)}" alt="${t.alt[key]}"></div>`;
    const html=`<div class="movie">${url?"":preview}
      <div class="narration"><span>${url?t.cinema:t.preview}</span>
      <h3 id="viewer-title">${timestamp(sec)} &nbsp; ${name}</h3><p>${copy}</p></div>
      <div class="chapters">${chapterBar(index)}</div></div>`;
    const changing=dialog.open;
    openViewer("film-modal",html);
    if(url) {
      const src=new URL(url,document.baseURI);
      const native=/\.mp4$/i.test(src.pathname);
      const player=document.createElement(native?"video":"iframe");
      player.title=name;
      if(native){ player.controls=true;player.autoplay=true;player.playsInline=true;src.hash="t="+sec; }
      else {
        player.allow="autoplay; fullscreen; picture-in-picture";
        src.searchParams.set("autoplay","1");
        if(src.hostname.endsWith("vimeo.com")) src.hash="t="+sec+"s";
        else src.searchParams.set("start",sec);
      }
      player.src=src.href;
      $(".movie").prepend(player);
    }
    if(changing) $(`[data-film="${index}"]`,dialog).focus({preventScroll:true});
  }
  function showPhoto(key) {
    const image=`<img src="${path(key)}" alt="${t.alt[key]}">`;
    const blueprint=key==="innovation-blueprint";
    const view=blueprint?`<button class="scale-button" aria-controls="diagram-scroll">${t.fullSize}</button>
      <div id="diagram-scroll" tabindex="0" role="region" aria-label="${t.blueprintKicker}">${image}</div>`:image;
    openViewer("image-modal",`<figure>${view}<figcaption id="viewer-title">${t.alt[key]}</figcaption></figure>`);
    if(blueprint) {
      const scroll=$("#diagram-scroll"), toggle=$(".scale-button",dialog);
      toggle.onclick=()=>{
        const expanded=scroll.classList.toggle("full-size");
        toggle.textContent=expanded?t.fit:t.fullSize;
        scroll.scrollTo(0,0);
      };
    }
  }
  $(".close").onclick=()=>dialog.close();
  dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});
  dialog.addEventListener("close",()=>{
    document.body.classList.remove("modal-open");
    $("#viewer-content").replaceChildren();
  });
  dialog.onkeydown=event=>{
    if(!dialog.classList.contains("film-modal")||!["ArrowLeft","ArrowRight"].includes(event.key)||event.target.closest("video"))return;
    const current=+$(".chapters [aria-pressed=true]",dialog).dataset.film;
    showFilm((current+(event.key==="ArrowLeft"?3:1))%4);
  };

  function renderSections() {
    const split=([a,b])=>`${a} <em>${b}</em>`;
    document.title=t.title;
    label($(".languages"),t.lang);
    label($(".menu"),t.menu);
    label($("#navigation"),t.menu);
    $$("#navigation a").forEach((el,i)=>el.textContent=t.nav[i]);
    $$("[data-text]").forEach(el=>el.textContent=t[el.dataset.text]);
    fill("#headline",t.headline);
    if(t===BALANCE.en) {
      for(const el of [$(".deck"),$("#sensor .section-sub")]){
        el.innerHTML=el.textContent.replace(/10-inch|6-point|3D-printed|real-time|4-channel|ESP32-C3|25 Hz/g, word=>`<span style="white-space:nowrap">${word}</span>`);
      }
    }
    $$(".annotation span").forEach((el,i)=>el.textContent=t.annotations[i]);
    segments(".hero-switch",t.hero,hero,t.heroGroup);
    setHero(hero);
    const pair=([head,copy])=>`<div><h3>${head}</h3><p>${copy}</p></div>`;
    fill(".summary",list(t.summary,pair));
    drawHighlights();
    fill("#problem-title",split(t.problem));
    fill(".stats", list(t.stats,([value,copy,ids])=>{
      const refs=(Array.isArray(ids)?ids:[ids]).map(id=>`<a href="#ref-${id}" aria-label="${t.references} ${id}">${id}</a>`).join(", ");
      return `<div><strong>${value}</strong><p>${copy} <sup>${refs}</sup></p></div>`;
    }));
    $("#research").textContent=t.research;
    fill(".steps",list(t.steps,([head,copy],i)=>`<li><div>${icon(["lock","balance","wave"][i])}<span>${twoDigits(i+1)}</span></div><h4>${head}</h4><p>${copy}</p></li>`));
    fill("#design-title",split(t.design));
    segments(".models",t.models.map(item=>item[0]),model,t.cadGroup);
    setModel(model);
    fill(".bento",list(t.bento,([head,copy],i)=>`<article><span>${twoDigits(i+1)}</span>${i===1?zoomImage("cad-dfam-plate"):""}
        <h3>${head}</h3><p>${copy}</p></article>`));
    fill("#blueprint-title",split(t.blueprintTitle));
    fill(".blueprint-stage",zoomImage("innovation-blueprint","blueprint-card"));
    label($(".poster"),t.watch);
    fill(".play-disc",icon("play"));
    fill("#film-chapters",chapterBar());
    control(".close","close",t.close);
    fill("#build-title",split(t.build));
    const sequence=(arr,prefix)=>list(arr,([head,copy],i)=>`<li><span>${prefix?prefix+(i+1):twoDigits(i+1)}</span><h4>${head}</h4><p>${copy}</p></li>`);
    fill(".iterations",sequence(t.iterations,"V"));
    fill(".boundaries",list(t.boundaries,pair));
    fill("#business-title",split(t.businessTitle));
    const prices=[bom.kit,bom.price,bom.subscription];
    const margin=Math.round((1-bom.projected/bom.price)*100);
    fill(".prices",list(t.prices,([name,description,...features],i)=>`
      <article class="price-card"><div class="sku">${icon(["chip","chair","wave"][i])} ${t.pricingLabels[i]}</div>
      <h3>${name}</h3><strong>$${prices[i]}${i===2?`<small> ${t.unit}</small>`:""}</strong><p>${description}</p>
      <ul>${list(features,feature=>`<li>${icon("check")}<span>${feature}</span></li>`)}</ul></article>`));
    const [columns,...rows]=t.comparisons;
    fill(".comparison",`<thead><tr>${list(columns,head=>`<th scope="col">${head}</th>`)}</tr></thead>
      <tbody>${list(rows,([name,...values])=>`<tr><th scope="row">${name}</th>
      ${list(values,(value,i)=>`<td data-label="${columns[i+1]}">${value}</td>`)}</tr>`)}</tbody>`);
    fill(".roadmap",sequence(t.roadmap));
    fill(".team-photos",list(photos.team,key=>zoomImage(key)));
    fill(".members",list(t.members,([name,role,copy],i)=>{
      const key=photos.members[i];
      return `<li><button class="zoom member-photo" data-zoom="${key}" aria-label="${t.zoom} · ${t.alt[key]}"><img src="${path(key)}" alt="${t.alt[key]}" width="640" height="640" decoding="async"><span class="extend">${icon("plus")}</span></button><h3>${name}</h3><b>${role}</b><p>${copy}</p></li>`;
    }));
    const open=$$("#sources details").map(d=>d.open);
    fill("#sources",list(t.refs,([head,copy],i)=>`<details id="ref-${i+1}" ${open[i]?"open":""}>
      <summary><span>${twoDigits(i+1)}</span>${head}</summary><p>${copy}</p><div class="source-links">
      ${list(BALANCE.links[i],([text,href])=>`<a class="link" href="${href}" ${href.startsWith("./")?"download":'target="_blank" rel="noreferrer"'}>${text} ›</a>`)}
      </div></details>`));
  }

  // Each lane shows a six-second window. Store only the latest 150 samples in memory.
  const traces=$("#traces"), ctx=traces.getContext("2d"), scope=$(".console");
  const sampleCount=sampleRate*6, ms=1000/sampleRate;
  const state={preset:0, selected:-1, paused:false, sound:false, samples:[], tick:0, status:"", reason:"", visible:false};
  let hardware=null, busy=false, audio=null, serialNote="", lastTone=-Infinity;
  const coords=[[206,62,134,44],[181,119,267,101],[77,143,33,97],[139,162,56,200]];
  const inks=["#4A331F","#B87A1E","#146C43","#C85A32"];
  const dashes=[[],[8,4],[4,3],[8,3,2,3]];
  const sessionStats={log:[],total:0,pass:0,alerts:0,symSum:0,symCount:0,lastStatus:""};
  function resetSession() {
    sessionStats.log=[];sessionStats.total=0;sessionStats.pass=0;sessionStats.alerts=0;
    sessionStats.symSum=0;sessionStats.symCount=0;sessionStats.lastStatus="";
  }
  function recordSession(values,status,symmetry) {
    if(!values) return;
    sessionStats.total++;
    if(status==="PASS") sessionStats.pass++;
    if(status==="ALERT"&&sessionStats.lastStatus!=="ALERT") sessionStats.alerts++;
    sessionStats.lastStatus=status;
    if(symmetry!==null&&Number.isFinite(symmetry)){sessionStats.symSum+=symmetry;sessionStats.symCount++;}
    const mode=hardware?"esp32-c3":lab.presets[state.preset].id;
    sessionStats.log.push([new Date().toISOString(),hardware?"live":"simulation",mode,...values.map(v=>Math.round(v)),symmetry===null?"":Math.round(symmetry),status]);
    if(sessionStats.log.length>1500) sessionStats.log.shift();
  }
  function renderSessionSummary() {
    const el=$("#session-summary");
    if(!el) return;
    const rate=hardware?.rate||sampleRate;
    const secs=Math.floor(sessionStats.total/rate);
    const passPct=sessionStats.total?Math.round(sessionStats.pass/sessionStats.total*100)+"%":"—";
    const meanSym=sessionStats.symCount?Math.round(sessionStats.symSum/sessionStats.symCount)+"%":"—";
    const vals=[timestamp(secs),passPct,String(sessionStats.alerts),meanSym];
    fill("#session-summary",list(t.summaryLabels,(lbl,i)=>`<div><span>${lbl}</span><strong>${vals[i]}</strong></div>`));
  }
  function sample(tick) {
    const profile=lab.presets[state.preset];
    const s=tick/sampleRate;
    const wave=Math.sin(s*2.24);
    const active=profile.id==="active";
    const loads=profile.load.map((value,i)=>{
      const phase=i*1.46+s*1.6;
      const drift=24*Math.sin(phase)+13*Math.sin(2.8*phase)+6*Math.cos(9*phase)+6*Math.sin(s*42+i);
      const motion=active?[40,-60,260,-260][i]*wave:0;
      // Include the lead-in to a lean or loss of contact in the initial trace.
      const onset=profile.status==="ALERT"?Math.max(0,Math.min(1,(s+2.6)/.55)):1;
      const start=lab.presets[0].load[i];
      return Math.round(start+(value-start)*onset+drift+motion);
    });
    return loads;
  }
  function classify(values) {
    if(!values) return ["—","waiting",null];
    const [back,seat,left,right]=values;
    const ratio=left+right?100*(1-Math.abs(left-right)/(left+right)):0;
    if(seat<lab.seatMin||left+right<lab.kneeMin) return ["ALERT","unloaded",null];
    if(!hardware&&lab.presets[state.preset].id==="active") return ["ACTIVE","active",ratio];
    if(back<lab.backMin) return ["ALERT","slouch",ratio];
    if(ratio<lab.symmetry) return ["ALERT",left>right?"left":"right",ratio];
    return ["PASS","balanced",ratio];
  }
  function pulse() {
    if(!state.sound||document.hidden||performance.now()-lastTone<1600)return;
    lastTone=performance.now();
    if(navigator.vibrate)navigator.vibrate([70,55,70]);
    if(!audio)return;
    const osc=audio.createOscillator(), volume=audio.createGain(), now=audio.currentTime;
    osc.type="sine";osc.frequency.value=630;
    volume.gain.setValueAtTime(0,now);
    volume.gain.linearRampToValueAtTime(.06,now+.018);
    volume.gain.exponentialRampToValueAtTime(.00001,now+.25);
    osc.connect(volume);volume.connect(audio.destination);osc.start();osc.stop(now+.26);
  }
  function drawGraph() {
    const w=traces.clientWidth,h=traces.clientHeight;
    if(!w||!h) return;
    const scale=Math.min(devicePixelRatio||1,3);
    if(traces.width!==Math.round(w*scale)||traces.height!==Math.round(h*scale)) {
      traces.width=Math.round(w*scale);traces.height=Math.round(h*scale);
    }
    ctx.setTransform(scale,0,0,scale,0,0);
    ctx.clearRect(0,0,w,h);
    const lane=h/4;
    ctx.lineWidth=1;
    ctx.beginPath();
    for(let i=0;i<=12;i++) {
      const x=Math.round(i*(w-1)/12)+.5; ctx.moveTo(x,0);ctx.lineTo(x,h);
    }
    for(let i=0;i<4;i++) {
      const y=Math.round((i+.5)*lane)+.5;ctx.moveTo(0,y);ctx.lineTo(w,y);
    }
    ctx.strokeStyle="#E5DACA";ctx.stroke();
    if(!state.samples.length)return;
    const values=state.samples.at(-1);
    let max=0;
    state.samples.forEach(row=>{max=Math.max(max,...row);});
    // Each lane is centered on its latest rolling mean for small signal changes.
    inks.forEach((ink,i)=>{
      const mean=state.samples.reduce((sum,row)=>sum+row[i],0)/state.samples.length;
      let peak=0;
      for(const row of state.samples)peak=Math.max(peak,Math.abs(row[i]-mean));
      const span=Math.max(112,peak*1.1,max*.05);
      const base=lane*(i+.5);
      const y=value=>base-(value-mean)/span*lane*.44;
      const end=w-4;
      ctx.save();
      if(state.selected>=0&&state.selected!==i)ctx.globalAlpha=.33;
      ctx.beginPath();
      state.samples.forEach((row,j)=>{
        const x=end*(1-(state.samples.length-1-j)/(sampleCount-1));
        ctx.lineTo(x,y(row[i]));
      });
      ctx.strokeStyle=ink;ctx.lineJoin="round";ctx.lineWidth=state.selected===i?2.8:2;
      ctx.setLineDash(dashes[i]);
      ctx.stroke();
      ctx.setLineDash([]);
      if(i===0) {
        const threshY=Math.max(4,Math.min(lane-4,y(lab.backMin)));
        ctx.save();
        ctx.strokeStyle="#C85A32";ctx.globalAlpha=.85;ctx.lineWidth=1.2;ctx.setLineDash([5,4]);
        ctx.beginPath();ctx.moveTo(0,threshY);ctx.lineTo(w-4,threshY);ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle="#C85A32";ctx.font="500 10px Inter, sans-serif";
        ctx.fillText(lab.backMin+" gf",6,threshY<14?threshY+11:threshY-4);
        ctx.restore();
      }
      ctx.beginPath();ctx.arc(end,y(values[i]),3.5,0,Math.PI*2);ctx.fillStyle=ink;ctx.fill();
      ctx.restore();
    });
  }
  function display(force=false) {
    const row=state.samples.at(-1);
    const [status,key,symmetry]=classify(row);
    if(force||key!==state.reason||status!==state.status) {
      if(status==="ALERT"&&state.reason!==key&&state.visible)pulse();
      state.status=status;state.reason=key;
      scope.dataset.status=status;
      $("#status").textContent=status;
      const [head,detail]=t.coach[key];
      fill("#coach",`<strong>${head}</strong> ${detail}`);
      $$("#locations g").forEach((el,i)=>{
        const flagged={slouch:[0,1],left:[2],right:[3],unloaded:[1,2,3]};
        el.classList.toggle("warning",!!flagged[key]?.includes(i));
      });
    }
    $("#symmetry").textContent=symmetry===null?"—":Math.round(symmetry)+"%";
    $$(".channel-value").forEach((el,i)=>{
      el.textContent=row?Math.round(row[i]):"—";
      const radius=row?Math.min(17,6+row[i]*.007):6;
      $$("#locations .halo")[i].setAttribute("r",radius);
    });
    renderSessionSummary();
    drawGraph();
  }
  function selectPad(index) {
    state.selected=state.selected===index?-1:index;
    $$(".channels button, #locations g").forEach(el=>pressed(el,+el.dataset.pad===state.selected));
    $("#pad-info").textContent=state.selected===-1?t.padHint:
      `CH${state.selected+1} · ${t.channels[state.selected]} · GPIO${lab.pins[state.selected]}`;
    drawGraph();
  }
  function refreshLabControls() {
    $("#source").textContent=[hardware?t.deviceSource:t.demoSource,state.paused?t.paused:
      hardware&&!state.samples.length?t.waiting:(hardware?.rate||sampleRate)+" Hz"].join(" · ");
    control("#toggle-chart",state.paused?"play":"pause",state.paused?t.play:t.pause);
    control("#sound",state.sound?"audio":"mute",state.sound?t.sounding:t.muted);
    pressed($("#sound"),state.sound);
    $("#connect").textContent=busy?t.connecting:hardware?t.disconnect:t.connect;
    $("#connect").disabled=busy;
    $("#serial-message").hidden=!serialNote;
    $("#serial-message").textContent=t.serial[serialNote]||"";
    $$(".presets button").forEach((el,i)=>{
      el.disabled=!!hardware;
      pressed(el,!hardware&&state.preset===i);
    });
  }
  function setPreset(index) {
    if(hardware)return;
    state.preset=index; state.tick=0;
    resetSession();
    state.samples=Array.from({length:sampleCount},(_,i)=>sample(i-sampleCount+1));
    state.samples.forEach(vals=>{const [st,,sy]=classify(vals);recordSession(vals,st,sy);});
    if(state.selected!==-1) selectPad(state.selected);
    display(true);refreshLabControls();
  }
  function renderLab() {
    fill("#lab-title",`${t.labTitle[0]} <em>${t.labTitle[1]}</em>`);
    const opts=t.presets.map((name,i)=>`${name}<small> (${lab.presets[i].status})</small>`);
    segments(".presets",opts,state.preset,t.labGroup);
    label(traces,t.chart); label($("#chair-map"),t.map);
    fill(".channels",list(t.channels,(name,i)=>`<button data-pad="${i}" style="--trace:${inks[i]}"><span>CH${i+1} ${name}</span><b class="channel-value">—</b> gf</button>`));
    fill("#locations",list(coords,([x,y,tx,ty],i)=>`<g data-pad="${i}" tabindex="0" role="button" aria-label="CH${i+1} ${t.channels[i]}">
      <path d="M${x} ${y}L${tx} ${ty}" fill="none" stroke="currentColor" stroke-width="1.25"/>
      <circle class="halo" cx="${x}" cy="${y}" r="12"/><circle cx="${x}" cy="${y}" r="6" stroke="#FFFDFA" stroke-width="2"/>
      <circle cx="${x}" cy="${y}" r="23" fill="transparent"/>
      <rect x="${tx-22}" y="${ty-12}" width="44" height="24" rx="12"/>
      <text x="${tx}" y="${ty+4.4}" text-anchor="middle">CH${i+1}</text></g>`));
    const selected=state.selected;state.selected=-1;selectPad(selected);
    fill(".lab-gallery",list(photos.lab,figure));
    if(!state.samples.length&&!hardware)setPreset(state.preset);
    else {refreshLabControls();display(true);}
  }

  $("#toggle-chart").onclick=()=>{
    state.paused=!state.paused;
    if(!state.paused&&hardware) {
      state.samples=[];hardware.last=performance.now();display(true);
    }
    refreshLabControls();
  };
  $("#sound").onclick=()=>{
    state.sound=!state.sound;
    if(state.sound&&window.AudioContext) {
      try{
        audio??=new AudioContext();
        audio.resume().catch(()=>{});
      }catch{audio=null;}
    }
    if(state.sound&&state.status==="ALERT")pulse();
    refreshLabControls();
  };
  $("#locations").addEventListener("keydown",ev=>{
    if([" ","Enter"].includes(ev.key)){ev.preventDefault();selectPad(+ev.target.closest("[data-pad]").dataset.pad);}
  });
  function pushSample(values) {
    state.samples.push(values);
    if(state.samples.length>sampleCount)state.samples.shift();
    const [st,,sy]=classify(values);
    recordSession(values,st,sy);
  }
  let lastSample=0;
  new IntersectionObserver(([entry])=>{
    state.visible=entry.isIntersecting;
    if(state.visible){lastSample=performance.now();display();}
  }).observe(scope);
  new ResizeObserver(drawGraph).observe(traces);
  setInterval(()=>{
    if(state.paused||document.hidden)return;
    const now=performance.now();
    if(hardware){
      if(now-hardware.last>1500&&state.samples.length) {
        state.samples=[]; display(true);refreshLabControls();
      }
      return;
    }
    if(!state.visible)return;
    const steps=Math.min(sampleCount,Math.floor((now-lastSample)/ms));
    if(steps<1)return;
    lastSample=now-lastSample>sampleCount*ms?now:lastSample+steps*ms;
    for(let i=0;i<steps;i++)pushSample(sample(++state.tick));
    display();
  },ms);

  // ESP32-C3 test firmware sends newline-delimited JSON, with acknowledgements between samples.
  function handleFrame(line,session) {
    if(session!==hardware||state.paused)return;
    let frame;
    try{frame=JSON.parse(line);}catch{return;}
    if(frame?.type!=="fsr"||!Array.isArray(frame.ch)||frame.ch.length!==4)return;
    const sorted=frame.ch.slice().sort((a,b)=>(a?.id||0)-(b?.id||0));
    const readings=sorted.map(channel=>channel?.g);
    if(!readings.every(n=>Number.isFinite(n)&&n>=0))return;
    const first=state.samples.length===0;
    session.last=performance.now();
    const rate=Number(frame.rate)||sampleRate;
    if(session.rate!==rate){session.rate=rate;refreshLabControls();}
    pushSample(readings);display();
    if(first)refreshLabControls();
  }
  async function readPort(session) {
    const decoder=new TextDecoder();
    let buffer="";
    try {
      session.reader=session.port.readable.getReader();
      while(hardware===session) {
        const {value,done}=await session.reader.read();
        if(done)break;
        buffer+=decoder.decode(value,{stream:true});
        const lines=buffer.split("\n");
        buffer=lines.pop();
        if(buffer.length>16384)buffer="";
        for(const line of lines)handleFrame(line,session);
      }
    } catch { session.failed=true; }
    finally {
      session.reader?.releaseLock();
      try{await session.port.close();}catch{/* device unplugged */}
      if(hardware===session){
        hardware=null;busy=false;serialNote=session.failed?"failed":"ended";
        setPreset(state.preset);
      }
    }
  }
  $("#export-csv").onclick=()=>{
    const header="timestamp,source,mode,ch1_backrest_gf,ch2_seat_gf,ch3_left_knee_gf,ch4_right_knee_gf,knee_symmetry_pct,status";
    const body=sessionStats.log.map(row=>row.join(",")).join("\n");
    const blob=new Blob([header+"\n"+body+"\n"],{type:"text/csv;charset=utf-8"});
    const url=URL.createObjectURL(blob);
    const link=document.createElement("a");
    link.href=url;link.download="balanceheal-session.csv";
    document.body.appendChild(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  $("#connect").onclick=async()=>{
    if(busy)return;
    if(hardware) {
      busy=true;refreshLabControls();
      try{await hardware.reader.cancel();}catch{/* readPort handles removal */}
      return;
    }
    if(!navigator.serial?.requestPort||!isSecureContext) {
      serialNote="unsupported";refreshLabControls();return;
    }
    busy=true;serialNote="";refreshLabControls();
    let port;
    try {
      port=await navigator.serial.requestPort();
      await port.open({baudRate:115200});
      hardware={port,rate:sampleRate,last:performance.now()};
      resetSession();
      state.samples=[];state.paused=false;serialNote="opened";display(true);
      readPort(hardware);
    } catch(error) {
      serialNote=error.name==="NotFoundError"?"canceled":"failed";
    } finally {busy=false;refreshLabControls();}
  };
  addEventListener("pagehide",()=>hardware?.reader?.cancel().catch(()=>{}));

  function menu(open) {
    $(".menu").setAttribute("aria-expanded",String(open));
    $(".site-header").classList.toggle("expanded",open);
  }
  function render(lang) {
    const old=languageButtons.find(el=>el.getAttribute("aria-pressed")==="true")?.dataset.lang;
    const anchor=$$("main section[id], #safety, #workflow, #references").filter(el=>el.getBoundingClientRect().top<=100).at(-1);
    const y=anchor?.getBoundingClientRect().top;
    t=BALANCE[lang];
    document.documentElement.lang=lang==="en"?"en":"zh-CN";
    languageButtons.forEach(el=>pressed(el,el.dataset.lang===lang));
    renderSections(); renderLab();
    if(old!==lang&&anchor) {
      const offset=anchor.getBoundingClientRect().top-y;
      window.scrollBy({top:offset,behavior:"instant"});
    }
  }
  document.addEventListener("click",e=>{
    const action=e.target.closest("button,[data-pad],a");
    if(!e.target.closest(".site-header"))menu(false);
    if(!action)return;
    if(action.matches(".menu")){menu(action.getAttribute("aria-expanded")!=="true"); return;}
    menu(false);
    const d=action.dataset;
    if(d.lang)render(d.lang);
    if(d.zoom)showPhoto(d.zoom);
    if(d.film!==undefined)showFilm(+d.film);
    if(d.pad!==undefined)selectPad(+d.pad);
    if(d.to!==undefined)goToSlide(+d.to);
    if(d.index!==undefined) {
      if(action.closest(".models"))setModel(+d.index);
      if(action.closest(".hero-switch"))setHero(+d.index);
      if(action.closest(".presets"))setPreset(+d.index);
    }
    if(action.matches('a[href^="#ref-"]'))$(action.hash).open=true;
  });
  document.addEventListener("keydown",e=>{if(e.key==="Escape")menu(false);});
  render("en");
  if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
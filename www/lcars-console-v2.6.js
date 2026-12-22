// LCARS Portrait Console v2.7.22. Terminal values appear with their rows.
// Classic colors: thelcars.com/colors.php (July 2026). Native cards own every control.
// Whole frame sections exchange a subtle dimming pulse in both directions.
const LCARS_STARFLEET_EMBLEM = [
  "    ^    ",
  "   / \\   ",
  "  / * \\  ",
  " /_/ \\_\\ ",
].join("\n");
const LCARS_ASCII_GLYPHS = {
  A: [" # ", "# #", "###", "# #", "# #"],
  C: ["###", "#  ", "#  ", "#  ", "###"],
  D: ["## ", "# #", "# #", "# #", "## "],
  E: ["###", "#  ", "## ", "#  ", "###"],
  F: ["###", "#  ", "## ", "#  ", "#  "],
  L: ["#  ", "#  ", "#  ", "#  ", "###"],
  M: ["#   #", "## ##", "# # #", "#   #", "#   #"],
  N: ["#  #", "## #", "# ##", "#  #", "#  #"],
  O: ["###", "# #", "# #", "# #", "###"],
  R: ["## ", "# #", "## ", "# #", "# #"],
  S: ["###", "#  ", "###", "  #", "###"],
  T: ["###", " # ", " # ", " # ", " # "],
};
const lcarsAsciiWord = word => Array.from({length:5}, (_,row) =>
  [...word].map(letter => LCARS_ASCII_GLYPHS[letter][row]).join(" ")
).join("\n");
const LCARS_ASCII_STARFLEET = lcarsAsciiWord("STARFLEET");
const LCARS_ASCII_COMMAND = lcarsAsciiWord("COMMAND");
const LCARS_BUS_PEAK_OPACITY = 0.12;
const LCARS_BUS_TIMELINE=[[12,103],[15,100,148],[18,97,145],[21,94,142],[24,91,139],[27,88],[30,85]];
const LCARS_BUS_KEYFRAMES=LCARS_BUS_TIMELINE.map((events,index)=>{
  const dim=1-LCARS_BUS_PEAK_OPACITY;
  const frames=["0%{opacity:1}",...events.map(t=>{const start=t/2;return `${start}%{opacity:1}${start+0.45}%{opacity:${dim}}${start+0.9}%{opacity:${dim}}${start+1.7}%{opacity:1}`;}),"100%{opacity:1}"];
  return `@keyframes lcars-bus-${index}{${frames.join("")}}`;
}).join("");
const frameRail=(top,bottom,color,radius="")=>
  `<span class="frame-piece frame-rail ${radius}" style="--from:${top};--to:${bottom};--part-color:${color}"></span>`;
const frameElbow=(join,direction,color,variant="")=>
  `<span class="frame-piece frame-elbow ${variant}" data-curve="${direction}" style="--join:${join};--part-color:${color}"></span>`;
const frameBar=(top,height,segments)=>{
  const columns=segments.map(([width])=>width+"fr").join(" ");
  return `<div class="frame-bar" style="--from:${top};--bar-height:${height}px;--segments:${columns}">${segments.map(([,color])=>`<span class="frame-piece" style="--part-color:${color}"></span>`).join("")}</div>`;
};
const LCARS_FRAME_SECTIONS=[
  frameRail("12px","90px","#baa4e5"),
  frameRail("98px","calc(var(--header-bus) + 12px)","#8899ff","round-bottom")+
    frameElbow("var(--header-bus)","up","#8899ff")+
    frameBar("var(--header-bus)",12,[[250,"#8899ff"],[52,"#ff9900"],[244,"#bba2dc"],[96,"#caa4d6"],[24,"#cc6666"]]),
  frameRail("var(--body-bus)","calc(var(--split) - var(--frame-gap))","#d88479","round-top")+
    frameElbow("calc(var(--body-bus) + 12px)","down","#d88479")+
    frameBar("var(--body-bus)",12,[[250,"#d88479"],[52,"#f8c49f"],[244,"#efad98"],[96,"#dea29e"],[24,"#ff9900"]]),
  frameRail("var(--split)","calc(var(--systems-bus) + 8px)","#fcc19f")+
    frameElbow("var(--systems-bus)","up","#fcc19f")+
    frameBar("var(--systems-bus)",8,[[286,"#fcc19f"],[268,"#fcc19f"],[128,"#fcc19f"]]),
  frameRail("var(--comms-bus)","calc(var(--aux-bus) + 8px)","#8899ff")+
    frameElbow("calc(var(--comms-bus) + 8px)","down","#8899ff")+
    frameElbow("var(--aux-bus)","up","#8899ff")+
    frameBar("var(--comms-bus)",8,[[286,"#8899ff"],[268,"#8899ff"],[128,"#8899ff"]])+
    frameBar("var(--aux-bus)",8,[[357,"#8899ff"],[197,"#8899ff"],[128,"#8899ff"]]),
  frameRail("var(--commands-bus)","calc(var(--commands-end) + 8px)","#baa4e5")+
    frameElbow("calc(var(--commands-bus) + 8px)","down","#baa4e5")+
    frameElbow("var(--commands-end)","up","#baa4e5")+
    frameBar("var(--commands-bus)",8,[[250,"#baa4e5"],[304,"#baa4e5"],[128,"#baa4e5"]])+
    frameBar("var(--commands-end)",8,[[310,"#baa4e5"],[348,"#baa4e5"],[24,"#baa4e5"]]),
  frameRail("var(--footer-bus)","calc(100% - 8px)","#edaa83","round-bottom")+
    frameElbow("var(--footer-top-join)","down","#edaa83")+
    frameElbow("var(--footer-bottom-join)","up","#edaa83","footer-bottom-curve")+
    frameBar("var(--footer-bus)",8,[[310,"#edaa83"],[348,"#edaa83"],[24,"#edaa83"]])+
    frameBar("var(--footer-bottom-join)",12,[[250,"#edaa83"],[52,"#edaa83"],[244,"#edaa83"],[96,"#edaa83"],[24,"#edaa83"]])
];
const LCARS_BOOT_FRAME_STAGGERS=[0,50,100,100,150,200,250];
const LCARS_TERMINAL_ROW_STEP=175;
const LCARS_TERMINAL_INDICATOR_DURATION=600;
const LCARS_TERMINAL_PAGES=[
  {title:"COMPUTER CORE",ref:"CORE / 01",rows:[
    {key:"cpu",code:"020",label:"PROCESSOR LOAD",entity:"sensor.system_monitor_processor_use",kind:"percent"},
    {key:"memory",code:"451",label:"MEMORY ALLOCATION",entity:"sensor.system_monitor_memory_usage",kind:"percent"},
    {key:"core-temp",code:"947",label:"CORE TEMPERATURE",entity:"sensor.system_monitor_processor_temperature",kind:"temperature"},
    {key:"core-status",code:"083",label:"LCARS ACCESS",kind:"core-status"}
  ]},
  {title:"SUBSPACE LINK",ref:"CORE / 02",rows:[
    {key:"tablet-link",code:"020",label:"COMM LINK",entity:"binary_sensor.example_kiosk_connectivity",kind:"connectivity"},
    {key:"carrier-lock",code:"451",label:"CARRIER LOCK",entity:"sensor.example_kiosk_network_uptime",kind:"link-uptime"},
    {key:"relay-network",code:"947",label:"RELAY NETWORK",kind:"relay-network"},
    {key:"android",code:"083",label:"ANDROID PLATFORM",kind:"joke",value:"DATA"}
  ]}
];
function lcarsAlertRows(problems,airQuality){
  const groups=new Map();
  for(const {id,attributes,count,serious} of problems){
    const type=attributes.monitor_type;
    const kind=["update","update_group"].includes(type)?"updates":
      ["battery","battery_group"].includes(type)?"batteries":id;
    const priority=serious?0:kind==="updates"?3:kind==="batteries"?4:2;
    const existing=groups.get(kind);
    if(existing){
      existing.count+=count;
      existing.priority=Math.min(existing.priority,priority);
    }else{
      const label=String(attributes.friendly_name||id).replace(/^Example Butler\s+/i,"").toUpperCase();
      groups.set(kind,{kind,label,count,priority});
    }
  }
  const ordered=[...groups.values()];
  if(airQuality)ordered.push({kind:"co2",label:"HIGH CO2",count:1,priority:1});
  ordered.sort((a,b)=>a.priority-b.priority||a.kind.localeCompare(b.kind));
  const [first,second,...remaining]=ordered;
  const format=group=>{
    if(!group)return "";
    const {kind,label,count}=group;
    if(kind==="updates")return count+" UPDATE"+(count===1?"":"S")+" PENDING";
    if(kind==="batteries")return count+(count===1?" LOW BATTERY":" LOW BATTERIES");
    return count===1?label:label+" ×"+count;
  };
  const extra=remaining.reduce((total,group)=>total+group.count,0);
  return {first:format(first),second:format(second),overflow:extra?"+"+extra+" OTHER ISSUE"+(extra===1?"":"S"):""};
}
class LcarsConsole extends HTMLElement {
  constructor() {
    super(); this.attachShadow({mode:"open"}); this._cards=[]; this._generation=0;
    this._displayState=null;this._terminalPage=0;this._terminalValues=new Map();this._terminalPulseTimers=new Map();this._noticeQueue=[];this._noticeCurrent=null;
    this._resize=()=>this._fit();
    this._motionChange=()=>{
      if(!this._motionQuery?.matches||this.dataset.paused==="true")return;
      this._clearFrameWave();
      const board=this.shadowRoot.querySelector(".portrait");
      if(board){this._finishBoot(board);this._finishTerminal(board);}
    };
    this._visibility=()=>this._syncPaused();
    this._feedback=event=>{
      if(event.type==="keydown"&&!["Enter"," "].includes(event.key))return;
      if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
      const button=event.composedPath().find(node=>node.tagName==="BUTTON-CARD");
      if(button?.animate)button.animate([{filter:"brightness(1)"},{filter:"brightness(1.2)",offset:0.35},{filter:"brightness(1)"}],{duration:160,easing:"ease-out"});
    };
    this._frameClick=event=>{
      const board=this.shadowRoot.querySelector('.portrait');
      const piece=event.composedPath()[0]?.closest?.('.frame-piece');
      if(!piece||!board?.classList.contains('online')||this.dataset.paused==='true')return;
      if(piece.dataset.curve){
        const {top,right,bottom,width}=piece.getBoundingClientRect();
        const center=piece.dataset.curve==='up'?top:bottom;
        const style=getComputedStyle(piece),overlap=parseFloat(style.getPropertyValue("--seam-overlap"));
        const radiusX=width*(1-overlap/parseFloat(style.width));
        const radiusY=height*(1-overlap/parseFloat(style.height));
        if(Math.hypot((event.clientX-right)/radiusX,(event.clientY-center)/radiusY)<1)return;
      }
      const section=Number(piece.closest('.frame-section').dataset.section);
      const alertVisible=board.dataset.alert==='red'||(board.dataset.alert==='yellow'&&board.classList.contains('terminal-online'));
      if(alertVisible&&board.dataset.alertMuted!=='true'){
        board.dataset.alertMuted='true';
        this._setTerminalPage(this._terminalPage,!this._motionQuery?.matches);
      }
      if(this._motionQuery?.matches)return;
      this._clearFrameWave();
      this._frameWave=[...board.querySelectorAll('.frame-section')].map((node,index)=>{const distance=Math.abs(index-section);return node.animate([{opacity:1},{opacity:1-LCARS_BUS_PEAK_OPACITY,offset:.4},{opacity:1}],{duration:650,delay:distance*160,easing:'ease-in-out'});});
    };
  }
  setConfig(config) {
    if(!Array.isArray(config.cards)) throw new Error("LCARS Console requires cards");
    this._config=config; this._build();
  }
  set hass(value) {
    const oldStates=this._hass?.states;
    this._hass=value;
    // The tablet's HA screen entity only describes the Kiosk Satellite WebView.
    if(window.kioskSatellite){
      const display=value?.states?.["light.example_kiosk_screen"]?.state;
      if(display==="on"||display==="off")this._displayState=display;
    }
    this._syncPaused();
    for(const card of this._cards) card.hass=value;
    this._update();
    this._noticeChanges(oldStates,value?.states);
  }
  get hass(){return this._hass;}
  connectedCallback(){
    this._motionQuery=window.matchMedia("(prefers-reduced-motion: reduce)");
    this._motionQuery.addEventListener("change",this._motionChange);
    if(!this._observer) this._observer=new ResizeObserver(this._resize);
    this._observer.observe(this); window.addEventListener("resize",this._resize);
    document.addEventListener("visibilitychange",this._visibility);this._syncPaused();
    this.addEventListener("pointerdown",this._feedback,true);
    this.addEventListener("click",this._frameClick);
    this.addEventListener("keydown",this._feedback,true);
    const board=this.shadowRoot.querySelector(".portrait");
    if(board)this._activate();
    if(!this._timer) this._timer=setInterval(()=>this._update(),1000);
    requestAnimationFrame(this._resize);
    document.fonts?.ready.then(()=>{if(this.isConnected)this._fit();});
  }
  disconnectedCallback(){
    this._motionQuery?.removeEventListener("change",this._motionChange);
    this._observer?.disconnect(); window.removeEventListener("resize",this._resize);
    clearInterval(this._timer); this._timer=null;
    document.removeEventListener("visibilitychange",this._visibility);
    this.removeEventListener("pointerdown",this._feedback,true);
    this.removeEventListener("click",this._frameClick);
    this.removeEventListener("keydown",this._feedback,true);
    this._clearBoot();this._bootStarted=false;this._terminalStarted=false;this._bootBoard=null;
    this._relayRequest=null;this._relayCheckedAt=0;this._relayCount=null;
    this.shadowRoot.querySelector(".portrait")?.classList.remove("booting","online","terminal-booting","terminal-online","terminal-shifting","bus-ready");
  }
  _syncPaused(){
    const previous=this.dataset.paused;
    const paused=document.hidden||this._displayState==="off"?"true":"false";
    if(previous===paused)return;
    this.dataset.paused=paused;
    if(paused==="true"){
      const board=this.shadowRoot.querySelector(".portrait");
      if(board)board.inert=true;
      this._clearBoot();
    }else if(previous==="true"){
      this._activate(true);
    }
  }
  _clearFrameWave(){for(const animation of this._frameWave||[])animation.cancel();this._frameWave=[];}
  _clearDashboardBoot(){clearTimeout(this._bootStartDelay);clearTimeout(this._bootTimer);clearTimeout(this._bootFailsafe);clearTimeout(this._busReadyTimer);this._bootStartDelay=this._bootTimer=this._bootFailsafe=this._busReadyTimer=null;}
  _clearTerminalBoot(){clearTimeout(this._terminalStatusTimer);this._terminalStatusTimer=null;clearTimeout(this._terminalTimer);clearTimeout(this._terminalFailsafe);clearInterval(this._terminalRotateTimer);clearTimeout(this._terminalShiftTimer);this._terminalTimer=this._terminalFailsafe=this._terminalRotateTimer=this._terminalShiftTimer=null;}
  _clearBoot(){
    this._clearDashboardBoot();this._clearTerminalBoot();this._clearFrameWave();clearTimeout(this._noticeTimer);this._noticeTimer=null;this._noticeCurrent=null;this._noticeQueue=[];
    clearTimeout(this._eggStageTimer);clearTimeout(this._eggEndTimer);this._eggStageTimer=this._eggEndTimer=null;this.shadowRoot.querySelector('.portrait')?.classList.remove('terminal-egg');
    for(const [key,timer]of this._terminalPulseTimers){clearTimeout(timer);this.shadowRoot.querySelector(`[data-feed="${key}"]`)?.classList.remove("data-pulse");}
    this._terminalPulseTimers.clear();
  }
  _finishBoot(board){
    if(board!==this.shadowRoot.querySelector(".portrait"))return;
    clearTimeout(this._bootStartDelay);clearTimeout(this._bootTimer);clearTimeout(this._bootFailsafe);
    this._bootStartDelay=this._bootTimer=this._bootFailsafe=null;this._bootStarted=true;this._bootBoard=board;
    board.classList.remove("booting");board.classList.add("online");
    board.inert=false;board.setAttribute("aria-busy","false");
    this._refreshRelayNetwork();
    clearTimeout(this._busReadyTimer);this._busReadyTimer=setTimeout(()=>{if(this.isConnected&&board===this.shadowRoot.querySelector(".portrait"))board.classList.add("bus-ready");this._busReadyTimer=null;},600);
  }
  async _rewriteTerminal(board){
    if(board!==this.shadowRoot.querySelector(".portrait")||!board.classList.contains("terminal-booting"))return;
    if(board.dataset.alertMuted!=="true"&&["yellow","red","unknown"].includes(board.dataset.alert)){
      this._finishTerminal(board);return;
    }
    const lines=[...board.querySelectorAll(".terminal-row")],page=LCARS_TERMINAL_PAGES[0];
    for(const [i,row] of page.rows.entries()){
      if(!this.isConnected||!board.classList.contains("terminal-booting"))return;
      const line=lines[i],label=line.querySelector(".terminal-label"),result=this._terminalValue(row);
      line.querySelector(".terminal-code").textContent=row.code;
      label.textContent=row.label;line.querySelector(".terminal-value").textContent=result.value;
      line.dataset.available=result.available?"true":"false";this._pulseTerminal(line);
      label.style.animation="none";void label.offsetWidth;label.style.animation="lcars-terminal-reveal 200ms steps(9,end) both";
      const reveal=label.getAnimations().find(animation=>animation.animationName==="lcars-terminal-reveal");
      try{await reveal?.finished;}catch{return;}
    }
    if(this.isConnected&&board.classList.contains("terminal-booting"))this._finishTerminal(board);
  }
  _finishTerminal(board){
    if(board!==this.shadowRoot.querySelector(".portrait"))return;
    clearTimeout(this._terminalTimer);clearTimeout(this._terminalFailsafe);clearTimeout(this._terminalStatusTimer);this._terminalTimer=this._terminalFailsafe=this._terminalStatusTimer=null;
    board.querySelectorAll(".terminal-label").forEach(label=>label.style.animation="");
    board.classList.remove("terminal-booting","terminal-shifting");board.classList.add("terminal-online");
    this._terminalStarted=true;this._setTerminalPage(this._terminalPage,false);
    this._refreshRelayNetwork();
    clearInterval(this._terminalRotateTimer);
    this._terminalRotateTimer=setInterval(()=>{
      if(this.dataset.paused==="true"||board.classList.contains('terminal-egg'))return;
      this._setTerminalPage((this._terminalPage+1)%LCARS_TERMINAL_PAGES.length,true);
    },9000);
  }
  _armBootFailsafe(board){
    clearTimeout(this._bootFailsafe);
    this._bootFailsafe=setTimeout(()=>this._finishBoot(board),4000);
  }
  _activate(restart=false){
    const board=this.shadowRoot.querySelector(".portrait");
    if(!board||!this.isConnected||this.dataset.paused==="true")return;
    if(!restart&&this._bootBoard===board)return;
    const rebuilding=this._bootStarted&&!restart;
    this._clearBoot();this._bootBoard=board;this._bootStarted=true;
    if(rebuilding||window.matchMedia("(prefers-reduced-motion: reduce)").matches){
      this._finishBoot(board);this._finishTerminal(board);return;
    }
    this._terminalStarted=false;this._terminalPage=0;
    const bootRef=board.querySelector(".terminal-boot-ref");if(bootRef){bootRef.textContent="INITIALIZATION";bootRef.classList.remove("complete");}
    const bootLabels=["INITIATING...","ACCESSING COMPUTER CORE","ROUTING / HABITAT SYSTEMS","SYNCHRONIZING SUBSYSTEMS"],bootCodes=["020","451","947","088"];
    board.querySelectorAll(".terminal-row").forEach((line,i)=>{line.querySelector(".terminal-code").textContent=bootCodes[i];const label=line.querySelector(".terminal-label");label.textContent=bootLabels[i];label.style.animation="";line.querySelector(".terminal-value").textContent="";line.dataset.available="false";line.style.setProperty("--log-delay",[200,950,1900,2950][i]+"ms");});
    board.classList.remove("online","terminal-online","booting","terminal-booting","terminal-shifting","bus-ready");
    board.inert=true;board.setAttribute("aria-busy","true");
    this._bootStartDelay=setTimeout(()=>{
      if(board!==this.shadowRoot.querySelector(".portrait")||!this.isConnected)return;
      board.classList.add("booting","terminal-booting");
      this._bootTimer=setTimeout(()=>this._finishBoot(board),1400);
      this._armBootFailsafe(board);
      this._terminalStatusTimer=setTimeout(()=>{if(board===this.shadowRoot.querySelector(".portrait")&&board.classList.contains("terminal-booting")&&bootRef){bootRef.textContent="ACCESS GRANTED";bootRef.classList.add("complete");}},4300);
      this._terminalTimer=setTimeout(()=>this._rewriteTerminal(board),5500);
      this._terminalFailsafe=setTimeout(()=>this._finishTerminal(board),7000);
    },180);
  }
  _fit(){
    const board=this.shadowRoot.querySelector(".portrait");
    const rect=this.getBoundingClientRect();
    if(!board||rect.width<=0)return;
    const available=Math.max(100,window.innerHeight-Math.max(0,rect.top)-2);
    const kiosk=Boolean(window.kioskSatellite);
    const scale=kiosk?Math.min(rect.width/800,available/1200):
      Math.min(Math.max(1,rect.width/800),rect.width/720,available/1200);
    const width=kiosk?800:Math.min(960,rect.width/scale);
    const height=available/scale;
    const commandHeight=kiosk?48:Math.max(48,44/scale);
    const commandExtra=commandHeight-48;
    board.toggleAttribute("data-browser-commands",!kiosk);
    board.style.transform="scale("+scale+")";
    board.style.width=width+"px";
    board.style.height=(height+commandExtra)+"px";
    board.style.left=(rect.width-width*scale)/2+"px";
    board.style.setProperty("--layout-y",(height/1200)+"px");
    board.style.setProperty("--command-height",commandHeight+"px");
    board.style.setProperty("--command-extra",commandExtra+"px");
    board.style.setProperty("--screen-px",1/scale+"px");
    this.style.height=(available+commandExtra*scale)+"px";
    this._fitTargetAccent();
  }
  _fitTargetAccent(){
    const board=this.shadowRoot.querySelector(".portrait"),panel=this.shadowRoot.querySelector(".thermal");
    const label=panel?.querySelector(".climate-target label"),reading=panel?.querySelector(".climate-primary");
    if(!board||!label?.offsetHeight||!reading?.offsetHeight)return;
    const preferredTop=166*board.offsetHeight/1200;
    const top=Math.min(label.offsetTop,Math.max(preferredTop,reading.offsetTop+reading.offsetHeight+4));
    panel.style.setProperty("--target-top",top+"px");
    panel.style.setProperty("--target-height",(label.offsetTop+label.offsetHeight-top)+"px");
  }
  _state(id){return this._hass?.states?.[id];}
  _number(id,attribute){
    const s=this._state(id); if(!s||["unknown","unavailable"].includes(s.state))return null;
    const raw=attribute?s.attributes?.[attribute]:s.state;
    if(raw===null||raw===undefined||String(raw).trim()==="")return null;
    const number=Number(raw);return Number.isFinite(number)?number:null;
  }
  _text(id,value){
    const element=this.shadowRoot.getElementById(id);
    if(!element||element.textContent===String(value))return;
    const previous=element.textContent;element.textContent=String(value);
    if(["temperature","humidity","co2","outside","climate-room","climate-target","system-status","media-status"].includes(id)&&previous&&previous!=="—"&&this.dataset.paused!=="true"&&this.shadowRoot.querySelector(".portrait")?.classList.contains("online")&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
      element.animate?.([{opacity:1},{opacity:.82,offset:.35},{opacity:1}],{duration:500,easing:"ease-out"});
    }
  }
  _noticeChanges(oldStates,states){
    if(!oldStates||!states||this.dataset.paused==="true"||!this.shadowRoot.querySelector(".portrait")?.classList.contains("terminal-online"))return;
    const changed=(id,attr)=>{const a=oldStates[id],b=states[id];if(!a||!b||["unknown","unavailable"].includes(a.state)||["unknown","unavailable"].includes(b.state))return null;const before=attr?a.attributes?.[attr]:a.state,after=attr?b.attributes?.[attr]:b.state;return before!==after?[before,after]:null;};
    const windowChange=changed("binary_sensor.example_window"),link=changed("binary_sensor.example_kiosk_connectivity"),heat=changed("climate.versatile_thermostat","hvac_action");
    const messages=[];
    if(windowChange&&["on","off"].includes(windowChange[0])&&["on","off"].includes(windowChange[1]))messages.push(windowChange[1]==="on"?"WINDOW OPEN":"WINDOW CLOSED");
    if(link&&["on","off"].includes(link[0])&&["on","off"].includes(link[1]))messages.push(link[1]==="on"?"TABLET LINK RESTORED":"TABLET LINK LOST");
    if(heat&&["heating","idle"].includes(heat[0])&&["heating","idle"].includes(heat[1]))messages.push(heat[1]==="heating"?"THERMAL CONTROL ACTIVE":"THERMAL CONTROL IDLE");
    this._noticeQueue.push(...messages);if(!this._noticeCurrent)this._showNextNotice();
  }
  _showNextNotice(){
    const message=this._noticeQueue.shift();this._noticeCurrent=message||null;
    if(!message){this._noticeTimer=null;this._text("terminal-ref",LCARS_TERMINAL_PAGES[this._terminalPage].ref);return;}
    this._text("terminal-ref",message);this._noticeTimer=setTimeout(()=>this._showNextNotice(),4000);
  }
  _terminalValue(row){
    if(row.kind==="joke")return {value:row.value,available:true};
    if(row.kind==="relay-network")return {value:this._relayCount??"NO DATA",available:this._relayCount!=null};
    if(row.kind==="core-status"){
      const ids=["sensor.system_monitor_processor_use","sensor.system_monitor_memory_usage","sensor.system_monitor_processor_temperature"];
      const available=ids.filter(id=>{const state=this._state(id);return state&&!['unknown','unavailable'].includes(state.state);}).length;
      return {value:available===3?"GRANTED":available?"PARTIAL":"NO DATA",available:available>0};
    }
    const state=this._state(row.entity);
    if(!state||["unknown","unavailable"].includes(state.state))return {value:"NO DATA",available:false};
    if(row.kind==="connectivity")return {value:state.state==="on"?"CONNECTED":state.state==="off"?"OFFLINE":"NO DATA",available:["on","off"].includes(state.state)};
    if(row.kind==="text")return {value:String(state.state).toUpperCase(),available:true};
    if(row.kind==="link-uptime"){
      const elapsed=Date.now()-Date.parse(state.state);
      if(this._state("binary_sensor.example_kiosk_connectivity")?.state!=="on"||!Number.isFinite(elapsed)||elapsed<0)return {value:"NO DATA",available:false};
      const minutes=Math.floor(elapsed/60000);
      if(minutes<60)return {value:String(minutes).padStart(2,"0")+" MIN",available:true};
      const hours=Math.floor(minutes/60);
      if(hours<24)return {value:hours+" H "+String(minutes%60).padStart(2,"0")+" M",available:true};
      return {value:Math.floor(hours/24)+" D "+String(hours%24).padStart(2,"0")+" H",available:true};
    }
    const number=Number(state.state);
    if(!Number.isFinite(number))return {value:"NO DATA",available:false};
    if(row.kind==="temperature")return {value:number.toFixed(1)+"°C",available:true};
    if(row.kind==="percent")return {value:(Number.isInteger(number)?String(number):number.toFixed(1))+"%",available:true};
    return {value:Math.round(number)+String(row.suffix||""),available:true};
  }
  async _refreshRelayNetwork(){
    const hass=this._hass;
    if(!this.isConnected||this.dataset.paused==="true"||!hass?.callWS||hass.user?.is_admin===false||this._relayRequest||Date.now()-(this._relayCheckedAt??0)<60000)return;
    const request={};
    this._relayRequest=request;
    this._relayCheckedAt=Date.now();
    let count=null;
    try{
      const devices=await hass.callWS({type:"zha/devices"});
      const nodes=devices.filter(device=>device.nwk!==0&&device.device_type!=="Coordinator");
      if(nodes.every(device=>typeof device.available==="boolean")){
        count=nodes.filter(device=>device.available).length+"/"+nodes.length;
      }
    }catch{
      // ZHA may be unavailable or inaccessible to the dashboard user.
    }
    if(this._relayRequest!==request)return;
    this._relayRequest=null;
    this._relayCount=count;
    if(this._terminalPage===1)this._updateTerminal();
  }
  _setTerminalPage(index,animate){
    const board=this.shadowRoot.querySelector(".portrait");
    if(!board)return;
    this._terminalPage=(index+LCARS_TERMINAL_PAGES.length)%LCARS_TERMINAL_PAGES.length;
    const page=LCARS_TERMINAL_PAGES[this._terminalPage];
    this._text("terminal-title",page.title);if(!this._noticeCurrent)this._text("terminal-ref",page.ref);
    const rows=[...board.querySelectorAll(".terminal-row")];
    page.rows.forEach((data,rowIndex)=>{
      const element=rows[rowIndex];if(!element)return;
      element.dataset.feed=data.key;element.style.setProperty("--terminal-index",rowIndex);
      element.querySelector(".terminal-code").textContent=data.code;
      element.querySelector(".terminal-label").textContent=data.label;
      const result=this._terminalValue(data),value=element.querySelector(".terminal-value");
      const previous=this._terminalValues.get(data.key);
      if(value.textContent!==result.value){
        value.textContent=result.value;
        if(previous!==undefined&&previous!==result.value)this._pulseTerminal(element);
        this._terminalValues.set(data.key,result.value);
      }
      this._terminalValues.set(data.key,result.value);
      element.dataset.available=result.available?"true":"false";
    });
    if(animate){
      clearTimeout(this._terminalShiftTimer);board.classList.remove("terminal-shifting");
      requestAnimationFrame(()=>{
        if(this.dataset.paused!=="true"&&board.classList.contains("terminal-online"))board.classList.add("terminal-shifting");
      });
      const lastPulseEnd=(page.rows.length-1)*LCARS_TERMINAL_ROW_STEP+LCARS_TERMINAL_INDICATOR_DURATION;
      this._terminalShiftTimer=setTimeout(()=>board.classList.remove("terminal-shifting"),lastPulseEnd+50);
    }
  }
  _updateTerminal(){
    const board=this.shadowRoot.querySelector(".portrait");
    if(!board||(!this._terminalStarted&&this._bootStarted))return;
    const page=LCARS_TERMINAL_PAGES[this._terminalPage],rows=[...board.querySelectorAll(".terminal-row")];
    if(this._terminalPage===1)this._refreshRelayNetwork();
    page.rows.forEach((data,index)=>{
      const element=rows[index];if(!element)return;
      const result=this._terminalValue(data),value=element.querySelector(".terminal-value"),previous=this._terminalValues.get(data.key);
      if(value.textContent!==result.value){
        value.textContent=result.value;
        if(previous!==undefined&&previous!==result.value)this._pulseTerminal(element);
        this._terminalValues.set(data.key,result.value);
      }
      element.dataset.available=result.available?"true":"false";
    });
  }
  _pulseTerminal(element){
    if(!element||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const key=element.dataset.feed||"terminal-row";
    clearTimeout(this._terminalPulseTimers.get(key));element.classList.remove("data-pulse");
    void element.offsetWidth;element.classList.add("data-pulse");
    this._terminalPulseTimers.set(key,setTimeout(()=>{element.classList.remove("data-pulse");this._terminalPulseTimers.delete(key);},700));
  }
  _writeEgg(text, style){
    const art=this.shadowRoot.querySelector('.terminal-egg-art');if(!art)return;
    const lines=text.split('\n');
    const columns=Math.max(...lines.map(line=>line.length));
    art.dataset.eggStyle=style;
    art.style.setProperty('--egg-columns',columns);
    art.replaceChildren();
    lines.forEach((line,index)=>{
      if(index)art.append(document.createTextNode('\n'));
      const span=document.createElement('span');
      if(style==='emblem'&&line.includes('*')){
        const [left,right]=line.split('*');
        const star=document.createElement('span');
        star.className='terminal-egg-star';star.textContent='*';
        span.append(left,star,right);
      }else span.textContent=line;
      span.style.width=columns+'ch';
      span.style.animationDelay=(style==='emblem'?index*135:0)+'ms';
      art.append(span);
    });
  }
  _showEgg(){
    const board=this.shadowRoot.querySelector('.portrait');
    if(!board?.classList.contains('terminal-online')||this.dataset.paused==='true')return;
    const {alert,alertMuted}=board.dataset;
    if(alert!=='normal'&&!(alert==='yellow'&&alertMuted==='true'))return;
    clearTimeout(this._eggStageTimer);clearTimeout(this._eggEndTimer);
    this._writeEgg(LCARS_ASCII_STARFLEET,'word');board.classList.add('terminal-egg');
    const stages=[
      [800,()=>this._writeEgg(LCARS_ASCII_COMMAND,'word')],
      [700,()=>this._writeEgg(LCARS_STARFLEET_EMBLEM,'emblem')],
      [800,()=>this.shadowRoot.querySelector('.terminal-egg-star')?.classList.add('is-visible')],
    ];
    const next=()=>{
      const [delay,draw]=stages.shift();
      this._eggStageTimer=setTimeout(()=>{
        this._eggStageTimer=null;
        if(!this.isConnected||!board.classList.contains('terminal-egg'))return;
        draw();if(stages.length)next();
      },delay);
    };
    next();
    this._eggEndTimer=setTimeout(()=>{this._eggEndTimer=null;if(!this.isConnected||board!==this.shadowRoot.querySelector('.portrait'))return;board.classList.remove('terminal-egg');this._setTerminalPage(this._terminalPage,!this._motionQuery?.matches);},4800);
  }
  _updateAlert(co2){
    const board=this.shadowRoot.querySelector('.portrait');if(!board)return;
    const states=this._hass?.states||{},monitor=states['sensor.example_butler_monitoring_status'];
    const ready=monitor?.state==='live';
    const items=Object.entries(states).filter(([id,s])=>id.startsWith('sensor.example_butler_')&&s?.attributes?.monitor_type);
    const problems=ready?items.filter(([,s])=>s.state==='problem').map(([id,{attributes}])=>({
      id,attributes,
      count:Number.isInteger(attributes.active_count)&&attributes.active_count>0?attributes.active_count:1,
      serious:typeof attributes.serious==='boolean'?attributes.serious:['sensor.example_butler_air_node','sensor.example_butler_heating_watchdog'].includes(id)
    })):[];
    const airQuality=co2!==null&&co2>=1000;
    const unknown=!ready||!items.length||items.some(([,s])=>['unknown','unavailable'].includes(s.state));
    const level=problems.some(problem=>problem.serious)?'red':problems.length||airQuality?'yellow':unknown?'unknown':'normal';
    const signature=JSON.stringify([level,...problems.map(({id,count})=>[id,count]).sort((a,b)=>a[0].localeCompare(b[0])),airQuality]);
    const newSignature=board.dataset.alertSignature!==signature;
    if(newSignature){board.dataset.alertMuted='false';board.dataset.alertSignature=signature;}
    const {first,second,overflow}=lcarsAlertRows(problems,airQuality);
    const changed=board.dataset.alert!==level;board.dataset.alert=level;
    if(newSignature&&level!=='normal'){clearTimeout(this._eggStageTimer);clearTimeout(this._eggEndTimer);this._eggStageTimer=this._eggEndTimer=null;board.classList.remove('terminal-egg');}
    if(changed&&level==='normal'&&board.classList.contains('terminal-online'))this._setTerminalPage(this._terminalPage,this.dataset.paused!=='true'&&!this._motionQuery?.matches);
    this._text('alert-title',level==='unknown'?'STATUS UNKNOWN':level.toUpperCase()+' ALERT');
    this._text('alert-reason',first||(ready?'MONITOR UNVERIFIED':'BUTLER UNAVAILABLE'));
    this._text('alert-detail',second);
    this._text('alert-overflow',overflow);
    this.shadowRoot.getElementById('alert-secondary').toggleAttribute('hidden',!second);
    const output=board.querySelector('.terminal-alert');if(output&&newSignature&&level!=='normal'){output.classList.remove('terminal-alert-writing');void output.offsetWidth;output.classList.add('terminal-alert-writing');}
    this._text('alert-ack',level.toUpperCase()+' ALERT / ACK');
  }
  _update(){
    if(!this._hass)return;
    const temperature=this._number("sensor.average_home_temp");
    const humidity=this._number("sensor.humidity");
    const co2=this._number("sensor.air_node_co2");
    this._updateAlert(co2);
    const outside=this._number("weather.forecast_home","temperature");
    for(const [id,value,precision]of [["temperature",temperature,1],["humidity",humidity,0],["co2",co2,0],["outside",outside,1]]){
      this._text(id,value===null?"—":value.toFixed(precision));
      const bar=this.shadowRoot.getElementById(id+"-bar");
      const limits={temperature:[16,30],humidity:[0,100],co2:[400,2000],outside:[-15,35]};
      const [min,max]=limits[id];
      if(bar)bar.style.setProperty("--level",value===null?"0%":Math.min(100,Math.max(0,(value-min)/(max-min)*100))+"%");
    }
    this._text("off-temperature",temperature===null?"—":temperature.toFixed(1));
    this._text("off-humidity",humidity===null?"—":humidity.toFixed(1));
    const room=this._number("climate.versatile_thermostat","current_temperature");
    const target=this._number("climate.versatile_thermostat","temperature");
    const min=this._number("climate.versatile_thermostat","min_temp");
    const max=this._number("climate.versatile_thermostat","max_temp");
    const thermostat=this._state("climate.versatile_thermostat");
    this._text("climate-room",room===null?"—":room.toFixed(1));
    this._text("climate-target",target===null?"—":target.toFixed(1));
    this._text("climate-activity",thermostat&&!["unknown","unavailable"].includes(thermostat.state)?String(thermostat.attributes?.hvac_action||thermostat.state).replace(/_/g," ").toUpperCase():"UNAVAILABLE");
    const validRange=min!==null&&max!==null&&max>min;
    for(const [id,value]of [["climate-current-marker",room],["climate-target-marker",target]]){
      const marker=this.shadowRoot.getElementById(id);
      if(marker){marker.hidden=!validRange||value===null;marker.style.left=validRange&&value!==null?Math.min(100,Math.max(0,(value-min)/(max-min)*100))+"%":"0%";}
    }
    for(const [id,value]of [["climate-min",min],["climate-mid",validRange?(min+max)/2:null],["climate-max",max]])this._text(id,value===null?"—":Number.isInteger(value)?String(value):value.toFixed(1));
        const heatingState=this._state("climate.thermostat")?.state;
    const heating=heatingState==="heat";
    const thermal=this.shadowRoot.querySelector('[data-slot="thermal"]');
    const off=this.shadowRoot.getElementById("thermal-off");
    if(thermal)thermal.hidden=!heating;
    const live=this.shadowRoot.getElementById("thermal-live");if(live)live.hidden=!heating;
    if(off)off.hidden=heating;
    const untilRaw=this._state("input_datetime.thermostat_manual_override_until")?.attributes?.timestamp;
    const until=untilRaw===null||untilRaw===undefined?NaN:Number(untilRaw),preset=this._state("climate.versatile_thermostat")?.attributes?.preset_mode;
    const windowOpen=this._state("binary_sensor.example_window")?.state==="on";
    const mode=windowOpen?"WINDOW OPEN":Number.isFinite(until)&&until*1000>Date.now()?"MANUAL OVERRIDE":typeof preset==="string"&&preset&&preset!=="none"?preset.toUpperCase():heatingState==="off"?"HEATING OFF":"MODE UNKNOWN";
    this._text("thermal-mode","THERMAL CONTROL");
    this._text("window",windowOpen?mode:heatingState==="unknown"||heatingState==="unavailable"||!heatingState?"HEATING UNAVAILABLE":mode);
    for(const id of ["temperature","humidity"]){
      const meter=this.shadowRoot.getElementById(id+"-bar");
      const copy=this.shadowRoot.getElementById("off-"+id+"-bar");
      if(meter&&copy)copy.style.setProperty("--level",meter.style.getPropertyValue("--level"));
    }
    const co2Box=this.shadowRoot.getElementById("co2-box");
    if(co2Box)co2Box.dataset.warning=co2!==null&&co2>=1000?"true":"false";
    const weather=this._state("weather.forecast_home")?.state;
    this._text("weather",weather&& !["unknown","unavailable"].includes(weather)?weather.replace(/-/g," ").replace("partlycloudy","PARTLY CLOUDY").toUpperCase():"NO WEATHER DATA");
    const zone=this._hass.config?.time_zone||"UTC";
    const now=new Date();
    this._text("clock",new Intl.DateTimeFormat("en-GB",{timeZone:zone,hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(now));
    this._text("date",new Intl.DateTimeFormat("en-GB",{timeZone:zone,day:"2-digit",month:"short",year:"numeric"}).format(now).toUpperCase());
    for(const [id,entity]of [["sunrise","sensor.sun_next_rising"],["sunset","sensor.sun_next_setting"]]){
      const raw=this._state(entity)?.state;const date=new Date(raw||"");
      this._text(id,Number.isFinite(date.getTime())?new Intl.DateTimeFormat("en-GB",{timeZone:zone,hour:"2-digit",minute:"2-digit",hour12:false}).format(date):"—");
    }
    const windowState=this._state("binary_sensor.example_window")?.state;
    const win=this.shadowRoot.getElementById("window"); if(win){win.dataset.alert=windowState==="on"?"true":"false";win.dataset.entity=windowOpen?"binary_sensor.example_window":"climate.versatile_thermostat";win.setAttribute("aria-label",windowOpen?"Window state details":"Thermostat mode details");}
    const media=this._state("media_player.example_media");
    this._text("media-status",media?.state?.replace(/_/g," ").toUpperCase()||"UNAVAILABLE");
    const thermalPanel=this.shadowRoot.querySelector(".thermal");
    if(thermalPanel)thermalPanel.dataset.heating=heating&&thermostat?.state==="heat"&&thermostat.attributes?.hvac_action==="heating"?"true":"false";
    const comms=this.shadowRoot.querySelector(".comms");
    if(comms)comms.dataset.playing=media?.state==="playing"?"true":"false";
    const links=["light.example_light_1","light.example_light_2","light.example_light_3","light.led","switch.example_switch",
      "switch.example_adaptive_lighting","switch.example_adaptive_brightness",
      "switch.example_adaptive_color","switch.example_adaptive_sleep",
      "climate.thermostat","climate.versatile_thermostat","media_player.example_media",
      "sensor.average_home_temp","sensor.humidity","sensor.air_node_co2","weather.forecast_home"];
    const offline=links.filter(id=>!this._state(id)||this._state(id).state==="unavailable").length;
    const pending=links.filter(id=>this._state(id)?.state==="unknown").length;
    this._text("system-status",offline?offline+" LINK"+(offline===1?"":"S")+" OFFLINE":pending?pending+" PENDING":"NOMINAL");
    const status=this.shadowRoot.querySelector(".system-status");
    if(status)status.dataset.degraded=offline||pending?"true":"false";
    this._updateTerminal();
    this._fitTargetAccent();
  }
  _moreInfo(id){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:id},bubbles:true,composed:true}));}
  async _build(){
    this._clearBoot();
    const generation=++this._generation;this._cards=[];
    this.shadowRoot.innerHTML=`
    <style>
    :host {display:block;position:relative;width:100%;overflow:hidden;background:#000;
      color:#fcc19f;font-family:Antonio,"Arial Narrow",sans-serif;
      --ha-font-family-body:Antonio,"Arial Narrow",sans-serif;--ha-font-family-heading:Antonio,"Arial Narrow",sans-serif;
      --ha-card-header-font-family:Antonio,"Arial Narrow",sans-serif;
      --mdc-typography-font-family:Antonio,"Arial Narrow",sans-serif;
      --mdc-typography-body1-font-family:Antonio,"Arial Narrow",sans-serif;
      --mdc-typography-body2-font-family:Antonio,"Arial Narrow",sans-serif;
      --primary-text-color:#fcc19f;--secondary-text-color:#d29b7f;--ha-color-text-primary:#fcc19f;
      --ha-card-header-color:#fcc19f;--ha-card-background:#000;--card-background-color:#000;
      --ha-card-border-width:0px;--ha-card-border-radius:0px;--ha-card-box-shadow:none;
      --vertical-stack-card-gap:8px;--grid-card-gap:8px;--ha-card-header-font-size:20px;
    }
    * {box-sizing:border-box}

    .portrait{position:absolute;top:0;transform-origin:top left;width:800px;height:1200px;background:#000;isolation:isolate;container-type:inline-size;
      --layout-y:1px;--frame-gap:8px;--rail-edge:90px;--content-left:calc(var(--rail-edge) + 16px);--edge:12px;
      --inner-curve:20px;--outer-curve:58px;--footer-curve:46px;--seam-overlap:2px;
      --header-bus:calc(232 * var(--layout-y));--body-bus:calc(var(--header-bus) + 20px);
      --split:calc(442 * var(--layout-y));--systems-bus:calc(728 * var(--layout-y));--comms-bus:calc(var(--systems-bus) + 16px);
      --aux-bus:calc(968 * var(--layout-y));--commands-bus:calc(var(--aux-bus) + 16px);
      --commands-end:calc(1104 * var(--layout-y) + var(--command-extra,0px));--footer-bus:calc(var(--commands-end) + 16px);
      --footer-top-join:calc(var(--footer-bus) + 8px);
      --footer-bottom-join:calc(1200 * var(--layout-y) + var(--command-extra,0px) - 20px);
      --footer-curve-y:min(var(--footer-curve),calc(var(--footer-bottom-join) - var(--footer-top-join) - var(--inner-curve) - 2px));
      --footer-center:calc(1154 * var(--layout-y) + var(--command-extra,0px));
      --systems-top:calc(276 * var(--layout-y));--aux-top:calc(var(--comms-bus) + 20px);
      --target-top:calc(166 * var(--layout-y));--media-height:calc(var(--aux-bus) - var(--aux-top) - 46px);
      --power-height:calc((var(--systems-bus) - var(--systems-top) - 272px) / 5)}
    .frame-map,.frame-section{position:absolute;inset:0;pointer-events:none}
    .frame-map{z-index:-1}
    .frame-piece{position:absolute;pointer-events:auto}
    .frame-piece,.frame-piece::before{background:var(--part-color)}
    .frame-piece::before{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;--part-color:currentColor;opacity:0}
    .frame-rail{left:var(--edge);width:calc(var(--rail-edge) - var(--edge));top:var(--from);height:calc(var(--to) - var(--from))}
    .frame-rail.round-top{border-top-left-radius:var(--outer-curve)}
    .frame-rail.round-bottom{border-bottom-left-radius:var(--outer-curve)}
    /* Overpaint the rail and adjoining bar across subpixel boundaries. */
    .frame-elbow{--curve:var(--inner-curve);--curve-y:var(--curve);left:calc(var(--rail-edge) - var(--seam-overlap));width:calc(var(--curve) + var(--seam-overlap));height:calc(var(--curve-y) + var(--seam-overlap))}
    .frame-elbow.footer-bottom-curve{--curve:var(--footer-curve);--curve-y:var(--footer-curve-y)}
    .frame-elbow[data-curve="up"]{--curve-center:top right;top:calc(var(--join) - var(--curve-y))}
    .frame-elbow[data-curve="down"]{--curve-center:bottom right;top:calc(var(--join) - var(--seam-overlap))}
    .frame-elbow,.frame-elbow::before{background:radial-gradient(circle at var(--curve-center),transparent calc(var(--curve) - .35px),var(--part-color) calc(var(--curve) + .35px))}
    .footer-bottom-curve,.footer-bottom-curve::before{background:radial-gradient(ellipse var(--curve) var(--curve-y) at var(--curve-center),transparent calc(100% - .35px),var(--part-color) calc(100% + .35px))}
    .frame-bar{position:absolute;left:var(--rail-edge);right:var(--edge);top:var(--from);height:var(--bar-height);display:grid;grid-template-columns:var(--segments);gap:var(--frame-gap)}
    .frame-bar>.frame-piece{position:relative}
    .frame-bar>.frame-piece:first-child{width:calc(100% + var(--seam-overlap));left:calc(-1 * var(--seam-overlap))}
    .rail{position:absolute;inset:0;pointer-events:none}
    .rail span{position:absolute;left:20px;width:62px;text-align:right;font-size:17px;color:#000;line-height:1;padding-right:2px}
    .rail span:nth-child(1){top:63px}.rail span:nth-child(2){top:calc(var(--header-bus) - 33px)}
    .rail span:nth-child(3){top:calc(var(--systems-bus) - 28px)}.rail span:nth-child(4){top:calc(var(--aux-bus) - 28px)}
    .rail span:nth-child(5){top:calc(var(--commands-end) - 28px)}.rail span:nth-child(6){top:var(--footer-center);transform:translateY(-50%)}
    .masthead{position:absolute;left:calc(var(--content-left) + 4px);right:var(--edge);top:16px;height:96px;
      display:grid;grid-template-columns:minmax(0,1fr) max-content 112px;
      grid-template-rows:20px auto 18px;column-gap:24px;row-gap:3px;align-content:start;align-items:baseline}
    .system-terminal{grid-column:1;grid-row:1 / 4;align-self:stretch;min-width:0;margin-inline-start:-4px;overflow:hidden;padding-block-start:1px;
      display:grid;grid-template-rows:repeat(5,15px) minmax(0,1fr);row-gap:0;color:#baa4e5;pointer-events:none}
    .terminal-heading{grid-row:1;display:flex;align-items:baseline;align-self:center;gap:6px;min-width:0;color:#8899ff;font-size:10px;font-weight:700;letter-spacing:1.2px;line-height:11px;white-space:nowrap}
    .terminal-mark{width:7px;height:11px;flex:0 0 7px;background:#ea9c72}
    .terminal-heading #terminal-title{overflow:hidden;text-overflow:clip}
    .terminal-revision{margin-left:auto;color:#73688c;font-size:8px;letter-spacing:.8px}
    .terminal-boot-title{display:none;overflow:hidden;text-overflow:clip}
    .terminal-booting #terminal-title{display:none}
    .terminal-booting .terminal-boot-title{display:block}
    .terminal-boot-ref{display:none}
    .terminal-boot-ref.complete{color:#eb943a;font-weight:700;letter-spacing:1px;animation:lcars-confirm 650ms ease-out both}
    .terminal-booting .terminal-ref{display:none}
    .terminal-booting .terminal-boot-ref{display:block}
    .terminal-rows{grid-row:2 / 6;display:grid;grid-template-rows:repeat(4,minmax(0,1fr));row-gap:0;min-height:0}
    .terminal-heading,.terminal-rows,.terminal-footer{grid-column:1}
    .terminal-egg-art{grid-row:1 / -1;grid-column:1;place-self:center;width:100%;margin:0;color:#8899ff;text-align:center;white-space:pre;font:700 9px/10px ui-monospace,"SFMono-Regular",Consolas,monospace;visibility:hidden}
    .terminal-egg .system-terminal> :not(.terminal-egg-art){visibility:hidden}
    .terminal-egg .terminal-egg-art{visibility:visible}
    .terminal-egg-art>span{display:inline-block;text-align:left}
    .terminal-egg-art[data-egg-style=word]>span{animation:lcars-terminal-reveal 540ms steps(var(--egg-columns),end) backwards}
    .terminal-egg-art[data-egg-style=emblem]>span{animation:lcars-egg-row 120ms ease-out backwards}
    .terminal-egg-star{visibility:hidden;color:#eb943a}
    .terminal-egg .terminal-egg-star.is-visible{visibility:visible;animation:lcars-egg-star 350ms ease-out}
    @keyframes lcars-egg-row{from{opacity:0}to{opacity:1}}
    @keyframes lcars-egg-star{0%{opacity:.45}40%{opacity:1;text-shadow:0 0 .65em currentColor}100%{opacity:1;text-shadow:none}}
    .terminal-alert{grid-row:1 / -1;grid-column:1;z-index:2;place-self:stretch;background:#000;display:none;align-items:center;justify-content:center;flex-direction:column;gap:4px;text-align:center;pointer-events:none;color:#e9ad43}
    .terminal-alert strong,.terminal-alert span{max-width:100%;overflow:hidden;white-space:nowrap}
    .terminal-alert strong{font-size:13px;letter-spacing:1px;line-height:15px}.terminal-alert span{font-size:10px;line-height:11px}.terminal-alert i{width:42px;height:4px;background:currentColor}
    .terminal-alert #alert-secondary{display:flex;justify-content:center;gap:4px}
    #alert-detail{min-width:0;text-overflow:ellipsis}#alert-overflow{flex:none}#alert-overflow:empty{display:none}
    .terminal-alert-writing> :is(strong,span){animation:lcars-terminal-reveal 360ms steps(9,end) both}.terminal-alert-writing #alert-reason{animation-delay:120ms}.terminal-alert-writing #alert-secondary{animation-delay:240ms}
    .terminal-online:is([data-alert="yellow"],[data-alert="red"],[data-alert="unknown"]):not([data-alert-muted="true"]) .terminal-alert{display:flex}
    [data-alert="red"] .terminal-alert{color:#d94f4f}[data-alert="unknown"] .terminal-alert{color:#baa4e5}
    .terminal-alert-ack{display:none}.terminal-online[data-alert-muted="true"] .terminal-alert-ack{display:inline;color:#e9ad43}.terminal-online[data-alert-muted="true"] .terminal-ref{display:none}.terminal-online[data-alert="red"][data-alert-muted="true"] .terminal-alert-ack{color:#d94f4f}
    .terminal-row{display:grid;grid-template-columns:20px 6px minmax(0,1fr) max-content;column-gap:4px;align-items:baseline;align-content:center;min-width:0;
      font-size:9px;font-weight:600;letter-spacing:.45px;line-height:12px;white-space:nowrap}
    .terminal-code{color:#8899ff;font-family:ui-monospace,"SFMono-Regular",Consolas,monospace;font-size:9px;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:0}
    .terminal-indicator{width:6px;height:9px;align-self:center;background:#b4c0ff;opacity:0}
    .terminal-label{min-width:0;overflow:hidden;color:#baa4e5;text-overflow:clip}
    .terminal-value{max-width:68px;overflow:hidden;color:#fcc19f;text-overflow:clip;text-align:right;font-size:9px;font-variant-numeric:tabular-nums}
    .terminal-row[data-available="false"] .terminal-value{color:#9a8b7f}
    .terminal-footer{grid-row:6;display:flex;justify-content:flex-start;align-items:center;min-width:0;color:#736f79;font-size:8px;letter-spacing:.7px;line-height:11px}
    .terminal-ref{overflow:hidden;text-align:left;white-space:nowrap}
    .eyebrow{grid-column:2;grid-row:1;justify-self:start;display:flex;align-items:center;gap:5px;font-size:13px;letter-spacing:1.2px;color:#8899ff;white-space:nowrap;line-height:20px}
    .starfleet-mark{width:8px;height:11px;flex:none;fill:currentColor}
    h1{grid-column:2;grid-row:2;align-self:baseline;font-size:49px;line-height:1.04;font-weight:700;margin:0;color:#eb943a;letter-spacing:-1px}
    .access-button{border:0;padding:0;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;cursor:pointer}
    .access-button:focus-visible{outline:2px solid #fcc19f;outline-offset:3px}
    .time{grid-column:3;grid-row:2;align-self:baseline;justify-self:end;text-align:right;font-size:32px;line-height:1.1;color:#fcc19f;font-variant-numeric:tabular-nums}
    .date{grid-column:3;grid-row:3;justify-self:end;font-size:13px;line-height:18px;letter-spacing:0.6px;color:#baa4e5;white-space:nowrap}
    .telemetry{position:absolute;left:var(--content-left);right:var(--edge);top:calc(128 * var(--layout-y));height:calc(96 * var(--layout-y));display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
    .readout{border:0;padding:0;cursor:pointer;min-width:0;background:#000}
    .readout:nth-child(2){border-color:#8899ff}.readout:nth-child(3){border-color:#ea9c72}.readout:nth-child(4){border-color:#baa4e5}
    .readout label{font-size:14px;line-height:20px;letter-spacing:1px;display:block;color:#d29b7f;text-align:left}
    .number{font-size:42px;line-height:1.16;white-space:nowrap;letter-spacing:-1px;display:flex;align-items:baseline;justify-content:flex-start;gap:4px}
    .number small{font-size:17px;margin:0;letter-spacing:0;min-width:20px;text-align:left}
    .meter{height:5px;margin-top:5px;background:#25202b;position:relative}
    .meter::before{content:"";position:absolute;inset:0 auto 0 0;width:var(--level,0%);background:currentColor}
    #co2-box[data-warning="true"]{color:#cf4f4f;border-color:#cf4f4f}
    #co2-box[data-warning="true"] .number{animation:lcars-heat 4s ease-in-out infinite}
    .systems{position:absolute;left:var(--content-left);right:var(--edge);top:var(--systems-top);height:calc(var(--systems-bus) - var(--systems-top));display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;min-height:0}

    .panel{border:0;border-radius:0;padding:0;overflow:hidden;min-width:0;position:relative}
    h2{height:30px;border-top:4px solid var(--accent,#fcc19f);padding-top:2px;
      color:var(--accent,#fcc19f);font-size:22px;font-weight:700;text-transform:uppercase;
      line-height:24px;margin:0 0 8px;display:flex;justify-content:space-between;align-items:baseline;gap:8px}
    h2 small{font-size:12px;line-height:24px;letter-spacing:1px;white-space:nowrap}
    .thermal{--accent:#fcc19f;display:flex;flex-direction:column;padding-bottom:8px}
    .thermal .native{width:100%;height:104px;flex-shrink:0;align-self:center;overflow:hidden}
    .thermal-live{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;padding:8px 8px 10px;cursor:pointer}
    .thermal-live label{font-size:15px;letter-spacing:1px;color:#d29b7f}
    .climate-primary{display:flex;align-items:baseline;gap:6px;line-height:1;margin:4px 0 8px}
    .climate-primary strong{font-size:72px;font-weight:400;letter-spacing:-2px}
    .climate-primary span{font-size:28px}
    .climate-target{display:flex;align-items:baseline;justify-content:space-between;border-left:8px solid transparent;padding:4px 0 4px 12px;margin-bottom:8px}
    .climate-target::before{content:"";position:absolute;left:8px;top:var(--target-top,162px);width:8px;height:var(--target-height,48px);background:#eb943a;pointer-events:none}
    .climate-target strong{font-size:32px;font-weight:400;color:#eb943a}
    .climate-target strong small{font-size:16px;margin-left:4px}
    .climate-activity{font-size:13px;line-height:18px;color:#baa4e5;letter-spacing:1px;margin-bottom:8px}
    .climate-scale{height:16px;position:relative;background:repeating-linear-gradient(90deg,#baa4e5 0 calc((100% - 64px) / 17),#000 calc((100% - 64px) / 17) calc((100% + 4px) / 17))}
    .climate-scale i{position:absolute;width:0;height:0;transform:translateX(-50%);background:transparent;transition:left 420ms ease-in-out}
    #temperature-bar::before,#outside-bar::before,#off-temperature-bar::before{transition:width 420ms ease-in-out}
    .climate-scale i:first-child{top:-9px;border-left:5px solid transparent;border-right:5px solid transparent;border-top:7px solid #fcc19f}
    .climate-scale i:last-child{top:18px;border-left:5px solid transparent;border-right:5px solid transparent;border-bottom:7px solid #eb943a}
    .scale-ticks{display:flex;justify-content:space-between;font-size:13px;color:#d29b7f;margin-top:10px}
    [hidden]{display:none!important}
    .thermal-off{flex:1;display:grid;grid-template-rows:1fr 1fr;gap:16px;padding:8px 0 16px}
    .off-reading{display:flex;flex-direction:column;justify-content:center;min-height:0;cursor:pointer}
    .off-reading label{font-size:17px;letter-spacing:1px;color:#d29b7f}
    .off-reading .number{font-size:76px;justify-content:flex-start;line-height:1.15}
    .off-reading .number small{font-size:28px}
    .off-reading .meter{height:12px;margin-top:8px;background:#282333}
    .off-reading .meter::before{background:repeating-linear-gradient(90deg,currentColor 0 16px,transparent 16px 24px)}
    .off-reading:last-child{color:#8899ff}
    .thermal-foot{height:24px;flex-shrink:0;margin-top:8px;border-top:2px solid transparent;padding-top:5px;font-size:13px;line-height:16px;display:flex;align-items:baseline;justify-content:space-between;color:#fcc19f}
    #window[data-alert="true"]{color:#ff5544}
    .switchboard{display:grid;grid-template-rows:minmax(0,1fr) 182px;align-content:space-between;gap:12px;min-height:0}
    .power{--accent:#ea9c72;padding-bottom:8px}.adaptive{--accent:#8899ff;padding-bottom:8px}
    .native{min-width:0;min-height:0}.native>*{display:block;width:100%;min-width:0}
    .aux{position:absolute;left:var(--content-left);right:var(--edge);top:var(--aux-top);height:calc(var(--aux-bus) - var(--aux-top));display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;min-height:0}
    .comms{--accent:#8899ff}.astro{--accent:#baa4e5}
    .comms .native{height:var(--media-height,164px);overflow:hidden;border-radius:20px}
    .astro .native{height:var(--media-height,164px);display:block;transform:translateY(calc((var(--media-height,164px) - 164px) / 2 + 8px));padding-top:0;--ha-font-size-s:16px;--ha-font-size-m:19px;--ha-font-size-l:24px}
    .weather{font-size:12px;letter-spacing:1px;color:#baa4e5;text-align:right;margin-top:2px}
    .commands,.footer{position:absolute;left:var(--content-left);right:var(--edge)}
    .commands{top:calc(var(--commands-bus) + 20px);height:calc(var(--commands-end) - var(--commands-bus) - 20px);--accent:#baa4e5;padding:0}
    .adaptive h2{justify-content:space-between;position:relative}
    .adaptive h2 small{position:absolute;right:0;font-size:12px}
    .commands h2{font-size:22px;border:0;height:30px;padding:0;margin-bottom:12px;justify-content:flex-start;align-items:center}
    .commands h2 small{display:none}
    .command-grid,.footer{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
    .command-grid{background:#000;height:var(--command-height,48px)}
    .command-grid .native{height:var(--command-height,48px);overflow:hidden}
    [data-browser-commands] .command-grid .native{container-type:inline-size}
    [data-browser-commands] .command-grid{
      --command-flow:flex;--command-wrap:wrap;--command-gaps:calc(2 * var(--screen-px)) calc(8 * var(--screen-px));
      --command-padding:0 clamp(10px,calc(6 * var(--screen-px)),24px);--command-offset:none;
      --command-align:center;--command-text-margin:auto;--command-name-text-align:center;
      --command-state-size:clamp(28px,min(calc(18 * var(--screen-px)),22cqi),36px);--command-state-line:1.04;
      --command-name-size:clamp(13px,min(calc(11 * var(--screen-px)),10cqi),22px);--command-name-line:1.15;
      --command-name-space:nowrap;--command-text-overflow:hidden;--command-ellipsis:ellipsis;--command-text-width:100%;
    }
    .footer{top:var(--footer-center);height:32px;transform:translateY(-50%);padding:0;color:#d29b7f;font-size:14px;line-height:28px}
    .footer div{display:flex;justify-content:space-between;align-items:center;gap:10px;min-width:0;padding-inline:24px;white-space:nowrap}
    .footer div>span{transform:translateY(-3px)}
    .footer strong{font-weight:400;color:#fcc19f;font-size:22px}
    .footer div:not(.weather-cell) strong{text-align:right;font-variant-numeric:tabular-nums}
    .footer .weather-cell{overflow:hidden}
    .footer .weather-cell strong{overflow:hidden;text-overflow:ellipsis;text-align:right}
    @container (max-width:760px){
      .masthead{grid-template-columns:minmax(0,1fr) max-content 96px;column-gap:14px}
      h1{font-size:44px}.time{font-size:28px}.date{font-size:12px}
      .footer div{padding-inline:12px}
    }
    [data-entity]{cursor:pointer}[data-entity]:focus-visible{outline:2px solid #fcc19f;outline-offset:3px;border-radius:4px}
    .error{color:#ff5544;white-space:normal;font-size:16px}

    /* Opacity-only ambient motion. Telemetry values and layout do not animate. */
    ${LCARS_BUS_KEYFRAMES}
    @keyframes lcars-heat{0%,100%{opacity:1}50%{opacity:0.42}}
    @keyframes lcars-link{0%,70%,100%{opacity:0.2}25%,45%{opacity:1}}
    /* Restored v1 system-wide reveal, with a black pre-roll and separate live terminal. */
    .portrait:not(.online):not(.booting)>:is(.frame-map,.rail,.masthead,.telemetry,.systems,.aux,.commands,.footer){visibility:hidden;opacity:0}
    :host([data-paused="true"]) .portrait{visibility:hidden;opacity:0}
    @keyframes lcars-boot-horizontal{from{opacity:0;clip-path:inset(0 100% 0 0)}10%{opacity:1}to{opacity:1;clip-path:inset(0)}}
    @keyframes lcars-boot-vertical{from{opacity:0;clip-path:inset(0 0 100% 0)}10%{opacity:1}to{opacity:1;clip-path:inset(0)}}
    @keyframes lcars-boot-on{0%{opacity:0}10%,100%{opacity:1}}
    @keyframes lcars-terminal-reveal{from{opacity:0;clip-path:inset(0 100% 0 0)}12%{opacity:1}to{opacity:1;clip-path:inset(0)}}
    @keyframes lcars-data-pulse{0%,100%{opacity:0}38%{opacity:1}65%{opacity:.8}}
    @keyframes lcars-confirm{0%{filter:brightness(.85)}35%{filter:brightness(1.3)}100%{filter:brightness(1)}}
    @keyframes lcars-section-fade{from{opacity:0}to{opacity:1}}
    @keyframes lcars-display-wake{from{filter:brightness(0)}to{filter:brightness(1)}}
    .portrait.booting{animation:lcars-display-wake 1250ms cubic-bezier(.33,0,.2,1) both}
    @keyframes lcars-frame-wake{0%{opacity:0;filter:brightness(.85)}55%{opacity:1;filter:brightness(1.14)}100%{opacity:1;filter:brightness(1)}}
    .booting .frame-section{animation:lcars-frame-wake 480ms var(--boot-delay) cubic-bezier(.22,1,.36,1) both}
    .booting .rail span{animation:lcars-section-fade 220ms calc(120ms + var(--boot-index)*75ms) ease-out both}
    .booting .masthead{animation:lcars-section-fade 280ms 150ms ease-out both}
    .booting .telemetry{animation:lcars-section-fade 280ms 220ms ease-out both}
    .booting .systems{animation:lcars-section-fade 280ms 380ms ease-out both}
    .booting .aux{animation:lcars-section-fade 280ms 470ms ease-out both}
    .booting .commands{animation:lcars-section-fade 280ms 640ms ease-out both}
    .booting .footer{animation:lcars-section-fade 280ms 740ms ease-out both}
    .booting .masthead :is(.eyebrow,h1,.time,.date,.system-terminal){animation:lcars-section-fade 220ms ease-out both}
    .booting .masthead h1{animation-delay:80ms}
    .booting .masthead .time{animation-delay:160ms}
    .booting .masthead .date{animation-delay:220ms}
    .booting .telemetry>.readout{animation:lcars-section-fade 220ms calc(var(--boot-index)*100ms) ease-out both}
    @keyframes lcars-telemetry-settle{0%{opacity:0;filter:brightness(.8)}60%{opacity:1;filter:brightness(1.18)}100%{opacity:1;filter:brightness(1)}}
    .booting .readout .number{animation:lcars-telemetry-settle 420ms calc(260ms + var(--boot-index)*100ms) ease-out both}
    .booting .systems>.thermal,.booting .switchboard>.power,.booting .switchboard>.adaptive,.booting .aux>.comms,.booting .aux>.astro,.booting .footer>div{animation:lcars-section-fade 220ms ease-out both}
    .booting .switchboard>.power,.booting .aux>.astro{animation-delay:100ms}
    .booting .switchboard>.adaptive{animation-delay:200ms}
    .booting .footer>div{animation-delay:calc(var(--boot-index)*90ms)}
    .terminal-booting .terminal-row .terminal-label{animation:lcars-terminal-reveal 360ms var(--log-delay) steps(9,end) both}
    .terminal-booting .terminal-row .terminal-indicator{animation:lcars-data-pulse 600ms var(--log-delay) ease-in-out both}
    .terminal-shifting .terminal-row{--terminal-row-delay:calc(var(--terminal-index)*${LCARS_TERMINAL_ROW_STEP}ms);animation:lcars-section-fade 160ms var(--terminal-row-delay) step-start both}
    .terminal-shifting .terminal-label{animation:lcars-terminal-reveal 160ms var(--terminal-row-delay) steps(8,end) both}
    .terminal-shifting .terminal-row[data-available="true"] .terminal-indicator{animation:lcars-data-pulse ${LCARS_TERMINAL_INDICATOR_DURATION}ms var(--terminal-row-delay) ease-in-out both}
    .terminal-row.data-pulse .terminal-indicator,.terminal-booting .terminal-row.data-pulse .terminal-indicator{animation:lcars-data-pulse 600ms ease-in-out 1}
    .terminal-row.data-pulse .terminal-value{animation:lcars-value-settle 600ms ease-out 1}
    @keyframes lcars-value-settle{0%,100%{opacity:1}35%{opacity:.75}65%{opacity:.9}}
    @keyframes lcars-boot-accent{0%,100%{filter:brightness(1)}40%{filter:brightness(1.2)}}
    .booting .thermal[data-heating="true"] .climate-target::before,.booting .link-activity i{animation:none}
    .online.bus-ready .frame-section{animation:var(--bus-animation) 48s ease-in-out infinite}
    .online:is(.terminal-online[data-alert="yellow"],[data-alert="red"]):not([data-alert-muted="true"]) .frame-section{animation:none}
    .online:is(.terminal-online[data-alert="yellow"],[data-alert="red"]):not([data-alert-muted="true"]) .frame-piece::before{opacity:1}
    .online.terminal-online[data-alert="yellow"]:not([data-alert-muted="true"]) .frame-piece::before{transition:opacity 750ms ease-in-out}
    .online.terminal-online[data-alert="yellow"]:not([data-alert-muted="true"]) .frame-map{color:#e9ad43}
    .online[data-alert="red"]:not([data-alert-muted="true"]) .frame-map{color:#d94f4f}
    .online:is(.terminal-online[data-alert="yellow"],[data-alert="red"]):not([data-alert-muted="true"]) .frame-map{animation:lcars-alert-pulse 4s ease-in-out infinite}
    @keyframes lcars-alert-pulse{0%,100%{opacity:1}50%{opacity:.65}}
    .thermal[data-heating="true"] .climate-target::before{animation:lcars-heat 4s ease-in-out infinite}
    .comms small{display:flex;align-items:center;gap:6px}
    .link-activity{display:inline-flex;gap:2px;visibility:hidden}
    .link-activity i{display:block;width:4px;height:7px;background:#8899ff;opacity:0.2}
    .comms[data-playing="true"] .link-activity{visibility:visible}
    .comms[data-playing="true"] .link-activity i{animation:lcars-link 1800ms ease-in-out infinite}
    .link-activity i:nth-child(2){animation-delay:200ms!important}.link-activity i:nth-child(3){animation-delay:400ms!important}
    .system-status{display:flex;justify-content:space-between;align-items:baseline;gap:8px;
      height:24px;margin-top:8px;border-top:2px solid transparent;padding-top:5px;font-size:13px;line-height:16px;
      color:#baa4e5;white-space:nowrap;letter-spacing:0.5px}
    .system-status strong{font-size:13px;font-weight:400;color:#fcc19f}
    .system-status[data-degraded="true"] strong{color:#eb943a}
    :host([data-paused="true"]) *,:host([data-paused="true"]) *::before{animation-play-state:paused!important}
    @media(prefers-reduced-motion:reduce){
      *,*::before{animation:none!important;transition:none!important}
      .link-activity i{opacity:0.7}
    }
    </style>
    <main class="portrait" aria-label="LCARS portrait home control">
      <div class="frame-map" aria-hidden="true">
        ${LCARS_FRAME_SECTIONS.map((section,index)=>`<div class="frame-section" data-section="${index}" style="--boot-delay:${LCARS_BOOT_FRAME_STAGGERS[index]}ms;--bus-animation:lcars-bus-${index}">${section}</div>`).join("")}
      </div>
      <aside class="rail" aria-hidden="true"><span>01</span><span>02</span><span>03-ENV</span><span>04-COM</span><span>05-AUX</span><span>LCARS</span></aside>
      <header class="masthead"><div class="eyebrow"><span>STARFLEET</span><svg class="starfleet-mark" viewBox="0 0 24 32" aria-hidden="true"><path d="M12 1C9.8 7.4 6.4 16.8 1.8 29.5 5.2 27.1 8.7 25.8 12 25.8s6.8 1.3 10.2 3.7C17.6 16.8 14.2 7.4 12 1Zm0 10 1.2 3.2 3.3.2-2.6 2 1 3.1-2.9-1.8-2.9 1.8 1-3.1-2.6-2 3.3-.2Z" fill-rule="evenodd"/></svg><span>HABITAT OPERATIONS</span></div><h1><button class="access-button" id="access-title" type="button" aria-label="Show Starfleet identification">LCARS ACCESS</button></h1><span class="time" id="clock">—</span><small class="date" id="date">—</small>
        <section class="system-terminal" aria-label="Live Home Assistant computer telemetry">
          <div class="terminal-heading"><span id="terminal-title">COMPUTER CORE</span><span class="terminal-boot-title">LCARS / ACCESS PROTOCOL</span><span class="terminal-revision">047-A</span></div>

          <div class="terminal-rows">
            <div class="terminal-row" data-feed="cpu" data-available="false"><span class="terminal-code">020</span><i class="terminal-indicator"></i><span class="terminal-label">PROCESSOR LOAD</span><span class="terminal-value">NO DATA</span></div>
            <div class="terminal-row" data-feed="memory" data-available="false"><span class="terminal-code">451</span><i class="terminal-indicator"></i><span class="terminal-label">MEMORY ALLOCATION</span><span class="terminal-value">NO DATA</span></div>
            <div class="terminal-row" data-feed="core-temp" data-available="false"><span class="terminal-code">947</span><i class="terminal-indicator"></i><span class="terminal-label">CORE TEMPERATURE</span><span class="terminal-value">NO DATA</span></div>
            <div class="terminal-row" data-feed="core-status" data-available="false"><span class="terminal-code">083</span><i class="terminal-indicator"></i><span class="terminal-label">LCARS ACCESS</span><span class="terminal-value">NO DATA</span></div>
          </div>
          <pre class="terminal-egg-art" aria-hidden="true"></pre>
          <div class="terminal-footer"><span class="terminal-ref" id="terminal-ref">CORE / 01</span><span class="terminal-boot-ref">INITIALIZATION</span><span class="terminal-alert-ack" id="alert-ack"></span></div>
          <div class="terminal-alert" role="status"><strong id="alert-title"></strong><i aria-hidden="true"></i><span id="alert-reason"></span><span id="alert-secondary" hidden><span id="alert-detail"></span><span id="alert-overflow"></span></span></div>
        </section>
      </header>
      <section class="telemetry" aria-label="Live environment">
        <div class="readout" data-entity="sensor.average_home_temp" role="button" tabindex="0"><label>INTERNAL TEMP</label><div class="number"><span id="temperature">—</span><small>°C</small></div><div class="meter" id="temperature-bar"></div></div>
        <div class="readout" data-entity="sensor.humidity" role="button" tabindex="0"><label>HUMIDITY</label><div class="number"><span id="humidity">—</span><small>%</small></div><div class="meter" id="humidity-bar"></div></div>
        <div class="readout" id="co2-box" data-entity="sensor.air_node_co2" role="button" tabindex="0"><label>CARBON DIOXIDE</label><div class="number"><span id="co2">—</span><small>PPM</small></div><div class="meter" id="co2-bar"></div></div>
        <div class="readout" data-entity="weather.forecast_home" role="button" tabindex="0"><label>EXTERNAL TEMP</label><div class="number"><span id="outside">—</span><small>°C</small></div><div class="meter" id="outside-bar"></div></div>
      </section>
      <section class="systems">
        <section class="panel thermal"><h2>LIFE SUPPORT <small>01-ENV</small></h2><div class="thermal-live" id="thermal-live" data-entity="climate.versatile_thermostat" role="button" tabindex="0"><label>ROOM TEMPERATURE</label><div class="climate-primary"><strong id="climate-room">—</strong><span>°C</span></div><div class="climate-target"><label>TARGET</label><strong><span id="climate-target">—</span><small>°C</small></strong></div><div class="climate-activity" id="climate-activity">—</div><div class="climate-scale" aria-label="Current and target temperature on configured range"><i id="climate-current-marker"></i><i id="climate-target-marker"></i></div><div class="scale-ticks"><span id="climate-min">—</span><span id="climate-mid">—</span><span id="climate-max">—</span></div></div><div class="native" data-slot="thermal"></div><div class="thermal-off" id="thermal-off" hidden><div class="off-reading" data-entity="sensor.average_home_temp" role="button" tabindex="0"><label>AVERAGE HOME TEMPERATURE</label><div class="number"><span id="off-temperature">—</span><small>°C</small></div><div class="meter" id="off-temperature-bar"></div></div><div class="off-reading" data-entity="sensor.humidity" role="button" tabindex="0"><label>AVERAGE HOME HUMIDITY</label><div class="number"><span id="off-humidity">—</span><small>%</small></div><div class="meter" id="off-humidity-bar"></div></div></div><div class="thermal-foot"><span id="thermal-mode" data-entity="climate.thermostat" role="button" tabindex="0" aria-label="Heating controller details">THERMAL CONTROL</span><span id="window" data-entity="binary_sensor.example_window" role="button" tabindex="0" aria-label="Window state details">—</span></div></section>
        <div class="switchboard"><section class="panel power"><h2>POWER SYSTEMS <small>02-PWR</small></h2><div class="native" data-slot="power"></div></section><section class="panel adaptive"><h2>ADAPTIVE SYSTEMS <small>03-LUX</small></h2><div class="native" data-slot="adaptive"></div><div class="system-status"><span>SYSTEM STATUS</span><strong id="system-status" aria-live="polite">—</strong></div></section></div>
      </section>
      <section class="aux"><section class="panel comms"><h2>COMMUNICATIONS <small><span class="link-activity" aria-hidden="true"><i></i><i></i><i></i></span><span id="media-status">—</span></small></h2><div class="native" data-slot="media"></div></section><section class="panel astro"><h2>ASTROMETRICS <small>04-LUN</small></h2><div class="native" data-slot="moon"></div></section></section>
      <section class="panel commands"><h2>COMMAND SEQUENCE <small>05-AUXILIARY CONTROL</small></h2><div class="command-grid"><div class="native" data-slot="command-wake"></div><div class="native" data-slot="command-time"></div><div class="native" data-slot="command-music"></div></div></section>
      <footer class="footer"><div data-entity="sensor.sun_next_rising" role="button" tabindex="0" aria-label="Next sunrise details"><span>NEXT SUNRISE</span><strong id="sunrise">—</strong></div><div data-entity="sensor.sun_next_setting" role="button" tabindex="0" aria-label="Next sunset details"><span>NEXT SUNSET</span><strong id="sunset">—</strong></div><div class="weather-cell" data-entity="weather.forecast_home" role="button" tabindex="0" aria-label="Weather details"><span>SURFACE</span><strong id="weather">—</strong></div></footer>
    </main>`;
    const bootBoard=this.shadowRoot.querySelector(".portrait");
    // Arm before preparing cards so preparation errors also fail open.
    if(this.dataset.paused==="true")bootBoard.inert=true;
    else if(this.isConnected)this._armBootFailsafe(bootBoard);
    this.shadowRoot.getElementById("access-title").addEventListener("click",()=>this._showEgg());
    for(const selector of [".rail span",".telemetry>.readout",".footer>div"]){
      this.shadowRoot.querySelectorAll(selector).forEach((node,index)=>node.style.setProperty("--boot-index",index));
    }
    this.shadowRoot.querySelectorAll(".terminal-row").forEach((node,index)=>node.style.setProperty("--terminal-index",index));
    this._activate();
    for(const node of this.shadowRoot.querySelectorAll("[data-entity]")){
      node.addEventListener("click",()=>this._moreInfo(node.dataset.entity));
      node.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();this._moreInfo(node.dataset.entity);}});
    }
    this._update();requestAnimationFrame(this._resize);
    try {
      const helpers=await window.loadCardHelpers(); if(generation!==this._generation)return;
      for(const entry of this._config.cards){
        const target=this.shadowRoot.querySelector('[data-slot="'+entry.slot+'"]');
        if(!target)throw new Error("Unknown console slot");
        const card=helpers.createCardElement(entry.card);this._cards.push(card);
        if(entry.slot==="media"){card.style.setProperty("--primary-color","#000");card.style.setProperty("--text-primary-color","#fcc19f");}
        if(this._hass)card.hass=this._hass;target.appendChild(card);
        if(entry.slot==="media"){
          card.style.height="var(--media-height,164px)";
          await card.updateComplete;
          if(generation!==this._generation)return;
          if(card.shadowRoot){
            const style=document.createElement("style");
            style.textContent=":host{display:block;height:var(--media-height,164px)!important}ha-card{height:var(--media-height,164px)!important;min-height:0;box-sizing:border-box;border-radius:20px!important;overflow:hidden}.player{padding:8px!important}.title-controls{padding-top:8px!important}";
            card.shadowRoot.appendChild(style);
          }
        }
      }
    } catch(error) {
      if(generation!==this._generation)return;
      const message=document.createElement("p");message.className="error";message.textContent="LCARS: "+error.message;
      this.shadowRoot.querySelector(".commands").appendChild(message);
    }
    this._fit();this._update();
    const board=this.shadowRoot.querySelector(".portrait");board.dataset.ready="true";this._activate();
  }
  getCardSize(){return 18;}
}
if(!customElements.get("lcars-console-v26r22"))customElements.define("lcars-console-v26r22",LcarsConsole);
window.customCards=window.customCards||[];
if(!window.customCards.some(card=>card.type==="lcars-console-v26r22"))window.customCards.push({type:"lcars-console-v26r22",name:"LCARS Portrait Console v2.7.8",description:"Fixed portrait Starfleet console with live system telemetry"});

(() => {
"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const money=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(n)||0);
const whole=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(Number(n)||0);
const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const instruments=[
{symbol:"NIFTY",name:"NIFTY 50",price:24985.40,change:.62,kind:"Index"},{symbol:"SENSEX",name:"SENSEX",price:81640.20,change:.48,kind:"Index"},{symbol:"BANKNIFTY",name:"BANK NIFTY",price:56210.75,change:-.16,kind:"Index"},{symbol:"FINNIFTY",name:"NIFTY Financial Services",price:26780.30,change:.21,kind:"Index"},{symbol:"MIDCPNIFTY",name:"NIFTY Midcap Select",price:12840.65,change:.37,kind:"Index"},
{symbol:"RELIANCE",name:"Reliance Industries",price:1421.50,change:.83,kind:"Equity"},{symbol:"TCS",name:"Tata Consultancy Services",price:3845,change:-.35,kind:"Equity"},{symbol:"INFY",name:"Infosys",price:1612.25,change:1.12,kind:"Equity"},{symbol:"HDFCBANK",name:"HDFC Bank",price:1748.80,change:.27,kind:"Equity"},{symbol:"ITC",name:"ITC Limited",price:438.60,change:-.22,kind:"Equity"},{symbol:"TATAMOTORS",name:"Tata Motors",price:714.20,change:.54,kind:"Equity"},
{symbol:"ICICIBANK",name:"ICICI Bank",price:1284.50,change:.44,kind:"Equity"},{symbol:"SBIN",name:"State Bank of India",price:812.30,change:-.18,kind:"Equity"},{symbol:"AXISBANK",name:"Axis Bank",price:1186.70,change:.32,kind:"Equity"},{symbol:"BHARTIARTL",name:"Bharti Airtel",price:1842.60,change:.71,kind:"Equity"},{symbol:"LT",name:"Larsen & Toubro",price:3568.40,change:.26,kind:"Equity"},{symbol:"MARUTI",name:"Maruti Suzuki India",price:12480.00,change:-.12,kind:"Equity"},{symbol:"SUNPHARMA",name:"Sun Pharmaceutical",price:1765.80,change:.63,kind:"Equity"},{symbol:"WIPRO",name:"Wipro",price:286.40,change:-.41,kind:"Equity"},{symbol:"KOTAKBANK",name:"Kotak Mahindra Bank",price:1945.20,change:.19,kind:"Equity"},{symbol:"ASIANPAINT",name:"Asian Paints",price:2384.60,change:-.28,kind:"Equity"},{symbol:"ADANIENT",name:"Adani Enterprises",price:2480.50,change:.56,kind:"Equity"},{symbol:"TITAN",name:"Titan Company",price:3422.80,change:.39,kind:"Equity"},{symbol:"ONGC",name:"Oil & Natural Gas Corporation",price:268.70,change:-.15,kind:"Equity"},{symbol:"NTPC",name:"NTPC Limited",price:368.40,change:.42,kind:"Equity"},{symbol:"POWERGRID",name:"Power Grid Corporation",price:324.80,change:.24,kind:"Equity"},{symbol:"AAPL",name:"Apple Inc.",price:252.30,change:.42,kind:"US Equity"},{symbol:"MSFT",name:"Microsoft Corporation",price:513.60,change:.31,kind:"US Equity"},{symbol:"NVDA",name:"NVIDIA Corporation",price:181.20,change:1.18,kind:"US Equity"},{symbol:"AMZN",name:"Amazon.com Inc.",price:227.40,change:.55,kind:"US Equity"},{symbol:"GOOGL",name:"Alphabet Inc. Class A",price:245.10,change:.36,kind:"US Equity"},{symbol:"META",name:"Meta Platforms Inc.",price:714.80,change:-.22,kind:"US Equity"},{symbol:"TSLA",name:"Tesla Inc.",price:438.70,change:1.42,kind:"US Equity"},{symbol:"AVGO",name:"Broadcom Inc.",price:341.50,change:.63,kind:"US Equity"},{symbol:"BRK.B",name:"Berkshire Hathaway Class B",price:503.20,change:.12,kind:"US Equity"},{symbol:"JPM",name:"JPMorgan Chase & Co.",price:301.40,change:.27,kind:"US Equity"},{symbol:"V",name:"Visa Inc.",price:348.60,change:.19,kind:"US Equity"},{symbol:"WMT",name:"Walmart Inc.",price:103.80,change:.44,kind:"US Equity"},{symbol:"XOM",name:"Exxon Mobil Corporation",price:118.70,change:-.16,kind:"US Equity"},{symbol:"COST",name:"Costco Wholesale",price:921.30,change:.23,kind:"US Equity"},{symbol:"NFLX",name:"Netflix Inc.",price:1_184.50,change:.71,kind:"US Equity"},{symbol:"AMD",name:"Advanced Micro Devices",price:164.20,change:-.38,kind:"US Equity"},{symbol:"ORCL",name:"Oracle Corporation",price:302.10,change:.66,kind:"US Equity"},{symbol:"CRM",name:"Salesforce Inc.",price:272.40,change:.21,kind:"US Equity"},{symbol:"PLTR",name:"Palantir Technologies",price:177.80,change:1.06,kind:"US Equity"},{symbol:"DIS",name:"The Walt Disney Company",price:113.60,change:-.14,kind:"US Equity"},{symbol:"SPX",name:"S&P 500 Index",price:6_650.00,change:.28,kind:"Index"},{symbol:"NDX",name:"Nasdaq-100 Index",price:24_620.00,change:.46,kind:"Index"},{symbol:"DJI",name:"Dow Jones Industrial Average",price:46_190.00,change:.17,kind:"Index"}];
const lessons=[
{id:"market",icon:"⌁",title:"How markets work",duration:"5 min",desc:"Understand exchanges, instruments, buyers and sellers.",body:"A market is a place or system where people exchange assets. A stock represents a small ownership share in a company. A quoted price reflects a point in time and can change as buyers and sellers place orders. This demo uses fixed example values rather than live quotes.",question:"What does a stock generally represent?",answers:["A small ownership share in a company","A guaranteed return","A savings account"],correct:0},
{id:"candles",icon:"▥",title:"Candlesticks & charts",duration:"7 min",desc:"Read open, high, low and close without overinterpreting.",body:"A candlestick summarizes price movement over a selected period. Its body compares the opening and closing prices; its wicks show the period's high and low. A candle alone cannot tell you what happens next. Charts describe past movement, not certainty about the future.",question:"What do a candle's wicks show?",answers:["Guaranteed future prices","The period's high and low","Company profit"],correct:1},
{id:"risk",icon:"◎",title:"Risk & position size",duration:"6 min",desc:"See how example size and planned limits relate.",body:"Position sizing is the process of deciding how large a hypothetical position would be. Learners often compare account size, an assumed risk limit and the distance between an entry and an invalidation level. A calculator is only as reliable as its assumptions; gaps, costs and uncertainty may change outcomes.",question:"Why plan position size before an exercise?",answers:["To guarantee a profit","To remove uncertainty","To make the hypothetical exposure explicit"],correct:2},
{id:"orders",icon:"↗",title:"Order basics",duration:"5 min",desc:"Learn the difference between market and limit order concepts.",body:"A market order generally prioritizes execution at available prices, while a limit order sets a maximum purchase price or minimum sale price. Actual execution depends on market conditions and order rules. In this learning workspace, orders are simulations against fixed sample values.",question:"What does a limit order specify?",answers:["A price boundary for the order","A guaranteed profit","A company's annual revenue"],correct:0},
{id:"diversify",icon:"▦",title:"Diversification",duration:"5 min",desc:"Explore why concentration and correlation matter.",body:"Diversification means spreading exposure across different assets or categories rather than relying on one. It can reduce some kinds of concentration risk, but it cannot eliminate risk or guarantee a positive result. Different assets may also move together during stressful periods.",question:"What is a realistic goal of diversification?",answers:["Eliminate every possible loss","Reduce some concentration risk","Guarantee market outperformance"],correct:1},
{id:"journal",icon:"☷",title:"Review & reflect",duration:"4 min",desc:"Turn a practice outcome into a useful learning note.",body:"A useful decision journal records the idea, assumptions, what would change your mind, and what you learned afterwards. Review the quality of the process separately from the outcome: a lucky result does not prove the reasoning was sound, and one disappointing outcome does not explain everything.",question:"What is useful to record in a decision journal?",answers:["Only whether the result was positive","Only the asset name","Reasoning, assumptions and lessons"],correct:2}
];
const glossary=[
["Candlestick","A chart symbol showing open, high, low and close for a time period."],["Volatility","How much and how quickly a value moves over time."],["Liquidity","How readily an asset can be bought or sold without a large price impact."],["Diversification","Spreading exposure to avoid relying on a single asset or idea."],["Limit order","An order with a specified maximum buy price or minimum sell price."],["Position size","The amount of an asset represented by a hypothetical or actual position."],["Portfolio","A collection of investments or practice holdings."],["P&L","Profit and loss; a measure of gains or losses over a stated period."],["Risk/reward","A comparison between a potential loss and a potential gain, both uncertain."],["Stop level","A planned price level used in an exercise to define when an idea may be invalid."]
];
const blank=()=>({cash:100000,positions:{},orders:[],realized:0,watchlist:["NIFTY","RELIANCE","TCS","INFY"],completed:[],journal:[],alerts:[],challengeCompleted:[],challengeStarted:null,profile:{name:"Decnotrade learner",goal:"foundations"}});
function load(){
 const base=blank();
 try{
  const raw=JSON.parse(localStorage.getItem("decnotrade_v1"));
  if(!raw||typeof raw!=="object"||Array.isArray(raw))return base;
  const cash=Number.isFinite(raw.cash)&&raw.cash>=0?raw.cash:base.cash;
  const validSymbols=new Set(instruments.filter(x=>x.kind!=="Index").map(x=>x.symbol));
  const positions=raw.positions&&typeof raw.positions==="object"&&!Array.isArray(raw.positions)
   ?Object.fromEntries(Object.entries(raw.positions).filter(([symbol,p])=>validSymbols.has(symbol)&&p&&Number.isInteger(p.qty)&&p.qty>0&&p.qty<=1000000&&Number.isFinite(p.avg)&&p.avg>0).map(([symbol,p])=>[symbol,{qty:p.qty,avg:p.avg}]))
   :base.positions;
  const orders=Array.isArray(raw.orders)?raw.orders.filter(o=>o&&validSymbols.has(o.symbol)&&["BUY","SELL"].includes(o.side)&&Number.isInteger(o.qty)&&o.qty>0&&o.qty<=100000&&Number.isFinite(o.price)&&o.price>0&&typeof o.date==="string").slice(0,100):base.orders;
  const validGoals=new Set(["foundations","charts","risk","discipline"]);
  return {...base,...raw,
   cash,positions,orders,
   realized:Number.isFinite(raw.realized)?raw.realized:0,
   watchlist:Array.isArray(raw.watchlist)?[...new Set(raw.watchlist.filter(x=>instruments.some(i=>i.symbol===x)))]:base.watchlist,
   completed:Array.isArray(raw.completed)?[...new Set(raw.completed.filter(id=>lessons.some(l=>l.id===id)))]:base.completed,
   journal:Array.isArray(raw.journal)?raw.journal.filter(x=>x&&typeof x.title==="string"&&typeof x.thesis==="string").slice(0,100):base.journal,
   alerts:Array.isArray(raw.alerts)?raw.alerts.filter(a=>a&&instruments.some(i=>i.symbol===a.symbol)&&["above","below"].includes(a.condition)&&Number.isFinite(a.level)&&a.level>0).slice(0,100):base.alerts,
   challengeCompleted:Array.isArray(raw.challengeCompleted)?[...new Set(raw.challengeCompleted.filter(x=>challenges.some(c=>c.id===x)))]:base.challengeCompleted,
   challengeStarted:challenges.some(c=>c.id===raw.challengeStarted)&&!(Array.isArray(raw.challengeCompleted)&&raw.challengeCompleted.includes(raw.challengeStarted))?raw.challengeStarted:null,
   profile:raw.profile&&typeof raw.profile==="object"?{name:typeof raw.profile.name==="string"?raw.profile.name.slice(0,40):base.profile.name,goal:validGoals.has(raw.profile.goal)?raw.profile.goal:base.profile.goal}:base.profile
  };
 }catch{return base}
}
const WORKSPACE_KEY="decnotrade_v1";
const WORKSPACE_DB="decnotrade_workspace_v1";
let workspaceDbPromise=null;
function openWorkspaceDb(){
 if(!("indexedDB" in window))return Promise.resolve(null);
 if(workspaceDbPromise)return workspaceDbPromise;
 workspaceDbPromise=new Promise(resolve=>{
  let request;
  try{request=indexedDB.open(WORKSPACE_DB,1)}catch(_){resolve(null);return}
  request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains("snapshots"))db.createObjectStore("snapshots",{keyPath:"key"})};
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>resolve(null);
  request.onblocked=()=>resolve(null);
 });
 return workspaceDbPromise;
}
async function backupWorkspace(value){
 const db=await openWorkspaceDb();if(!db)return;
 await new Promise(resolve=>{
  try{
   const tx=db.transaction("snapshots","readwrite");
   tx.objectStore("snapshots").put({key:WORKSPACE_KEY,value,updatedAt:Date.now()});
   tx.oncomplete=tx.onerror=tx.onabort=()=>resolve();
  }catch(_){resolve()}
 });
}
async function readWorkspaceBackup(){
 const db=await openWorkspaceDb();if(!db)return null;
 return new Promise(resolve=>{
  try{
   const request=db.transaction("snapshots","readonly").objectStore("snapshots").get(WORKSPACE_KEY);
   request.onsuccess=()=>resolve(request.result&&typeof request.result.value==="string"?request.result.value:null);
   request.onerror=()=>resolve(null);
  }catch(_){resolve(null)}
 });
}
function hasUsableLocalWorkspace(){
 try{const raw=JSON.parse(localStorage.getItem(WORKSPACE_KEY)||"null");return !!raw&&typeof raw==="object"&&!Array.isArray(raw)&&Number.isFinite(raw.cash)&&raw.cash>=0}catch(_){return false}
}
let state=load(),activeSymbol="NIFTY",activeRange="1D",toastTimer;
 let candleSymbol="RELIANCE",candleRange="1m",candleSeries=[],baseCandleSeries=[],candleTimer=null,candleTickCount=0;
window.DECNOTRADE_STORAGE_READY=(async()=>{
 if(hasUsableLocalWorkspace())return null;
 const saved=await readWorkspaceBackup();
 if(!saved)return null;
 try{
  const parsed=JSON.parse(saved);
  if(!parsed||typeof parsed!=="object"||Array.isArray(parsed)||!Number.isFinite(parsed.cash)||parsed.cash<0)return null;
  localStorage.setItem(WORKSPACE_KEY,saved);
  return parsed;
 }catch(_){return null}
})();
window.DECNOTRADE_STORAGE_READY.then(recovered=>{
 if(!recovered)return;
 // Restore in-memory state only. Rendering here would call save() before Firebase
 // has had a chance to restore the signed-in account's Firestore workspace.
 state={...blank(),...recovered};
 window.dispatchEvent(new CustomEvent("decnotrade:local-restored",{detail:state}));
});
const save=()=>{
 state._localUpdatedAt=Date.now();
 const snapshot=JSON.stringify(state);
 let stored=false;
 try{localStorage.setItem(WORKSPACE_KEY,snapshot);stored=true}catch(_){}
 backupWorkspace(snapshot).catch(()=>{});
 window.dispatchEvent(new CustomEvent("decnotrade:state",{detail:state}));
 if(!stored)toast("Browser storage is unavailable. Keep this tab open and check Chrome storage settings.");
};
window.addEventListener("decnotrade:cloud-loaded",e=>{
 const incoming=e.detail;
 if(!incoming||typeof incoming!=="object")return;
 state={...blank(),...incoming};
 const snapshot=JSON.stringify(state);
 backupWorkspace(snapshot).catch(()=>{});
 renderPortfolio();renderLessons();renderAnalytics();renderJournal();renderAlerts();renderProductExtras();updateEstimate();
});
const simulatedPrices=Object.fromEntries(instruments.map(x=>[x.symbol,x.price]));
 const price=s=>simulatedPrices[s]??(instruments.find(x=>x.symbol===s)?.price||0);
const item=s=>instruments.find(x=>x.symbol===s)||instruments[0];
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2400)}
function go(view){$("#sidebar").classList.remove("open");$("#sidebarBackdrop").classList.remove("is-visible");$("#menuToggle").setAttribute("aria-expanded","false");const target=$("#view-"+view);if(!target)return;$$(".view").forEach(v=>v.classList.toggle("active",v===target));$$(".nav-link[data-view]").forEach(b=>{const active=b.dataset.view===view;b.classList.toggle("active",active);if(active)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});$("#pageTitle").textContent=({overview:"Overview",markets:"Market explorer",practice:"Paper portfolio",analytics:"Performance lab",strategy:"Strategy studio",academy:"Learning paths",assistant:"Dec AI guide",journal:"Decision journal",alerts:"Watch & risk",challenges:"Daily challenges",rewards:"Rewards & progress",referrals:"Invite & share",profile:"My profile",admin:"Owner console",monetization:"Monetization",settings:"Preferences"})[view]||view;$("#sidebar").classList.remove("open");$("#sidebarBackdrop").classList.remove("is-visible");$("#menuToggle").setAttribute("aria-expanded","false");window.scrollTo({top:0,behavior:"smooth"});if(view==="markets")renderMarkets();if(view==="analytics")renderAnalytics();if(view==="academy")renderLessons();if(view==="journal")renderJournal();if(view==="alerts")renderAlerts();if(["challenges","rewards","profile"].includes(view))renderProductExtras()}
function renderChart(symbol=activeSymbol,range=activeRange){activeSymbol=symbol;activeRange=range;const x=item(symbol);$("#chartName").textContent=x.name;$("#chartValue").textContent=x.price.toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2});const n=({"1D":34,"1W":38,"1M":42,"1Y":48})[range]||34;let vals=[],v=100;for(let i=0;i<n;i++){v+=Math.sin(i*.62)*1.45+Math.cos(i*.25)*.95+(x.change>=0?.15:-.1)+(i%7===0?-.55:.08);vals.push(v)}vals[n-1]=v+(x.change>=0?1.8:-1.8);const lo=Math.min(...vals)-2,hi=Math.max(...vals)+2;const pts=vals.map((z,i)=>[10+i*700/(n-1),190-(z-lo)/(hi-lo)*165]);const d=pts.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" ");$("#chartPath").setAttribute("d",d);$("#chartPath").setAttribute("stroke",x.change>=0?"#47866c":"#b65f55");$("#chartArea").setAttribute("d",d+" L 710 203 L 10 203 Z");$("#chartArea").setAttribute("fill",x.change>=0?"url(#fillChart)":"#b65f5510");$$(".index-tile").forEach(b=>b.classList.toggle("selected",b.dataset.symbol===symbol));$$(".range").forEach(b=>b.classList.toggle("active",b.dataset.range===range))}

function seededRandom(seed){
 let value=seed>>>0;
 return ()=>{value=(value*1664525+1013904223)>>>0;return value/4294967296}
}
function renderCandleTimeframe(){
 const minutes=({"1m":60,"5m":30,"15m":15,"30m":5,"1h":1})[candleRange]||1;
 const grouped=[];
 for(let i=0;i+minutes<=baseCandleSeries.length;i+=minutes){
  const slice=baseCandleSeries.slice(i,i+minutes);
  grouped.push({open:slice[0].open,high:Math.max(...slice.map(c=>c.high)),low:Math.min(...slice.map(c=>c.low)),close:slice[slice.length-1].close});
 }
 candleSeries=grouped.slice(-64);
 drawCandles();updateCandleReadout();
}
function seedCandles(symbol){
 const base=price(symbol),random=seededRandom([...symbol].reduce((n,c)=>((n*31+c.charCodeAt(0))>>>0),2166136261));
 let last=base;baseCandleSeries=[];
 for(let i=0;i<3840;i++){
  const open=last,close=Math.max(.01,open+(random()-.5)*base*.0018);
  const high=Math.max(open,close)+random()*base*.0007,low=Math.max(.01,Math.min(open,close)-random()*base*.0007);
  baseCandleSeries.push({open,high,low,close});last=close;
 }
 candleTickCount=0;simulatedPrices[symbol]=last;renderCandleTimeframe();
}
function drawCandles(){
 const canvas=$("#candleCanvas");if(!canvas)return;const rect=canvas.getBoundingClientRect();if(!rect.width)return;
 const dpr=window.devicePixelRatio||1;canvas.width=Math.floor(rect.width*dpr);canvas.height=Math.floor(300*dpr);
 const ctx=canvas.getContext("2d");ctx.scale(dpr,dpr);const w=rect.width,h=300,pad={l:12,r:68,t:14,b:24},plotW=w-pad.l-pad.r,plotH=h-pad.t-pad.b;
 ctx.clearRect(0,0,w,h);const vals=candleSeries.flatMap(c=>[c.high,c.low]);let lo=Math.min(...vals),hi=Math.max(...vals);const extra=(hi-lo)*.12||1;lo-=extra;hi+=extra;
 const y=v=>pad.t+(hi-v)/(hi-lo)*plotH;ctx.font="10px sans-serif";ctx.strokeStyle="#e7ebe5";ctx.fillStyle="#778279";ctx.lineWidth=1;
 for(let i=0;i<=4;i++){const yy=pad.t+i*plotH/4;ctx.beginPath();ctx.moveTo(pad.l,yy);ctx.lineTo(w-pad.r+5,yy);ctx.stroke();ctx.fillText((hi-i*(hi-lo)/4).toLocaleString("en-IN",{maximumFractionDigits:2}),w-pad.r+9,yy+3)}
 const step=plotW/candleSeries.length,cw=Math.max(2,Math.min(10,step*.58));
 candleSeries.forEach((c,i)=>{const x=pad.l+i*step+step/2,color=c.close>=c.open?"#27865c":"#c55252";ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x,y(c.high));ctx.lineTo(x,y(c.low));ctx.stroke();ctx.fillRect(x-cw/2,y(Math.max(c.open,c.close)),cw,Math.max(1,Math.abs(y(c.open)-y(c.close))))});
 const last=candleSeries[candleSeries.length-1];ctx.strokeStyle=last.close>=last.open?"#27865c":"#c55252";ctx.setLineDash([4,3]);ctx.beginPath();ctx.moveTo(pad.l,y(last.close));ctx.lineTo(w-pad.r+3,y(last.close));ctx.stroke();ctx.setLineDash([])
}
function updateCandleReadout(){
 const c=candleSeries[candleSeries.length-1];if(!c)return;const base=item(candleSymbol).price,move=c.close-base,pct=move/base*100;
 $("#candleLast").textContent=money(c.close);$("#candleMove").textContent=(move>=0?"+":"")+money(move)+" ("+(pct>=0?"+":"")+pct.toFixed(2)+"%)";
 $("#candleMove").className=move>=0?"positive":"negative";$("#candleOhlc").textContent="O "+money(c.open)+"   H "+money(c.high)+"   L "+money(c.low)+"   C "+money(c.close)
}
function candleTick(){
 if(!baseCandleSeries.length)return;
 const prev=baseCandleSeries[baseCandleSeries.length-1],old=prev.close;
 const delta=(Math.random()-.5)*old*.00035,next=Math.max(.01,old+delta);
 prev.close=next;prev.high=Math.max(prev.high,next);prev.low=Math.min(prev.low,next);
 candleTickCount++;
 if(candleTickCount>=6){
  candleTickCount=0;baseCandleSeries.push({open:next,high:next,low:next,close:next});
  if(baseCandleSeries.length>3840)baseCandleSeries.shift();
 }
 simulatedPrices[candleSymbol]=next;renderCandleTimeframe();updateEstimate();renderPortfolio({light:true})
}
function startCandleFeed(){if(candleTimer)clearInterval(candleTimer);candleTimer=setInterval(candleTick,2500)}
function renderWatchlist(target="#overviewWatchlist"){const root=$(target);if(!root)return;root.innerHTML=state.watchlist.length?state.watchlist.map(s=>{const x=item(s);return '<div class="watch-row"><span class="ticker-icon">'+safe(s.slice(0,3))+'</span><div class="watch-name"><strong>'+safe(x.name)+'</strong><small>'+safe(s)+' · '+x.kind+'</small></div><div class="watch-price"><strong>'+x.price.toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2})+'</strong><small class="'+(x.change>=0?"positive":"negative")+'">'+(x.change>=0?"+":"")+x.change.toFixed(2)+'%</small></div><span class="watch-change '+(x.change>=0?"positive":"negative")+'">'+(x.change>=0?"↗":"↘")+'</span></div>'}).join(""):'<div class="empty-state"><b>Your watchlist is empty</b><p>Add instruments from Market explorer.</p></div>'}
let marketRegion="All";
function renderMarkets(){const q=($("#marketSearch")?.value||"").toLowerCase().trim();const rows=instruments.filter(x=>(marketRegion==="All"||(marketRegion==="India"&&x.kind==="Equity")||(marketRegion==="USA"&&x.kind==="US Equity")||(marketRegion==="Indices"&&x.kind==="Index"))&&(x.name+" "+x.symbol+" "+x.kind).toLowerCase().includes(q));$("#marketCount").textContent=rows.length+" instruments";$("#marketRows").innerHTML=rows.map(x=>'<tr><td><div class="instrument-cell"><span class="ticker-icon">'+safe(x.symbol.slice(0,3))+'</span><div><strong>'+safe(x.name)+'</strong><small>'+safe(x.symbol)+' · '+x.kind+'</small></div></div></td><td>'+x.price.toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2})+'</td><td class="'+(x.change>=0?"positive":"negative")+'">'+(x.change>=0?"+":"")+x.change.toFixed(2)+'%</td><td><button class="star-button '+(state.watchlist.includes(x.symbol)?"is-starred":"")+'" data-star="'+x.symbol+'" aria-label="Toggle watchlist for '+x.symbol+'">'+(state.watchlist.includes(x.symbol)?"★":"☆")+'</button></td><td><button class="table-action" data-practice="'+x.symbol+'" '+(x.kind==="Index"?'disabled title="Index orders are not available in this practice ticket"':'')+'>Practise</button></td></tr>').join("")||'<tr><td colspan="5" class="empty-table">No matching instruments. Try another search.</td></tr>'}
function positions(){return Object.entries(state.positions).filter(([,p])=>p.qty>0)}
function renderPortfolio(options={}){const light=options.light===true;const ps=positions();let invested=0,unreal=0;ps.forEach(([s,p])=>{invested+=p.avg*p.qty;unreal+=(price(s)-p.avg)*p.qty});$("#statCash").textContent=whole(state.cash);$("#statPositions").textContent=ps.length;$("#statInvested").textContent=whole(invested)+" invested";$("#statPnl").textContent=(state.realized>=0?"+":"")+money(state.realized);$("#statPnl").className=state.realized>=0?"positive":"negative";$("#paperCash").textContent=whole(state.cash);$("#investedValue").textContent=money(invested);$("#unrealizedPnl").textContent=(unreal>=0?"+":"")+money(unreal);$("#unrealizedPnl").className=unreal>=0?"positive":"negative";$("#positionCount").textContent=ps.length+" position"+(ps.length===1?"":"s");$("#holdingBadge").textContent=ps.length+" holding"+(ps.length===1?"":"s");$("#positionsContainer").className=ps.length?"positions-list":"empty-state";$("#positionsContainer").innerHTML=ps.length?ps.map(([s,p])=>{const pnl=(price(s)-p.avg)*p.qty;return '<div class="position-row"><div class="position-name"><strong>'+safe(s)+'</strong><small>'+p.qty+' shares · Avg. '+money(p.avg)+'</small></div><div class="position-value"><strong>'+money(price(s)*p.qty)+'</strong><small class="'+(pnl>=0?"positive":"negative")+'">'+(pnl>=0?"+":"")+money(pnl)+'</small></div><button class="sell-button" data-sell="'+s+'">Sell</button></div>'}).join(""):'<span class="empty-icon">⌁</span><b>No open positions yet</b><p>Your simulated holdings will appear here after a practice order.</p>';if(light)return;$("#orderCount").textContent=state.orders.length+" order"+(state.orders.length===1?"":"s");$("#orderRows").innerHTML=state.orders.slice(0,12).map(o=>'<tr><td>'+safe(o.symbol)+'</td><td class="'+(o.side==="BUY"?"positive":"negative")+'">'+o.side+'</td><td>'+o.qty+'</td><td>'+money(o.price)+'</td><td>'+safe(o.date)+'</td></tr>').join("")||'<tr><td colspan="5" class="empty-table">No practice orders yet.</td></tr>';$("#overviewLearning").innerHTML=lessons.slice(0,2).map((l,i)=>'<div class="learning-card"><span class="lesson-number">'+(i+1).toString().padStart(2,"0")+'</span><div><b>'+l.title+'</b><p>'+l.desc+'</p><button class="inline-link" data-lesson="'+l.id+'">'+(state.completed.includes(l.id)?"Review lesson":"Start lesson")+" →</button></div></div>").join("");$("#statLessons").innerHTML=state.completed.length+' <small>/ 6</small>';$("#lessonProgress").style.width=(state.completed.length/lessons.length*100)+"%";renderWatchlist();renderMarkets();renderJournal();renderAlerts();renderProductExtras();save()}
function order(side,symbol,qty){const instrument=instruments.find(x=>x.symbol===symbol);if(!instrument||!["Equity","US Equity"].includes(instrument.kind)){toast("Choose a supported equity instrument.");return}if(!["BUY","SELL"].includes(side)||!Number.isInteger(qty)||qty<1||qty>100000){toast("Enter a valid whole-share quantity.");return}const p=price(symbol),cost=p*qty;if(!Number.isFinite(cost)||cost<=0){toast("This sample order value is invalid.");return}const current=state.positions[symbol];if(side==="BUY"){if(cost>state.cash){toast("Not enough virtual cash for this practice order.");return}const pos=current||{qty:0,avg:0};pos.avg=(pos.avg*pos.qty+cost)/(pos.qty+qty);pos.qty+=qty;state.positions[symbol]=pos;state.cash-=cost}else{if(!current||current.qty<qty){toast("You do not have enough virtual shares to sell.");return}state.realized+=(p-current.avg)*qty;current.qty-=qty;state.cash+=cost;if(current.qty===0)delete state.positions[symbol]}state.orders.unshift({symbol,side,qty,price:p,date:new Date().toLocaleString("en-IN",{dateStyle:"short",timeStyle:"short"})});state.orders=state.orders.slice(0,100);save();renderPortfolio();renderAnalytics();toast(side==="BUY"?"Virtual buy order recorded.":"Virtual sell order recorded.")}
function renderAnalytics(){const ps=positions(),buys=state.orders.filter(o=>o.side==="BUY").length,sells=state.orders.filter(o=>o.side==="SELL").length;$("#analyticsOrders").textContent=state.orders.length;$("#analyticsPnl").textContent=(state.realized>=0?"+":"")+money(state.realized);$("#analyticsPnl").className=state.realized>=0?"positive":"negative";$("#analyticsHoldings").textContent=ps.length;const max=Math.max(1,buys,sells);$("#activityBars").innerHTML=[["Virtual buys",buys],["Virtual sells",sells]].map(([label,n])=>'<div class="activity-row"><div><span>'+label+'</span><b>'+n+'</b></div><div class="progress"><span style="width:'+(n/max*100)+'%"></span></div></div>').join("")+'<div class="activity-row"><div><span>Lessons completed</span><b>'+state.completed.length+'</b></div><div class="progress"><span style="width:'+(state.completed.length/lessons.length*100)+'%"></span></div></div>';let invested=0,unreal=0;ps.forEach(([s,p])=>{invested+=p.avg*p.qty;unreal+=(price(s)-p.avg)*p.qty});$("#analyticsBreakdown").innerHTML=[["Virtual cash",whole(state.cash)],["Holdings cost",whole(invested)],["Unrealized sample P&L",money(unreal)],["Closed-trade result",money(state.realized)]].map(([k,v])=>'<div class="breakdown-row"><span>'+k+'</span><b>'+v+'</b></div>').join("");$("#analyticsRecent").innerHTML=state.orders.slice(0,5).map(o=>'<div class="recent-row"><span class="recent-symbol">'+safe(o.symbol.slice(0,3))+'</span><div><b>'+safe(o.side)+' · '+safe(o.symbol)+'</b><small>'+safe(o.date)+' · '+o.qty+' share(s)</small></div><strong>'+money(o.price*o.qty)+'</strong></div>').join("")||'<div class="empty-state"><b>No activity to review yet</b><p>Simulated order activity will appear here.</p></div>'}
function calcRisk(){const a=Number($("#accountValue").value),r=Number($("#riskPercent").value),e=Number($("#entryPrice").value),s=Number($("#stopPrice").value);if(!(Number.isFinite(a)&&Number.isFinite(r)&&Number.isFinite(e)&&Number.isFinite(s)&&a>0&&r>0&&r<=5&&e>0&&s>0&&s<e)){toast("Enter finite positive values and a stop level below the entry.");return}const unit=e-s,limit=a*r/100,qty=Math.floor(limit/unit),notional=qty*e;if(!Number.isFinite(limit)||!Number.isFinite(qty)||!Number.isFinite(notional)){toast("Those values are too large to calculate safely. Try smaller numbers.");return}$("#riskResult").innerHTML='<span>ESTIMATED EXAMPLE</span><strong>'+qty.toLocaleString("en-IN")+' share'+(qty===1?"":"s")+'</strong><p>Example limit: '+money(limit)+' · Difference per share: '+money(unit)+' · Approx. notional value: '+money(notional)+'. Costs, gaps and other risks are not modelled.</p>'}
function runScenario(){const w=Number($("#winRate").value),win=Number($("#avgWin").value),loss=Number($("#avgLoss").value),n=Number($("#sampleTrades").value);if(!(Number.isFinite(w)&&Number.isFinite(win)&&Number.isFinite(loss)&&Number.isInteger(n)&&w>=0&&w<=100&&win>=0&&loss>0&&n>=1&&n<=1000&&Number.isFinite(win+loss))){toast("Check the finite scenario values and try again.");return}const rate=w/100,ev=rate*win-(1-rate)*loss,be=loss/(win+loss)*100,total=ev*n;if(!Number.isFinite(ev)||!Number.isFinite(be)||!Number.isFinite(total)){toast("Those values are too large to calculate safely. Try smaller numbers.");return}$("#scenarioResult").innerHTML=[["EXPECTED VALUE / TRADE",ev.toFixed(2)+" R"],["BREAK-EVEN WIN RATE",be.toFixed(1)+"%"],["HYPOTHETICAL TOTAL",total.toFixed(2)+" R"]].map(([a,b])=>'<div><span>'+a+'</span><b>'+b+'</b></div>').join("")}
function renderLessons(){const done=state.completed.length;$("#academyProgress").textContent=done+" / "+lessons.length+" complete";$("#pathProgressNum").textContent=Math.round(done/lessons.length*100)+"%";$("#pathProgressBar").style.width=done/lessons.length*100+"%";$("#lessonGrid").innerHTML=lessons.map((l,i)=>'<article class="lesson-card '+(state.completed.includes(l.id)?"completed":"")+'"><div class="lesson-top"><span class="lesson-icon">'+l.icon+'</span><span class="lesson-status">'+(state.completed.includes(l.id)?"✓ Completed":l.duration)+'</span></div><h3>'+safe(l.title)+'</h3><p>'+safe(l.desc)+'</p><div class="lesson-bottom"><small>MODULE '+String(i+1).padStart(2,"0")+' · '+l.duration.toUpperCase()+'</small><button class="btn '+(state.completed.includes(l.id)?"btn-outline":"btn-primary")+'" data-lesson="'+l.id+'">'+(state.completed.includes(l.id)?"Review":"Start lesson")+' →</button></div></article>').join("");renderGlossary()}
function renderGlossary(){const q=($("#glossarySearch")?.value||"").toLowerCase();const rows=glossary.filter(([t,d])=>(t+" "+d).toLowerCase().includes(q));$("#glossaryGrid").innerHTML=rows.map(([t,d])=>'<div class="glossary-item"><b>'+safe(t)+'</b><p>'+safe(d)+'</p></div>').join("")||'<p class="muted tiny">No matching terms.</p>'}
function showLesson(id){const l=lessons.find(x=>x.id===id);if(!l)return;const old=state.completed.includes(id);const body=document.createElement("div");body.innerHTML='<p>'+safe(l.body)+'</p><hr><p><b>Quick checkpoint</b><br>'+safe(l.question)+'</p>'+l.answers.map((a,i)=>'<label style="display:flex;gap:8px;margin:10px 0;font-size:12px"><input type="radio" name="lessonAnswer" value="'+i+'"> '+safe(a)+'</label>').join("");const dlg=document.createElement("dialog");dlg.className="lesson-dialog";dlg.innerHTML='<div class="dialog-head"><b>'+safe(l.title)+'</b><button type="button" aria-label="Close">×</button></div><div class="lesson-content"></div><p class="tiny muted">Educational content only. Take your time with the checkpoint.</p><button class="btn btn-primary lesson-submit">Check answer</button>';dlg.querySelector(".lesson-content").append(body);document.body.append(dlg);const close=()=>{dlg.close();dlg.remove()};dlg.querySelector(".dialog-head button").onclick=close;dlg.querySelector(".lesson-submit").onclick=()=>{const ans=dlg.querySelector('input[name="lessonAnswer"]:checked');if(!ans){toast("Choose an answer first.");return}if(Number(ans.value)!==l.correct){toast("Not quite—review the explanation and try again.");return}if(!state.completed.includes(id))state.completed.push(id);save();renderPortfolio();renderLessons();renderAnalytics();toast(old?"Checkpoint correct.":"Lesson completed—nice work!");close()};dlg.addEventListener("click",e=>{if(e.target===dlg)close()});dlg.showModal()}
function renderJournal(){const root=$("#journalEntries");if(!root)return;$("#journalCount").textContent=state.journal.length+" entr"+(state.journal.length===1?"y":"ies");root.innerHTML=state.journal.length?state.journal.map(j=>'<article class="journal-entry"><div class="journal-entry-head"><div><h3>'+safe(j.title)+'</h3><small>'+safe(j.symbol||"General reflection")+' · '+safe(j.date)+'</small></div><button class="delete-entry" data-delete-journal="'+safe(j.id||"")+'">Delete</button></div><p>'+safe(j.thesis)+'</p>'+(j.learning?'<p class="entry-learning"><b>Lesson learned</b><br>'+safe(j.learning)+'</p>':"")+'</article>').join(""):'<div class="empty-state"><span class="empty-icon">☷</span><b>Your reflection space is ready</b><p>Save a first note to begin building a record of your thinking.</p></div>'}
function renderAlerts(){const root=$("#alertList");if(!root)return;root.innerHTML=state.alerts.length?state.alerts.map(a=>'<div class="alert-row"><div><b>'+safe(a.symbol)+' · '+(a.condition==="above"?"Above":"Below")+' '+money(a.level)+'</b><p>Current sample value: '+money(price(a.symbol))+'</p></div><span class="alert-status '+(a.triggered?"triggered":"")+'">'+(a.triggered?"Level reached":"Not reached")+'</span><button class="delete-entry" data-delete-alert="'+safe(a.id||"")+'">Remove</button></div>').join(""):'<div class="empty-state"><b>No reminders yet</b><p>Create a sample price reminder above.</p></div>'}
function checkAlerts(){state.alerts=state.alerts.map(a=>({...a,triggered:a.condition==="above"?price(a.symbol)>=a.level:price(a.symbol)<=a.level}));save();renderAlerts();const count=state.alerts.filter(a=>a.triggered).length;toast(count?count+" sample reminder(s) reached their level.":"No reminder levels reached in the sample dataset.");}
function answerFor(text){const q=text.toLowerCase();if(/candlestick|candle|wick|ohlc/.test(q))return "A candlestick summarizes one time period. The body compares open and close; the wicks show the high and low. It describes past price movement, not a reliable prediction of the next move.";if(/position size|sizing|risk|stop level|stop loss/.test(q))return "Position sizing is deciding how much a hypothetical position represents. A simple learning example compares an account value, a chosen risk limit and the distance between entry and an invalidation level. This does not guarantee a maximum loss because gaps, costs and execution can differ.";if(/diversif|portfolio|concentrat/.test(q))return "Diversification means spreading exposure across assets or categories. It may reduce some concentration risks, but it cannot eliminate risk or guarantee a positive result. Assets can move together in difficult markets.";if(/paper|virtual|practice|order|buy|sell/.test(q))return "Paper trading lets you rehearse a process using virtual funds rather than placing real-money orders. Here, orders use fixed illustrative sample values, and the portfolio is saved only in this browser. Results are not real returns.";if(/market|stock|share|exchange/.test(q))return "A stock generally represents a small ownership share in a company. Market prices can change as participants submit orders and react to information. This website's prices are examples, not live market quotes.";if(/limit order|market order/.test(q))return "A market order generally prioritizes execution at available prices. A limit order sets a maximum buy price or minimum sell price. Actual execution depends on market conditions and order rules; this demo only simulates activity.";if(/journal|reflect|review/.test(q))return "A helpful journal entry records your idea, assumptions, what would change your mind, and what you learned afterward. Review the reasoning separately from the result; one outcome alone does not prove a process is good or bad.";if(/hello|hi\b|hey/.test(q))return "Hi! Ask me about candlesticks, market basics, order types, position sizing, diversification, or the tools in this learning workspace.";return "I can help with market basics, candlesticks, order concepts, diversification, position sizing, paper trading, and journaling. Try asking one specific educational question. This is a built-in guide, not a live AI model or financial adviser."}
function addMessage(text,who){const root=$("#chatMessages"),row=document.createElement("div");row.className="message "+(who==="user"?"user":"bot");const avatar=document.createElement("span");avatar.className="message-avatar";avatar.textContent=who==="user"?"D":"✳";const bubble=document.createElement("div");const b=document.createElement("b");b.textContent=who==="user"?"You":"Dec AI guide";const p=document.createElement("p");p.textContent=text;bubble.append(b,p);row.append(avatar,bubble);root.append(row);root.scrollTop=root.scrollHeight}
const challenges=[
{id:"vocabulary",title:"Learn a market term",desc:"Open the glossary and read one definition.",points:25,action:"academy",button:"Open glossary"},
{id:"journal",title:"Write a reflection",desc:"Record one assumption or lesson in your decision journal.",points:25,action:"journal",button:"Open journal"},
{id:"risk",title:"Review a risk concept",desc:"Explore how example position size depends on assumptions.",points:25,action:"strategy",button:"Open strategy studio"}
];
function learningPoints(){return state.completed.length*50+state.challengeCompleted.length*25}
function renderProductExtras(){
 const done=state.challengeCompleted||[],points=learningPoints(),lessonCount=state.completed.length;
 if($("#challengePoints"))$("#challengePoints").textContent=points;
 if($("#challengeDone"))$("#challengeDone").textContent=done.length;
 if($("#challengeAvailable"))$("#challengeAvailable").textContent=challenges.length-done.length;
 if($("#challengeGrid"))$("#challengeGrid").innerHTML=challenges.map((c,i)=>'<article class="challenge-card '+(done.includes(c.id)?"challenge-complete":"")+'"><div class="challenge-card-top"><span class="challenge-number">'+String(i+1).padStart(2,"0")+'</span><span class="challenge-points">+'+c.points+' pts</span></div><h3>'+safe(c.title)+'</h3><p>'+safe(c.desc)+'</p><div class="challenge-card-bottom">'+(done.includes(c.id)?'<span class="status-chip complete">Completed ✓</span>':'<button class="btn btn-outline" data-challenge="'+c.id+'">'+(state.challengeStarted===c.id?"Confirm completion":safe(c.button))+' →</button>')+'</div></article>').join("");
 if($("#rewardPoints"))$("#rewardPoints").textContent=points;
 const level=points>=250?"Consistent learner":points>=125?"Curious learner":points>=50?"Learner":"Beginner";
 if($("#rewardLevel"))$("#rewardLevel").textContent=level;
 if($("#rewardNext"))$("#rewardNext").textContent=points>=250?"You have explored several learning activities.":Math.max(0,50-points%50)+" points to the next lesson milestone.";
 if($("#badgeGrid")){const badges=[{name:"First steps",desc:"Complete your first lesson",earned:lessonCount>=1,icon:"01"},{name:"Concept builder",desc:"Complete three lessons",earned:lessonCount>=3,icon:"03"},{name:"Learning path",desc:"Complete all six lessons",earned:lessonCount>=6,icon:"06"},{name:"Reflective thinker",desc:"Save your first journal entry",earned:state.journal.length>=1,icon:"✎"},{name:"Practice explorer",desc:"Record your first virtual order",earned:state.orders.length>=1,icon:"↗"},{name:"Curiosity streak",desc:"Complete two challenges",earned:done.length>=2,icon:"✦"}];$("#badgeGrid").innerHTML=badges.map(b=>'<article class="badge-card '+(b.earned?"earned":"locked")+'"><span class="badge-icon">'+b.icon+'</span><div><b>'+safe(b.name)+'</b><p>'+safe(b.desc)+'</p></div><span class="badge-check">'+(b.earned?"✓":"○")+'</span></article>').join("")}
 if($("#milestoneList")){const milestones=[["First lesson",lessonCount>=1,lessonCount+" of 6 lessons completed"],["Halfway there",lessonCount>=3,"Complete three modules to reach this milestone"],["Learning path complete",lessonCount>=6,"Finish all six beginner modules"],["First reflection",state.journal.length>=1,state.journal.length+" saved journal entr"+(state.journal.length===1?"y":"ies")],["First practice order",state.orders.length>=1,state.orders.length+" simulated orders recorded"]];$("#milestoneList").innerHTML=milestones.map(([name,earned,desc])=>'<div class="milestone-row"><span class="milestone-mark '+(earned?"earned":"")+'">'+(earned?"✓":"○")+'</span><div><b>'+name+'</b><small>'+desc+'</small></div><span class="milestone-status">'+(earned?"Unlocked":"In progress")+'</span></div>').join("")}
 if($("#profileDisplayName"))$("#profileDisplayName").textContent=state.profile?.name||"Decnotrade learner";
 if($("#profileAvatar"))$("#profileAvatar").textContent=(state.profile?.name||"D").trim().charAt(0).toUpperCase();
 if($("#profileName")&&document.activeElement!==$("#profileName"))$("#profileName").value=state.profile?.name||"Decnotrade learner";
 if($("#profileGoal")&&state.profile?.goal)$("#profileGoal").value=state.profile.goal;
 if($("#profileLessonCount"))$("#profileLessonCount").textContent=lessonCount;
 if($("#profileOrderCount"))$("#profileOrderCount").textContent=state.orders.length;
 if($("#profilePoints"))$("#profilePoints").textContent=points;
}
function clearAll(){if(!confirm("Reset all Decnotrade data saved in this browser? This clears your practice balance, orders, notes, reminders and lesson progress."))return;state=blank();state._explicitResetAt=Date.now();save();renderPortfolio();renderLessons();renderAnalytics();renderJournal();renderAlerts();toast("Local practice data reset.")}
// Reliable dashboard navigation: handle every data-view control in the capture phase,
 // so nested icons/text and other button listeners cannot swallow navigation clicks.
 document.addEventListener("click", e => {
   const target = e.target instanceof Element ? e.target : e.target?.parentElement;
   const control = target?.closest("[data-view]");
   if (!control || control.disabled || control.getAttribute("aria-disabled") === "true") return;
   const view = control.dataset.view;
   if (!view || !$("#view-" + view)) return;
   e.preventDefault();
   e.stopPropagation();
   go(view);
 }, true);
$("#menuToggle").addEventListener("click",()=>{const open=$("#sidebar").classList.toggle("open");$("#sidebarBackdrop").classList.toggle("is-visible",open);$("#menuToggle").setAttribute("aria-expanded",String(open))});$("#sidebarBackdrop").addEventListener("click",()=>{$("#sidebar").classList.remove("open");$("#sidebarBackdrop").classList.remove("is-visible");$("#menuToggle").setAttribute("aria-expanded","false")});
$("#helpBtn").addEventListener("click",()=>$("#helpDialog").showModal());$("#closeHelp").addEventListener("click",()=>$("#helpDialog").close());$("#helpDone").addEventListener("click",()=>$("#helpDialog").close());
$("#dismissDisclaimer").addEventListener("click",()=>$(".disclaimer").remove());
$$(".index-tile").forEach(b=>b.addEventListener("click",()=>renderChart(b.dataset.symbol,activeRange)));$$(".range").forEach(b=>b.addEventListener("click",()=>renderChart(activeSymbol,b.dataset.range)));
$("#marketSearch").addEventListener("input",renderMarkets);
 $("#view-markets").addEventListener("click",e=>{const b=e.target.closest("[data-market-region]");if(!b)return;marketRegion=b.dataset.marketRegion;$("[data-market-region]").forEach(x=>x.classList.toggle("active",x===b));renderMarkets();});
$("#marketRows").addEventListener("click",e=>{const star=e.target.closest("[data-star]"),trade=e.target.closest("[data-practice]");if(star){const s=star.dataset.star;state.watchlist=state.watchlist.includes(s)?state.watchlist.filter(x=>x!==s):[...state.watchlist,s];save();renderMarkets();renderWatchlist();toast(state.watchlist.includes(s)?"Added to watchlist.":"Removed from watchlist.");}if(trade){$("#tradeSymbol").value=trade.dataset.practice;$("#candleSymbol").value=trade.dataset.practice;candleSymbol=trade.dataset.practice;seedCandles(candleSymbol);updateEstimate();go("practice")}});
$("#candleSymbol").addEventListener("change",()=>{candleSymbol=$("#candleSymbol").value;$("#tradeSymbol").value=candleSymbol;seedCandles(candleSymbol);updateEstimate()});$$(".candle-range").forEach(b=>b.addEventListener("click",()=>{$$(".candle-range").forEach(x=>x.classList.toggle("active",x===b));candleRange=b.dataset.candleRange;renderCandleTimeframe()}));window.addEventListener("resize",drawCandles);$("#tradeSymbol").addEventListener("change",()=>{const selected=$("#tradeSymbol").value;if(instruments.some(x=>x.symbol===selected)){candleSymbol=selected;$("#candleSymbol").value=selected;seedCandles(selected)}updateEstimate()});$("#tradeQty").addEventListener("input",updateEstimate);
$("#chartStudioLink")?.addEventListener("click",e=>{e.preventDefault();const symbol=$("#candleSymbol")?.value||"RELIANCE";location.href="./chart-studio.html?symbol="+encodeURIComponent(symbol)});
function updateEstimate(){const s=$("#tradeSymbol").value,q=Math.max(0,Number($("#tradeQty").value)||0);$("#orderPrice").textContent=money(price(s));$("#orderEstimate").textContent=money(price(s)*q)}
$("#orderForm").addEventListener("submit",e=>{e.preventDefault();order("BUY",$("#tradeSymbol").value,Number($("#tradeQty").value))});
$("#sellSelected").addEventListener("click",()=>order("SELL",$("#tradeSymbol").value,Number($("#tradeQty").value)));
$("#positionsContainer").addEventListener("click",e=>{const b=e.target.closest("[data-sell]");if(b){const p=state.positions[b.dataset.sell];if(p)order("SELL",b.dataset.sell,p.qty)}});
$("#resetPractice").addEventListener("click",()=>{if(!confirm("Reset the virtual balance, positions and order history? Your journal and lessons will remain."))return;state.cash=100000;state.positions={};state.orders=[];state.realized=0;save();renderPortfolio();renderAnalytics();toast("Practice account reset.")});
$("#calculateRisk").addEventListener("click",calcRisk);$("#runScenario").addEventListener("click",runScenario);
$("#lessonGrid").addEventListener("click",e=>{const b=e.target.closest("[data-lesson]");if(b)showLesson(b.dataset.lesson)});$("#overviewLearning").addEventListener("click",e=>{const b=e.target.closest("[data-lesson]");if(b){go("academy");showLesson(b.dataset.lesson)}});
$("#glossarySearch").addEventListener("input",renderGlossary);
$("#chatForm").addEventListener("submit",e=>{e.preventDefault();const input=$("#chatInput"),q=input.value.trim();if(!q)return;addMessage(q,"user");input.value="";addMessage(answerFor(q),"bot")});
$$("[data-prompt]").forEach(b=>b.addEventListener("click",()=>{const q=b.dataset.prompt;addMessage(q,"user");addMessage(answerFor(q),"bot")}));
$("#clearChat").addEventListener("click",()=>{$("#chatMessages").innerHTML="";addMessage("Chat cleared. What would you like to learn?","bot")});
$("#journalForm").addEventListener("submit",e=>{e.preventDefault();state.journal.unshift({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),title:$("#journalTitle").value.trim(),symbol:$("#journalSymbol").value,thesis:$("#journalThesis").value.trim(),learning:$("#journalLearning").value.trim(),date:new Date().toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"})});state.journal=state.journal.slice(0,100);save();$("#journalForm").reset();renderJournal();renderProductExtras();toast("Reflection saved on this device.")});
$("#journalEntries").addEventListener("click",e=>{const b=e.target.closest("[data-delete-journal]");if(b){state.journal=state.journal.filter(j=>j.id!==b.dataset.deleteJournal);save();renderJournal();toast("Entry removed.")}});
$("#alertForm").addEventListener("submit",e=>{e.preventDefault();const symbol=$("#alertSymbol").value,level=Number($("#alertLevel").value);if(!(level>0)){toast("Enter a positive example level.");return}state.alerts.unshift({id:Date.now().toString(36),symbol,condition:$("#alertCondition").value,level,triggered:$("#alertCondition").value==="above"?price(symbol)>=level:price(symbol)<=level});save();$("#alertForm").reset();renderAlerts();toast("Sample reminder saved.")});
$("#checkAlerts").addEventListener("click",checkAlerts);$("#alertList").addEventListener("click",e=>{const b=e.target.closest("[data-delete-alert]");if(b){state.alerts=state.alerts.filter(a=>a.id!==b.dataset.deleteAlert);save();renderAlerts();toast("Reminder removed.")}});
$("#challengeGrid").addEventListener("click",e=>{const b=e.target.closest("[data-challenge]");if(!b)return;const c=challenges.find(x=>x.id===b.dataset.challenge);if(!c||state.challengeCompleted.includes(c.id))return;if(state.challengeStarted!==c.id){state.challengeStarted=c.id;save();renderProductExtras();go(c.action);toast("Complete the learning activity, then return to Challenges to confirm it.");return}if(!confirm("Confirm that you completed “"+c.title+"”? Learning points have no cash value."))return;state.challengeCompleted.push(c.id);state.challengeStarted=null;save();renderProductExtras();go("challenges");toast("Challenge completed. Points are for learning progress only.");});
$("#profileForm").addEventListener("submit",e=>{e.preventDefault();const name=$("#profileName").value.trim();if(!name){toast("Enter a display name.");return}state.profile={name:name.slice(0,40),goal:$("#profileGoal").value};save();renderProductExtras();toast("Local profile saved on this device.")});
$("#copyReferral").addEventListener("click",async()=>{const message="Join me on Decnotrade — a market learning workspace with beginner lessons and virtual practice: "+window.location.href+" | Share code: DEC-LEARN-2026";try{await navigator.clipboard.writeText(message);toast("Invite text copied.")}catch{const box=document.createElement("textarea");box.value=message;box.style.position="fixed";box.style.opacity="0";document.body.append(box);box.select();const ok=document.execCommand("copy");box.remove();toast(ok?"Invite text copied.":"Copy not available in this browser.")}});
$("#shareReferral").addEventListener("click",async()=>{const data={title:"Decnotrade",text:"Explore market concepts and virtual practice with Decnotrade.",url:window.location.href};if(navigator.share){try{await navigator.share(data)}catch(e){if(e.name!=="AbortError")toast("Sharing is not available right now.")}}else{try{await navigator.clipboard.writeText(data.text+" "+data.url);toast("Share link copied.")}catch{toast("Use your browser's address bar to share the website.")}}});
$("#resetAll").addEventListener("click",clearAll);
$("#exportBackup").addEventListener("click",()=>{
 const payload={app:"Decnotrade",formatVersion:1,exportedAt:new Date().toISOString(),data:state};
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});
 const url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download="decnotrade-backup-"+new Date().toISOString().slice(0,10)+".json";
 document.body.append(a);a.click();a.remove();URL.revokeObjectURL(url);
 toast("Backup exported. Keep the file private.");
});
$("#importBackup").addEventListener("click",()=>$("#backupFile").click());
$("#backupFile").addEventListener("change",async e=>{
 const file=e.target.files?.[0];if(!file)return;
 try{
  if(file.size>2*1024*1024)throw new Error("Backup file is too large.");
  const parsed=JSON.parse(await file.text()),data=parsed?.data;
  if(parsed?.app!=="Decnotrade"||parsed?.formatVersion!==1||!data||typeof data.cash!=="number"||!Number.isFinite(data.cash)||data.cash<0||!data.positions||typeof data.positions!=="object"||Array.isArray(data.positions)||!Array.isArray(data.orders)||!Array.isArray(data.completed)||!Array.isArray(data.journal)||!Array.isArray(data.watchlist)||!Array.isArray(data.alerts))throw new Error("This is not a valid Decnotrade backup.");
  if(!confirm("Import this Decnotrade backup? It will replace the workspace data saved in this browser."))return;
  const base=blank();
  const validEquities=new Set(instruments.filter(x=>x.kind!=="Index").map(x=>x.symbol));
  const validGoals=new Set(["foundations","charts","risk","discipline"]);
  const completedChallenges=[...new Set((Array.isArray(data.challengeCompleted)?data.challengeCompleted:[]).filter(id=>challenges.some(c=>c.id===id)))];
  const requestedChallenge=data.challengeStarted;
  state={...base,
   cash:data.cash,
   positions:Object.fromEntries(Object.entries(data.positions).filter(([k,p])=>validEquities.has(k)&&p&&Number.isInteger(p.qty)&&p.qty>0&&p.qty<=1000000&&Number.isFinite(p.avg)&&p.avg>0).map(([k,p])=>[k,{qty:p.qty,avg:p.avg}])),
   orders:data.orders.filter(o=>o&&validEquities.has(o.symbol)&&["BUY","SELL"].includes(o.side)&&Number.isInteger(o.qty)&&o.qty>0&&o.qty<=100000&&Number.isFinite(o.price)&&o.price>0&&typeof o.date==="string").slice(0,100),
   realized:Number.isFinite(data.realized)?data.realized:0,
   completed:[...new Set(data.completed.filter(id=>lessons.some(l=>l.id===id)))],
   journal:data.journal.filter(x=>x&&typeof x.title==="string"&&typeof x.thesis==="string").slice(0,100),
   watchlist:[...new Set(data.watchlist.filter(s=>instruments.some(x=>x.symbol===s)))],
   alerts:data.alerts.filter(a=>a&&instruments.some(x=>x.symbol===a.symbol)&&["above","below"].includes(a.condition)&&Number.isFinite(a.level)&&a.level>0).slice(0,100).map(a=>({...a,triggered:typeof a.triggered==="boolean"?a.triggered:false})),
   challengeCompleted:completedChallenges,
   challengeStarted:challenges.some(c=>c.id===requestedChallenge)&&!completedChallenges.includes(requestedChallenge)?requestedChallenge:null,
   profile:{name:typeof data.profile?.name==="string"?data.profile.name.slice(0,40):base.profile.name,goal:validGoals.has(data.profile?.goal)?data.profile.goal:base.profile.goal}
  };
  save();renderPortfolio();renderLessons();renderAnalytics();renderJournal();renderAlerts();renderProductExtras();updateEstimate();
  toast("Backup imported successfully.");
 }catch(err){toast(err.message==="Backup file is too large."?err.message:"Could not import this backup. Choose a valid Decnotrade JSON backup.");}
 finally{e.target.value=""}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){$("#sidebar").classList.remove("open");$("#sidebarBackdrop").classList.remove("is-visible");$("#menuToggle").setAttribute("aria-expanded","false")}});

/* Global tap acknowledgement: every button gives immediate feedback, even if its feature is not wired yet. */
document.addEventListener("click", e => {
 const control=e.target.closest("button, [role='button']");
 if(!control || control.disabled || control.getAttribute("aria-disabled")==="true") return;
 const label=(control.innerText||control.getAttribute("aria-label")||control.title||"Button").replace(/\s+/g," ").trim().slice(0,60)||"Button";
 control.classList.remove("tap-ack");
 void control.offsetWidth;
 control.classList.add("tap-ack");
 window.setTimeout(()=>control.classList.remove("tap-ack"),450);
 const message="Tapped: "+label;
 const t=document.querySelector("#toast");
 if(t){t.textContent=message;t.classList.add("show");window.clearTimeout(window.__decnotradeTapTimer);window.__decnotradeTapTimer=window.setTimeout(()=>t.classList.remove("show"),1700);}
}, true);

function populateInstrumentSelectors(){const equities=instruments.filter(x=>x.kind!=="Index");const candle=$("#candleSymbol"),trade=$("#tradeSymbol");if(candle){const selected=equities.some(x=>x.symbol===candle.value)?candle.value:"RELIANCE";candle.innerHTML=equities.map(x=>'<option value="'+safe(x.symbol)+'">'+safe(x.symbol)+'</option>').join("");candle.value=selected}if(trade){const selected=equities.some(x=>x.symbol===trade.value)?trade.value:"RELIANCE";trade.innerHTML=equities.map(x=>'<option value="'+safe(x.symbol)+'">'+safe(x.name)+' · '+safe(x.symbol)+'</option>').join("");trade.value=selected}}
function init(){populateInstrumentSelectors();renderChart();renderPortfolio();renderLessons();renderAnalytics();renderProductExtras();updateEstimate();calcRisk();runScenario();seedCandles(candleSymbol);startCandleFeed();$("#statLessons").innerHTML=state.completed.length+' <small>/ 6</small>'}
// Do not render (renderPortfolio saves) until both browser storage and the
// initial Firebase account/cloud restore have completed.
Promise.all([
 Promise.resolve(window.DECNOTRADE_STORAGE_READY),
 Promise.resolve(window.DECNOTRADE_AUTH_READY)
]).then(()=>init(),()=>init());
if("serviceWorker" in navigator && location.protocol==="https:"){
 window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}),{once:true});
}
})();
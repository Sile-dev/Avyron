const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
let authMode = "signup";
let demoBalance = 10000;
let holdings = {BTC:0, ETH:0, SOL:0};
let prices = {BTC:0, ETH:0, SOL:0};
const assets = [
  {id:"bitcoin",symbol:"BTC",name:"Bitcoin",icon:"₿"},
  {id:"ethereum",symbol:"ETH",name:"Ethereum",icon:"◆"},
  {id:"solana",symbol:"SOL",name:"Solana",icon:"◎"},
  {id:"binancecoin",symbol:"BNB",name:"BNB",icon:"◆"}
];
const courses = {
 foundations:{title:"Crypto Foundations",description:"A beginner-friendly introduction to digital assets and blockchain technology.",lessons:["What is cryptocurrency?","How blockchain records transactions","Coins, tokens and networks","Wallets, keys and basic security","Understanding volatility and risk"]},
 charts:{title:"Reading the Charts",description:"Learn the language of price charts before attempting any strategy.",lessons:["What a candlestick represents","Timeframes and market structure","Trend direction and momentum","Support and resistance concepts","Volume and confirmation","Building a chart-reading routine"]},
 risk:{title:"Risk Management",description:"Understand how traders plan risk and protect capital. This course is educational, not a promise of returns.",lessons:["Why risk management matters","Position sizing concepts","Risk/reward ratios","Stop-loss concepts and limitations","Trading plans and journaling","Managing emotions","Reviewing simulated trades"]}
};
function money(n){return "$"+Number(n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}
function openModal(id){$("#"+id).classList.add("open");$("#"+id).setAttribute("aria-hidden","false")}
function closeModal(id){$("#"+id).classList.remove("open");$("#"+id).setAttribute("aria-hidden","true")}
function auth(mode){authMode=mode;$("#authTitle").textContent=mode==="signup"?"Create your account":"Welcome back";$("#authName").parentElement.style.display=mode==="signup"?"flex":"none";$("#authPassword").autocomplete=mode==="signup"?"new-password":"current-password";$("#switchAuth").innerHTML=mode==="signup"?'Already have an account? <button type="button">Log in</button>':'New to AVYRON? <button type="button">Create an account</button>';$("#switchAuth button").onclick=()=>auth(mode==="signup"?"login":"signup");$("#authMessage").textContent="";openModal("authModal")}
["loginTop"].forEach(id=>$("#"+id).onclick=()=>auth("login"));
["signupTop","heroSignup","bottomSignup"].forEach(id=>$("#"+id).onclick=()=>auth("signup"));
$$("[data-close]").forEach(b=>b.onclick=()=>closeModal(b.dataset.close));
$$(".modal-backdrop").forEach(b=>b.addEventListener("click",e=>{if(e.target===b)closeModal(b.id)}));
$("#authForm").addEventListener("submit",e=>{e.preventDefault();const name=$("#authName").value.trim(),email=$("#authEmail").value.trim();$("#authMessage").textContent=`Preview only: ${authMode==="signup"?"account creation":"sign in"} is not connected yet. Add your Supabase project URL and public key in config.js, then enable the authentication integration before launch.`;});
function showCourse(key){const c=courses[key];$("#courseTitle").textContent=c.title;$("#courseDescription").textContent=c.description;$("#courseLessons").innerHTML=c.lessons.map((l,i)=>`<div class="lesson-item"><span>${String(i+1).padStart(2,"0")}</span>${l}</div>`).join("");openModal("courseModal")}
$$("[data-course]").forEach(b=>b.onclick=()=>showCourse(b.dataset.course));
$("#openDemo").onclick=()=>{renderDemo();openModal("demoModal")};
function renderDemo(){$("#simBalance").textContent=money(demoBalance);$("#holdings").innerHTML="<b>Simulated holdings</b>"+Object.entries(holdings).map(([s,q])=>`<div class="holding-row"><span>${s}</span><span>${q.toFixed(6)}</span></div>`).join("")}
function trade(side){const symbol=$("#simAsset").value,amount=Number($("#simAmount").value),price=prices[symbol];if(!price){$("#simMessage").textContent="Market price is unavailable. Try again later.";return}if(!amount||amount<=0){$("#simMessage").textContent="Enter a valid amount.";return}if(side==="buy"){if(amount>demoBalance){$("#simMessage").textContent="Not enough virtual balance.";return}demoBalance-=amount;holdings[symbol]+=amount/price}else{const value=holdings[symbol]*price;if(amount>value){$("#simMessage").textContent="You do not have enough simulated "+symbol+" to sell that amount.";return}holdings[symbol]-=amount/price;demoBalance+=amount}$("#simMessage").textContent=`Simulated ${side} completed. No real asset was bought or sold.`;renderDemo()}
$("#simBuy").onclick=()=>trade("buy");$("#simSell").onclick=()=>trade("sell");$("#simReset").onclick=()=>{demoBalance=10000;holdings={BTC:0,ETH:0,SOL:0};$("#simMessage").textContent="Demo account reset.";renderDemo()};
async function loadMarkets(){try{const ids=assets.map(a=>a.id).join(",");const url=`${window.AVYRON_CONFIG.marketApiBase}/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`;const r=await fetch(url);if(!r.ok)throw new Error("Market feed unavailable");const data=await r.json();const rows=assets.map(a=>{const d=data[a.id];if(!d)return"";prices[a.symbol]=d.usd;const ch=d.usd_24h_change||0;return `<div class="market-row"><span class="asset-name"><i class="coin-icon">${a.icon}</i>${a.name} <small style="color:#7f8792">${a.symbol}</small></span><b>${money(d.usd)}</b><span class="${ch>=0?"positive":"negative"}">${ch>=0?"+":""}${ch.toFixed(2)}%</span><span class="subtle">Spot market</span></div>`}).join("");$("#marketRows").innerHTML=rows||'<div class="empty-state">Market data is temporarily unavailable.</div>';if(data.bitcoin){$("#heroBtc").textContent=money(data.bitcoin.usd);const c=data.bitcoin.usd_24h_change||0;$("#heroBtcChange").textContent=`${c>=0?"+":""}${c.toFixed(2)}% in 24h`;$("#heroBtcChange").className=c>=0?"positive":"negative"}}catch(e){$("#marketRows").innerHTML='<div class="empty-state">Live prices could not be loaded right now. Please refresh later. Market access may be rate-limited by the data provider.</div>';$("#heroBtc").textContent="Unavailable";$("#heroBtcChange").textContent="Market feed offline"}}
$("#year").textContent=new Date().getFullYear();
setTimeout(()=>$("#splash").classList.add("hide"),2200);
loadMarkets();setInterval(loadMarkets,90000);

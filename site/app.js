const $=(s)=>document.querySelector(s);const esc=(s)=>String(s??'').replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt=(iso)=>iso?new Date(iso).toISOString().replace('T',' ').slice(0,16)+' UTC':'—';
const C=window.MAILOPS_CONTENT||{};
const stBadge=(s)=>{const m={ok:['b-live','PASS'],clean:['b-live','CLEAN'],missing:['b-blocked','MISSING'],fail:['b-blocked','FAIL'],LISTED:['b-blocked','LISTED'],warn:['b-you','WARN'],unreliable:['b-you','UNRELIABLE'],set:['b-you','SET PTR'],planned:['b-dim','PLANNED'],manual:['b-dim','MANUAL'],unknown:['b-dim','UNKNOWN'],setup:['b-build','SETUP NEEDED'],error:['b-blocked','ERROR'],'not-in-account':['b-you','NOT IN MAILGUN'],active:['b-live','ACTIVE'],partial:['b-you','PARTIAL'],'google-mx':['b-dim','Google MX'],'google-spf':['b-dim','Google SPF'],done:['b-live','DONE'],todo:['b-build','TODO'],doing:['b-bot','DOING'],blocked:['b-blocked','BLOCKED']};const e=m[s]||['b-dim',s];return `<span class="badge ${e[0]}">${esc(e[1])}</span>`};
const ownerTag=(o)=>{const m={'You':'b-you','Dev':'b-build','Bot':'b-bot','Team':'b-dim'};return `<span class="badge ${m[o]||'b-dim'}">${esc(o)}</span>`};
function renderPhases(host){host.innerHTML=C.phases.map(ph=>{const done=ph.items.filter(i=>i.status==='done').length,todo=ph.items.filter(i=>i.status==='todo'||i.status==='doing').length,blocked=ph.items.filter(i=>i.status==='blocked').length,tot=ph.items.length;
 const seg=(n,c)=>n?`<div class="${c}" style="flex:${n}"></div>`:'';
 return `<div class="phase" id="phase-${ph.num}"><div class="phase-head"><span class="phase-num">${esc(ph.num)}</span><span class="phase-title">${esc(ph.title)}</span><span class="phase-week">${esc(ph.week)}</span></div>
 <div class="phase-desc">${esc(ph.desc)}</div>
 <div class="phase-split-bar">${seg(done,'seg-done')}${seg(todo,'seg-todo')}${seg(blocked,'seg-blocked')}</div>
 <div class="mini-tag" style="margin-bottom:8px">${done}/${tot} done · ${todo} open · ${blocked} blocked</div>
 ${ph.items.map(i=>`<div class="item"><div class="item-ic">${i.status==='done'?'<span class="c-live">✓</span>':i.status==='blocked'?'<span class="c-blocked">✕</span>':'<span class="c-build">▸</span>'}</div><div><div class="item-t ${i.status==='done'?'done':''}">${esc(i.t)}</div>${i.d?`<div class="item-d">${esc(i.d)}</div>`:''}<div class="item-tags">${ownerTag(i.owner)}<span class="mini-tag">effort ${esc(i.effort||'S')}</span>${stBadge(i.status)}</div></div></div>`).join('')}</div>`}).join('')}
function renderTimeline(host){const weeks=[['W0','Buy · Verify · Connect · Warmup START','linear-gradient(90deg,#7c3aed,#a78bfa)'],['W1','Connect · Keys · DNS fixes','linear-gradient(90deg,#0891b2,#22d3ee)'],['W2','Warmup gates · List import','linear-gradient(90deg,#0891b2,#22d3ee)'],['W3','Graduation · first campaigns','linear-gradient(90deg,#059669,#34d399)'],['W4','Ramp begins','linear-gradient(90deg,#059669,#34d399)'],['W5–6','Ramp to 10–15k/day','linear-gradient(90deg,#059669,#34d399)'],['W7','Ramp to 20k+/day','linear-gradient(90deg,#d97706,#f59e0b)'],['W8','800k/month pace 🎯','linear-gradient(90deg,#d97706,#f59e0b)']];
 host.innerHTML=weeks.map(([w,p,g])=>`<div class="tl-seg"><div class="tl-week">${w}</div><div class="tl-phases">${p}</div><div class="tl-bar" style="background:${g}"></div></div>`).join('')}
function renderKnow(host){host.innerHTML=C.know.map(k=>`<div class="item"><div class="item-ic"><span class="c-you">P${k.p}</span></div><div><div class="item-t">${esc(k.t)}</div><div class="item-d">${esc(k.d)}</div></div></div>`).join('')}
function renderLog(host){host.innerHTML=(C.sessionLog||[]).slice().reverse().map(x=>`<div class="logrow"><div class="logdate">${esc(x.d)}</div><div class="logt">${esc(x.t)}</div></div>`).join('')}
function renderRules(host){host.innerHTML=(C.goldenRules||[]).map(r=>`<div class="rule"><b>${esc(r.id)} — ${esc(r.rule)}</b> — ${esc(r.detail)}</div>`).join('')}
let STATUS=null;async function loadStatus(){try{STATUS=await(await fetch('./data/status.json',{cache:'no-store'})).json()}catch(e){STATUS=null}return STATUS}
function statusMeta(){const g=STATUS&&STATUS.generatedAt?new Date(STATUS.generatedAt):null;const ageH=g?(Date.now()-g.getTime())/3600000:null;const next=g?new Date(g.getTime()+6*3600000):null;return{g,ageH,next,fresh:ageH!==null&&ageH<=7*24}}
// checklist (localStorage) — used on command-center.html
const LS='mailops-checklist-v1';let saved={};try{saved=JSON.parse(localStorage.getItem(LS)||'{}')}catch(e){saved={}}
const ckKey=(sec,i)=>sec+'::'+i;
function renderChecklist(host){if(!host||!C.checklist)return;host.innerHTML=C.checklist.map(g=>{const done=g.items.filter((it,i)=>saved[ckKey(g.sec,i)]).length;
 return `<div class="card" style="margin-bottom:14px"><h3>${esc(g.sec)} <span class="badge b-dim" style="margin-left:8px">${done}/${g.items.length}</span></h3><div class="progress-bar"><div class="progress-fill" style="width:${(done/g.items.length)*100}%"></div></div>${g.items.map((it,i)=>`<label class="chk ${saved[ckKey(g.sec,i)]?'done':''}"><input type="checkbox" data-k="${esc(ckKey(g.sec,i))}" ${saved[ckKey(g.sec,i)]?'checked':''}><span><span class="t">${esc(it)}</span></span></label>`).join('')}</div>`}).join('');
 host.querySelectorAll('input[type=checkbox]').forEach(cb=>cb.addEventListener('change',()=>{saved[cb.dataset.k]=cb.checked;localStorage.setItem(LS,JSON.stringify(saved));renderChecklist(host);updateReady()}))}
function checklistTotals(){let total=0,done=0;(C.checklist||[]).forEach(g=>g.items.forEach((it,i)=>{total++;if(saved[ckKey(g.sec,i)])done++}));return{total,done}}
function updateReady(){const t=checklistTotals();const el=$('#ready-kpi');if(el)el.textContent=t.total?Math.round(t.done/t.total*100)+'%':'—'}
// live DNS-over-HTTPS from the browser
async function doh(name,type){try{const r=await fetch(`https://dns.google/resolve?name=${encodeURIComponent(name)}&type=${type}`);const d=await r.json();return(d.Answer||[]).map(a=>String(a.data).replace(/^"|"$/g,''))}catch(e){return[]}}
const revIp=(ip)=>ip.split('.').reverse().join('.');
async function liveDomainCheck(dm){const out={};const mx=await doh(dm,'MX');out.mx=mx.length?(mx.some(x=>/google\.com/.test(x))?'google-mx':'ok'):'missing';
 const txt=await doh(dm,'TXT');const spf=txt.find(x=>x.startsWith('v=spf1'));out.spf=spf?(spf.includes('include:_spf.google.com')?'google-spf':'ok'):'missing';
 const dm2=await doh(`_dmarc.${dm}`,'TXT');out.dmarc=dm2.some(x=>x.startsWith('v=DMARC1'))?'ok':'missing';
 const link=await doh(`link.${dm}`,'CNAME');out.link=link.length?'ok':'missing';return out}
async function liveServerCheck(ip,zones){if(!ip)return null;const out={};const ptr=await doh(`${revIp(ip)}.in-addr.arpa`,'PTR');out.ptr=ptr.length?'ok':'missing';
 for(const z of zones){const a=await doh(`${revIp(ip)}.${z.zone}`,'A');const refused=a.some(x=>x.startsWith('127.255.255.'));out[z.name]=refused?'unreliable':(a.length?(z.severity==='BLOCKER'?'LISTED':'warn'):'clean')}return out}
function fleetConfig(){const d=[{domain:'lexarpephq.com',brand:'LEXARCANADA'},{domain:'lexarpepnational.com',brand:'LEXARCANADA'},{domain:'lexarpepresearch.com',brand:'LEXARCANADA'}];
 const s=[{name:'mta1',ip:''},{name:'mta2',ip:''},{name:'mta3',ip:''},{name:'mta4',ip:''}];
 const z=[{name:'Spamhaus ZEN',zone:'zen.spamhaus.org',severity:'BLOCKER'},{name:'Barracuda',zone:'b.barracudacentral.org',severity:'BLOCKER'},{name:'SpamCop',zone:'bl.spamcop.net',severity:'BLOCKER'},{name:'UCEPROTECT L1',zone:'dnsbl-1.uceprotect.net',severity:'WARN'}];
 if(STATUS&&STATUS.domains&&STATUS.domains.length)d=STATUS.domains.map(x=>({domain:x.domain,brand:x.brand||''}));
 if(STATUS&&STATUS.servers&&STATUS.servers.length)s=STATUS.servers.map(x=>({name:x.name,ip:x.ip||''}));
 return{domains:d,servers:s,zones:z}}
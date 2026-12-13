// VulnPulse - app logic (needs data.js loaded first)
{
// ===== EDIT YOUR LINKS HERE =====
// Leave a link empty ("") and its button shows "Link coming soon".
const LINKS = {
  github:  "https://github.com/nhahub/NHA-5-223",
  telegram: "https://t.me/vulnplusebot",   // VulnPulse Telegram bot (n8n)
  powerbi: "",   // Power BI "Publish to web" link
  excel:   "",   // OneDrive "Embed" link for VulnPulse_Excel.xlsx
  tableau: ""    // Tableau Public link
};
// =================================
const M = window.VP_DATA;
const INFO = {
"CWE-79":["Cross-site scripting (XSS)","Hackers hide code in your pages that then runs on your visitors' screens.",["Escape all output by context (HTML, attribute, JS)","Add a Content-Security-Policy header","Use a template engine that auto-escapes"]],
"CWE-89":["SQL injection","Text typed into your site tricks your database into leaking or deleting data.",["Use parameterized queries / prepared statements only","Give the app DB user minimum rights","Validate input types"]],
"CWE-787":["Out-of-bounds write","The program writes data outside the space it was given, which can hand a hacker full control.",["Keep OS, browser and apps patched","Use memory-safe languages or safe libraries","Turn on compiler hardening (ASLR, stack canaries)"]],
"CWE-862":["Missing authorization","A page or API action forgets to check if the user is allowed to do it.",["Check permissions on the server for every action","Deny by default","Test with a low-privilege account"]],
"CWE-352":["Cross-site request forgery (CSRF)","A bad website secretly makes a logged-in user click buttons on your site.",["Use anti-CSRF tokens on every form","Set cookies SameSite=Lax or Strict","Re-ask password for sensitive actions"]],
"CWE-416":["Use after free","The program keeps using a piece of memory it already threw away, and a hacker can slip in there.",["Patch quickly, especially browsers and OS","Use memory-safe languages where possible","Run fuzzing on C/C++ code"]],
"CWE-125":["Out-of-bounds read","The program reads outside its space, leaking secrets or crashing.",["Patch affected software","Bounds-check all buffer access","Fuzz file and network parsers"]],
"CWE-476":["NULL pointer dereference","The program follows a blank address and crashes, so the service goes down.",["Patch","Check pointers before use","Add crash monitoring and auto-restart"]],
"CWE-22":["Path traversal","Hackers ask for a file name that walks outside the allowed folder to reach private files.",["Never build file paths from raw user input","Use an allow-list of file names","Resolve the path and check it stays inside the base folder"]],
"CWE-121":["Stack buffer overflow","Too much data spills over and lets a hacker run their own commands.",["Patch firmware and software","Use safe string functions","Enable stack protection when compiling"]],
"CWE-200":["Sensitive data exposure","The system reveals information it should not (keys, users, internal details).",["Hide stack traces and debug pages","Return only needed fields in APIs","Review logs and error messages"]],
"CWE-78":["OS command injection","Typed text ends up as a command to the computer, so the hacker gives the orders.",["Never pass user input to the shell","Use library calls instead of shell commands","Allow-list allowed values"]],
"CWE-284":["Improper access control","Access rules are missing or wrong, so the wrong people get in.",["Map who can access what and enforce it centrally","Remove default/open access","Audit permissions regularly"]],
"CWE-94":["Code injection","Attacker input is run as code by the application.",["Never eval() user input","Disable dangerous template features","Keep frameworks and plugins updated"]],
"CWE-434":["Unrestricted file upload","Hackers upload a file that is really a program, then run it on your server.",["Allow-list file types and check content","Store uploads outside the web root","Rename files and block execution in upload folder"]],
"CWE-20":["Improper input validation","Input is not checked properly, opening the door to many other bugs.",["Validate type, length and format on the server","Reject, don't try to fix, bad input","Use schema validation for APIs"]],
"CWE-120":["Classic buffer overflow","Data is poured into a box without checking if it fits, so it overflows.",["Patch","Use size-checked copy functions","Compile with hardening flags"]],
"CWE-122":["Heap buffer overflow","Too much data spills into nearby memory and can hand over control.",["Patch","Use memory-safe code","Fuzz parsers"]],
"CWE-77":["Command injection","Input is placed into a command that another program runs.",["Avoid building commands from input","Escape and allow-list arguments","Run services with least privilege"]],
"CWE-502":["Unsafe deserialization","The app trusts a package of data from outside and unpacks a hidden attack inside it.",["Never deserialize untrusted data","Use JSON with strict schemas instead","Patch Java/.NET libraries quickly"]],
"CWE-400":["Resource exhaustion (DoS)","Attackers make the system use up CPU, memory or disk until it stops.",["Set rate limits and timeouts","Limit request and file sizes","Monitor and auto-scale"]],
"CWE-863":["Incorrect authorization","Permission checks exist but are wrong, letting users do too much.",["Test every role against every action","Centralize authorization logic","Deny by default"]],
"CWE-269":["Privilege escalation","A normal user or process can gain admin/system rights.",["Patch OS quickly","Remove local admin rights from users","Run services with least privilege"]],
"CWE-401":["Memory leak","Memory is never freed; system slows or crashes over time.",["Patch","Monitor memory use","Restart services on schedule if needed"]],
"CWE-918":["Server-side request forgery (SSRF)","A hacker tricks your server into opening internal pages it should never show.",["Allow-list outgoing URLs","Block internal IPs and metadata endpoint","Use IMDSv2 on cloud"]],
"CWE-74":["Injection (general)","Input is passed to another component (template, query, header) without cleaning.",["Separate data from commands","Encode output for each target","Validate input"]],
"CWE-287":["Broken authentication","Login checks can be bypassed or are too weak.",["Use MFA","Use a proven auth library","Lock or slow down repeated failures"]],
"CWE-119":["Memory buffer error","A memory mistake that can crash the program or let a hacker take over.",["Patch","Use memory-safe languages","Enable OS exploit protections"]],
"CWE-639":["Peeking at other users' data","Changing a number in the web address shows someone else's account.",["Check record owner on every request","Use random IDs","Test APIs with two accounts"]],
"CWE-190":["Integer overflow","A number gets too big and flips around, like a car odometer, causing wrong sizes.",["Patch","Use checked arithmetic","Validate sizes from input"]],
"CWE-770":["No limits on resources","System allocates without limits, easy to overload.",["Set quotas and rate limits","Limit connections per client","Cap upload and request sizes"]],
"CWE-276":["Bad default permissions","Files or services installed with too-open permissions.",["Review install permissions","Harden default configs","Scan with a config benchmark (CIS)"]],
"CWE-362":["Race condition","Two things happen at the same moment and the system gets confused in an unsafe way.",["Patch","Use locks / atomic operations","Test concurrent requests"]],
"CWE-306":["Missing authentication","An important function works without logging in at all.",["Require login for every admin and API function","Do not expose management interfaces to the internet","Scan for open endpoints"]],
"CWE-798":["Hard-coded passwords/keys","Passwords or keys are built into the code or firmware.",["Change all default passwords","Store secrets in a vault, not code","Scan repos for secrets"]],
"CWE-532":["Secrets in log files","Sensitive data like tokens or passwords is written to logs.",["Mask secrets before logging","Restrict who can read logs","Set log retention"]],
"CWE-285":["Improper authorization","Authorization is checked incorrectly or not enforced.",["Enforce checks on the server","Deny by default","Review roles"]],
"CWE-427":["Unsafe search path (DLL hijacking)","The program picks up a file from a folder where a hacker can drop a fake one.",["Patch","Use full paths when loading libraries","Lock down writable folders in PATH"]],
"CWE-601":["Open redirect","Your site redirects users to any URL, used in phishing.",["Allow-list redirect targets","Use relative paths only","Warn before leaving the site"]],
"CWE-732":["Wrong permissions on critical files","Important files or keys can be read or changed by others.",["Restrict permissions on config and key files","Audit file permissions","Run apps as separate users"]]
};
const PLAIN={"CWE-79":"Poisoned web pages","CWE-89":"Database tricked by typed text","CWE-787":"Memory overflow takeover","CWE-862":"No one checks permission","CWE-352":"Fake clicks from another site","CWE-416":"Reused thrown-away memory","CWE-125":"Reading memory it shouldn't","CWE-476":"Crash on a blank address","CWE-22":"Sneaking into private folders","CWE-121":"Overflowing data box","CWE-200":"Leaking private information","CWE-78":"Hacker gives the computer orders","CWE-284":"Wrong people let in","CWE-94":"Hacker's code gets run","CWE-434":"Dangerous file uploads","CWE-20":"Unchecked input","CWE-120":"Overflowing data box","CWE-122":"Memory spill-over","CWE-77":"Hidden commands in input","CWE-502":"Trojan data packages","CWE-400":"Overloading until it crashes","CWE-863":"Permission check gets it wrong","CWE-269":"Normal user becomes admin","CWE-401":"Slow memory leak","CWE-918":"Server tricked into fetching secrets","CWE-74":"Sneaky input injection","CWE-287":"Login that can be bypassed","CWE-119":"Memory mistakes","CWE-639":"Peeking at other users' data","CWE-190":"Numbers that flip around","CWE-770":"No limits, easy to flood","CWE-276":"Doors left open by default","CWE-362":"Timing confusion","CWE-306":"No login needed at all","CWE-798":"Passwords hidden in the code","CWE-532":"Secrets written in logs","CWE-285":"Broken permission rules","CWE-427":"Fake file swap","CWE-601":"Links that redirect to scam sites","CWE-732":"Important files open to all"};
const nm2=c=>PLAIN[c]||(INFO[c]||[c])[0];
const SYS = {web:["Website / web app",[79,89,352,22,434,862,863,639,918,601,94,74,287,306,200,284,502,77,78,20,798,285,400]],
api:["API / backend",[862,863,639,287,306,918,89,502,200,284,400,770,20,94]],
win:["Windows PCs",[787,416,125,476,122,121,120,190,269,362,427,20,200,401,732,276,119]],
lin:["Linux servers",[787,416,125,476,269,362,401,400,770,190,284,22,78,732,276,20,119]],
mob:["Mobile app / phones",[200,532,284,862,787,416,20,285,276,732,125]],
net:["Routers / firewalls / VPN",[78,77,121,120,787,287,306,798,22,20,284,94,119,400,770,269]],
iot:["IoT / cameras / smart devices",[78,77,121,120,798,287,306,22,787,119,20,400]],
db:["Database server",[89,287,284,862,200,269]],
cld:["Cloud / containers",[918,502,284,862,863,276,732,532,798,200,306,94]]};
const STK = {php:["PHP",[79,89,22,434,94,352,639]],wp:["WordPress",[79,352,862,89,434,639]],java:["Java",[502,94,918,22,400]],
js:["JavaScript / Node",[79,94,400,918,22,601]],py:["Python",[94,502,22,918,78]],cpp:["C / C++",[787,416,125,476,121,122,120,190,401,119,362]],
net:[".NET",[502,79,22,89]]};
const FEA = {login:["User login",[287,306,798,862,863,639,285,352,601]],up:["File upload",[434,22,94]],form:["Forms / user input",[79,89,77,78,74,20,94]],
adm:["Admin panel",[862,269,284,306,352]],imp:["Imports data / files",[502,20,918,400,770,22]]};
const NET = {yes:"Yes",no:"No"}, PAT = {wk:"Weekly",mo:"Monthly",rar:"Rarely"};
const PRE = [["Small PHP shop","A small online store website",{sys:["web","db"],stk:["php"],fea:["login","form","up","adm"],net:"yes",pat:"mo"}],
["Office Windows network","Computers in a normal office",{sys:["win","net"],stk:[],fea:["login"],net:"no",pat:"mo"}],
["Home router & cameras","Your home Wi-Fi box and smart cameras",{sys:["net","iot"],stk:[],fea:["login","adm"],net:"yes",pat:"rar"}],
["Java API on cloud","An app's behind-the-scenes server online",{sys:["api","cld","lin"],stk:["java"],fea:["login","imp"],net:"yes",pat:"wk"}]];

function score(p){
 const rel={}, why={};
 const add=(src,lst,w)=>p[src].forEach(k=>{const d=lst[k];d[1].forEach(n=>{const c="CWE-"+n;if(!C[c])return;rel[c]=(rel[c]||0)+w;(why[c]=why[c]||[]).push(d[0]);});});
 add("sys",SYS,1); add("stk",STK,.6); add("fea",FEA,.8);
 const mr=Math.max(1,...Object.values(rel));
 const xw=p.pat==="rar"?1.3:p.pat==="wk"?.8:1;
 return Object.keys(rel).map(c=>{const d=C[c];
  const L=Math.log(d.pred27)/Math.log(maxP), E=Math.min(1,(.5*d.expl/maxX+.5*(d.epss||0)/maxE)*xw), S=(d.cvss||5)/10;
  const ex=p.net==="yes"?.6+.4*d.net/100:1-.5*d.net/100;
  const s=Math.min(100,100*Math.min(1,rel[c]/mr)**.5*(.4*L+.35*E+.25*S)*ex*1.25);
  return {c,d,s,why:[...new Set(why[c])]};}).sort((a,b)=>b.s-a.s);
}
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt = n => Math.round(n).toLocaleString("en-US");
const C = M.cwe, keys = Object.keys(C);
const maxP = Math.max(...keys.map(k=>C[k].pred27)), maxX = Math.max(...keys.map(k=>C[k].expl)), maxE = Math.max(...keys.map(k=>C[k].epss||0));
const level = s => s>=70?["Critical","var(--red)"]:s>=55?["High","var(--amb)"]:s>=40?["Medium","var(--yel)"]:["Low","var(--teal)"];
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- state ---------- */
const EMPTY = () => ({sys:[],stk:[],fea:[],net:null,pat:null});
let A = EMPTY(), mode = "quick", step = 0, cur = 0, top = [];
try { const s = JSON.parse(localStorage.getItem("vp_answers")); if (s && Array.isArray(s.sys)) A = Object.assign(EMPTY(), s); } catch(e) {}
const save = () => { try { localStorage.setItem("vp_answers", JSON.stringify(A)); } catch(e) {} };

/* ---------- questions ---------- */
const SUB = {web:"Any site people visit",api:"The server behind an app",win:"Laptops and office PCs",lin:"Servers running Linux",mob:"Phones or a phone app",
 net:"Wi-Fi box, firewall, VPN",iot:"Cameras, smart TVs, gadgets",db:"Where your data is kept",cld:"AWS, Azure, Docker and similar",
 login:"Accounts and passwords",up:"People can send you files",form:"Typing, search, comments",adm:"A control page for admins",imp:"Loading data in bulk"};
const Q = {
 sys:{t:"What do you use or run?",h:"Pick all that fit.",multi:true,o:Object.fromEntries(Object.entries(SYS).map(([k,v])=>[k,[v[0],SUB[k]]]))},
 stk:{t:"What is it built with?",h:"Skip if you don't know.",multi:true,o:Object.fromEntries(Object.entries(STK).map(([k,v])=>[k,[v[0],""]]))},
 fea:{t:"What can people do on it?",h:"Pick all that fit, or skip.",multi:true,o:Object.fromEntries(Object.entries(FEA).map(([k,v])=>[k,[v[0],SUB[k]]]))},
 net:{t:"Can anyone on the internet reach it?",h:"Pick one.",multi:false,o:{yes:["Yes","It's online for everyone"],no:["No","Only inside the home or office"]}},
 pat:{t:"How fast do you install updates?",h:"Pick one.",multi:false,o:{wk:["Within a week","Updates go in fast"],mo:["Within a month","Updates go in sometimes"],rar:["Rarely","Updates wait or never happen"]}}
};
const FLOW = {quick:["sys","net","pat"], adv:["sys","stk","fea","net","pat"]};

function drawStep(){
 const f = FLOW[mode], k = f[step], q = Q[k];
 $("bar").style.width = ((step+1)/f.length*100)+"%";
 $("stepno").textContent = `Question ${step+1} of ${f.length}`;
 const sel = v => q.multi ? A[k].includes(v) : A[k]===v;
 $("q").innerHTML = `<h2>${esc(q.t)}</h2><p class="hint">${esc(q.h)}</p><div class="opts">${Object.entries(q.o).map(([v,[l,s]])=>
  `<button type="button" class="opt${q.multi?"":" radio"}${sel(v)?" on":""}" data-v="${v}" aria-pressed="${sel(v)}"><span class="tick"></span><span>${esc(l)}${s?`<small>${esc(s)}</small>`:""}</span></button>`).join("")}</div>`;
 $("q").style.animation="none"; $("q").offsetWidth; $("q").style.animation="";
 $("back").style.visibility = step ? "visible" : "hidden";
 const last = step === f.length-1;
 $("next").textContent = last ? "See my risk" : "Next";
 $("next").disabled = (k==="sys" && !A.sys.length) || (!q.multi && !A[k]);
 document.querySelectorAll("#mode button").forEach(b=>b.classList.toggle("on", b.dataset.m===mode));
}
$("q").addEventListener("click", e=>{
 const b = e.target.closest(".opt"); if(!b) return;
 const k = FLOW[mode][step], q = Q[k], v = b.dataset.v;
 if (q.multi) { const i = A[k].indexOf(v); i<0 ? A[k].push(v) : A[k].splice(i,1); }
 else A[k] = v;
 save(); drawStep();
 if (!q.multi) setTimeout(()=>{ if (FLOW[mode][step]===k) go(1); }, RM?0:350);
});
function go(d){
 const f = FLOW[mode];
 if (d>0 && step===f.length-1) { finish(); return; }
 step = Math.max(0, Math.min(f.length-1, step+d)); drawStep();
}
function finish(){ if(!A.net) A.net="yes"; if(!A.pat) A.pat="mo"; save(); cur=0; location.hash="results"; }
$("next").onclick = ()=>go(1);
$("back").onclick = ()=>go(-1);
$("clr").onclick = ()=>{ A = EMPTY(); step = 0; save(); drawStep(); };
$("mode").addEventListener("click", e=>{ const b=e.target.closest("button"); if(!b) return; mode=b.dataset.m; step=0; drawStep(); });
$("pre").innerHTML = PRE.map((p,i)=>`<button type="button" data-i="${i}">${esc(p[0])}<small>${esc(p[1])}</small></button>`).join("");
$("pre").addEventListener("click", e=>{ const b=e.target.closest("button"); if(!b) return;
 const p = PRE[+b.dataset.i][2]; A = {sys:[...p.sys],stk:[...p.stk],fea:[...p.fea],net:p.net,pat:p.pat}; mode="adv"; save(); cur=0; location.hash="results"; });

/* ---------- results ---------- */
function results(){
 top = score(A).slice(0,6);
 if (!top.length) { location.hash="check"; return; }
 const avg = top.slice(0,5).reduce((a,b)=>a+b.s,0)/Math.min(5,top.length), [lv,col] = level(avg);
 const exp = top.reduce((a,b)=>a+b.d.pred27,0);
 $("sum").innerHTML = `<div class="gauge" id="g" style="--p:0;--c:${col}"><div><span><b id="gn">0</b><br><small class="mut">/ 100</small></span></div></div>
 <div style="flex:1 1 280px"><h2>${lv} risk: “${esc(nm2(top[0].c))}” is your top risk</h2>
 <p class="mut">~${fmt(exp)} new holes of these 6 types are expected in 2027. Go through them one by one.</p>
 <div class="sbtn"><a class="ghost" href="#check" style="text-decoration:none;display:inline-flex;align-items:center">Edit answers</a><button type="button" class="ghost" id="restart">Start over</button></div></div>`;
 countTo(avg, v=>{ $("g").style.setProperty("--p",v); $("gn").textContent=Math.round(v); });
 $("side").innerHTML = top.map((t,i)=>`<button type="button" data-i="${i}"><span class="rk">${i+1}</span><span class="nm">${esc(nm2(t.c))}</span><span class="lv" style="background:${level(t.s)[1]}"></span></button>`).join("");
 $("restart").onclick = ()=>{ A=EMPTY(); save(); step=0; location.hash="check"; };
 show(Math.min(cur, top.length-1));
}
function show(i){
 cur = i; const t = top[i], d = t.d, inf = INFO[t.c] || [t.c,"",[]], [l2,c2] = level(t.s);
 document.querySelectorAll("#side button").forEach((b,j)=>{ b.classList.toggle("on", j===i); b.setAttribute("aria-current", j===i?"true":"false"); });
 const yrs = Object.keys(d.yearly), LB = M.meta.labelled_by_year, vals = [...yrs.map(y=>100*d.yearly[y]/LB[y]), d.share27], mx = Math.max(...vals);
 const tr = d.trend_pts_per_year>0.1?"Rising":d.trend_pts_per_year<-0.1?"Falling":"Steady";
 $("detail").innerHTML = `<div class="dgrid"><div>
  <div class="dtop"><h3>${esc(nm2(t.c))}<span class="expert">${esc(inf[0])} (${esc(t.c)})</span></h3><span class="tag" style="background:${c2}">${l2} · ${t.s.toFixed(0)}</span></div>
  <p class="why">Because: ${esc(t.why.join(", "))}</p>
  <p style="margin:0">${esc(inf[1])}</p>
  <div class="stats4"><div><b>${fmt(d.pred27)}</b><span>expected 2027</span></div><div><b>${d.expl.toFixed(1)}%</b><span>used by hackers</span></div><div><b>${d.cvss??"–"}</b><span>damage /10</span></div><div><b>${tr}</b><span>trend</span></div></div>
  <div class="barcap">% of all holes per year (27 = forecast)</div>
  <div class="bars">${vals.map((v,j)=>`<i class="${j===vals.length-1?"f":""}" style="height:${(v/mx*100).toFixed(1)}%;animation-delay:${j*40}ms" title="${j<yrs.length?yrs[j]:"2027 forecast"}: ${v.toFixed(1)}%"></i>`).join("")}</div>
  <div class="yrs">${yrs.map(y=>`<span>${y.slice(2)}</span>`).join("")}<span class="fy">27</span></div>
 </div>
 <div class="recs"><h4>How to fix it</h4><ol>${inf[2].map(x=>`<li>${esc(x)}</li>`).join("")}</ol>
  ${d.kev_examples.length?`<p class="hx">Hacked this way: ${esc(d.kev_examples.slice(0,3).join("; "))}</p>`:""}</div></div>
 <div class="dnav"><button type="button" class="ghost" id="prv"${i?"":" disabled"}>Previous</button><span class="mut small">${i+1} of ${top.length}</span>
 ${i<top.length-1?`<button type="button" class="prim" id="nxt">Next risk</button>`:`<a class="prim" href="#learn" style="text-decoration:none;display:inline-flex;align-items:center">See device tips</a>`}</div>`;
 $("detail").style.animation="none"; $("detail").offsetWidth; $("detail").style.animation="";
 $("prv").onclick = ()=>show(i-1);
 if ($("nxt")) $("nxt").onclick = ()=>show(i+1);
}
$("side").addEventListener("click", e=>{ const b=e.target.closest("button"); if(b) show(+b.dataset.i); });
document.addEventListener("keydown", e=>{ if ($("v-results").hidden || !top.length || e.target.closest("input,textarea")) return;
 if (e.key==="ArrowRight" && cur<top.length-1) show(cur+1); if (e.key==="ArrowLeft" && cur>0) show(cur-1); });

/* ---------- animation helper ---------- */
function countTo(target, cb, ms=1100){
 if (RM) { cb(target); return; }
 const t0 = performance.now();
 const tick = now => { const k = Math.min(1,(now-t0)/ms), e = 1-(1-k)**3; cb(target*e); if (k<1) requestAnimationFrame(tick); };
 requestAnimationFrame(tick);
}

/* ---------- home ---------- */
const ICON = {
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', bars:'<path d="M3 3v18h18M7 15l4-4 3 3 6-7"/>', fore:'<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
 chat:'<path d="M21 12a8 8 0 0 1-12 7l-5 1 1-4a8 8 0 1 1 16-4z"/>', send:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>', pulse:'<path d="M3 12h4l3-7 4 14 3-7h4"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', talk:'<path d="M4 6h16v10H8l-4 4z"/>', free:'<path d="M12 2l3 7h7l-6 4 2 7-6-4-6 4 2-7-6-4h7z"/>',
 lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', key:'<circle cx="7" cy="15" r="4"/><path d="M10 12l10-10M16 6l3 3"/>', up:'<path d="M12 19V5M5 12l7-7 7 7"/>',
 save:'<path d="M5 3h11l3 3v15H5zM8 3v6h8M8 21v-7h8v7"/>', door:'<path d="M5 21V3h11v18M16 21h3M12 12h.01"/>', min:'<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',
 phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>', pc:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
 wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 13a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0M12 20h.01"/>', cam:'<rect x="2" y="7" width="14" height="10" rx="2"/><path d="M16 11l6-3v8l-6-3"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>', cloud:'<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9z"/>'
};
ICON.xl='<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>';
const ic = k => `<div class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg></div>`;
ICON.git='<path d="M9 19c-4 1.5-4-2-6-2.5M15 22v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V22"/>';
const FAM = [["chart","Power BI dashboard","The full picture of 10 years of holes","powerbi","Open dashboard"],["bars","Tableau dashboard","How holes grew, year by year","tableau","Open dashboard"],["xl","Excel dashboard","Pivot charts with year and severity slicers","excel","Open dashboard"],
 ["fore","2027 forecast","Our model that predicts new holes"],["chat","Chatbot","Ask about any CVE or vendor on Telegram","telegram","Open the chatbot"],["pulse","Risk check","Your personal forecast",null,null,true]];
$("fam").innerHTML = FAM.map(([i,t,s,lk,go,h])=> lk
 ? `<a class="fcard" href="#" data-link="${lk}" target="_blank" rel="noopener">${ic(i)}<b>${esc(t)}</b><span>${esc(s)}</span><span class="go">${esc(go)}</span></a>`
 : `<div class="fcard${h?" here":""}">${ic(i)}<b>${esc(t)}${h?"<em>You are here</em>":""}</b><span>${esc(s)}</span></div>`).join("");
/* external links: real link opens in a new tab, empty link shows a message */
let tt;
function toast(msg){ const t=$("toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(tt); tt=setTimeout(()=>t.classList.remove("show"),1800); }
const okLink = u => /^https:\/\//.test(u||"");
document.querySelectorAll("[data-link]").forEach(a=>{ const u=LINKS[a.dataset.link]; if (okLink(u)) a.href=u; });
document.addEventListener("click", e=>{ const a=e.target.closest("[data-link]"); if (!a || okLink(LINKS[a.dataset.link])) return; e.preventDefault();
 if (a.dataset.link==="powerbi" || a.dataset.link==="tableau" || a.dataset.link==="excel") { dtab = a.dataset.link; dpage = 0; dlive = false; location.hash = "dash"; drawDash(); }
 else toast("Link coming soon"); });
$("s-day").dataset.n = Math.round(M.meta.total_2027/365);
$("s-types").dataset.n = keys.length;
$("s-acc").dataset.n = M.meta.backtest.top10_hit; $("s-acc").dataset.suf = "/10";
function countHome(){ document.querySelectorAll("#v-home .cnt").forEach(el=>countTo(+el.dataset.n, v=>el.textContent=fmt(v)+(el.dataset.suf||""), 1400)); }

/* ---------- learn ---------- */
const WHY = [["user","Made for you","Your answers decide which risks you see."],["db","Real data","10 years of public holes, plus lists of real attacks."],
 ["fore","Looks ahead","Shows what is coming in 2027, not only the past."],["talk","Plain words","No security degree needed."],["eye","Shows the fix","Every risk comes with clear steps."],["free","Free and offline","One file. Open it anywhere."]];
const TIPS = [["up","Update fast","Most attacks use holes that already have a fix."],["lock","Turn on 2-step login","A stolen password alone is no longer enough."],
 ["key","One password per account","Use a password manager to remember them."],["save","Keep backups","One copy offline, so ransomware can't reach it."],
 ["door","Hide admin pages","Never leave control pages open to the internet."],["min","Give less access","People and apps get only what they need."]];
const DEV = [["phone","Phone","mob",["Install updates when asked","Get apps only from the official store","Check which apps see your camera and location"]],
 ["pc","Laptop or PC","win",["Turn on automatic updates","Don't use an admin account every day","Keep the built-in antivirus on"]],
 ["wifi","Home router","net",["Change the default password","Update its firmware","Turn off remote admin and WPS"]],
 ["cam","Smart cameras and gadgets","iot",["Change default passwords","Put them on a guest Wi-Fi","Update or replace old devices"]],
 ["globe","Website","web",["Update the site and all plugins","Check everything users type in","Keep backups and use HTTPS"]],
 ["cloud","Cloud and servers","cld",["Use 2-step login on every account","Give each service only what it needs","Never leave storage or admin panels public"]]];
function topFor(sys){ const r = score({sys:[sys],stk:[],fea:[],net:"yes",pat:"mo"}); return r.length ? nm2(r[0].c) : ""; }
const LP = {
 why: ()=>`<div class="lgrid">${WHY.map(([i,t,s])=>`<div class="lc">${ic(i)}<h3>${esc(t)}</h3><p>${esc(s)}</p></div>`).join("")}</div>`,
 tips: ()=>`<div class="lgrid">${TIPS.map(([i,t,s])=>`<div class="lc">${ic(i)}<h3>${esc(t)}</h3><p>${esc(s)}</p></div>`).join("")}</div>`,
 rec: ()=>{ const r = keys.filter(k=>INFO[k] && C[k].pred27>=1000).sort((a,b)=>C[b].expl-C[a].expl).slice(0,8), mx = C[r[0]].expl;
  return `<p class="mut">Out of every 100 holes of each type, how many hackers really used. Fix these first.</p>
  ${r.map(k=>`<div class="hrow"><span>${esc(nm2(k))}</span><i style="width:${(C[k].expl/mx*45).toFixed(1)}%"></i><span>${C[k].expl.toFixed(1)}%</span></div>`).join("")}`; },
 dev: ()=>`<div class="lgrid">${DEV.map(([i,t,s,l])=>`<div class="lc">${ic(i)}<h3>${esc(t)}</h3><ul>${l.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><span class="top1">Top risk: ${esc(topFor(s))}</span></div>`).join("")}</div>`
};
let ltab = "why";
function drawLearn(){ document.querySelectorAll("#ltabs button").forEach(b=>b.classList.toggle("on", b.dataset.l===ltab)); $("lpane").innerHTML = LP[ltab](); $("lpane").style.animation="none"; $("lpane").offsetWidth; $("lpane").style.animation=""; }
$("ltabs").addEventListener("click", e=>{ const b=e.target.closest("button"); if(b){ ltab=b.dataset.l; drawLearn(); } });

/* ---------- how ---------- */
$("t27").textContent = fmt(M.meta.total_2027);
const bw = M.meta.backtest.by_w, mxw = Math.max(...Object.values(bw));
const WN = {"0.0":"Same slice size (chosen)","0.25":"25% trend","0.5":"50% trend","0.75":"75% trend","1.0":"Straight line"};
$("bt").innerHTML = Object.entries(bw).map(([w,v])=>`<div class="row"><span>${WN[w]||w}</span><i class="${w==="0.0"?"best":""}" style="width:${(v/mxw*55).toFixed(1)}%"></i><span>${v.toFixed(2)}</span></div>`).join("");
$("hit").textContent = `${M.meta.backtest.top10_hit}/10 top types right for ${M.meta.last_year}.`;
$("lab").textContent = fmt(M.meta.labelled_last);

/* ---------- footer info ---------- */
$("info").onclick = e=>{ e.stopPropagation(); const o = $("pop").hidden; $("pop").hidden = !o; $("info").setAttribute("aria-expanded", o); };
document.addEventListener("click", e=>{ if (!e.target.closest("#foot")) { $("pop").hidden = true; $("info").setAttribute("aria-expanded", false); } });

/* ---------- dashboard: the real Tableau and Power BI dashboards ---------- */
const SNAPS = window.VP_SNAPS || {tableau:[], powerbi:[], excel:[]};
const DSRC = {
 tableau: {name:"Tableau", file:"VulnPulse_Tableau.twbx", link:"tableau"},
 powerbi: {name:"Power BI", file:"VulnPulse_DashboardFINALDEPI.pbix", link:"powerbi"},
 excel: {name:"Excel", file:"VulnPulse_Excel.xlsx", link:"excel"}
};
let dtab = "tableau", dpage = 0, dlive = false;
/* a Tableau Public / Power BI "Publish to web" link becomes a live, clickable embed */
function embedUrl(src){ const u = LINKS[DSRC[src].link]; if (!okLink(u)) return "";
 if (src==="tableau" && /public\.tableau\.com/.test(u)) return u.split("?")[0] + "?:showVizHome=no&:embed=true&:toolbar=yes";
 return u; }
function drawDash(){
 document.querySelectorAll("#dtabs button").forEach(b=>b.classList.toggle("on", b.dataset.d===dtab));
 const S = SNAPS[dtab] || [], live = embedUrl(dtab);
 if (dpage >= S.length) dpage = 0;
 let body;
 if (dlive && live) body = `<div class="live"><iframe src="${esc(live)}" title="${esc(DSRC[dtab].name)} dashboard (live)" loading="lazy" allowfullscreen></iframe></div>`;
 else if (!S.length) body = `<p class="mut">No pages yet.</p>`;
 else { const [t,src] = S[dpage];
  body = `<div class="pgs" role="tablist">${S.map(([n],i)=>`<button type="button" data-p="${i}" class="${i===dpage?"on":""}" aria-selected="${i===dpage}">${esc(n)}</button>`).join("")}</div>
  <figure class="shot"><img src="${src}" alt="${esc(DSRC[dtab].name)} dashboard: ${esc(t)}" id="shotimg"><figcaption><span>${esc(t)}</span><span class="mut">Click to view full screen</span></figcaption></figure>
  <div class="dnav"><button type="button" class="ghost" id="pprev"${dpage?"":" disabled"}>Previous page</button><span class="mut small">${dpage+1} of ${S.length}</span><button type="button" class="prim" id="pnext"${dpage<S.length-1?"":" disabled"}>Next page</button></div>`; }
 $("dpane").innerHTML = `<div class="dhead"><p class="mut">The real ${esc(DSRC[dtab].name)} dashboard from our project (<b>${esc(DSRC[dtab].file)}</b>).</p>
  <div class="mode2">${live?`<button type="button" data-l="0" class="${dlive?"":"on"}">Pages</button><button type="button" data-l="1" class="${dlive?"on":""}">Live (needs internet)</button>`:""}</div></div>` + body;
 $("dpane").style.animation="none"; $("dpane").offsetWidth; $("dpane").style.animation="";
}
$("dtabs").addEventListener("click", e=>{ const b=e.target.closest("button"); if(b){ dtab=b.dataset.d; dpage=0; dlive=false; drawDash(); } });
$("dpane").addEventListener("click", e=>{
 const p = e.target.closest(".pgs button"); if (p) { dpage = +p.dataset.p; drawDash(); return; }
 if (e.target.id==="pprev" && dpage>0) { dpage--; drawDash(); return; }
 if (e.target.id==="pnext") { dpage++; drawDash(); return; }
 const m = e.target.closest(".mode2 button"); if (m) { dlive = m.dataset.l==="1"; drawDash(); return; }
 if (e.target.id==="shotimg") { $("lbimg").src = e.target.src; $("lbcap").textContent = e.target.alt; $("lb").hidden = false; $("lbx").focus(); }
});
const closeLb = ()=>{ $("lb").hidden = true; $("lbimg").removeAttribute("src"); };
$("lb").addEventListener("click", e=>{ if (e.target.id!=="lbimg") closeLb(); });
document.addEventListener("keydown", e=>{
 if (e.key==="Escape" && !$("lb").hidden) { closeLb(); return; }
 if ($("v-dash").hidden || dlive) return;
 const S = SNAPS[dtab]||[], open = !$("lb").hidden;
 if (e.key==="ArrowRight" && dpage<S.length-1) { dpage++; drawDash(); if (open) $("lbimg").src = S[dpage][1]; }
 if (e.key==="ArrowLeft" && dpage>0) { dpage--; drawDash(); if (open) $("lbimg").src = S[dpage][1]; }
});

/* ---------- router (tabs) ---------- */
const VIEWS = ["home","check","results","dash","learn","how"];
function moveInk(){ const a = document.querySelector("#tabs a.on"), ink = $("ink");
 if (!a) { ink.style.width = 0; return; } ink.style.left = a.offsetLeft+"px"; ink.style.width = a.offsetWidth+"px"; }
function route(){
 let v = location.hash.slice(1); if (!VIEWS.includes(v)) v = "home";
 if (v==="results" && !A.sys.length) v = "check";
 VIEWS.forEach(x=>$("v-"+x).hidden = x!==v);
 const tab = v==="results" ? "check" : v;
 document.querySelectorAll("#tabs a").forEach(a=>{ const on = a.dataset.v===tab; a.classList.toggle("on", on); a.setAttribute("aria-selected", on); });
 moveInk(); window.scrollTo(0,0);
 if (v==="home") countHome();
 if (v==="check") drawStep();
 if (v==="results") results();
 if (v==="learn") drawLearn();
 if (v==="dash") drawDash();
}
addEventListener("hashchange", route);
const ro = new ResizeObserver(moveInk); ro.observe($("tabs"));
route();
}

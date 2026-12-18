const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("show"),2200)};
const tabs=(el,items,cb,first=0)=>{el.innerHTML=items.map((t,i)=>`<button type="button" class="${i===first?"on":""}">${esc(t)}</button>`).join("");$$("button",el).forEach((b,i)=>b.onclick=()=>{$$("button",el).forEach(x=>x.classList.toggle("on",x===b));cb(items[i],i)})};

/* Profile */
$("#foot").textContent=`© ${new Date().getFullYear()} ${PROFILE.name}`;$("#degree").textContent=PROFILE.degree;
$("#gh").href=PROFILE.github;$("#li").href=PROFILE.linkedin;
if(PROFILE.resume){const r=$("#resumeBtn");r.href=PROFILE.resume;r.hidden=false}
$("#copy").onclick=()=>{(navigator.clipboard?navigator.clipboard.writeText(PROFILE.email):Promise.reject()).then(()=>toast("Email copied"),()=>toast(PROFILE.email))};
$("#form").onsubmit=e=>{e.preventDefault();const f=e.target;location.href=`mailto:${PROFILE.email}?subject=${encodeURIComponent("Portfolio enquiry from "+f.n.value)}&body=${encodeURIComponent(f.m.value+"\n\n"+f.n.value+" ("+f.e.value+")")}`;toast("Opening your email app…")};

/* Theme + scroll progress */
const tb=$("#themeBtn"),setIcon=()=>tb.textContent=document.documentElement.dataset.theme==="dark"?"☀":"☾";setIcon();
tb.onclick=()=>{const t=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=t;try{localStorage.setItem("theme",t)}catch(e){}setIcon()};
addEventListener("scroll",()=>{const h=document.documentElement;$("#progress").style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1))*100+"%"},{passive:true});

/* Typed roles */
const R=["Data Analyst","Business Analyst","Power BI Developer","BI Developer","Research Analyst","Marketing Analyst"];let ri=0,ci=0,del=false;
(function type(){const w=R[ri],el=$("#typed");el.textContent=w.slice(0,ci);
 if(!del&&ci===w.length){del=true;return setTimeout(type,1400)}
 if(del&&ci===0){del=false;ri=(ri+1)%R.length}
 ci+=del?-1:1;setTimeout(type,del?40:80)})();

/* Interactive sample dashboard */
const M={Revenue:{u:"k",p:"£",d:[42,48,45,57,63,60,72,78],c:"+85% vs Jan"},Margin:{u:"%",p:"",d:[21,22,20,24,26,25,28,30],c:"+9 pts vs Jan"},Churn:{u:"%",p:"",d:[7.2,6.8,7.1,6.2,5.6,5.4,4.9,4.4],c:"−2.8 pts vs Jan"}};
const mo=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug"];
function drawChart(k){const m=M[k],mx=Math.max(...m.d)*1.15,w=34,g=15;
 $("#kLabel").textContent=k+" (latest month)";$("#kVal").textContent=m.p+m.d.at(-1)+m.u;$("#kDelta").textContent=m.c;
 const pts=m.d.map((v,i)=>`${i*(w+g)+w/2+8},${140-v/mx*130}`);
 $("#chart").innerHTML=m.d.map((v,i)=>{const h=v/mx*130;return `<rect class="b${i===7?" hot":""}" data-i="${i}" x="${i*(w+g)+8}" y="${140-h}" width="${w}" height="${h}" rx="6" tabindex="0" aria-label="${mo[i]}: ${m.p}${v}${m.u}"/><text x="${i*(w+g)+w/2+8}" y="160">${mo[i]}</text>`}).join("")+`<polyline class="line" points="${pts.join(" ")}"/>`;
 $$("#chart .b").forEach(b=>{const show=()=>{$$("#chart .b").forEach(x=>x.classList.toggle("hot",x===b));const v=m.d[b.dataset.i];$("#kVal").textContent=m.p+v+m.u;$("#kLabel").textContent=k+" · "+mo[b.dataset.i]};b.onmouseenter=show;b.onfocus=show;b.onclick=show})}
tabs($("#mTabs"),Object.keys(M),drawChart);drawChart("Revenue");

/* Marquee, stats, roles */
const TOOLS=["Excel","Power Query","SQL","Python","Power BI","DAX","pandas","scikit-learn","PyTorch","OpenCV","NLP","LLMs & RAG","Streamlit","Tableau-ready design"];
$("#marq").innerHTML=[...TOOLS,...TOOLS].map(t=>`<span>${t}</span>`).join("");
$("#roles").innerHTML=["Business Analyst","Data Analyst","BI Developer","Power BI Developer","Research Analyst","Marketing Analyst","Reporting Analyst","Analytics Consultant"].map(r=>`<span>${r}</span>`).join("");
const ST=[[6,"Case studies"],[9,"Core skills"],[4,"Programming & BI tools"],[8,"Target roles"]];
$("#stats").innerHTML=ST.map(([n,l])=>`<div class="stat"><strong data-n="${n}">0</strong><span>${l}</span></div>`).join("");
new IntersectionObserver((es,o)=>es.forEach(e=>{if(!e.isIntersecting)return;o.unobserve(e.target);$$("[data-n]",e.target).forEach(s=>{const n=+s.dataset.n;let i=0;const t=setInterval(()=>{s.textContent=++i;if(i>=n)clearInterval(t)},700/n)})}),{threshold:.3}).observe($("#stats"));

/* Skills */
const SK={"Analytics & BI":[["Advanced Excel",92,"Power Query, XLOOKUP, PivotTables, scenario models, dashboards, VBA."],["SQL",88,"Joins, window functions, CTEs, data modelling, query optimisation."],["Power BI",85,"Data models, DAX, row-level security, interactive report design."]],
"Data science":[["Python",88,"pandas, NumPy, Matplotlib, Plotly, automation and analysis scripts."],["Machine learning",80,"Classification, regression, forecasting, feature engineering, SHAP."],["Deep learning",72,"PyTorch and TensorFlow, transfer learning, model evaluation."]],
"Applied AI":[["Computer vision",70,"Object detection, image classification, OpenCV pipelines."],["NLP",78,"Text cleaning, sentiment, aspect and topic mining, transformers."],["Gen AI",75,"LLM apps, prompt design, RAG, evaluation and guardrails."]]};
function drawSkills(k){$("#sGrid").innerHTML=SK[k].map(([n,v,d])=>`<article class="sk spot"><h3>${n}</h3><p>${d}</p><div class="meter" aria-label="${n} proficiency ${v}%"><i data-v="${v}"></i></div></article>`).join("");spot();requestAnimationFrame(()=>setTimeout(()=>$$("#sGrid i").forEach(i=>i.style.width=i.dataset.v+"%"),30))}
tabs($("#sTabs"),Object.keys(SK),drawSkills);drawSkills("Analytics & BI");

/* Projects */
const FL=[["All","all"],["BI & SQL","bi"],["Excel","excel"],["Machine learning","ml"],["AI (DL, CV, NLP, Gen AI)","ai"]];let flt="all",q="";
function spot(){$$(".spot").forEach(c=>c.onmousemove=e=>{const r=c.getBoundingClientRect();c.style.setProperty("--x",e.clientX-r.left+"px");c.style.setProperty("--y",e.clientY-r.top+"px")})}
function drawProjects(){const list=PROJECTS.filter(p=>(flt==="all"||p.cat===flt)&&(p.title+p.type+p.summary+p.stack.join(" ")).toLowerCase().includes(q));
 $("#grid").innerHTML=list.map(p=>`<article class="card spot" tabindex="0" role="button" data-id="${p.id}" aria-label="Open ${esc(p.title)}"><span class="type">${esc(p.type)}</span><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><div class="tags">${p.stack.map(s=>`<span>${esc(s)}</span>`).join("")}</div><span class="open">View case study</span></article>`).join("");
 $("#empty").hidden=list.length>0;spot();
 $$(".card").forEach(c=>{const go=()=>openProject(c.dataset.id);c.onclick=go;c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}}})}
tabs($("#fTabs"),FL.map(f=>f[0]),(_,i)=>{flt=FL[i][1];drawProjects()});
$("#search").oninput=e=>{q=e.target.value.trim().toLowerCase();drawProjects()};

const modal=$("#modal");
function openProject(id){const p=PROJECTS.find(x=>x.id===id);if(!p)return;
 const embed=p.powerbi?`<div class="embed"><iframe title="${esc(p.title)} Power BI dashboard" src="${esc(p.powerbi)}" allowfullscreen loading="lazy"></iframe></div>`:p.cat==="bi"?`<div class="embed ph"><p>Your Power BI dashboard appears here.<br>Paste its embed link into <code>powerbi</code> in config.js.</p></div>`:"";
 $("#mBody").innerHTML=`<p style="color:var(--a2);font-weight:700;margin:0 0 .4rem">${esc(p.type)}</p><h2 id="mTitle">${esc(p.title)}</h2>
 <h4>The problem</h4><p>${esc(p.problem)}</p><h4>What I did</h4><ul>${p.approach.map(a=>`<li>${esc(a)}</li>`).join("")}</ul>
 <div class="impact"><b>Impact:</b> ${esc(p.impact)}</div><div class="tags" style="margin-top:1.2rem">${p.stack.map(s=>`<span>${esc(s)}</span>`).join("")}</div>${embed}
 <div class="mlinks">${p.github?`<a class="btn primary" href="${esc(p.github)}" target="_blank" rel="noopener">View code on GitHub</a>`:`<span class="btn" aria-disabled="true">GitHub link coming soon</span>`}${p.demo?`<a class="btn" href="${esc(p.demo)}" target="_blank" rel="noopener">Live demo</a>`:""}</div>`;
 modal.showModal()}
$("#mClose").onclick=()=>modal.close();modal.onclick=e=>{if(e.target===modal)modal.close()};
drawProjects();

/* Active nav link */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$(".nav nav a").forEach(a=>a.classList.toggle("act",a.hash==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
$$("main section[id]").forEach(s=>io.observe(s));

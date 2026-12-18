/* Portfolio assistant: answers from config.js (PROFILE, PROJECTS, BOT) and the skills in script.js. No server or API key needed. */
(function(){
const e=esc,N=PROFILE.name,first=N.split(" ")[0];
const norm=s=>" "+s.toLowerCase().replace(/[^a-z0-9+#. ]/g," ").replace(/\s+/g," ").trim()+" ";
const has=(t,ks)=>ks.filter(k=>t.includes(" "+k)).length;
const ul=a=>"<ul>"+a.map(x=>`<li>${x}</li>`).join("")+"</ul>";
const miss=t=>`<p>${first} hasn’t added ${t} here yet.</p><p>Please use the <a href="#contact" data-go>contact form</a> or email <a href="mailto:${e(PROFILE.email)}">${e(PROFILE.email)}</a>. ${e(BOT.replyTime)}</p>`;
const link=(h,t)=>`<a href="${e(h)}" target="_blank" rel="noopener">${t}</a>`;
const proj=p=>`<p><b>${e(p.title)}</b> (${e(p.type)})</p><p>${e(p.summary)}</p><p><b>Stack:</b> ${p.stack.map(e).join(", ")}</p><p>${e(p.impact)}</p><p>${p.github?link(p.github,"View code on GitHub"):"GitHub link coming soon."}${p.powerbi?` · <a href="#projects" data-go data-open="${p.id}">See dashboard</a>`:""}</p><p><a href="#projects" data-go data-open="${p.id}">Open full case study</a></p>`;
/* tool -> [skill card name, words in the question, words to match in project stack/type] */
const TOOLS=[["Advanced Excel",["excel","power query","xlookup","vba","spreadsheet","pivot"],["excel"]],["SQL",["sql","database","query","queries"],["sql"]],["Power BI",["power bi","powerbi","dax","dashboard","tableau"],["power bi"]],["Python",["python","pandas","numpy"],["python"]],["Machine learning",["machine learning","ml","xgboost","predict","forecast"],["machine learning","xgboost"]],["Deep learning",["deep learning","pytorch","tensorflow","neural"],["deep learning","pytorch"]],["Computer vision",["computer vision","opencv","yolo","image","vision"],["computer vision","opencv"]],["NLP",["nlp","language processing","sentiment","text mining"],["nlp","spacy"]],["Gen AI",["gen ai","genai","generative","llm","rag","gpt"],["gen ai","llm","rag"]]];
const skillDesc=n=>{for(const g of Object.values(SK))for(const s of g)if(s[0]===n)return s[2];return""};

const INTENTS=[
 {k:["hi","hello","hey","good morning","good afternoon","good evening","greetings"],f:()=>`<p>Hi! I’m ${e(first)}’s portfolio assistant. Ask me about his skills, projects, education, experience or availability.</p>`},
 {k:["who","about","introduce","yourself","summary","tell me about","background","profile"],f:()=>`<p>${e(BOT.summary)}</p>`},
 {k:["skill","tech stack","technolog","tools","expertise","good at","proficien"],f:()=>`<p>${e(first)}’s skills by track:</p>`+ul(Object.entries(SK).map(([g,a])=>`<b>${e(g)}:</b> ${a.map(s=>e(s[0])).join(", ")}`))+`<p>Ask about any one, for example “tell me about SQL”.</p>`},
 {k:["project","portfolio","case stud","work sample","built","github","repo","code"],f:()=>`<p>${PROJECTS.length} projects:</p>`+ul(PROJECTS.map(p=>`<b>${e(p.title)}</b> (${e(p.type)})`))+`<p>Ask about one by name or tool, or see the <a href="#projects" data-go>Projects section</a>. ${PROFILE.github&&!PROFILE.github.includes("your-username")?link(PROFILE.github,"GitHub profile"):""}</p>`},
 {k:["experience","intern","job","employment","worked","work history","career","employer"],f:()=>BOT.experience.length?ul(BOT.experience.map(x=>`<b>${e(x.role)}</b>, ${e(x.org)} (${e(x.period)})<br>${e(x.detail||"")}`)):miss("work experience")},
 {k:["education","qualification","degree","university","college","study","student","school","graduat","grade","cgpa","gpa"],f:()=>BOT.education?`<p>${e(BOT.education)}</p>`:miss("education details")},
 {k:["certif","course","licen","training"],f:()=>BOT.certifications.length?ul(BOT.certifications.map(e)):miss("certifications")},
 {k:["available","availability","start","join","notice","when can","joining","immediately"],f:()=>BOT.availability||BOT.noticePeriod?`<p>${e(BOT.availability)} ${e(BOT.noticePeriod)}</p>`:miss("availability")},
 {k:["salary","pay","compensation","ctc","expect","rate","package","stipend"],f:()=>BOT.salary?`<p>${e(BOT.salary)}</p>`:miss("salary expectations")},
 {k:["location","based","where","remote","hybrid","onsite","on-site","relocat","office"],f:()=>{const a=[PROFILE.location&&!PROFILE.location.startsWith("Your")?`Based in ${e(PROFILE.location)}.`:"",e(BOT.workMode),e(BOT.relocation)].filter(Boolean);return a.length?`<p>${a.join(" ")}</p>`:miss("location and work-mode details")}},
 {k:["visa","sponsor","authoriz","authoris","work permit","right to work","citizen"],f:()=>BOT.workAuth?`<p>${e(BOT.workAuth)}</p>`:miss("work authorisation details")},
 {k:["language","speak","english","hindi"],f:()=>BOT.languages.length?ul(BOT.languages.map(e)):miss("language details")},
 {k:["strength","weakness","soft skill","why hire","why should","hire","fit","stand out","different"],f:()=>BOT.strengths.length?`<p>Why ${e(first)}:</p>`+ul(BOT.strengths.map(e))+`<p>He also backs his skills with six business-focused projects.</p>`:`<p>${e(BOT.summary)} His projects are built around real business questions, with Excel, SQL, Python, BI and AI in one profile.</p>`},
 {k:["role","position","looking for","target","hiring for","opportunit","analyst"],f:()=>`<p>${e(first)} is targeting: business analyst, data analyst, BI developer, Power BI developer, research analyst, marketing analyst and related analyst roles.</p>`},
 {k:["resume","cv","curriculum"],f:()=>PROFILE.resume?`<p>${link(PROFILE.resume,"Download the résumé")}</p>`:miss("a résumé download")},
 {k:["contact","reach","email","phone","call","linkedin","message","talk","interview","connect","schedule","meeting","book"],f:()=>`<p>No need to chase by phone. ${e(BOT.replyTime)}</p>`+ul([`Email: <a href="mailto:${e(PROFILE.email)}">${e(PROFILE.email)}</a>`,`LinkedIn: ${link(PROFILE.linkedin,"profile")}`,`<a href="#contact" data-go>Send a message via the contact form</a>`])},
 {k:["thank","thanks","great","awesome","perfect","cheers"],f:()=>`<p>You’re welcome! If you’d like to move forward, the <a href="#contact" data-go>contact form</a> is the fastest route.</p>`},
 {k:["bye","goodbye","see you"],f:()=>`<p>Thanks for stopping by. Have a great day!</p>`}
];

function answer(raw){
 const t=norm(raw);
 /* 1. a specific project by name */
 let best=null,bs=0;
 for(const p of PROJECTS){const w=norm(p.title+" "+p.id).trim().split(" ").filter(x=>x.length>4&&!["retail","customer","analytics"].includes(x));const s=w.filter(x=>t.includes(" "+x)).length;if(s>bs){bs=s;best=p}}
 if(bs>0)return proj(best);
 /* 2. a specific tool or skill */
 const tool=TOOLS.map(x=>({x,s:has(t,x[1])})).sort((a,b)=>b.s-a.s)[0];
 if(tool.s>0){const [n,,m]=tool.x,rel=PROJECTS.filter(p=>m.some(k=>(p.stack.join(" ")+" "+p.type).toLowerCase().includes(k)));
  return `<p><b>${e(n)}:</b> ${e(skillDesc(n))}</p>`+(rel.length?`<p>Used in:</p>`+ul(rel.map(p=>`<a href="#projects" data-go data-open="${p.id}">${e(p.title)}</a>`)):"")}
 /* 3. general topics */
 const ranked=INTENTS.map(i=>({i,s:has(t,i.k)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s);
 if(ranked.length)return ranked[0].i.f();
 return `<p>I’m not sure I have that one. I can help with skills, projects, education, experience, availability and contact details.</p><p>For anything else, ${e(first)} will reply personally: <a href="#contact" data-go>use the contact form</a>.</p>`;
}

/* UI */
const root=document.createElement("div");
root.innerHTML=`<button class="bot-fab" id="botFab" aria-expanded="false" aria-controls="bot">💬 Ask about ${e(first)}</button>
<section class="bot" id="bot" role="dialog" aria-label="Portfolio assistant" hidden>
 <div class="bot-head"><span class="av">SM</span><div><b>${e(first)}’s assistant</b><small>Answers instantly</small></div><button class="icon-btn" id="botX" aria-label="Close chat">✕</button></div>
 <div class="bot-log" id="botLog" aria-live="polite"></div>
 <div class="chips" id="botChips"></div>
 <form class="bot-form" id="botForm"><input id="botIn" autocomplete="off" placeholder="Ask about skills, projects, availability…" aria-label="Your question"><button type="submit">Send</button></form>
</section>`;
document.body.append(root);
const fab=$("#botFab"),box=$("#bot"),log=$("#botLog"),inp=$("#botIn");
const add=(h,c)=>{const d=document.createElement("div");d.className="msg "+c;d.innerHTML=h;log.append(d);log.scrollTop=log.scrollHeight;return d};
const toggle=o=>{box.hidden=!o;fab.setAttribute("aria-expanded",o);fab.hidden=o;if(o){if(!log.children.length)add(`<p>Hi, I’m ${e(first)}’s portfolio assistant. Skip the phone tag: ask me anything a recruiter would want to know.</p>`,"b");inp.focus()}else fab.focus()};
fab.onclick=()=>toggle(true);$("#botX").onclick=()=>toggle(false);
addEventListener("keydown",ev=>{if(ev.key==="Escape"&&!box.hidden)toggle(false)});
function ask(q){if(!q.trim())return;add(e(q),"u");const d=add('<span class="dots"><span></span><span></span><span></span></span>',"b");
 setTimeout(()=>{d.innerHTML=answer(q);log.scrollTop=log.scrollHeight},450)}
$("#botForm").onsubmit=ev=>{ev.preventDefault();const q=inp.value;inp.value="";ask(q)};
const CH=["Skills","Projects","Experience","Education","Availability","Contact"];
$("#botChips").innerHTML=CH.map(c=>`<button type="button">${c}</button>`).join("");
$$("#botChips button").forEach(b=>b.onclick=()=>ask(b.textContent==="Availability"?"When are you available?":b.textContent));
log.addEventListener("click",ev=>{const a=ev.target.closest("[data-go]");if(!a)return;toggle(false);if(a.dataset.open)setTimeout(()=>openProject(a.dataset.open),200)});
})();

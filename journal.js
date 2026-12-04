(()=>{const root=document.documentElement;let theme;try{theme=localStorage.getItem("takeda-theme")}catch{}if(theme==="dark"||theme==="light")root.dataset.theme=theme;const toggle=document.createElement("button");toggle.className="theme-switch";toggle.type="button";const sync=()=>{const dark=root.dataset.theme==="dark";toggle.textContent=dark?"☀ Light":"☾ Dark";toggle.setAttribute("aria-pressed",String(dark));toggle.setAttribute("aria-label","Toggle dark mode")};sync();toggle.addEventListener("click",()=>{root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";try{localStorage.setItem("takeda-theme",root.dataset.theme)}catch{}sync()});document.querySelector(".site-nav")?.append(toggle);const menu=document.querySelector(".mobile-nav");document.addEventListener("click",e=>{if(menu?.open&&!menu.contains(e.target))menu.open=false});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu?.open){menu.open=false;menu.querySelector("summary")?.focus()}});const top=document.createElement("button");top.type="button";top.className="back-top";top.textContent="Top ↑";top.setAttribute("aria-label","Back to top");document.body.append(top);const scroll=()=>{const visible=window.scrollY>400;top.classList.toggle("visible",visible);top.tabIndex=visible?0:-1};scroll();addEventListener("scroll",scroll,{passive:true});top.addEventListener("click",()=>window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}));if("IntersectionObserver"in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove("reveal-pending");entry.target.classList.add("reveal-visible");observer.unobserve(entry.target)}})},{threshold:.1});document.querySelectorAll(".entry,.section").forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add("reveal-pending");observer.observe(el)}})}})();
(()=>{const progress=document.querySelector(".reading-progress span");if(progress){const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?Math.min(100,Math.max(0,scrollY/max*100)):0)+"%"};update();addEventListener("scroll",update,{passive:true});addEventListener("resize",update)}const score=document.getElementById("score");if(score&&"MutationObserver"in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){new MutationObserver(()=>{score.classList.remove("score-pulse");requestAnimationFrame(()=>score.classList.add("score-pulse"))}).observe(score,{childList:true,characterData:true,subtree:true})}})();
/* Visual studio interactions. No external dependencies. */
(() => {
  const topics=[["Code","Programming & foundations",["C","C++","Algorithms","Data structures"]],["Systems","Firmware & computer systems",["Firmware","Computer science","Systems"]],["Security","Information security",["Cryptography","Secure development","Digital forensics"]],["Law","Law & technology",["Law","Criminal code"]]];
  document.querySelectorAll(".skill-explorer").forEach(explorer => {
    const buttons=[...explorer.querySelectorAll("[data-topic]")], detail=explorer.querySelector(".skill-detail");
    buttons.forEach(button => button.addEventListener("click", () => {
      const i=Number(button.dataset.topic), topic=topics[i]; if(!topic||!detail)return;
      buttons.forEach(b => {const selected=b===button;b.classList.toggle("selected",selected);b.setAttribute("aria-pressed",String(selected));});
      detail.querySelector(".kicker").textContent="FOCUS / "+String(i+1).padStart(2,"0");
      detail.querySelector("h3").textContent=topic[1];
      detail.querySelector(".tag-list").replaceChildren(...topic[2].map(t=>{const span=document.createElement("span");span.textContent=t;return span;}));
      detail.classList.remove("detail-flash");requestAnimationFrame(()=>detail.classList.add("detail-flash"));
    }));
  });
  const visitsKey="takeda-learning-visits-v1";let visits=new Set();
  try{const raw=JSON.parse(localStorage.getItem(visitsKey)||"[]");if(Array.isArray(raw))visits=new Set(raw.filter(n=>Number.isInteger(n)&&n>=1&&n<=6));}catch{}
  const update=()=>{
    const count=visits.size;
    document.querySelectorAll("[data-progress-ring]").forEach(r=>{r.style.setProperty("--progress",(count/6*100)+"%");r.setAttribute("aria-label",count+" of 6 chapters visited");r.querySelector("[data-visited-count]").textContent=count+"/6";});
    document.querySelectorAll("[data-segments]").forEach(el=>[...el.children].forEach((s,i)=>s.classList.toggle("visited",visits.has(i+1))));
    document.querySelectorAll("[data-chapter]").forEach(el=>{const visited=visits.has(Number(el.dataset.chapter));el.classList.toggle("visited",visited);const status=el.querySelector(".chapter-state");if(status)status.textContent=visited?"Visited":"Explore";});
    document.querySelectorAll(".course-sidebar a").forEach(a=>{const match=a.hash.match(/^#P([1-6])$/);a.classList.toggle("visited",!!match&&visits.has(Number(match[1])));});
    document.querySelectorAll(".sidebar-progress span").forEach(el=>el.style.width=(count/6*100)+"%");
  };
  const side=document.querySelector(".course-sidebar");
  if(side){const track=document.createElement("div");track.className="sidebar-progress";track.setAttribute("aria-hidden","true");track.append(document.createElement("span"));side.append(track);}
  const lesson=document.querySelector(".lesson-content[id]");
  if(lesson){const match=lesson.id.match(/^P([1-6])$/);if(match){const visit=()=>{visits.add(Number(match[1]));try{localStorage.setItem(visitsKey,JSON.stringify([...visits]));}catch{}update();};if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){visit();observer.disconnect();}},{threshold:0});observer.observe(lesson);}else visit();}}
  update();
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!reduce){
    document.querySelectorAll("[data-count]").forEach(el=>{const max=Number(el.dataset.count);if(!Number.isFinite(max))return;const start=performance.now();const frame=now=>{let p=Math.min(1,(now-start)/650);el.textContent=String(Math.round(max*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(frame);};requestAnimationFrame(frame);});
    if("IntersectionObserver"in window){const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove("reveal-pending");observer.unobserve(e.target);}});},{threshold:.08});document.querySelectorAll(".reveal-item").forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add("reveal-pending");observer.observe(el);}});}
  }
  const board=document.querySelector("#gameBox");
  if(board){const dashboard=board.querySelector(".game-dashboard"), headings=[...board.querySelectorAll("h2.title-b")];if(dashboard&&headings.length){const nav=document.createElement("nav");nav.className="game-chapter-nav";nav.setAttribute("aria-label","Challenge sections");headings.forEach((heading,i)=>{if(!heading.id)heading.id="challenge-"+(i+1);const link=document.createElement("a");link.href="#"+heading.id;link.textContent=heading.textContent.trim();nav.append(link);});dashboard.after(nav);}}
})();

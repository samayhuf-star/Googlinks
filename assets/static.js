(() => {
  "use strict";
  const btn = document.querySelector(".static-menu-button"), nav = document.getElementById("static-mobile-links");
  if (btn && nav) {
    btn.addEventListener("click", () => { const open = nav.hidden; nav.hidden = !open; btn.setAttribute("aria-expanded", String(open)); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !nav.hidden) { nav.hidden = true; btn.setAttribute("aria-expanded", "false"); btn.focus(); } });
    document.addEventListener("click", e => { if (!nav.hidden && !nav.contains(e.target) && !btn.contains(e.target)) { nav.hidden = true; btn.setAttribute("aria-expanded", "false"); } });
    const current=location.pathname.split("/").pop()||"index.html";
    nav.querySelectorAll("a").forEach(a=>{if(a.getAttribute("href")===current)a.setAttribute("aria-current","page");});
  }
  function accordion(el) {
    const target = document.getElementById(el.getAttribute("aria-controls"));
    if (!target) return;
    const open = el.getAttribute("aria-expanded") !== "true";
    el.setAttribute("aria-expanded", String(open));
    el.classList.toggle("elementor-active", open);
    target.classList.toggle("elementor-active", open);
    target.style.display = open ? "block" : "none";
  }
  document.querySelectorAll(".elementor-tab-title[aria-controls]").forEach(el => {
    el.tabIndex=0;
    el.addEventListener("click", e => { e.preventDefault(); accordion(el); });
    el.addEventListener("keydown", e => { if (e.key==="Enter" || e.key===" ") { e.preventDefault(); accordion(el); } });
  });
  const searchList=window.GOOGLINKS_SEARCH_INDEX||[];
  const triggers=document.querySelectorAll(".search-btn2");
  if(triggers.length){
    const dialog=document.createElement("dialog");
    dialog.className="static-search-dialog";
    dialog.setAttribute("aria-label","Search Googlinks");
    dialog.innerHTML='<div class="static-search-heading"><h2>Search Googlinks</h2><button type="button" class="static-search-close" aria-label="Close search">×</button></div><form class="static-search-form" role="search"><input type="search" placeholder="Search the 8 pages" aria-label="Search the website" required><button type="submit">Search</button></form><div class="static-search-results" aria-live="polite"></div>';
    document.body.append(dialog);
    const input=dialog.querySelector("input"), result=dialog.querySelector(".static-search-results");
    const close=()=>dialog.close();
    dialog.querySelector(".static-search-close").addEventListener("click",close);
    dialog.addEventListener("click",e=>{if(e.target===dialog)close();});
    function run(query){
      result.replaceChildren();
      const q=query.trim().toLowerCase();
      if(!q)return;
      const matches=searchList.map(p=>({p,i:p.text.toLowerCase().indexOf(q),title:p.title.toLowerCase().includes(q)})).filter(m=>m.i>=0||m.title).sort((a,b)=>Number(b.title)-Number(a.title));
      if(!matches.length){const text=document.createElement("p");text.textContent="No matching pages. Try a different search.";result.append(text);return;}
      matches.forEach(({p,i})=>{
        const link=document.createElement("a");link.href=p.url;link.className="static-search-result";
        const name=document.createElement("strong");name.textContent=p.title;
        const snippet=document.createElement("span");const start=Math.max(0,i-48);snippet.textContent=(start?"…":"")+(p.text.slice(start,start+145))+(p.text.length>start+145?"…":"");
        link.append(name,snippet);result.append(link);
      });
    }
    function openSearch(){if(!dialog.open)dialog.showModal();input.focus();}
    dialog.querySelector("form").addEventListener("submit",e=>{e.preventDefault();run(input.value);});
    triggers.forEach(t=>{t.setAttribute("role","button");t.setAttribute("aria-label","Search");t.tabIndex=0;t.addEventListener("click",openSearch);t.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openSearch();}});});
    const original=document.getElementById("search-form");
    if(original)original.addEventListener("submit",e=>{e.preventDefault();openSearch();input.value=original.querySelector("input").value;run(input.value);});
  }
  document.querySelectorAll('form[data-static-form]').forEach(form => {
    if(form.id==="search-form")return;
    const notice=document.createElement("div");
    notice.className="static-form-notice";
    notice.textContent="Preview only — this form is not connected to a submission service.";
    form.append(notice);
    form.addEventListener("submit",e=>{
      e.preventDefault();
      let status=form.querySelector(".static-form-status");
      if(!status){status=document.createElement("div");status.className="static-form-status";status.setAttribute("role","status");form.append(status);}
      status.textContent="No information has been sent. Contact the business using its listed email or phone number.";
    });
  });
  const up=document.querySelector(".scrollup");
  if(up){up.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));window.addEventListener("scroll",()=>{up.style.display=window.scrollY>450?"block":"none";},{passive:true});}
})();

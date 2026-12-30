(() => {
 const key='portfolio-language';
 const button=document.getElementById('portfolio-language');
 if(!button)return;
 const elements=[...document.querySelectorAll('[data-ko]')];
 const extras={'HTML / CSS':'HTML / CSS','JAVASCRIPT':'자바스크립트','FIGMA':'피그마','PYTHON':'파이썬','HS.':'HS.','Harvard CS50P':'하버드 CS50P',"08 / LET'S CONNECT":'08 / 연락하기','PERSONAL PORTFOLIO / GKS':'개인 포트폴리오 / GKS','Code.':'코드.','Design.':'디자인.','GPA':'평점','Computer Software':'컴퓨터소프트웨어','South Korea · GKS Applicant':'대한민국 · GKS 지원자','"Web Development"':'"웹 개발"'};
 elements.forEach(el=>{
  // Translate direct text only, retaining nested icons, spans and markup.
  const nodes=[...el.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim());
  if(nodes.length===1){const n=nodes[0];n.__english=n.textContent;n.__korean=el.dataset.ko;}
  else if(nodes.length>1){nodes.forEach(n=>{const t=n.textContent.trim();if(extras[t]){n.__english=n.textContent;n.__korean=extras[t];}});}
 });
 document.querySelectorAll('body *').forEach(el=>{if(['SCRIPT','STYLE'].includes(el.tagName))return;[...el.childNodes].forEach(n=>{if(n.nodeType!==3||n.__english)return;const t=n.textContent.trim();if(extras[t]){n.__english=n.textContent;n.__korean=extras[t];}});});
 let language='en';try{language=localStorage.getItem(key)||'en';}catch(e){}
 function apply(lang){language=lang;document.documentElement.lang=lang;elements.forEach(el=>{[...el.childNodes].forEach(n=>{if(n.__english!==undefined)n.textContent=lang==='ko'?n.__korean:n.__english;});});document.querySelectorAll('body *').forEach(el=>{[...el.childNodes].forEach(n=>{if(n.__english!==undefined)n.textContent=lang==='ko'?n.__korean:n.__english;});});button.textContent=lang==='ko'?'EN':'한국어';button.setAttribute('aria-label',lang==='ko'?'Switch to English':'한국어로 변경');try{localStorage.setItem(key,lang);}catch(e){}}
 button.addEventListener('click',()=>apply(language==='en'?'ko':'en'));apply(language);
})();

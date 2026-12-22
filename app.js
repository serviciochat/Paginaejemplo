const menu=document.querySelector('.menu-btn'),links=document.querySelector('.navlinks');if(menu)menu.addEventListener('click',()=>links.classList.toggle('open'));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const chat=document.querySelector('.chat-panel'),launch=document.querySelector('.chat-launch');if(launch&&chat){launch.addEventListener('click',()=>chat.classList.toggle('open'));document.querySelector('.chat-close').addEventListener('click',()=>chat.classList.remove('open'));const form=document.querySelector('.chat-input'),input=form.querySelector('input'),messages=document.querySelector('.chat-messages');function add(text,who){const b=document.createElement('div');b.className='bubble '+(who||'');b.textContent=text;messages.appendChild(b);messages.scrollTop=messages.scrollHeight}form.addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim();if(!q)return;add(q,'user');input.value='';setTimeout(()=>{const t=q.toLowerCase(),en=localStorage.getItem('construejemplo-lang')==='en';let a=en?'Of course! I can help with civil works, earthmoving, machinery or a construction proposal.':'¡Con gusto! Cuéntame si necesitas información sobre obras civiles, movimiento de tierra, maquinaria o una propuesta de construcción.';if(/machin|excavat|truck|bulldoz|maquin|excav|retro|tractor/.test(t))a=en?'Explore our Machinery section for excavation, loading and earthmoving equipment. What kind of work do you need to carry out?':'En nuestra sección Maquinaria puedes explorar equipos de excavación, carga y movimiento de tierra. ¿Qué tipo de trabajo necesitas realizar?';else if(/service|work|construct|servicio|obra|constru/.test(t))a=en?'We can guide you on civil works, excavation, roads, structures and earthmoving. Where is your project located?':'Podemos orientarte sobre obras civiles, excavación, vialidad, estructuras y movimiento de tierra. Dime en qué estado de Venezuela se encuentra tu proyecto.';else if(/price|quote|budget|precio|cotiz|presupuesto/.test(t))a=en?'For a demonstration estimate, we need the type of work, location, approximate dimensions and expected timeline.':'Para preparar una cotización de demostración necesitamos tipo de obra, ubicación, dimensiones aproximadas y plazo estimado.';else if(/venezuela|state|location|estado|ubic/.test(t))a=en?'This is a conceptual demonstration site. Tell me the city or region of your project so I can guide you.':'Este sitio es una demostración conceptual enfocada en Venezuela. Indícame el estado o ciudad de tu proyecto para orientarte mejor.';add(a,'')},450)});}
const translations={
common:{
'.brand small':['CONSTRUCTION · VISION FOR THE FUTURE','BUILDING WITH VISION'],
'.navlinks a':['Home','Services','Projects','Machinery','Contact'],
'.nav-cta':['Request a proposal ↗'],
'.chat-head b':['ENG. ANDRÉS'],
'.chat-head small':['Project advisor · Online'],
'.chat-messages .bubble':['Hello! I’m Andrés, your project advisor. What kind of project do you have in mind?'],
'.chat-input input':[]
},
'index.html':{
'.hero-content .eyebrow':['CONSTRUCTION · A VISION FOR THE FUTURE'],
'.hero-content h1':['BUILDING THE FUTURE<br>STARTS <span>HERE.</span>'],
'.hero-content>p':['Engineering, earthmoving and civil works. We turn ideas into spaces that drive development.'],
'.hero-actions a':['Explore projects ↗','Discover our services'],
'.hero-stats .stat span':['Integrated vision','Visual engineering','Built with vision'],
'.ticker div':['✦ ENGINEERING THAT TRANSFORMS ✦ EARTHMOVING ✦ CIVIL WORKS ✦ CONSTRUCTION ✦ ENGINEERING THAT TRANSFORMS ✦ EARTHMOVING ✦ CIVIL WORKS ✦ CONSTRUCTION ✦'],
'.section-head .eyebrow':['What we do','Concept gallery'],
'.section-head h2':['THE CAPABILITY<br>TO MAKE IT REAL.','WORK IN<br>MOTION.'],
'.section-head p':['Solutions for every stage of a project: from preparing the ground to delivering spaces ready for their purpose.'],
'.service-card .number':['01 / CIVIL WORKS','02 / EARTHWORK','03 / PROJECTS'],
'.service-card h3':['Construction and infrastructure','Excavation and site preparation','Design and planning'],
'.service-card p':['Planning, execution and supervision of works with a focus on technical quality and safety.','Surface preparation, excavation, grading and material movement.','A coordinated vision to turn needs into achievable projects.'],
'.service-card .arrow-link':['View services ↗','View machinery ↗','Explore projects ↗'],
'.story .eyebrow':['One project. Many stages.'],
'.story h2':['FROM THE GROUND<br>TO THE <span style="color:#d08a00">STRUCTURE.</span>'],
'.story p':['Picture the process: the ground is prepared, machinery gets to work, foundations take shape and the structure begins to rise. A visual story of work that transforms a space.'],
'.story .btn':['See our vision ↗'],
'.blueprint-label':['PROCESS · PRECISION · RESULTS'],
'.section-head .arrow-link':['View all projects ↗'],
'.project-info h3':['Urban infrastructure','Power on site'],
'.project-info p':['PROJECT CONCEPT','MACHINERY · EARTHMOVING'],
'.feature-inner span':['Planning','Engineering','Execution','Delivery']
},
'servicios.html':{
'.page-hero .eyebrow':['Integrated solutions'],
'.page-hero h1':['SERVICES THAT<br><span style="color:var(--yellow)">MOVE</span> PROJECTS.'],
'.page-hero p':['Technical capability to develop civil works, prepare sites and support every stage of construction.'],
'.service-card .number':['01','02','03','04','06'],
'.service-card h3':['Civil works','Earthmoving','Planning and design','Engineering and supervision','Technical consulting'],
'.service-card p':['Construction, adaptation and improvement of spaces and infrastructure.','Excavation, filling, compaction, grading and site preparation.','Support with planning, needs assessment and technical coordination.','Activity monitoring, progress control and site coordination.','Initial guidance to define the scope, resources and stages of a project.'],
'.story .eyebrow':['Our approach'],
'.story h2':['SAFETY.<br>ORDER. <span style="color:#d08a00">QUALITY.</span>'],
'.story p':['Every project needs clear objectives, well-coordinated resources and consistent follow-up. That is the foundation of responsible execution.'],
'.blueprint-label':['EVERY DETAIL MATTERS']
},
'proyectos.html':{
'.page-hero .eyebrow':['Concept portfolio'],
'.page-hero h1':['IDEAS THAT TAKE<br><span style="color:var(--yellow)">SHAPE.</span>'],
'.page-hero p':['A visual sample of project categories that can be developed in different regions. Images are illustrative and do not represent completed work by a real company.'],
'.project-info h3':['Urban development','Road infrastructure','Site preparation','Modern structures'],
'.project-info p':['BUILDINGS · CONCEPT','INFRASTRUCTURE · CONCEPT','EXCAVATION · CONCEPT','ENGINEERING · CONCEPT'],
'.section>div[style]':['NOTE: CONSTRUEJEMPLO is a fictional demonstration brand. No contracts, clients, specific locations or real projects are attributed to this sample.']
},
'maquinaria.html':{
'.page-hero .eyebrow':['Power and precision'],
'.page-hero h1':['MACHINERY<br><span style="color:var(--yellow)">IN ACTION.</span>'],
'.page-hero p':['Essential equipment for excavation, loading, transport and site preparation.'],
'.equipment .number':['EQUIPMENT 01','EQUIPMENT 02','EQUIPMENT 03','EQUIPMENT 04'],
'.equipment h3':['Excavators','Bulldozers','Loaders','Trucks and transport'],
'.equipment p':['Excavation, trenches, cuts and material movement.','Pushing, clearing and surface grading.','Loading and moving aggregates and materials.','Logistical support for transporting materials.'],
'.story .eyebrow':['Visual technology'],
'.story h2':['THE MACHINE<br>NEVER STOPS.'],
'.story p':['Excavation begins. The arm lowers, the bucket collects material and the ground changes. A small animated scene that brings the digital experience to life.']
},
'contacto.html':{
'.page-hero .eyebrow':['Let’s talk about your project'],
'.page-hero h1':['THE NEXT STEP<br><span style="color:var(--yellow)">STARTS HERE.</span>'],
'.page-hero p':['Tell us what you need to build, prepare or develop. This demonstration form does not submit data.'],
'.contact-card .eyebrow':['Contact'],
'.contact-card h3':['TELL US<br>YOUR IDEA.'],
'.contact-card p':['Share a few initial details about your project. A virtual advisor can guide you through the next steps.','<b style="color:var(--yellow)">Scope:</b> Venezuela','<b style="color:var(--yellow)">Specialty:</b> Civil works, excavation and infrastructure','Fictional brand and contact details for demonstration.'],
'.form label':[],
'.form input':[],
'.form textarea':['Briefly describe your project...'],
'.form button':['Send test inquiry ↗'],
'.footer-inner>div>p':['Concept demonstration of a construction company.'],
'.footer-inner>p':['© 2026 CONSTRUEJEMPLO<br>Concept design · Illustrative images']
}
};
const file=location.pathname.split('/').pop()||'index.html';
function applyLanguage(lang){
 document.documentElement.lang=lang;
 document.querySelectorAll('[data-lang]').forEach(b=>{b.classList.toggle('active',b.dataset.lang===lang);b.setAttribute('aria-pressed',String(b.dataset.lang===lang))});
 const dict=translations[file]||{};
 const all={...translations.common,...dict};
 if(lang==='en'){
  for(const [selector,values] of Object.entries(all)){
   const nodes=document.querySelectorAll(selector);
   nodes.forEach((node,i)=>{if(values[i]!==undefined){if(!node.dataset.esHtml)node.dataset.esHtml=node.innerHTML;node.innerHTML=values[i]}});
  }
  const chatInput=document.querySelector('.chat-input input');if(chatInput){if(!chatInput.dataset.esPlaceholder)chatInput.dataset.esPlaceholder=chatInput.placeholder;chatInput.placeholder='Type your question...';chatInput.setAttribute('aria-label','Type your question');}
  const formLabels=document.querySelectorAll('.form label');const labelNames=['Name','Email address','State / city','Project type','Tell us more'];formLabels.forEach((label,i)=>{if(!label.dataset.esLabel)label.dataset.esLabel=label.firstChild.textContent;label.firstChild.textContent=labelNames[i]||label.firstChild.textContent;});
  const formInputs=document.querySelectorAll('.form input');const inputNames=['Your name','name@example.com'];formInputs.forEach((el,i)=>{if(!el.dataset.esPlaceholder)el.dataset.esPlaceholder=el.placeholder;el.placeholder=inputNames[i]||el.placeholder;});
  const formArea=document.querySelector('.form textarea');if(formArea){if(!formArea.dataset.esPlaceholder)formArea.dataset.esPlaceholder=formArea.placeholder;formArea.placeholder='Briefly describe your project...';}
  const opts=document.querySelectorAll('.form select');
  if(file==='contacto.html'&&opts.length>=2){
   const first=opts[0],second=opts[1];
   const stateNames=['Select a location','Capital District','Miranda','Carabobo','Zulia','Anzoátegui','Bolívar','Another state'];
   const projectNames=['Select a service','Civil works','Earthmoving','Road works','Machinery','Technical consulting'];
   [first,second].forEach((sel,i)=>{[...sel.options].forEach((o,j)=>{if(!o.dataset.esText)o.dataset.esText=o.textContent;o.textContent=(i===0?stateNames:projectNames)[j]||o.textContent})});
  }
  const form=document.querySelector('.form');
  if(form)form.setAttribute('onsubmit',"event.preventDefault();alert('Thank you. This is a demonstration form and does not submit information.');");
  document.title=({ 'index.html':'Building the Future | CONSTRUEJEMPLO','servicios.html':'Services | CONSTRUEJEMPLO','proyectos.html':'Projects | CONSTRUEJEMPLO','maquinaria.html':'Machinery | CONSTRUEJEMPLO','contacto.html':'Contact | CONSTRUEJEMPLO'})[file]||document.title;
 }else{
  document.querySelectorAll('[data-es-html]').forEach(node=>{node.innerHTML=node.dataset.esHtml;delete node.dataset.esHtml});
  const chatInput=document.querySelector('.chat-input input');if(chatInput&&chatInput.dataset.esPlaceholder){chatInput.placeholder=chatInput.dataset.esPlaceholder;chatInput.setAttribute('aria-label',chatInput.dataset.esPlaceholder);delete chatInput.dataset.esPlaceholder;}
  document.querySelectorAll('.form label[data-es-label]').forEach(label=>{label.firstChild.textContent=label.dataset.esLabel;delete label.dataset.esLabel;});
  document.querySelectorAll('.form input[data-es-placeholder],.form textarea[data-es-placeholder]').forEach(el=>{el.placeholder=el.dataset.esPlaceholder;delete el.dataset.esPlaceholder;});

  document.querySelectorAll('.form select option[data-es-text]').forEach(o=>{o.textContent=o.dataset.esText;delete o.dataset.esText});
  const form=document.querySelector('.form');if(form)form.setAttribute('onsubmit',"event.preventDefault();alert('Gracias. Este formulario es una demostración y no envía información.');");
  document.title=({ 'index.html':'Construimos el futuro | CONSTRUEJEMPLO','servicios.html':'Servicios | CONSTRUEJEMPLO','proyectos.html':'Proyectos | CONSTRUEJEMPLO','maquinaria.html':'Maquinaria | CONSTRUEJEMPLO','contacto.html':'Contacto | CONSTRUEJEMPLO'})[file]||document.title;
 }
}
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{localStorage.setItem('construejemplo-lang',b.dataset.lang);applyLanguage(b.dataset.lang)}));
applyLanguage(localStorage.getItem('construejemplo-lang')||'es');

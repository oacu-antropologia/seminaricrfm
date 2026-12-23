'use strict';
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const path=document.body.dataset.path, base=path?'../':'';
const langs=['ca','es','en'], lang=path.slice(-2)||new URLSearchParams(location.search).get('lang')||'ca';
const L=Math.max(0,langs.indexOf(lang)), code=langs[L], tr=(...a)=>a[L], ed=editions[code];
document.documentElement.lang=code;
const site=tr('Capitalisme racial,<br>fronteres i migracions','Capitalismo racial,<br>fronteras y migraciones','Racial capitalism,<br>borders and migration');
const nav={programa:tr('Programa','Programa','Programme'),itineraris:tr('Itineraris','Itinerarios','Pathways'),gravacions:tr('Gravacions','Grabaciones','Recordings'),...(code==='ca'?{sintesi:'Síntesi'}:{}),podcast:'EDGE',cartells:tr('Cartells','Carteles','Posters'),seminari:tr('El seminari','El seminario','About')};
const team=tr('Equip i contacte','Equipo y contacto','Team & contact'),archive=tr('Material de treball','Material de trabajo','Working materials'),watch=tr('Veure la gravació','Ver la grabación','Watch the recording'),details=tr('Fitxa de la sessió','Ficha de la sesión','Session details');
const topics=[
 ['temps','Fronteres i temps','Fronteras y tiempo','Borders and time','khosravi anderson mendiola','Qui pot travessar una frontera en minuts i qui hi perd anys? Tres mirades sobre l’espera, l’estatus legal i la frontera del Bidasoa.','¿Quién cruza una frontera en minutos y quién pierde años? Tres miradas sobre la espera, el estatus legal y la frontera del Bidasoa.','Who crosses in minutes and who loses years? Three perspectives on waiting, legal status and the Bidasoa border.'],
 ['treball','Treball i raça','Trabajo y raza','Labour and race','maury tazzioli anderson','Qui sosté la vida de les persones que treballen? Del treball sense salari a les cures, seguim els efectes de les polítiques migratòries.','¿Quién sostiene la vida de quienes trabajan? Del trabajo sin salario a los cuidados, seguimos los efectos de las políticas migratorias.','Who sustains the lives of workers? Follow the effects of migration policy through unpaid work and care.'],
 ['capitalisme','Capitalisme racial','Capitalismo racial','Racial capitalism','kundnani lentin clare','De la lluita contra l’apartheid als debats sobre les reparacions, com canvia la nostra manera d’entendre el capitalisme quan hi situem el racisme al centre?','De la lucha contra el apartheid a las reparaciones, ¿cómo cambia nuestra comprensión del capitalismo al situar el racismo en el centro?','From struggles against apartheid to debates over reparations, how does centring racism change our understanding of capitalism?'],
 ['imperi','Plantació i imperi','Plantación e imperio','Plantation and empire','bastos mezzadra kundnani','Què perdura després de l’abolició de l’esclavitud? Posem en relació les societats sucreres, la guerra i la circulació del capital.','¿Qué perdura tras la abolición de la esclavitud? Ponemos en relación las sociedades azucareras, la guerra y la circulación del capital.','What endures after the abolition of slavery? Read sugar economies alongside war and the movement of capital.'],
 ['confinament','Ajuda i confinament','Ayuda y confinamiento','Aid and confinement','avgeri ticktin rexhepi','Quan es converteix la protecció en una forma de control? L’ajuda humanitària, les polítiques de la innocència i el confinament a les fronteres europees.','¿Cuándo se convierte la protección en control? La ayuda humanitaria, las políticas de la inocencia y el confinamiento en las fronteras europeas.','When does protection turn into control? Humanitarian aid, the politics of innocence and confinement at European borders.'],
 ['habitatge','Habitatge i ciutat','Vivienda y ciudad','Housing and the city','molina maury','Qui queda fora de l’estat del benestar? Una lectura de la segregació residencial a Suècia des de la reproducció social.','¿Quién queda fuera del estado del bienestar? Una lectura de la segregación residencial en Suecia desde la reproducción social.','Who is left out of the welfare state? Explore housing segregation in Sweden through the lens of social reproduction.'],
 ['resistencia','Abolicionisme i resistències','Abolicionismo y resistencias','Abolition and resistance','walia azarmandi lentin','Quines aliances es poden teixir entre les lluites contra el racisme, la guerra i les fronteres? Comencem amb la conversa de Harsha Walia i Basha Changue.','¿Qué alianzas se pueden tejer entre las luchas contra el racismo, la guerra y las fronteras? Empezamos con Harsha Walia y Basha Changue.','What connects struggles against racism, war and borders? Begin with the conversation between Harsha Walia and Basha Changue.']
].map(a=>({id:a[0],name:a[1+L],items:a[4].split(' ').map(k=>sessions.find(s=>s.id.split('-').includes(k))),intro:a[5+L]}));
const session=id=>sessions.find(s=>s.id===id), date=s=>s.date.split('-').reverse().join('.'), to=s=>base+s.id+'-'+code+'/index.html', play='<i class="play" aria-hidden="true"></i>';
const pic=(s,cls='')=>`<img class="${cls}" loading="lazy" src="${base+s.preview}" alt="${nav.cartells} · ${s.person}">`;
const cover=session('shahram-khosravi'), kund=session('arun-kundnani'),recorded=sessions.filter(s=>s.video);
let filter={year:'',topic:'',grid:false,query:'',videoOnly:false,savedOnly:false}, current, focusItem;

const savedKey='crfm-saved-sessions-v1';
let saved=new Set();
try{const stored=JSON.parse(localStorage.getItem(savedKey)||'[]');if(Array.isArray(stored))saved=new Set(stored.filter(id=>session(id)))}catch{}
const saveLabel=active=>active?tr('Desat','Guardado','Saved'):tr('Desa','Guardar','Save');
const saveButton=s=>`<button class="save-toggle" data-save="${s.id}" aria-pressed="${saved.has(s.id)}" aria-label="${saveLabel(saved.has(s.id))} · ${s.person}"><span aria-hidden="true">${saved.has(s.id)?'✓':'+'}</span> ${saveLabel(saved.has(s.id))}</button>`;
const savedLabel=()=>`${tr('La meva llista','Mi lista','My list')} (${saved.size})`;
let activeTheme='temps';
function explorerPanel(t){
 const related=topics.filter(x=>x!==t&&x.items.some(s=>t.items.includes(s)));
 return `<div class="explorer-intro"><h3>${t.name}</h3><p>${t.intro}</p><a class="text-link" href="#itineraris/${t.id}">${tr('Explora l’itinerari','Explora el itinerario','Explore the pathway')} →</a></div><div class="explorer-sessions">${t.items.map(s=>`<article><a href="${to(s)}">${pic(s)}<div><h4>${s.person}</h4><p>${s[code].title}</p></div></a>${s.video?`<a class="explorer-video" href="${s.video}">${play} UBtv</a>`:''}</article>`).join('')}</div>${related.length?`<div class="explorer-related"><span>${tr('Connecta amb','Conecta con','Connects with')}</span>${related.map(x=>`<button data-theme="${x.id}">${x.name} ↗</button>`).join('')}</div>`:''}`;
}
function explorer(){const t=topics.find(x=>x.id===activeTheme)||topics[0];return `<section class="explorer"><div class="sub"><h2>${nav.itineraris}</h2><a href="#itineraris">${tr('Tots els itineraris','Todos los itinerarios','All pathways')} (${topics.length})</a></div><div class="explorer-layout"><div class="explorer-tabs" role="group" aria-label="${nav.itineraris}">${topics.map(x=>`<button data-theme="${x.id}" aria-pressed="${t===x}" aria-controls="explorer-panel">${x.name}<span aria-hidden="true">↗</span></button>`).join('')}</div><div id="explorer-panel" class="explorer-panel" aria-live="polite">${explorerPanel(t)}</div></div></section>`}
function relatedSessions(s){const related=[...new Set(topics.filter(t=>t.items.includes(s)).flatMap(t=>t.items))].filter(x=>x!==s);return related.length?`<section class="connections"><div class="sub"><h2>${tr('Continua explorant','Sigue explorando','Keep exploring')}</h2><a href="#itineraris">${nav.itineraris}</a></div><div class="connection-grid">${related.slice(0,4).map(x=>`<article><a href="${to(x)}">${pic(x)}<div><h3>${x.person}</h3><p>${x[code].title}</p></div></a>${saveButton(x)}</article>`).join('')}</div></section>`:''}
const normalize=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const escAttr=v=>String(v).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function updateResults(){
 if(!$('#results'))return;
 $$('[data-year]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.year===filter.year)));
 $$('[data-grid]').forEach(x=>x.setAttribute('aria-pressed',String(!!Number(x.dataset.grid)===filter.grid)));
 $$('[data-only]').forEach(x=>x.setAttribute('aria-pressed',String(filter[x.dataset.only])));
 if($('[data-only="savedOnly"]'))$('[data-only="savedOnly"]').textContent=savedLabel();
 $('#results').innerHTML=results();
}
function archiveControls(){return `<div class="archive-controls"><label for="archive-search">${tr('Cerca a l’arxiu','Busca en el archivo','Search the archive')}</label><div class="archive-query"><input id="archive-search" type="search" value="${escAttr(filter.query)}" placeholder="${tr('Nom, títol o institució…','Nombre, título o institución…','Name, title or institution…')}"><button data-clear-query aria-label="${tr('Esborra la cerca','Borrar búsqueda','Clear search')}">×</button></div><div class="archive-toggles"><button data-only="videoOnly" aria-pressed="${filter.videoOnly}">${play}${tr('Amb gravació','Con grabación','With recording')}</button><button data-only="savedOnly" aria-pressed="${filter.savedOnly}">${savedLabel()}</button><button data-reset>${tr('Restableix','Restablecer','Reset')}</button></div></div>`}

const links=(s)=>topics.filter(t=>t.items.includes(s)).map(t=>`<a href="#itineraris/${t.id}">${t.name}</a>`).join('');
const go=(s)=>`<a class="listen" href="${s.video}">${play}${watch} <span>UBtv</span></a>`;
const menu=()=>`<a class="skip" href="#main">${tr('Ves al contingut','Ir al contenido','Skip to content')}</a><a class="brand" href="#inici">${site}</a><nav id="menu">${Object.entries(nav).map(([id,name])=>`<a ${current===id?'aria-current="page"':''} href="#${id}">${name}</a>`).join('')}</nav><div class="langs">${langs.map(l=>`<a lang="${l}" hreflang="${l}" ${code===l?'aria-current="true"':''} href="${path?base+path.slice(0,-2)+l+'/index.html':'?lang='+l+(location.hash==='#sintesi'&&(code!=='ca'||l!=='ca')?'#inici':location.hash).replace(/[^#a-z0-9/-]/g,'')}">${l.toUpperCase()}</a>`).join('')}</div><button id="toggle" aria-controls="menu" aria-expanded="false" aria-label="${tr('Menú','Menú','Menu')}"><i></i><i></i></button>`;
function upcoming(){
 const now=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid',dateStyle:'short',timeStyle:'short'}).format(new Date()).replace(' ','T');
 const m=meetings.filter(e=>e.ends>now).sort((a,b)=>a.starts.localeCompare(b.starts))[0];
 return !m?'':`<aside class="meeting"><b>${tr('Sessió','Sesión','Session')} · ${m.starts.replace('T',' · ')}</b><span>${m.speaker} · ${m.title}</span>${m.registration&&m.starts>now?`<a href="${m.registration}">${tr('Inscriu-t’hi','Inscríbete','Register')}</a>`:''}</aside>`;
}
const reading=essayText[code];
const readingPdf='assets/lectures/sintesi-crfm-2026.pdf';
const semesterPdf='assets/posters/crfm-2027-1.pdf';
const semesterName=tr('Febrer – juny de 2027','Febrero – junio de 2027','February – June 2027');
const downloadPoster=tr('Descarrega el cartell','Descargar el cartel','Download poster');
const readingDate=tr('Desembre de 2026','Diciembre de 2026','December 2026');
const archiveName=tr('Arxiu de sessions','Archivo de sesiones','Session archive');
const springTalks=[
 ['2027-02-24','Ann Stoler','The New School for Social Research','Of Carcerality, Race, and Colonizations: Infrastructuring the modern'],
 ['2027-03-24','Melanie Griffiths','University of Birmingham','Migration, Racial Capitalism and Time as Method'],
 ['2027-04-14','Anna Zalik','York University','The Joint Stock Company, Reparations and the Longue Durée of Extraction'],
 ['2027-05-19','Vanessa Thompson','Queen’s University','Surplus People of the World… On Racial Capitalism, Crisis and Abolition'],
 ['2027-06-16','Louise Amoore','Durham University','']
];
function essayFeature(){
 if(code!=='ca')return '';
 return `<section class="essay-feature"><div><div class="kicker"><b></b>${nav.sintesi} / ${readingDate}</div><h2><a href="#sintesi">${reading[0]}</a></h2></div>
 <div><p>${tr('Què passa quan dues persones amb noms diferents pregunten pel mateix pis?','¿Qué pasa cuando dos personas con nombres distintos preguntan por el mismo piso?','What happens when two people with different names enquire about the same flat?')}</p>
 <a href="#sintesi" class="text-link">${tr('Llegeix la síntesi','Leer la síntesis','Read the essay')}</a></div></section>`
}
function essay(){
 return `<article class="reading"><div class="kicker"><b></b>${nav.sintesi} / ${readingDate}</div>
 <h1>${reading[0]}</h1><p class="deck">${reading[1]}</p>
 <div class="reading-body"><aside><a class="text-link" href="${readingPdf}" download hreflang="ca">${tr('Descarrega la síntesi','Descargar la síntesis','Download the essay')} (PDF)</a>
 <p>${tr('Català · 2 pàgines','Original en catalán · 2 páginas','Catalan original · 2 pages')}</p></aside>
 <div class="prose">${reading.slice(2,19).map((text,i)=>[5,9,12].includes(i)?`<h2>${text}</h2>`:`<p>${text}</p>`).join('')}
 <div class="related"><a href="#programa">${tr('Programa i resums','Programa y resúmenes','Programme and abstracts')}</a><a href="#gravacions">${nav.gravacions}</a></div>
 <p class="credit">${reading[19]}</p></div></div></article>`
}
function semesterNotice(){
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(new Date());
 if(today>springTalks.at(-1)[0])return '';
 return `<a class="semester-notice" href="#programa"><strong>${nav.programa} 2027</strong><span>${semesterName}</span><u>${tr('Veure les sessions','Ver las sesiones','View sessions')}</u></a>`
}
function semester(gallery=false){
 const fmt=new Intl.DateTimeFormat(code,{month:'long',day:'numeric',timeZone:'UTC'});
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(new Date());
 const next=springTalks.find(x=>x[0]>=today)?.[0];
 return `<section class="semester ${gallery?'collection':''}">
 <div class="schedule"><h2>${semesterName}</h2>
 <p lang="ca">Facultat de Geografia i Història · Universitat de Barcelona</p>
 ${gallery?`<a class="text-link" href="#programa">${tr('Consulta el programa','Ver el programa','View programme')}</a>`:
 `<ol>${springTalks.map(([iso,person,uni,talk])=>`<li ${iso===next?'class="next-session"':''}><time datetime="${iso}">${fmt.format(new Date(iso))}${iso===next?`<small>${tr('Propera sessió','Próxima sesión','Next session')}</small>`:''}</time>
 <div><h3>${person}</h3><span lang="en">${uni}</span><p lang="${talk?'en':code}">${talk||tr('Títol per confirmar','Título por confirmar','Title to be confirmed')}</p><a class="calendar-download" href="assets/calendar/crfm-${iso}.ics" download>${tr('Afegeix la data al calendari','Añade la fecha al calendario','Add date to calendar')} ↗</a></div></li>`).join('')}</ol>`}
 </div>
 <figure><a href="${semesterPdf}" target="_blank" rel="noopener"><img src="assets/posters/crfm-2027-1.png" width="1132" height="1600" alt="${tr('Obre el cartell','Abrir el cartel','Open poster')} · ${semesterName} (PDF)"></a>
 <figcaption><a class="text-link" href="${semesterPdf}" download hreflang="ca">${downloadPoster} (PDF)</a></figcaption></figure>
 </section>`
}

function loadPubliiContent(){
 const html=t=>{const el=document.createElement('span');el.textContent=t;return el.innerHTML};
 const records=document.querySelector('#cms-records')?.content;
 if(!records)return;
 for(const entry of records.querySelectorAll('[data-post]')){
   const slug=entry.dataset.post, id=slug.slice(0,-3), lang=slug.slice(-2), item=session(id);
   if(!item||!item[lang])continue;
   if(entry.dataset.title)item[lang].title=html(entry.dataset.title);
   if(entry.dataset.speaker)item.person=html(entry.dataset.speaker);
   if(entry.dataset.affiliation)item[lang].aff=html(entry.dataset.affiliation);
   if(entry.dataset.place)item[lang].place=html(entry.dataset.place);
   if(/^\d{4}-\d{2}-\d{2}$/.test(entry.dataset.date))item.date=entry.dataset.date;
   if(slug===path){
     const body=entry.querySelector('.post-content');
     if(!body)continue;
     const video=body.querySelector('.recording a[href]');
     if(video?.href.startsWith('https://www.ub.edu/ubtv/'))item.video=video.href;
     body.querySelectorAll('.registration,.recording,.session-poster').forEach(el=>el.remove());
     body.querySelectorAll('.speaker-photo img').forEach(img=>{
       const photo=item[lang].body.match(/src="(assets\/photos\/[^"]+)"/);
       if(photo && !img.getAttribute('src')?.includes('/media/'))img.setAttribute('src',photo[1])
     });
     if(body.textContent.trim())item[lang].body=body.innerHTML;
   }
 }
 const intro=records.querySelector('[data-intro="'+code+'"]');
 if(intro?.textContent.trim())ed.about='<div class="intro prose">'+intro.innerHTML+'</div>';
}
loadPubliiContent();
const home=()=>`${upcoming()}${semesterNotice()}<section class="hero"><div class="hero-copy"><div class="kicker"><b></b>${tr('Arxiu del seminari','Archivo del seminario','Seminar archive')} <span>/</span> 2024–2026</div>
<h1>${tr('Qui pot moure’s?|Qui pot quedar-se?|En quines condicions?','¿Quién puede moverse?|¿Quién puede quedarse?|¿En qué condiciones?','Who can move?|Who can stay?|Under what conditions?').split('|').map(t=>'<span>'+t+'</span>').join('')}</h1>
<div class="line"></div><div class="prompt"><p>${tr('Què fa una frontera amb el nostre temps?','¿Qué hace una frontera con nuestro tiempo?','What does a border do to our time?')}</p>${go(cover)}</div></div>
<figure><a href="${to(cover)}"><img fetchpriority="high" src="assets/crfm/sala.webp" alt="${tr('Sala d’espera. Il·lustració generada amb IA.','Sala de espera. Ilustración generada con IA.','Waiting room. AI-generated illustration.')}"><figcaption>Shahram Khosravi <span>/</span> <em>The Weight of the Border</em><time>08.04.2026</time></figcaption></a></figure></section>
${explorer()}<div class="archive-shortcuts"><a href="#programa/arxiu">${archiveName} →</a><a href="#programa/llista" data-list-link>${savedLabel()} →</a></div>
${essayFeature()}<section class="block"><div class="sub"><h2>${nav.gravacions}</h2><a href="#gravacions">${tr('Totes','Todas','All')} (8)</a></div><div class="films">${recorded.slice(0,3).map(film).join('')}</div></section>
${edgeBand()}<section class="block"><div class="sub"><h2>${nav.cartells}</h2><a href="#cartells">${tr('Veure la col·lecció','Ver la colección','View collection')}</a></div><div class="wall homewall">${['ignacio-mendiola','mahdis-azarmandi','miriam-ticktin','cristiana-bastos'].map(id=>poster(session(id))).join('')}</div></section>`;
function film(s){return `<article><a class="still" href="${s.video}" aria-label="${watch} · ${s.person}"><img src="${s.still}" loading="lazy" alt=""><span>${play}</span></a><p class="meta">${date(s)} · UBtv · EN</p><h3><a href="${to(s)}">${s.person}</a></h3><a href="${to(s)}">${s[code].title}</a>${saveButton(s)}</article>`}
function edgeBand(){return `<a class="band" href="#podcast"><img src="${base}assets/crfm/edge.webp" loading="lazy" alt="EDGE — Critical ideas for an unequal world" width="1254" height="1254"><div><div class="kicker">EDGE / ${tr('Pòdcast','Pódcast','Podcast')}${edgeAvailable()?' · '+tr('Episodi 1 disponible','Episodio 1 disponible','Episode 1 available'):''}</div><h2 lang="en">Critical ideas for an unequal world</h2><p>${episodes[0]?.title||tr('Com pot costar cinc lliures un vestit?','¿Cómo puede costar cinco libras un vestido?','How can a dress cost five pounds?')}</p><strong>${episodes[0]?.guest||'Arun Kundnani'} · ${(episodes.length||edgeAvailable())?tr('Escolta ara','Escucha ahora','Listen now'):tr('En preparació','En preparación','In preparation')}</strong></div></a>`}
function row(s){return `<article class="row"><a href="${to(s)}">${pic(s)}<time>${date(s)}</time><div><h3>${s.person}</h3><p>${s[code].title}</p></div></a><div class="row-actions">${s.video?`<a class="vid" href="${s.video}" aria-label="${watch} · ${s.person}">${play} UBtv</a>`:''}${saveButton(s)}</div></article>`}
function poster(s,includeSave=true){return `<article><button data-poster="${s.id}">${pic(s)}</button><a href="${to(s)}">${s.person} <span>${s.date.slice(0,4)}</span></a>${includeSave!==false?saveButton(s):''}</article>`}
const title=t=>`<h1 class="page">${t}</h1>`;
const results=()=>{const words=normalize(filter.query).trim().split(/\s+/).filter(Boolean);const list=sessions.filter(s=>s.date.startsWith(filter.year)&&(!filter.topic||topics.find(t=>t.id===filter.topic)?.items.includes(s))&&(!filter.videoOnly||s.video)&&(!filter.savedOnly||saved.has(s.id))&&words.every(w=>normalize([s.person,s[code].title,s[code].aff,s.date,...langs.map(l=>s[l].title)].join(' ')).includes(w)));return `<p class="count" role="status">${list.length} ${tr('de','de','of')} ${sessions.length} ${tr('sessions','sesiones','sessions')}</p><div class="${filter.grid?'wall':'rows'}">${list.map(filter.grid?poster:row).join('')||`<div class="empty-results"><p>${tr('No hi ha sessions amb aquests filtres.','No hay sesiones con estos filtros.','No sessions match these filters.')}</p><button data-reset>${tr('Esborra els filtres','Borrar filtros','Clear filters')}</button></div>`}</div>`};
function programme(sub){if(sub==='llista'){filter.savedOnly=true;filter.query=filter.year=filter.topic='';filter.videoOnly=false}else if(sub==='arxiu'){filter.savedOnly=false;filter.query=filter.year=filter.topic='';filter.videoOnly=false}return `${title(nav.programa)}${upcoming()}${semester()}<h2 class="archive-title">${archiveName} · 2024–2026</h2>${archiveControls()}<div class="filters">${['','2026','2025','2024'].map(y=>`<button data-year="${y}" aria-pressed="${filter.year===y}">${y||tr('Tot','Todo','All')}</button>`).join('')}<select id="topic" aria-label="${nav.itineraris}"><option value="">${nav.itineraris}</option>${topics.map(t=>`<option value="${t.id}" ${filter.topic===t.id?'selected':''}>${t.name}</option>`).join('')}</select><div>${[tr('Llista','Lista','List'),tr('Galeria','Galería','Gallery')].map((n,i)=>`<button data-grid="${i}" aria-pressed="${!!i===filter.grid}">${n}</button>`).join('')}</div></div><div id="results">${results()}</div><div class="related"><a href="assets/posters/semester-current.jpg">${nav.programa} · 2026 / II</a><a href="#arxiu">${archive}</a></div>`}
function routes(id){let t=topics.find(a=>a.id===id);return t?`<a class="back" href="#itineraris">${nav.itineraris}</a>${title(t.name)}<p class="intro">${t.intro}</p><div class="rows">${t.items.map(row).join('')}</div>${t.items.includes(kund)?edgeBand():''}`:`${title(nav.itineraris)}<div class="topics">${topics.map(t=>`<a href="#itineraris/${t.id}"><h2>${t.name}</h2><p>${t.intro}</p><div>${t.items.map(s=>pic(s)).join('')}</div></a>`).join('')}</div>`}
function detail(s){return `<div class="detail"><div><a class="back" href="#programa">${nav.programa}</a><p class="meta">${date(s)} · ${s[code].place}</p><h1>${s[code].title}</h1><h2>${s.person}</h2><p>${s[code].aff}</p>${s.video?go(s):''}<div class="session-save">${saveButton(s)}</div><div class="related">${links(s)}</div></div><aside>${poster(s,false)}</aside><div class="prose">${s[code].body.replaceAll('src="assets/','src="../assets/')}</div></div>${relatedSessions(s)}${s===kund?edgeBand():''}`}
function edgeAvailable(){
 return edgePublished && acastSrc.startsWith('https://embed.acast.com/');
}
function firstEpisode(){
 if(!edgeAvailable()) return ed.episode;
 const source=escAttr(acastSrc);
 const player=`<div class="edge-player"><iframe title="EDGE · Acast" src="${source}" width="100%" height="190" allow="autoplay; encrypted-media" style="border:0;display:block" loading="lazy"></iframe><a class="acast-open" href="${source}" target="_blank" rel="noopener">${tr('Obre el reproductor a Acast','Abre el reproductor en Acast','Open the player on Acast')}</a></div>`;
 return ed.episode.replace(/<h2>[^<]+<\/h2>/,`<h2>${tr('Escolta EDGE','Escucha EDGE','Listen to EDGE')}</h2><p class="label">${tr('Últim episodi · Acast','Último episodio · Acast','Latest episode · Acast')}</p>${player}`)
 .replace(/<p class="label">(?:En muntatge|En montaje|In production)<\/p>/,`<p class="label">${tr('Notes de l’episodi','Notas del episodio','Episode notes')}</p>`)
 .replace(/<p class="note">[^<]*<\/p>/g,'');
}

function podcast(){return `<div class="pod"><img src="assets/crfm/edge.webp" alt="EDGE — Critical ideas for an unequal world" width="1254" height="1254"><div><div class="kicker">${tr('Pòdcast','Pódcast','Podcast')}</div><h1>EDGE</h1><h2 lang="en">Critical ideas for an unequal world</h2>${ed.pod}</div></div><div class="listenpage">${episodes.length?episodes.map(e=>`<section><h2>${e.title}</h2><p>${e.guest}</p><audio controls preload="metadata" src="${e.audio}"></audio><a href="${e.page}">${tr('Escolta','Escucha','Listen')}</a>${session(e.session)?`<a class="back" href="${to(session(e.session))}">${details}</a>`:''}</section>`).join(''):firstEpisode()}${!episodes.length?`<a class="back" href="${to(kund)}">${details} · Arun Kundnani</a>`:''}${ed.more}</div>`}

function footer(){return `<div class="footnav"><a href="#programa/llista" data-list-link>${savedLabel()}</a>${code==='ca'?'<a href="#sintesi">Síntesi</a>':''}<a href="#seminari">${nav.seminari}</a><a href="#equip">${team}</a><a href="#arxiu">${archive}</a><a href="#cartells">${nav.cartells}</a></div>
<div class="marks"><a href="https://web.ub.edu/"><img src="assets/logos/ub.png" alt="Universitat de Barcelona"></a><a href="https://observatoriconflicteurba.org/"><img src="assets/logos/oacu.webp" alt="OACU"></a><a href="https://www.ub.edu/ger/"><img src="assets/logos/ger.svg" alt="GER"></a><img src="assets/logos/opei.jpg" alt="Observatori del Patrimoni Etnològic i Immaterial"><img src="assets/logos/cultura.png" alt="Generalitat de Catalunya · Departament de Cultura"></div><div class="funding"><p lang="es">Ayuda RYC2022-036970-I, «Urban B/ordering in the EU», financiada por MICIU/AEI/10.13039/501100011033 y por el FSE+.</p><img src="assets/logos/ryc.svg" alt="Ministerio de Ciencia, Innovación y Universidades · Cofinanciado por la Unión Europea · Agencia Estatal de Investigación"></div>${current==='inici'?'<small>'+tr('Imatge de portada generada amb IA, inspirada en el cartell de Shahram Khosravi.','Imagen de portada generada con IA, inspirada en el cartel de Shahram Khosravi.','AI-generated cover illustration inspired by the poster for Shahram Khosravi’s talk.')+'</small>':''}`.replaceAll('src="assets/logos/','src="'+base+'assets/logos/')}
function showPoster(id){
 const d=$('dialog'),s=session(id),i=sessions.indexOf(s);
 const dir=(offset,txt)=>`<button data-poster="${sessions[(i+offset+sessions.length)%sessions.length].id}">${txt}</button>`;
 let last=document.activeElement?.textContent;
 d.innerHTML=`<div><span id="posterName" aria-live="polite">${s.person} · ${s.date.slice(0,4)}</span><button data-close>${tr('Tanca','Cerrar','Close')} ×</button></div><img src="${base+s.preview}" alt="${s[code].title}"><div>${dir(-1,tr('Anterior','Anterior','Previous'))}<a href="${base+s.original}" download>${tr('Descarrega','Descargar','Download')}</a><a href="${to(s)}">${details}</a>${dir(1,tr('Següent','Siguiente','Next'))}</div>`;
 d.dataset.key=id;if(!d.open){focusItem=document.activeElement;d.showModal()}else ([...d.querySelectorAll('button')].find(x=>x.textContent===last)||d.querySelector('button')).focus()
}
const views={inici:home,...(code==='ca'?{sintesi:essay}:{}),programa:programme,gravacions:()=>title(nav.gravacions)+'<div class="films">'+recorded.map(film).join('')+'</div>',cartells:()=>title(nav.cartells)+semester(true)+'<h2 class="archive-title">'+archiveName+' · 2024–2026</h2>'+'<div class="wall">'+sessions.map(poster).join('')+'</div>',itineraris:routes,podcast,seminari:()=>title(nav.seminari)+ed.about+`<div class="related"><a href="#equip">${team}</a><a href="#arxiu">${archive}</a></div>`,equip:()=>title(team)+ed.team,arxiu:()=>title(archive)+essayFeature()+ed.archive};
function otherPost(){
 const post=document.querySelector('#cms-records')?.content.querySelector('[data-post]');
 if(!post)return home();
 const heading=document.createElement('span');heading.textContent=post.dataset.title;
 return '<a class="back" href="#programa">'+nav.programa+'</a>'+title(heading.innerHTML)+'<div class="prose">'+post.querySelector('.post-content').innerHTML+'</div>';
}
function render(change=false){
 const [id,sub]=location.hash.slice(1).split('/');
 const s=session(path.slice(0,-3));current=s?'programa':Object.hasOwn(views,id)?id:id==='llibre'?'arxiu':'inici';
 document.body.className=current;document.title=(s?s[code].title:nav[current]||({arxiu:archive,equip:team})[current]||site.replace('<br>',' '))+' · OACU';
 $('header').innerHTML=menu();$('main').innerHTML=s?detail(s):path?otherPost():views[current](sub);$('footer').innerHTML=footer();
 if(path)$$('a[href^="#"]:not(.skip)').forEach(a=>a.href='../index.html?lang='+code+a.hash);
 $('dialog').close();window.scrollTo(0,0);if(change)$('main').focus({preventScroll:true});
 if(!path&&current==='programa'&&['arxiu','llista'].includes(sub)){$('.archive-title')?.scrollIntoView();}
 if($('#topic'))$('#topic').onchange=e=>{filter.topic=e.target.value;updateResults()};
 if($('#archive-search'))$('#archive-search').oninput=e=>{filter.query=e.target.value;updateResults()};
}
$('dialog').onclose=()=>focusItem?.focus({preventScroll:true});
document.addEventListener('keydown',e=>{
 const d=$('dialog');if(d.open&&['ArrowLeft','ArrowRight'].includes(e.key))d.querySelectorAll('button[data-poster]')[e.key==='ArrowRight'?1:0].click();
 if(e.key==='Escape'&&$('#toggle').getAttribute('aria-expanded')==='true')$('#toggle').click()
});
document.addEventListener('click',e=>{
 let target=e.target.closest('button,a,dialog');if(!target)return;
 if(target.classList.contains('skip')){e.preventDefault();$('main').focus();return}
 if(target.id==='toggle'){target.setAttribute('aria-expanded',String($('#menu').classList.toggle('open')));return}
 if(target.matches('dialog,[data-close]'))$('dialog').close();
 if(target.hasAttribute('data-poster')){showPoster(target.dataset.poster);return}
 if(target.hasAttribute('data-theme')){
   const t=topics.find(x=>x.id===target.dataset.theme);if(!t||!$('#explorer-panel'))return;
   const fromPanel=target.closest('#explorer-panel');activeTheme=t.id;
   $$('.explorer-tabs button').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.theme===activeTheme)));
   $('#explorer-panel').innerHTML=explorerPanel(t);
   if(fromPanel)$(`.explorer-tabs button[data-theme="${t.id}"]`)?.focus({preventScroll:true});
   return;
 }
 if(target.hasAttribute('data-save')){
   const s=session(target.dataset.save);if(!s)return;
   const active=!saved.has(s.id);if(active)saved.add(s.id);else saved.delete(s.id);
   try{localStorage.setItem(savedKey,JSON.stringify([...saved]))}catch{}
   $$(`[data-save="${s.id}"]`).forEach(x=>{x.setAttribute('aria-pressed',String(active));x.setAttribute('aria-label',saveLabel(active)+' · '+s.person);x.innerHTML=`<span aria-hidden="true">${active?'✓':'+'}</span> ${saveLabel(active)}`});
   if($('[data-only="savedOnly"]'))$('[data-only="savedOnly"]').textContent=savedLabel();
   $$('[data-list-link]').forEach(x=>x.textContent=savedLabel()+(x.closest('.archive-shortcuts')?' →':''));
   if($('#results')&&filter.savedOnly&&!active){updateResults();$('[data-only="savedOnly"]').focus({preventScroll:true})}
   return;
 }
 if(target.matches('[data-year],[data-grid],[data-reset],[data-only],[data-clear-query]')){
   if(target.hasAttribute('data-year'))filter.year=target.dataset.year;
   if(target.hasAttribute('data-grid'))filter.grid=!!Number(target.dataset.grid);
   if(target.hasAttribute('data-only'))filter[target.dataset.only]=!filter[target.dataset.only];
   if(target.hasAttribute('data-reset')){filter.year=filter.topic=filter.query='';filter.videoOnly=filter.savedOnly=false;$('#topic').value='';$('#archive-search').value='';if(target.closest('#results'))$('#archive-search').focus()}
   if(target.hasAttribute('data-clear-query')){filter.query='';$('#archive-search').value='';$('#archive-search').focus()}
   updateResults();return;
 }
 if(target.matches('a[href^="#"]')&&target.hash===location.hash)render(true)
});
addEventListener('hashchange',()=>render(true));render();


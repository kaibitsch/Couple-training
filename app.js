// Exercise artwork: CC0 Open Exercise Illustrations (AI-generated, not form-verified).
const exerciseArt={
 'Supino reto com halteres':'dumbbell-chest-press',
 'Supino inclinado máquina':'plate-loaded-incline-chest-press',
 'Desenvolvimento com halteres':'overhead-press',
 'Elevação lateral':'lateral-raises',
 'Tríceps corda':'tricep-pushdowns',
 'Tríceps francês':'overhead-triceps-extension',
 'Cardio intervalado':'treadmill-run',
 'Caminhada de aquecimento':'treadmill-incline-walk',
 'Corrida contínua confortável':'treadmill-run',
 'Caminhada de finalização':'treadmill-incline-walk',
 'Puxada frontal':'lat-pulldown',
 'Remada baixa':'seated-cable-row',
 'Remada articulada':'machine-row',
 'Face pull':'face-pulls',
 'Rosca direta':'barbell-curl',
 'Rosca martelo':'hammer-curls',
 'Cardio leve':'treadmill-run',
 '5 ciclos: 2 min moderado/forte + 2 min leve ou caminhada':'treadmill-run',
 'Agachamento hack':'hack-squat',
 'Leg press horizontal':'seated-leg-press',
 'Cadeira extensora':'leg-extension',
 'Mesa flexora':'leg-curl',
 'Cadeira abdutora':'hip-abduction-machine',
 'Panturrilha':'calf-raises',
 'Prancha abdominal':'plank',
 'Abdominal infra':'reverse-crunch',
 'Dead bug':'dead-bug'
};
function exerciseIcon(name){
 const id=exerciseArt[name];
 if(!id)return '';
 return '<img class="exercise-icon" alt="" loading="lazy" decoding="async" src="https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/main/images/'+id+'/end.webp" onerror="this.style.visibility=\'hidden\'">';
}
const $=id=>document.getElementById(id), C=window.CONFIG, cloud=!!(C.url&&C.key), total=plan.reduce((s,d)=>s+d.items.length,0);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const week=()=>{let d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const dateBR=s=>s.split('-').reverse().join('/'), blank=()=>({checks:{},loads:{},runs:[],weights:[],goals:{km:10,workouts:5},races:[]});
let session=null, members=[], rows={}, person=0, day=(new Date().getDay()+6)%7, view='Treino', timerEnd=0,timerLeft=90,timerOn=false, busy=false, error='';
try{session=JSON.parse(localStorage.getItem('ct-session')||'null')}catch{};
const uid=()=>crypto.randomUUID();
function localRead(){try{return JSON.parse(localStorage.getItem('ct-data')||'{}')}catch{return {}}}
function localWrite(){localStorage.setItem('ct-data',JSON.stringify(rows))}
function key(p,w=week()){return w+'_'+p}function rec(p=person,w=week()){return rows[key(p,w)]??=(blank())}
function count(p,w=week()){return Object.values(rec(p,w).checks).filter(Boolean).length}
function pace(k,m){if(!k)return '—';let s=Math.round(m/k*60);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function status(msg=''){error=msg;$('status').textContent=msg}
async function api(path,opts={},auth=true){let headers={apikey:C.key,'Content-Type':'application/json',...opts.headers};if(auth&&session)headers.Authorization='Bearer '+session.access_token;let r=await fetch(C.url.replace(/\/$/,'')+path,{...opts,headers});let t=await r.text(),data=t?JSON.parse(t):null;if(!r.ok)throw Error(data?.msg||data?.message||data?.error_description||'Falha na conexão');return data}
function storeSession(s){session=s;localStorage.setItem('ct-session',JSON.stringify(s))}
async function refresh(){if(!session)return;let s=await api('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token:session.refresh_token})},false);storeSession(s)}
async function ensure(){if(session&&session.expires_at*1000<Date.now()+60000)await refresh()}
async function sync(){await ensure();let ms=await api('/rest/v1/ct_members?select=user_id,name&order=name');if(ms.length!==2||!ms.some(m=>m.user_id===session.user.id))throw Error('Acesso não autorizado. Configure os dois membros no Supabase.');members=ms;person=members.findIndex(m=>m.user_id===session.user.id);let rs=await api('/rest/v1/ct_weeks?select=owner,week,data');rows={};for(let r of rs){let p=members.findIndex(m=>m.user_id===r.owner);if(p>=0)rows[key(p,r.week)]={...blank(),...r.data}}}
async function save(){if(!cloud){try{localWrite();status('Salvo neste aparelho.')}catch(e){status(e.message)}return}if(!session)return;let p=person;if(members[p]?.user_id!==session.user.id){status('Somente o titular pode editar este perfil.');return}try{await ensure();await api('/rest/v1/ct_weeks?on_conflict=owner,week',{method:'POST',headers:{Prefer:'resolution=merge-duplicates'},body:JSON.stringify({owner:session.user.id,week:week(),data:rec(p)})});status('Sincronizado na nuvem.')}catch(e){status('Não sincronizado: '+e.message)}}
function names(){return cloud?members.map(m=>m.name):C.names}
function editable(){return !cloud||members[person]?.user_id===session?.user?.id}
function authView(){ $('profiles').innerHTML='';$('nav').innerHTML='';$('view').innerHTML=`<div class="panel hero"><h2>Acesso privado</h2><p class="muted">Entre com sua conta cadastrada no Supabase.</p><form id="login"><label class="field">E-mail<input type="email" id="email" required autocomplete="username"></label><label class="field">Senha<input type="password" id="pass" required autocomplete="current-password"></label><button class="primary">Entrar</button></form></div>`;$('login').onsubmit=async e=>{e.preventDefault();try{let s=await api('/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email:$('email').value,password:$('pass').value})},false);storeSession(s);await sync();status('');render()}catch(e){storeSession(null);status(e.message);authView()}}}
function bar(n){return `<div class="bar"><i style="width:${Math.min(100,Math.max(0,n))}%"></i></div>`}
function fmt(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function render(){if(cloud&&!session){authView();return}let ns=names();$('profiles').innerHTML=ns.map((n,i)=>`<button class="${person===i?'active':''}" data-person="${i}">${esc(n)}</button>`).join('');$('nav').innerHTML=['Treino','Corrida','Evolução','Metas','Agenda','Timer','Conta'].map(v=>`<button class="${view===v?'active':''}" data-view="${v}">${v}</button>`).join('');let r=rec(), edit=editable(), dis=edit?'':'disabled';let out='';
if(view==='Treino'){let d=plan[day];out=`<div class="panel hero"><div class="eyebrow">SEMANA DE ${dateBR(week())}</div><h2>${esc(ns[person])}</h2><div class="row"><span>${count(person)} de ${total} atividades</span><b>${Math.round(count(person)/total*100)}%</b></div>${bar(count(person)/total*100)}</div><div class="days">${plan.map((d,i)=>`<button data-day="${i}" class="${day===i?'active':''}">${d.day.slice(0,3)}</button>`).join('')}</div><div class="panel"><div class="tag">${d.day.toUpperCase()}</div><h2>${d.name}</h2><p class="muted">${d.sub}</p>${d.items.length?d.items.map((it,i)=>{let k=day+'_'+i;return `<div class="exercise"><label class="check"><input type="checkbox" data-check="${k}" ${r.checks[k]?'checked':''} ${dis}>${exerciseIcon(it[0])}<span class="${r.checks[k]?'done':''}"><b>${it[0]}</b><br><small>${it[1]}</small></span></label>${day!==1&&day!==3&&i<6?`<input class="load" data-load="${k}" placeholder="Carga / observação" value="${esc(r.loads[k])}" ${dis}>`:''}</div>`}).join(''):'<p>Descanso e recuperação.</p>'}</div><p class="muted">Descanso entre séries: 60–90 s. Aumente a corrida gradualmente e evite falha em todas as séries.</p>`}
if(view==='Corrida'){out=`<div class="panel"><h2>Registrar corrida</h2><form id="runform"><label class="field">Distância (km)<input id="km" type="number" min="0.01" step="0.01" required ${dis}></label><label class="field">Tempo (minutos)<input id="mins" type="number" min="0.01" step="0.01" required ${dis}></label><label class="field">Observação<input id="note" ${dis}></label><button class="primary" ${dis}>Salvar corrida</button></form></div><div class="panel"><h2>Corridas da semana</h2>${r.runs.map(x=>`<div class="exercise"><b>${x.km} km · ${x.mins} min</b><br><small>Pace ${pace(x.km,x.mins)} min/km</small><p>${esc(x.note)}</p></div>`).join('')||'<p class="muted">Nenhuma corrida.</p>'}</div>`}
if(view==='Evolução'){let keys=Object.keys(rows).filter(k=>k.endsWith('_'+person)).sort();let all=keys.flatMap(k=>rows[k].runs||[]);let kms=all.reduce((s,x)=>s+x.km,0);let best=all.length?Math.min(...all.map(x=>x.mins/x.km)):0;out=`<div class="panel hero"><h2>Progresso do casal</h2>${ns.map((n,i)=>`<p>${esc(n)} · ${count(i)}/${total}</p>${bar(count(i)/total*100)}`).join('')}<small>Pontuação semanal: 1 ponto por atividade concluída.</small></div><div class="panel"><h2>Recordes e evolução</h2><div class="grid2"><div class="mini"><small>Distância total</small><div class="stat">${kms.toFixed(1)} km</div></div><div class="mini"><small>Melhor pace</small><div class="stat">${best?pace(1,best):'—'}</div></div></div><h3>Quilômetros por semana</h3>${keys.map(k=>{let n=(rows[k].runs||[]).reduce((s,x)=>s+x.km,0);return `<small>${dateBR(k.slice(0,10))} · ${n.toFixed(1)} km</small>${bar(n/Math.max(1,...keys.map(z=>(rows[z].runs||[]).reduce((s,x)=>s+x.km,0)))*100)}`}).join('')||'<p>Sem histórico.</p>'}</div><div class="panel"><h2>Histórico</h2>${keys.slice().reverse().map(k=>`<p>${dateBR(k.slice(0,10))} · ${count(person,k.slice(0,10))}/${total} atividades</p>`).join('')}</div>`}
if(view==='Metas'){out=`<div class="panel"><h2>Metas da semana</h2><form id="goalform"><label class="field">Corrida (km)<input id="gkm" type="number" min="0" step="0.1" value="${r.goals.km}" required ${dis}></label><label class="field">Atividades concluídas<input id="gw" type="number" min="1" value="${r.goals.workouts}" required ${dis}></label><button class="primary" ${dis}>Salvar metas</button></form><p>Corrida: ${r.runs.reduce((s,x)=>s+x.km,0).toFixed(1)} / ${r.goals.km} km</p>${bar(r.runs.reduce((s,x)=>s+x.km,0)/Math.max(.01,r.goals.km)*100)}<p>Atividades: ${count(person)} / ${r.goals.workouts}</p>${bar(count(person)/r.goals.workouts*100)}</div><div class="panel"><h2>Peso</h2><form id="weightform"><label class="field">Peso (kg)<input id="weight" type="number" min="1" max="500" step="0.1" required ${dis}></label><button class="primary" ${dis}>Registrar</button></form>${Object.keys(rows).filter(k=>k.endsWith('_'+person)).sort().reverse().flatMap(k=>(rows[k].weights||[]).map(x=>`<p>${esc(x.date)} · ${x.kg} kg</p>`)).join('')}</div>`}
if(view==='Agenda'){out=`<div class="panel"><h2>Competições</h2><form id="raceform"><label class="field">Nome da prova<input id="race" required ${dis}></label><label class="field">Data<input id="rdate" type="date" required ${dis}></label><label class="field">Meta<input id="rtarget" placeholder="Ex.: 5 km em 30 min" ${dis}></label><button class="primary" ${dis}>Adicionar prova</button></form></div><div class="panel"><h2>Próximas provas</h2>${Object.keys(rows).filter(k=>k.endsWith('_'+person)).flatMap(k=>(rows[k].races||[])).sort((a,b)=>a.date.localeCompare(b.date)).map(x=>`<div class="exercise"><b>${esc(x.name)}</b><p>${dateBR(x.date)} · ${esc(x.target)}</p></div>`).join('')||'<p>Nenhuma prova cadastrada.</p>'}</div>`}
if(view==='Timer'){out=`<div class="panel"><h2>Descanso</h2><div class="timer" id="clock">${fmt(timerLeft)}</div><div class="actions">${[60,90,120].map(n=>`<button data-preset="${n}">${n} s</button>`).join('')}</div><div class="actions"><button class="primary" id="toggle">${timerOn?'Pausar':'Iniciar'}</button><button id="reset">Reiniciar</button></div><small>O iOS pode suspender a página em segundo plano.</small></div>`}
if(view==='Conta'){out=`<div class="panel"><h2>Configurações</h2><p>${cloud?'Nuvem Supabase · '+esc(session.user.email):'Modo local: dados apenas neste aparelho.'}</p>${cloud?'<div class="actions"><button id="sync">Atualizar dados</button><button id="logout">Sair</button></div>':'<p>Configure o Supabase conforme o README para ativar login e sincronização.</p>'}<small>Na nuvem, cada pessoa edita apenas seu próprio perfil. Os dois podem consultar os registros.</small></div>`}
$('view').innerHTML=out;bind();}
function bind(){document.querySelectorAll('[data-person]').forEach(b=>b.onclick=()=>{person=+b.dataset.person;render()});document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{view=b.dataset.view;render()});document.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{day=+b.dataset.day;render()});document.querySelectorAll('[data-check]').forEach(b=>b.onchange=()=>{rec().checks[b.dataset.check]=b.checked;save();render()});document.querySelectorAll('[data-load]').forEach(b=>b.onchange=()=>{rec().loads[b.dataset.load]=b.value;save()});
function form(id,fn){if($(id))$(id).onsubmit=e=>{e.preventDefault();fn();save();render()}}
form('runform',()=>rec().runs.push({km:+$('km').value,mins:+$('mins').value,note:$('note').value}));form('goalform',()=>rec().goals={km:+$('gkm').value,workouts:+$('gw').value});form('weightform',()=>rec().weights.push({kg:+$('weight').value,date:new Date().toLocaleDateString('pt-BR')}));form('raceform',()=>rec().races.push({name:$('race').value,date:$('rdate').value,target:$('rtarget').value}));
document.querySelectorAll('[data-preset]').forEach(b=>b.onclick=()=>{timerOn=false;timerLeft=+b.dataset.preset;render()});if($('toggle'))$('toggle').onclick=()=>{if(timerOn){timerLeft=Math.max(0,Math.ceil((timerEnd-Date.now())/1000));timerOn=false}else{if(!timerLeft)timerLeft=90;timerEnd=Date.now()+timerLeft*1000;timerOn=true}render()};if($('reset'))$('reset').onclick=()=>{timerOn=false;timerLeft=90;render()};if($('sync'))$('sync').onclick=async()=>{try{await sync();status('Dados atualizados.');render()}catch(e){status(e.message)}};if($('logout'))$('logout').onclick=()=>{storeSession(null);rows={};members=[];status('');render()}}
setInterval(()=>{if(timerOn){timerLeft=Math.max(0,Math.ceil((timerEnd-Date.now())/1000));if(!timerLeft){timerOn=false;if(view==='Timer')render()}else if($('clock'))$('clock').textContent=fmt(timerLeft)}},250);
(async()=>{if(cloud&&session){try{await sync()}catch(e){storeSession(null);status(e.message)}}else if(!cloud){rows=localRead();status('Modo local · sem sincronização.')}render()})();

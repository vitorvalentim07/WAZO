/* WAZO v95 — redesign inspirado na referência enviada */
(function(){
'use strict';
state.progressPhotos=Array.isArray(state.progressPhotos)?state.progressPhotos:[];
state.progressTab=state.progressTab||'peso';
const exerciseArtFor=function(text){const s=String(text||'').toLowerCase();return /peito|peitoral|supino/.test(s)?'exercise-chest.svg':/costas|dorsal|remada|puxada/.test(s)?'exercise-back.svg':/ombro|deltoide/.test(s)?'exercise-shoulders.svg':/braço|bíceps|tríceps/.test(s)?'exercise-arms.svg':/perna|quadríceps|glúte|posterior|agachamento|leg press/.test(s)?'exercise-legs.svg':'exercise-conditioning.svg';};
const workoutArt=function(w){
 const s=((w&&w.focus)||'').toLowerCase();
 return /peito|costas|ombro|superior/.test(s)?'exercise-chest.svg':/perna|glúte|inferior|posterior/.test(s)?'exercise-legs.svg':'exercise-back.svg';
};
const workoutNext=function(){
 const ws=state.workouts||[];if(!ws.length)return null;
 const last=(state.sessions||[])[0];if(!last)return ws[0];
 const i=ws.findIndex(x=>x.id===last.id||x.name===last.name);return ws[(i+1+ws.length)%ws.length];
};
views.inicio=function(){
 const p=state.profile||{},name=(p.name||'Atleta').trim().split(/\s+/)[0],next=workoutNext();
 const sessions=(state.sessions||[]).filter(x=>x.date&&x.date>=today().slice(0,8)+'01');
 const weekStart=new Date();weekStart.setHours(0,0,0,0);weekStart.setDate(weekStart.getDate()-((weekStart.getDay()+6)%7));
 const week=(state.sessions||[]).filter(x=>x.date&&new Date(x.date+'T12:00:00')>=weekStart);
 const goal=Math.max(1,Number(p.trainingDays)||4),pct=Math.min(100,Math.round(week.length/goal*100));
 const water=(state.nutrition||[]).filter(x=>x.date===today()).reduce((n,x)=>n+(Number(x.water)||0),0);
 const target=3000;
 return '<section class="w95-home-hero"><div class="w95-brandline"><img src="./assets/wazo-logo.webp" alt="WAZO"><span class="w95-bell">♧</span></div><div class="w95-welcome"><div class="eyebrow">PERFORMANCE SYSTEM</div><h2>Fala, '+esc(name)+'!</h2><p>Disciplina hoje,<br>resultado sempre.</p></div><div class="w95-hero-athlete" aria-hidden="true">W</div></section>'+
 '<section class="w95-next"><div class="w95-next-icon">▦</div><div><small>PRÓXIMO TREINO</small><b>'+(next?esc(next.name):'Monte sua primeira ficha')+'</b><span>Segunda a sábado · 06h30</span></div><button data-action="start-workout" data-id="'+esc(next?next.id:'A')+'" aria-label="Iniciar próximo treino">›</button></section>'+
 '<section class="w95-shortcuts"><button data-page="treino"><span>♟</span><b>Meus<br>Treinos</b></button><button data-page="nutricao"><span>◉</span><b>Nutrição</b></button><button data-page="performance"><span>▥</span><b>Minha<br>Evolução</b></button><button data-action="wazo-water-add"><span>◍</span><b>Hidratação</b></button></section>'+
 '<section class="w95-week-card"><div><small>SUA SEMANA</small><b>'+week.length+' / '+goal+' treinos</b><div class="w95-progress"><i style="width:'+pct+'%"></i></div></div><span>🏆</span></section>'+
 '<section class="w95-home-links"><button data-page="treino">Ver meus treinos <b>›</b></button><button data-page="nutricao">Registrar refeição <b>›</b></button><button data-page="performance">Acompanhar evolução <b>›</b></button></section>';
};
views.treino=function(){
 const ws=state.workouts||[];
 return '<section class="w95-page-intro"><div class="eyebrow">SEU PLANO DE TREINAMENTO</div><h2>Treinos</h2><p>Quatro sessões por semana, com força, técnica e recuperação.</p><div class="w95-tabs"><button class="active" data-page="treino">Semana</button><button data-page="biblioteca">Exercícios</button><button data-page="performance">Histórico</button></div></section>'+
 '<section class="w95-workout-list">'+ws.map(function(w,i){
  const items=(w.items||[]).slice(0,4),photoClass='w95-workout-photo-'+String(w.id||'a').toLowerCase();
  const photoLabel='Fotografia dramática de atleta negro em treino de '+(w.focus||'força');
  return '<article class="w95-workout-card"><div class="w95-workout-photo '+photoClass+'" role="img" aria-label="'+esc(photoLabel)+'"></div><div class="w95-workout-copy"><small>TREINO '+esc(w.id)+'</small><b>'+esc(w.name.replace(/^Treino [A-D] · /,''))+'</b><span>'+esc(w.focus||'Treinamento de força')+'</span><em>'+items.length+' exercícios em destaque</em><div class="w95-exercise-pills">'+items.map(function(it){return '<button type="button" data-wazo-exercise="'+esc(it[0])+'">'+esc(it[0])+'</button>';}).join('')+'</div><button data-action="start-workout" data-id="'+esc(w.id)+'">ABRIR TREINO <b>›</b></button></div></article>';
 }).join('')+'</section><section class="w95-panel"><b>Seu ritmo, sua evolução.</b><p>Registre as séries e cargas durante cada sessão. O WAZO acompanha seu histórico e sugere progressões graduais.</p></section>';
};
let wazoCurrentExercise=null;
views.exercise=function(){const x=wazoCurrentExercise||{name:'Exercício',focus:'Movimento de musculação',equipment:'Academia'};return '<section class="w95-exercise-page"><button class="w95-back" data-action="wazo-exercise-back">‹ &nbsp; Treinos</button><div class="eyebrow">GUIA DO EXERCÍCIO</div><h2>'+esc(x.name)+'</h2><div class="w95-exercise-photo"><img src="./assets/'+exerciseArtFor(x.focus)+'" alt="Ilustração muscular de '+esc(x.name)+'"></div><div class="w95-exercise-facts"><span>GRUPO MUSCULAR<b>'+esc(x.focus)+'</b></span><span>EQUIPAMENTO<b>'+esc(x.equipment||'Conforme a ficha')+'</b></span></div><h3>Como fazer</h3><ol><li>Ajuste o equipamento e estabilize a postura antes de iniciar.</li><li>Execute o movimento de forma controlada, sem impulso e com amplitude confortável.</li><li>Solte o ar durante o esforço e inspire no retorno.</li></ol><div class="notice">Use uma carga que permita manter a técnica. Interrompa se houver dor ou tontura.</div><a class="w95-gold-button w95-video-button" href="'+exerciseVideoLink(x.name).match(/href="([^"]+)/)[1]+'" target="_blank" rel="noopener">▶ &nbsp; VER EXECUÇÃO</a></section>';};
views.nutricao=function(){
 const period=state.nutritionPeriod||'today',now=new Date();now.setHours(23,59,59,999);const cutoff=new Date(now);if(period==='week')cutoff.setDate(cutoff.getDate()-6);else if(period==='month')cutoff.setDate(cutoff.getDate()-29);else cutoff.setHours(0,0,0,0);
 const entries=(state.nutrition||[]).filter(x=>{const d=new Date(String(x.date||'')+'T12:00:00');return !Number.isNaN(d.getTime())&&d>=cutoff&&d<=now;}),water=entries.reduce((n,x)=>n+(Number(x.water)||0),0),protein=Number(state.project12&&state.project12.protein)||130,goal=3000,percent=Math.min(100,Math.round(water/goal/Math.max(1,period==='week'?7:period==='month'?30:1)*100));
 const meals=[['☕','Café da manhã','Café da manhã'],['🥗','Almoço','Almoço'],['🍽️','Jantar','Jantar'],['🍎','Lanche','Lanche']];
 const editingMeal=Number.isInteger(state.editingNutritionIndex)?state.nutrition[state.editingNutritionIndex]:null;
 const editingRecovery=Number.isInteger(state.editingRecoveryIndex)?state.recovery[state.editingRecoveryIndex]:null;
 const log=(state.nutrition||[]).map((x,i)=>({x,i})).filter(o=>o.x.date>=cutoff.toISOString().slice(0,10)&&o.x.description&&o.x.meal!=='Hidratação').reverse().map(o=>'<div class="w95-log-row"><span>'+esc(o.x.meal)+' · '+dateBR(o.x.date)+'</span><b>'+esc(o.x.description)+'</b><button type="button" class="w95-edit-entry" data-wazo-edit-meal="'+o.i+'">Editar refeição</button></div>').join('');
 const recoveryLog=(state.recovery||[]).map((x,i)=>({x,i})).filter(o=>{const d=new Date(String(o.x.date||'')+'T12:00:00');return !Number.isNaN(d.getTime())&&d>=cutoff&&d<=now;}).reverse().map(o=>'<div class="w95-log-row"><span>'+dateBR(o.x.date)+' · '+esc(o.x.sleep)+' h de sono</span><b>'+esc(o.x.quality||'—')+' · Fadiga '+esc(o.x.fatigue||'—')+'/10 · Desconforto '+esc(o.x.pain||'Não')+'</b>'+(o.x.notes?'<small>'+esc(o.x.notes)+'</small>':'')+'<button type="button" class="w95-edit-entry" data-wazo-edit-recovery="'+o.i+'">Editar registro</button></div>').join('');
 const selectedQuality=editingRecovery?editingRecovery.quality:(state.recoveryQuality||'Boa');
 const selectedMeal=editingMeal?editingMeal.meal:(state.selectedNutritionMeal||'Café da manhã');
 const mealChoices=['Café da manhã','Almoço','Jantar','Lanche','Pré-treino','Pós-treino'];
 const painChoices=['Não','Sim'];

 const periodTabs='<div class="w95-tabs w95-nutrition-period-tabs" aria-label="Período do diário"><button type="button" data-wazo-nutrition-period="today" class="'+(period==='today'?'active':'')+'">Hoje</button><button type="button" data-wazo-nutrition-period="week" class="'+(period==='week'?'active':'')+'">Semana</button><button type="button" data-wazo-nutrition-period="month" class="'+(period==='month'?'active':'')+'">Mês</button></div>';
 return '<section class="w95-page-intro"><div class="eyebrow">NUTRIÇÃO & RECUPERAÇÃO</div><h2>Seu equilíbrio diário</h2><p>Consistência alimentar sem balança e sem complicação.</p>'+periodTabs+'</section>'+
 '<section class="w95-nutrition-summary"><div class="w95-calorie-ring"><div><b>2.200</b><small>kcal · referência diária</small></div></div><div class="w95-nutrition-macros"><div><b>♙</b><strong>'+protein+' g</strong><small>Proteína · meta</small></div><div><b>◈</b><strong>Refeições</strong><small>'+entries.filter(x=>x.description&&x.meal!=='Hidratação').length+' registradas</small></div></div></section>'+
 '<section class="w95-water-card"><span>💧</span><div><b>Água</b><small>'+water.toLocaleString('pt-BR')+' ml / 3.000 ml</small><div class="w95-progress"><i style="width:'+percent+'%"></i></div></div><button data-action="wazo-water-add">+</button></section>'+
 '<section class="w95-meal-section"><div class="w95-section-heading"><div><small>DIÁRIO ALIMENTAR</small><h3>Registrar refeição</h3></div></div><div class="w95-meal-tiles">'+meals.map(function(m,i){return '<button type="button" data-wazo-meal="'+esc(m[2])+'"><span>'+m[0]+'</span><b>'+m[1]+'</b></button>';}).join('')+'</div>'+
 '<form id="nutritionForm" class="w95-meal-form"><fieldset class="w95-choice-field"><legend>Refeição</legend><div class="w95-choice-grid">'+mealChoices.map(q=>'<button type="button" data-wazo-meal-choice="'+esc(q)+'" class="'+(selectedMeal===q?'active':'')+'">'+esc(q)+'</button>').join('')+'</div><input type="hidden" name="meal" value="'+esc(selectedMeal)+'"></fieldset><label>O que você comeu?<textarea name="description" rows="3" placeholder="Ex.: pão com ovos, fruta e café; ou arroz, feijão, frango e salada." required>'+(editingMeal?esc(editingMeal.description):'')+'</textarea></label><p>Registre por descrição. Não é necessário pesar alimentos nem preencher calorias ou macros por refeição.</p><button class="w95-gold-button">'+(editingMeal?'ATUALIZAR REFEIÇÃO':'SALVAR REFEIÇÃO')+'</button>'+(editingMeal?'<button type="button" class="w95-cancel-edit" data-wazo-cancel-edit>Cancelar edição</button>':'')+'</form></section>'+
 '<section class="w95-panel"><b>Meta de proteína: '+protein+' g por dia</b><p>Use como referência, distribuindo fontes de proteína ao longo das refeições. Prefira produtos zero lactose e inclua saladas diariamente.</p></section>'+
 '<section class="w95-panel"><h3>Refeições no período</h3>'+(log||'<p class="w95-muted">Suas anotações aparecerão aqui.</p>')+'</section>'+
 '<section class="w95-recovery-link"><b>Como está sua recuperação?</b><button data-action="wazo-recovery">Registrar sono e recuperação ›</button></section><section class="w95-panel" id="wazoRecoveryPanel"><h3>Sono e recuperação</h3><form id="recoveryForm" class="w95-meal-form"><label>Horas de sono<input name="sleep" type="number" min="0" max="24" step=".5" placeholder="Ex.: 7" value="'+(editingRecovery?esc(editingRecovery.sleep):'')+'" required></label><fieldset class="w95-quality-field"><legend>Qualidade do sono</legend><div class="w95-quality-options">'+['Boa','Regular','Ruim'].map(q=>'<button type="button" data-wazo-quality="'+q+'" class="'+(selectedQuality===q?'active':'')+'">'+q+'</button>').join('')+'</div><input type="hidden" name="quality" value="'+esc(selectedQuality)+'"></fieldset><label>Fadiga (1–10)<input name="fatigue" type="number" min="1" max="10" value="'+(editingRecovery?esc(editingRecovery.fatigue):'5')+'"></label><fieldset class="w95-choice-field"><legend>Dor ou desconforto?</legend><div class="w95-choice-grid w95-choice-grid-two">'+painChoices.map(q=>'<button type="button" data-wazo-pain-choice="'+q+'" class="'+((editingRecovery?editingRecovery.pain:'Não')===q?'active':'')+'">'+q+'</button>').join('')+'</div><input type="hidden" name="pain" value="'+(editingRecovery?esc(editingRecovery.pain||'Não'):'Não')+'"></fieldset><label>Observações<input name="notes" placeholder="Como está se sentindo?" value="'+(editingRecovery?esc(editingRecovery.notes||''):'')+'"></label><button class="w95-gold-button">'+(editingRecovery?'ATUALIZAR RECUPERAÇÃO':'SALVAR RECUPERAÇÃO')+'</button>'+(editingRecovery?'<button type="button" class="w95-cancel-edit" data-wazo-cancel-edit>Cancelar edição</button>':'')+'</form><section class="w95-panel"><h3>Histórico de sono e recuperação</h3>'+(recoveryLog||'<p class="w95-muted">Seus registros de sono aparecerão aqui.</p>')+'</section></section>';
};
views.performance=function(){
 const allRows=[...(state.measurements||[])].filter(x=>Number(x.weight)>0).sort((a,b)=>String(a.date).localeCompare(String(b.date)));
 const period=state.progressPeriod||'month',now=new Date();now.setHours(23,59,59,999);
 const cutoff=new Date(now);if(period==='week')cutoff.setDate(cutoff.getDate()-6);else if(period==='month')cutoff.setDate(cutoff.getDate()-29);else cutoff.setFullYear(1900);
 const rows=allRows.filter(x=>{const d=new Date(String(x.date||'')+'T12:00:00');return !Number.isNaN(d.getTime())&&d>=cutoff&&d<=now;});
 const last=rows.at(-1)||allRows.at(-1),first=rows[0],delta=rows.length>1?Number(last.weight)-Number(first.weight):0;
 const points=rows.map(function(x,i){const min=Math.min.apply(null,rows.map(y=>Number(y.weight)))-1,max=Math.max.apply(null,rows.map(y=>Number(y.weight)))+1;return (40+i*(520/Math.max(1,rows.length-1))+','+(145-(Number(x.weight)-min)/(max-min||1)*100));}).join(' ');
 const tab=state.progressTab||'peso';
 const photos=(state.progressPhotos||[]).filter(x=>{const d=new Date(String(x.date||'')+'T12:00:00');return !Number.isNaN(d.getTime())&&d>=cutoff&&d<=now;}).slice().reverse();
 const periodTabs='<div class="w95-tabs w95-period-tabs" aria-label="Período da evolução"><button type="button" data-wazo-period="week" class="'+(period==='week'?'active':'')+'">Semana</button><button type="button" data-wazo-period="month" class="'+(period==='month'?'active':'')+'">Mês</button><button type="button" data-wazo-period="all" class="'+(period==='all'?'active':'')+'">Tudo</button></div>';
 const tabs='<div class="w95-tabs w95-progress-tabs"><button type="button" data-wazo-tab="peso" class="'+(tab==='peso'?'active':'')+'">Peso</button><button type="button" data-wazo-tab="medidas" class="'+(tab==='medidas'?'active':'')+'">Medidas</button><button type="button" data-wazo-tab="fotos" class="'+(tab==='fotos'?'active':'')+'">Fotos</button></div>';
 let body='';
 if(tab==='peso')body='<section class="w95-panel"><div class="w95-weight-head"><div><small>PESO ATUAL</small><strong>'+(allRows.at(-1)?allRows.at(-1).weight:state.profile.weight)+' kg</strong></div><span class="'+(delta<=0?'good':'')+'">'+(rows.length>1?(delta>0?'+':'')+delta.toFixed(1).replace('.',',')+' kg no período':'Comece seu histórico')+'</span></div><p class="w95-muted">'+(period==='week'?'Últimos 7 dias':period==='month'?'Últimos 30 dias':'Todo o histórico')+' · '+rows.length+' registro(s)</p><svg class="w95-weight-chart" viewBox="0 0 600 180" role="img" aria-label="Gráfico de evolução do peso"><line x1="25" y1="145" x2="575" y2="145"/><line x1="25" y1="90" x2="575" y2="90"/>'+(rows.length>1?'<polyline points="'+points+'"/>': '<text x="300" y="82">'+(rows.length?'Adicione outro registro para comparar':'Nenhum peso registrado neste período')+'</text>')+'</svg><form id="measureForm" class="w95-measure-form"><label>Peso (kg)<input name="weight" type="number" min="20" max="300" step=".1" value="'+(last?last.weight:state.profile.weight)+'" required></label><label>Data<input name="date" type="date" value="'+today()+'" required></label><button class="w95-gold-button">REGISTRAR PESO</button></form></section>';
 if(tab==='medidas')body='<section class="w95-panel"><h3>Registrar medidas</h3><form id="measureForm" class="w95-measure-form"><label>Peso (kg)<input name="weight" type="number" min="20" max="300" step=".1" value="'+state.profile.weight+'" required></label><label>Cintura (cm)<input name="waist" type="number" min="30" max="200" step=".1" placeholder="Opcional"></label><label>Quadril (cm)<input name="hip" type="number" min="30" max="200" step=".1" placeholder="Opcional"></label><label>Peito (cm)<input name="chest" type="number" min="30" max="200" step=".1" placeholder="Opcional"></label><label>Data<input name="date" type="date" value="'+today()+'" required></label><button class="w95-gold-button">SALVAR MEDIDAS</button></form><div class="w95-history-list">'+rows.slice().reverse().slice(0,8).map(x=>'<div><b>'+dateBR(x.date)+'</b><span>'+x.weight+' kg · Cintura '+(x.waist||'—')+' cm</span></div>').join('')+'</div></section>';
 if(tab==='fotos')body='<section class="w95-panel"><h3>Fotos de evolução</h3><p class="w95-muted">As fotos ficam salvas neste dispositivo. Use iluminação, distância e postura semelhantes para comparar com mais consistência.</p><label class="w95-photo-add">＋ ADICIONAR FOTO<input id="wazoProgressPhoto" type="file" accept="image/*" capture="environment"></label><div class="w95-photo-grid">'+(photos.map(x=>'<figure><img src="'+x.url+'" alt="Foto de evolução de '+esc(x.date)+'"><figcaption>'+dateBR(x.date)+'</figcaption></figure>').join('')||'<p class="w95-muted">Nenhuma foto registrada ainda.</p>')+'</div></section>';
 return '<section class="w95-page-intro"><div class="eyebrow">HISTÓRICO DO ATLETA</div><h2>Minha evolução</h2><p>Acompanhe peso, medidas e registros visuais ao longo do tempo.</p></section>'+periodTabs+tabs+body;
};
const wazoOldConfig=views.config;
views.config=function(){
 if(state.profileEditing===true)return wazoOldConfig();
 const p=state.profile||{},start=state.project12&&state.project12.start?dateBR(state.project12.start):'Não definido';
 const first=(p.name||'Atleta WAZO').trim().split(/\\s+/)[0];
 const goal=p.goal||'Objetivo ainda não definido';
 const profileCard='<section class="w97-athlete-card"><div class="w97-athlete-top"><div class="w97-athlete-avatar">W</div><button class="w97-settings-button" type="button" data-action="edit-profile" aria-label="Editar perfil">⚙</button></div><div class="w97-athlete-identity"><h2>'+esc(p.name||'Atleta WAZO')+'</h2><p>Performance em construção</p></div><div class="w97-athlete-details"><div><span>▣</span><b>Ciclo atual</b><small>Recomposição corporal</small></div><div><span>▣</span><b>Início</b><small>'+esc(start)+'</small></div><div><span>◎</span><b>Objetivo</b><small>'+esc(goal)+'</small></div><div><span>◉</span><b>Meta diária</b><small>2.200 kcal · referência</small></div><div><span>♙</span><b>Proteína</b><small>'+esc(state.project12&&state.project12.protein||130)+' g</small></div></div><button class="w97-edit-profile" type="button" data-action="edit-profile">✎ &nbsp; Editar perfil</button><div class="w97-discipline"><span>🏆</span><div><b>Disciplina é o que te leva mais longe.</b><small>Um treino de cada vez.</small></div></div></section>';
 const dataCard='<section class="panel wazo-settings-data"><div class="panel-head"><div class="panel-title">DADOS E PRIVACIDADE</div></div><p class="muted small">Seus dados ficam salvos neste navegador. Você pode exportar um backup para guardar seu histórico.</p><div class="wazo-settings-actions"><button class="btn primary" data-action="export">EXPORTAR BACKUP JSON</button><label class="btn ghost" for="importFile">IMPORTAR BACKUP</label><input id="importFile" type="file" accept="application/json" hidden><button class="btn danger" data-action="reset">RESTAURAR DADOS DE EXEMPLO / LIMPAR</button></div></section>';
 return profileCard+dataCard+'<div class="panel section wazo-about"><div class="panel-title">WAZO PERFORMANCE SYSTEM</div><p class="muted small">Aplicação web progressiva · Interface responsiva · Seus dados permanecem no dispositivo.</p></div>';
};
const wazoOldAction=action;
action=function(a,id){
 if(a==='wazo-water-add'){
  state.nutrition.push({date:today(),meal:'Hidratação',description:'Registro de água',water:250});save();render();toast('250 ml de água registrados.');return;
 }
 if(a==='wazo-recovery'){nav('nutricao');setTimeout(function(){const f=document.getElementById('recoveryForm');if(f)f.scrollIntoView({behavior:'smooth'});},50);return;}
 if(a==='wazo-exercise-back'){nav('treino');return;}
 if(a==='wazo-exercise-detail'){
  const name=id||'Exercício';let ex=null;
  (state.workouts||[]).forEach(x=>(x.items||[]).forEach(y=>{if(y[0]===name)ex=y;}));
  wazoCurrentExercise={name:name,focus:ex?ex[1]:'Movimento de musculação',equipment:'Conforme a ficha'};
  page='exercise';document.getElementById('pageTitle').textContent='Exercício';render();return;
 }
 if(a==='exercise-info'){
  const x=exercises[Number(id)];if(x){modal(x[0],'<div class="w95-exercise-modal"><img src="./assets/'+exerciseArtFor(x[1])+'" alt="Ilustração do grupo muscular">'+exerciseVisual(x[0])+'<p><b>Grupo muscular:</b> '+esc(x[1])+'</p><p><b>Equipamento:</b> '+esc(x[2])+'</p><p>Faça cada repetição com controle, mantendo postura estável e amplitude confortável. Interrompa se sentir dor.</p>'+exerciseVideoLink(x[0])+'</div>');return;}
 }
 wazoOldAction(a,id);
};
document.addEventListener('click',function(e){
 const meal=e.target.closest('[data-wazo-meal]');
 if(meal){const f=document.getElementById('nutritionForm');if(!f)return;f.elements.meal.value=meal.dataset.wazoMeal;f.querySelector('textarea').focus();f.scrollIntoView({behavior:'smooth',block:'center'});return;}
 const tab=e.target.closest('[data-wazo-tab]');
 if(tab){state.progressTab=tab.dataset.wazoTab;render();return;}
 const detail=e.target.closest('[data-wazo-exercise]');
 if(detail){action('wazo-exercise-detail',detail.dataset.wazoExercise);return;}
},true);
document.addEventListener('change',function(e){
 if(e.target.id!=='wazoProgressPhoto')return;
 const file=e.target.files&&e.target.files[0];if(!file)return;
 if(!file.type.startsWith('image/')){toast('Escolha uma imagem.');return;}
 const reader=new FileReader();
 reader.onload=function(){
  const img=new Image();img.onload=function(){
   const scale=Math.min(1,1000/Math.max(img.width,img.height)),canvas=document.createElement('canvas');canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);
   const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,canvas.width,canvas.height);
   const url=canvas.toDataURL('image/jpeg',.76);state.progressPhotos.push({date:today(),url:url});try{save();render();toast('Foto de evolução salva neste dispositivo.');}catch(err){state.progressPhotos.pop();toast('Armazenamento cheio. Exporte um backup e remova fotos antigas.');}
  };img.src=reader.result;
 };reader.readAsDataURL(file);
});
document.addEventListener('submit',function(e){
 if(e.target.id==='measureForm'){
  e.preventDefault();e.stopImmediatePropagation();const f=new FormData(e.target),o={date:f.get('date'),weight:Number(f.get('weight')),waist:f.get('waist')||'',hip:f.get('hip')||'',chest:f.get('chest')||''};
  state.measurements.push(o);state.profile.weight=o.weight;save();render();toast('Evolução registrada.');
 }
},true);
document.addEventListener('click',function(e){
 const mealChoice=e.target.closest('[data-wazo-meal-choice]');
 if(mealChoice){state.selectedNutritionMeal=mealChoice.dataset.wazoMealChoice;const f=mealChoice.closest('#nutritionForm');if(f){f.elements.meal.value=state.selectedNutritionMeal;f.querySelectorAll('[data-wazo-meal-choice]').forEach(b=>b.classList.toggle('active',b===mealChoice));}return;}
 const mealTile=e.target.closest('[data-wazo-meal]');
 if(mealTile){state.selectedNutritionMeal=mealTile.dataset.wazoMeal;const f=document.getElementById('nutritionForm');if(f){f.elements.meal.value=state.selectedNutritionMeal;f.querySelectorAll('[data-wazo-meal-choice]').forEach(b=>b.classList.toggle('active',b.dataset.wazoMealChoice===state.selectedNutritionMeal));f.scrollIntoView({behavior:'smooth',block:'center'});}return;}
 const painChoice=e.target.closest('[data-wazo-pain-choice]');
 if(painChoice){const f=painChoice.closest('#recoveryForm');if(f){f.elements.pain.value=painChoice.dataset.wazoPainChoice;f.querySelectorAll('[data-wazo-pain-choice]').forEach(b=>b.classList.toggle('active',b===painChoice));}return;}
 const qualityButton=e.target.closest('[data-wazo-quality]');
 if(qualityButton){state.recoveryQuality=qualityButton.dataset.wazoQuality;const form=qualityButton.closest('#recoveryForm');if(form){form.querySelectorAll('[data-wazo-quality]').forEach(b=>b.classList.toggle('active',b===qualityButton));form.elements.quality.value=state.recoveryQuality;}return;}
 const editMeal=e.target.closest('[data-wazo-edit-meal]');
 if(editMeal){state.editingNutritionIndex=Number(editMeal.dataset.wazoEditMeal);render();setTimeout(()=>{const f=document.getElementById('nutritionForm');if(f)f.scrollIntoView({behavior:'smooth',block:'center'});},30);return;}
 const editRecovery=e.target.closest('[data-wazo-edit-recovery]');
 if(editRecovery){state.editingRecoveryIndex=Number(editRecovery.dataset.wazoEditRecovery);const rec=state.recovery[state.editingRecoveryIndex];if(rec)state.recoveryQuality=rec.quality||'Boa';render();setTimeout(()=>{const f=document.getElementById('recoveryForm');if(f)f.scrollIntoView({behavior:'smooth',block:'center'});},30);return;}
 if(e.target.closest('[data-wazo-cancel-edit]')){delete state.editingNutritionIndex;delete state.editingRecoveryIndex;render();return;}
 const nutritionPeriodButton=e.target.closest('[data-wazo-nutrition-period]');
 if(nutritionPeriodButton){state.nutritionPeriod=nutritionPeriodButton.dataset.wazoNutritionPeriod;save();render();return;}
 const periodButton=e.target.closest('[data-wazo-period]');
 if(periodButton){state.progressPeriod=periodButton.dataset.wazoPeriod;save();render();return;}
 const tabButton=e.target.closest('[data-wazo-tab]');
 if(tabButton){state.progressTab=tabButton.dataset.wazoTab;save();render();return;}
 const tile=e.target.closest('[data-wazo-exercise]');
 if(tile){action('wazo-exercise-detail',tile.dataset.wazoExercise);}
},true);

/* WAZO 107 — submissão robusta dos formulários de nutrição e recuperação.
   Usa captura no documento para continuar funcionando após a troca dinâmica das telas. */
document.addEventListener('submit',function(e){
 const form=e.target;
 if(!form||!['nutritionForm','recoveryForm'].includes(form.id))return;
 e.preventDefault();
 e.stopImmediatePropagation();
 const data=new FormData(form);
 if(form.id==='nutritionForm'){
  const meal=String(data.get('meal')||'').trim();
  const description=String(data.get('description')||'').trim();
  if(!meal||!description){toast('Escolha a refeição e descreva o que você comeu.');return;}
  state.nutrition=Array.isArray(state.nutrition)?state.nutrition:[];
  const mealRecord={date:today(),meal:meal,description:description,water:''};
  if(Number.isInteger(state.editingNutritionIndex)&&state.nutrition[state.editingNutritionIndex]){state.nutrition[state.editingNutritionIndex]={...state.nutrition[state.editingNutritionIndex],...mealRecord};delete state.editingNutritionIndex;save();render();toast('Refeição atualizada.');return;}
  state.nutrition.push(mealRecord);
  save();render();toast('Refeição registrada.');return;
 }
 const sleepRaw=String(data.get('sleep')??'').trim();
 const sleep=Number(sleepRaw),fatigue=Number(data.get('fatigue'));
 if(!sleepRaw||!Number.isFinite(sleep)||sleep<0||sleep>24){toast('Informe as horas de sono entre 0 e 24.');return;}
 if(!Number.isFinite(fatigue)||fatigue<1||fatigue>10){toast('Informe a fadiga entre 1 e 10.');return;}
 state.recovery=Array.isArray(state.recovery)?state.recovery:[];
 const recoveryRecord={date:today(),sleep:sleep,quality:String(data.get('quality')||'Boa'),fatigue:fatigue,pain:String(data.get('pain')||'Não'),notes:String(data.get('notes')||'').trim()};
 if(Number.isInteger(state.editingRecoveryIndex)&&state.recovery[state.editingRecoveryIndex]){state.recovery[state.editingRecoveryIndex]={...state.recovery[state.editingRecoveryIndex],...recoveryRecord};delete state.editingRecoveryIndex;save();render();toast('Sono e recuperação atualizados.');return;}
 state.recovery.push(recoveryRecord);
 save();render();toast('Sono e recuperação registrados.');
},true);
const style=document.createElement('style');
style.textContent='';
document.head.appendChild(style);
render();
})();
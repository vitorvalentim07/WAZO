/* WAZO Projeto 12 meses — planejamento pessoal */
(function(){
'use strict';
const phases=[
 ['Readaptação','Musculação 4x/semana na Panobianco: dois treinos superiores e dois inferiores, cargas leves, técnica e recuperação.'],
 ['Introdução ao CrossFit','Musculação 3x e CrossFit 1–2x/semana, conforme recuperação. Escale os WODs.'],
 ['Consolidar a rotina','Manter frequência tolerável; progredir gradualmente em repetições e cargas.'],
 ['Hipertrofia de base','Priorizar musculação com progressão e CrossFit como complemento.'],
 ['Força e volume','Trabalhar movimentos básicos e acessórios, sem sacrificar a técnica.'],
 ['Revisão semestral','Comparar medidas e cargas; ajustar volume e fazer semana mais leve se necessário.'],
 ['Construção muscular','Manter estímulo de força e hipertrofia; distribuir o esforço semanal.'],
 ['Condicionamento','Manter musculação; incluir corrida leve opcional se estiver recuperado.'],
 ['Progressão','Revisar cargas e repetições; evitar aumentar tudo ao mesmo tempo.'],
 ['Consolidação','Manter consistência, avaliar pontos fracos e recuperação.'],
 ['Ajuste individual','Revisar registros e ajustar a rotina com base no desempenho.'],
 ['Balanço anual','Comparar fotos, medidas e força; planejar o próximo ciclo.']
];
const foods=[
 ['Arroz cozido',128,2.5,28,0.2],['Feijão cozido',76,4.8,13.6,0.5],
 ['Macarrão cozido',157,5.8,30.9,0.9],['Peito de frango grelhado',159,32,0,2.5],
 ['Carne bovina magra cozida',219,32,0,9],['Ovo cozido',146,13,1,10],
 ['Pão francês',300,8,58,3],['Banana',89,1.1,23,0.3],
 ['Aveia',394,14,66,9],['Bebida de soja sem açúcar',33,3.3,0.7,1.8],
 ['Iogurte zero lactose natural',61,3.5,4.7,3.3],['Batata cozida',87,1.9,20,0.1],
 ['Suco de laranja natural',45,0.7,10,0.2],['Tilápia grelhada',128,26,0,2.7],['Atum em água drenado',116,26,0,1],['Sardinha',208,25,0,11],['Skyr zero lactose natural',60,11,4,0.2],['Queijo minas zero lactose',264,17,3,20],['Lentilha cozida',93,6.3,16,0.4],['Aipim cozido',125,0.6,30,0.3],['Cuscuz de milho cozido',112,2.2,25,0.5],['Alface',15,1.4,2.9,0.2],['Tomate',18,0.9,3.9,0.2],['Cenoura',41,0.9,9.6,0.2],['Pepino',15,0.7,3.6,0.1],['Azeite',884,0,0,100]
];
const num=x=>Number(x)||0;
function cfg(){return state.project12||(state.project12={start:'2027-01-04',kcal:'',protein:130})}
function monthIndex(){const s=cfg().start;if(!s)return 0;const d=new Date(s+'T12:00:00'),n=new Date();let m=(n.getFullYear()-d.getFullYear())*12+n.getMonth()-d.getMonth();if(n.getDate()<d.getDate())m--;return Math.max(0,Math.min(11,m))}
function plan(){
 const c=cfg(),m=monthIndex(),last=state.recovery?.at(-1);
 const recent=last&&last.date&&Math.abs((new Date(today()+'T12:00:00')-new Date(last.date+'T12:00:00'))/86400000)<=7;
 let tip=recent&&last.pain==='Sim'?'Há dor registrada: evite movimentos dolorosos e procure avaliação se persistir.':recent&&(num(last.fatigue)>=7||num(last.sleep)<6)?'Recuperação baixa: considere treino mais leve ou descanso hoje.':'Se completar as séries com boa técnica e recuperação, aumente a carga aos poucos.';
 const sessions=(state.sessions||[]).filter(x=>x.date&&new Date(x.date+'T12:00:00')>=new Date(Date.now()-14*86400000));
 const effort=sessions.length?sessions.reduce((a,x)=>a+num(x.rpe),0)/sessions.length:0;
 const adjustment=recent&&(last.pain==='Sim'||num(last.fatigue)>=7||num(last.sleep)<6)?'Reduza a intensidade ou descanse; não progrida cargas com dor.':sessions.length>=3&&effort>=8?'Esforço médio alto nas últimas sessões: mantenha ou reduza o volume antes de progredir.':sessions.length>=3?'Se completou as repetições com técnica e sem dor, considere um pequeno aumento de carga.':'Registre as sessões para receber sugestões de progressão.';
 return '<section class="panel section"><div class="eyebrow lime">PROJETO PESSOAL · 12 MESES</div><h2>Seu ciclo de evolução</h2><p>'+esc(c.start?(today()<c.start?'Início em '+dateBR(c.start)+' · preparação do primeiro mês':'Mês '+(m+1)+' de 12 · '+phases[m][0]):'Defina a data de início para acompanhar o ciclo.')+'</p><p>'+esc(phases[m][1])+'</p><p><b>Rotina do primeiro mês:</b> segunda · Superior A; terça · Inferior A; quinta · Superior B; sábado · Inferior B. Quarta, sexta e domingo ficam para descanso ou atividade leve.</p><p class="muted small">Semanas 1–2: 2 séries por exercício, esforço 5–6/10. Semanas 3–4: mantenha 2 séries e só aumente para 3 nos exercícios bem tolerados, sem dor e com boa recuperação.</p><p class="notice">'+esc(tip)+'</p><p class="notice">Ajuste sugerido: '+esc(adjustment)+'</p><form id="project12Config"><div class="field"><label>Data de início</label><input name="start" type="date" value="'+esc(c.start)+'" required></div><button class="btn primary">SALVAR INÍCIO</button></form><details><summary>Ver planejamento dos 12 meses</summary>'+phases.map((p,i)=>'<div class="workout-row"><b>Mês '+(i+1)+' · '+esc(p[0])+'</b><p>'+esc(p[1])+'</p></div>').join('')+'</details><p class="muted small">Roteiro orientativo. Ajuste a carga com um profissional e registre a recuperação. A fase muda pela data; as fichas não são substituídas automaticamente.</p></section>';
}
function nutrition(){
 const c=cfg(),entries=(state.nutrition||[]).filter(n=>n.date===today()),k=entries.reduce((a,n)=>a+num(n.calories),0),p=entries.reduce((a,n)=>a+num(n.protein),0);
 const remaining=c.kcal?num(c.kcal)-k:null,pr=c.protein?num(c.protein)-p:null;
 return '<section class="panel section"><div class="eyebrow lime">BALANÇO DO DIA</div><h2>Nutrição diária</h2><p>Registrado: <b>'+k+' kcal · '+p+' g de proteína</b></p><p><b>Meta inicial de proteína: 130 g/dia</b> (ajustável após confirmar seu peso e rotina).</p><p>'+(remaining===null?'Defina sua meta diária abaixo.':remaining>=0?'Faltam aproximadamente '+remaining+' kcal.':'Meta calórica ultrapassada em '+(-remaining)+' kcal.')+' '+(pr===null?'':pr>=0?'Proteína restante: '+pr+' g.':'Meta de proteína atingida.')+'</p><form id="project12Goals"><div class="field-row"><div class="field"><label>Meta kcal/dia</label><input name="kcal" type="number" min="1" max="10000" value="'+esc(c.kcal)+'" required></div><div class="field"><label>Meta proteína (g/dia)</label><input name="protein" type="number" min="1" max="500" value="'+esc(c.protein)+'" required></div></div><button class="btn primary">SALVAR METAS</button></form><p class="muted small">Metas informadas por você; não são calculadas a partir de uma foto. Um nutricionista pode ajudar a defini-las.</p><h3>Seu roteiro alimentar diário</h3><div class="notice"><b>Treino pela manhã · 06:30–07:30</b><p>Antes do treino (por volta de 05:45–06:00): se sentir fome, escolha banana ou pão simples e água. Se acordar sem fome, não precisa forçar uma refeição; comece hidratado e observe como se sente.</p><p>Depois do treino (08:00): faça seu café da manhã com 2 ovos e 2 pães; ou ovos com pão e queijo zero lactose. Essa refeição será seu pós-treino. Inclua água.</p></div><div class="workout-row"><b>08h · Café da manhã / pós-treino</b><p>2 pães com 2 ovos; ou pão com ovo e queijo zero lactose. Para beber, prefira água, café ou suco natural sem açúcar. Nescau pode entrar ocasionalmente; registre a porção.</p></div><div class="workout-row"><b>12h · Almoço</b><p>Arroz + feijão + frango ou carne; ou macarrão com proteína. Acrescente salada de alface, tomate, cenoura e pepino, temperada com pouco azeite. Farinha em porção moderada.</p></div><div class="workout-row"><b>Lanche / pré ou pós-treino</b><p>Banana com aveia e ovos; pão com frango desfiado; ou bebida de soja e fruta. Distribua a proteína ao longo do dia.</p></div><div class="workout-row"><b>Noite · Jantar</b><p>2 pães com ovos ou frango; ou aipim/cuscuz com carne ou frango e salada. Prefira uma fonte de proteína em toda refeição.</p></div><p class="notice">Intolerância à lactose: use versões zero lactose ou alternativas sem leite. Queijos comuns, leite e whey concentrado podem causar sintomas; confira rótulos. Creatina: registre o uso diário e siga a orientação do rótulo/profissional.</p><h3>Registrar refeição por porções</h3><form id="project12Meal"><p class="muted small">Selecione os alimentos e informe os gramas para estimar calorias e macros. Não há reconhecimento por foto.</p><div id="project12Rows">'+foodRow()+'</div><button type="button" class="btn" id="project12Add">+ Alimento</button><div id="project12Estimate" class="notice">Estimativa: 0 kcal</div><button class="btn primary">REGISTRAR REFEIÇÃO</button></form><h3>Ideias para completar o dia</h3><p>Combine porções de arroz, feijão e frango; pão com ovos; aipim ou cuscuz com carne; e salada. Use produtos zero lactose. As quantidades e o saldo dependem dos registros.</p><p class="muted small">Valores aproximados por 100 g; preparo, óleo e marcas alteram o resultado. Inclua bebidas e óleo separadamente.</p></section>';
}
function foodRow(){return '<div class="field-row p12row"><div class="field"><label>Alimento</label><select name="food">'+foods.map((f,i)=>'<option value="'+i+'">'+esc(f[0])+'</option>').join('')+'</select></div><div class="field"><label>Gramas</label><input name="grams" type="number" min="1" max="3000" value="100" required></div><button type="button" class="btn p12remove">−</button></div>'}
function calc(){let total=[0,0,0,0],names=[];document.querySelectorAll('.p12row').forEach(row=>{let f=foods[Number(row.querySelector('[name=food]').value)],g=num(row.querySelector('[name=grams]').value);if(!f||g<=0)return;for(let i=0;i<4;i++)total[i]+=f[i+1]*g/100;names.push(f[0]+' '+g+'g')});return {total:total.map(Math.round),names}}

function dailyCoach(){
 const sessions=[...(state.sessions||[])].filter(x=>x.date).sort((a,b)=>b.date.localeCompare(a.date));
 const rec=[...(state.recovery||[])].filter(x=>x.date&&x.date<=today()).sort((a,b)=>b.date.localeCompare(a.date))[0];
 const recent=rec&&(new Date(today()+'T12:00:00')-new Date(rec.date+'T12:00:00'))/86400000<=3;
 const caution=recent&&(rec.pain==='Sim'||num(rec.fatigue)>=7||num(rec.sleep)<6);
 const ws=state.workouts||[];let idx=sessions.length?ws.findIndex(w=>w.name===sessions[0].name||w.id===sessions[0].id):-1;
 const next=ws.length?ws[(idx+1)%ws.length]:null;
 return '<section class="panel section"><div class="eyebrow lime">TREINO DO CICLO</div><h2>Próxima sessão sugerida</h2><p>'+esc(caution?'Priorize recuperação hoje. Se houver dor, evite os movimentos dolorosos.':next?next.name:'Crie uma ficha de treino para começar.')+'</p>'+(next&&!caution?'<button class="btn primary" data-action="start-workout" data-id="'+esc(next.id)+'">INICIAR FICHA</button>':'')+'<p class="muted small">Rodízio baseado na última sessão registrada. Confira seu descanso e disponibilidade antes de iniciar.</p></section>';
}
function mealIdeas(){
 const c=cfg(),e=(state.nutrition||[]).filter(x=>x.date===today());
 if(!c.kcal||!c.protein)return '';
 const k=num(c.kcal)-e.reduce((a,x)=>a+num(x.calories),0),p=num(c.protein)-e.reduce((a,x)=>a+num(x.protein),0);
 const choices=[[[0,150],[1,100],[3,120]],[[5,100],[6,50]],[[7,120],[8,30],[3,100]]];
 const ranked=choices.map(items=>{let kcal=0,protein=0;items.forEach(([i,g])=>{kcal+=foods[i][1]*g/100;protein+=foods[i][2]*g/100});return {items,kcal:Math.round(kcal),protein:Math.round(protein)}}).sort((a,b)=>Math.abs(a.kcal-Math.max(0,k)*0.4)+Math.max(0,p)*0.4-a.protein-Math.abs(b.kcal-Math.max(0,k)*0.4)-Math.max(0,p)*0.4+b.protein);
 return '<section class="panel section"><h3>Sugestões para o saldo do dia</h3><p class="muted small">Saldo estimado: '+Math.round(k)+' kcal e '+Math.round(p)+' g de proteína. Valores negativos indicam meta ultrapassada.</p>'+ranked.map(x=>'<div class="workout-row"><b>'+esc(x.items.map(([i,g])=>foods[i][0]+' '+g+' g').join(' + '))+'</b><p>'+x.kcal+' kcal · '+x.protein+' g proteína</p></div>').join('')+'<p class="muted small">Exemplos de porções, não uma prescrição. Ajuste ao saldo e às suas necessidades.</p></section>';
}

const oldHome=views.inicio,oldNutrition=views.nutricao,oldTraining=views.treino;
views.treino=function(){return dailyCoach()+oldTraining()};
views.inicio=function(){return plan()+oldHome()};
views.nutricao=function(){return nutrition()+mealIdeas()+oldNutrition()};
document.addEventListener('submit',e=>{
 const id=e.target.id;if(!['project12Config','project12Goals','project12Meal'].includes(id))return;
 e.preventDefault();e.stopImmediatePropagation();const f=new FormData(e.target),c=cfg();
 if(id==='project12Config')c.start=f.get('start');
 if(id==='project12Goals'){c.kcal=num(f.get('kcal'));c.protein=num(f.get('protein'))}
 if(id==='project12Meal'){const a=calc();if(!a.names.length)return;state.nutrition.push({date:today(),meal:'Refeição',description:a.names.join(', '),calories:a.total[0],protein:a.total[1],carbs:a.total[2],fat:a.total[3],water:0})}
 save();render();toast('Projeto atualizado.');
},true);
document.addEventListener('click',e=>{
 if(e.target.id==='project12Add'){document.getElementById('project12Rows').insertAdjacentHTML('beforeend',foodRow());update()}
 if(e.target.classList.contains('p12remove')){const row=e.target.closest('.p12row');if(document.querySelectorAll('.p12row').length>1)row.remove();update()}
});
function update(){const el=document.getElementById('project12Estimate');if(!el)return;const a=calc().total;el.textContent='Estimativa: '+a[0]+' kcal · '+a[1]+' g proteína · '+a[2]+' g carboidratos · '+a[3]+' g gorduras'}
let photoUrl=null;
document.addEventListener('input',e=>{if(e.target.closest('#project12Meal'))update()});
document.addEventListener('change',e=>{
 if(e.target.closest('#project12Meal'))update();
 if(e.target.id==='project12Photo'){if(photoUrl)URL.revokeObjectURL(photoUrl);const file=e.target.files[0],img=document.getElementById('project12Preview');if(file&&img){photoUrl=URL.createObjectURL(file);img.src=photoUrl;img.hidden=false}}
});
})();

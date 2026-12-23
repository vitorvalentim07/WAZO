/* WAZO V2.1 — treino detalhado, demonstrações e nutrição */
(function(){
  const moreExercises=[
    ['Flexão de braços','Peitoral · tríceps · core','Peso corporal','Flexão inclinada'],
    ['Supino reto com barra','Peitoral · tríceps','Barra e banco','Supino com halteres'],
    ['Supino inclinado com halteres','Peitoral superior · tríceps','Halteres e banco inclinado','Flexão inclinada'],
    ['Crucifixo na máquina','Peitoral','Peck deck','Crucifixo com elástico'],
    ['Puxada neutra','Dorsais · bíceps','Polia','Remada com elástico'],
    ['Remada curvada','Costas · bíceps','Barra ou halteres','Remada apoiada'],
    ['Remada unilateral','Costas · bíceps','Halter','Remada baixa'],
    ['Pullover na polia','Dorsais','Polia','Pullover com halter'],
    ['Rosca direta','Bíceps','Barra ou halteres','Rosca alternada'],
    ['Rosca martelo','Bíceps · braquial','Halteres','Rosca com elástico'],
    ['Tríceps na polia','Tríceps','Polia e corda','Tríceps coice leve'],
    ['Tríceps testa','Tríceps','Barra W ou halteres','Extensão unilateral'],
    ['Elevação lateral','Deltoide lateral','Halteres','Elevação lateral sem carga'],
    ['Face pull','Deltoide posterior · costas','Polia e corda','Pull-apart com elástico'],
    ['Agachamento livre','Quadríceps · glúteos','Barra e rack','Agachamento goblet'],
    ['Cadeira extensora','Quadríceps','Máquina','Agachamento curto assistido'],
    ['Mesa flexora','Posterior de coxa','Máquina','Flexão de joelho com bola'],
    ['Cadeira abdutora','Glúteo médio','Máquina','Abdução com miniband'],
    ['Elevação pélvica','Glúteos · posterior','Banco e barra','Ponte de glúteos'],
    ['Panturrilha em pé','Panturrilhas','Máquina ou halteres','Elevação de panturrilha no chão'],
    ['Abdominal dead bug','Core','Colchonete','Marcha deitado'],
    ['Prancha lateral','Core · oblíquos','Colchonete','Prancha lateral com joelhos apoiados'],
    ['Bird dog','Core · estabilidade','Colchonete','Extensão alternada de braços'],
    ['Caminhada inclinada','Cardiorrespiratório','Esteira','Caminhada plana'],
    ['Corrida leve','Cardiorrespiratório','Esteira ou rua','Caminhada acelerada'],
    ['Bike ergométrica','Cardiorrespiratório · pernas','Bicicleta','Caminhada leve'],
    ['Kettlebell deadlift','Posterior · glúteos','Kettlebell','Terra romeno sem carga'],
    ['Step-up','Quadríceps · glúteos','Caixa baixa','Subida em degrau baixo'],
    ['Agachamento sumô','Adutores · glúteos','Halter ou kettlebell','Agachamento sumô sem carga'],
    ['Afundo reverso','Quadríceps · glúteos','Peso corporal ou halteres','Passada curta assistida']
  ];
  moreExercises.forEach(x=>exercises.push(x));
  const demo=(name)=>'https://www.youtube.com/results?search_query='+encodeURIComponent(name+' execução correta exercício');
  views.biblioteca=function(){
    const groups=['Todos','Peito','Costas','Pernas','Ombros','Braços','Core','Cardio','HYROX'];
    return '<div class="panel-head"><div><div class="eyebrow">MOVIMENTO COM QUALIDADE</div><div class="panel-title" style="font-size:23px">Biblioteca de exercícios</div><div class="muted small">'+exercises.length+' movimentos · técnica, músculos, equipamento e demonstração.</div></div><input id="exerciseSearch" placeholder="Buscar exercício..." style="max-width:220px;background:#111719;border:1px solid #344047;color:white;padding:10px;border-radius:8px"></div><div class="tabs">'+groups.map(g=>'<button class="tab" data-exgroup="'+g+'">'+g+'</button>').join('')+'</div><div class="grid grid-2" id="exerciseList">'+exercises.map((x,i)=>'<div class="panel exercise-card" data-search="'+x.join(' ').toLowerCase()+'"><div class="workout-row"><div class="exercise-thumb">◈</div><div class="row-main"><b>'+x[0]+'</b><small>'+x[1]+'</small></div></div><div class="muted small">Equipamento: '+x[2]+'</div><div class="workout-row"><span class="muted small">Alternativa: '+x[3]+'</span><button class="btn ghost" data-demo="'+encodeURIComponent(x[0])+'">VER VÍDEO ↗</button></div></div>').join('')+'</div>';
  };
  views.nutricao=(function(original){
    return function(){
      const html=original();
      const recipes=[
        ['Omelete WAZO','Ovos, tomate, espinafre e aveia salgada.','Misture os ovos, acrescente os vegetais e prepare em frigideira antiaderente.','Café da manhã · sem lactose'],
        ['Bowl de frango','Frango grelhado, arroz, feijão e legumes.','Monte o prato com uma fonte de proteína, arroz, feijão e vegetais variados.','Almoço · preparo simples'],
        ['Panqueca de banana','Banana, ovos e aveia.','Amasse a banana, misture com ovos e aveia e doure pequenas porções.','Lanche · sem leite'],
        ['Peixe com batata','Peixe assado, batata e salada.','Tempere o peixe, asse até estar completamente cozido e sirva com batata e salada.','Jantar · sem lactose'],
        ['Iogurte vegetal com fruta','Iogurte de soja fortificado, fruta e chia.','Combine o iogurte vegetal com fruta picada e chia. Confira o rótulo para evitar ingredientes com lactose.','Lanche · conferir rótulo'],
        ['Marmita de carne moída','Carne moída, purê de abóbora e brócolis.','Refogue a carne, cozinhe a abóbora e sirva com brócolis no vapor.','Almoço ou jantar']
      ];
      const cards='<section class="panel section"><div class="panel-head"><div><div class="eyebrow lime">COZINHA WAZO</div><div class="panel-title">Receitas e ideias práticas</div><div class="muted small">Sugestões gerais; ajuste porções às suas necessidades.</div></div><span class="tag">SEM FOCO EM LACTOSE</span></div><div class="grid grid-2">'+recipes.map(r=>'<article class="recipe-card"><div class="eyebrow lime">'+r[3]+'</div><h3>'+r[0]+'</h3><p class="muted small">'+r[1]+'</p><details><summary>Ver preparo</summary><p class="small">'+r[2]+'</p></details></article>').join('')+'</div></section><div class="grid grid-2 section"><div class="panel"><div class="panel-title">DICA DO WAZO</div><p class="muted small">Monte refeições com proteína, carboidrato, vegetais e uma fonte de gordura. A consistência importa mais do que uma receita isolada.</p></div><div class="panel"><div class="panel-title">ATENÇÃO À LACTOSE</div><p class="muted small">Prefira opções naturalmente sem leite ou produtos identificados como zero lactose. Leia os rótulos e observe sua tolerância individual.</p></div></div>';
      return html+cards;
    };
  })(views.nutricao);
  const originalOpenWorkout=openWorkout;
  openWorkout=function(w){
    const rows=w.items.map((x,i)=>{
      const spec=(x[1]||'3 × 10').match(/(\d+)\s*[×x]\s*(\d+)/i)||[null,3,10];
      const sets=Math.min(6,Math.max(1,Number(spec[1]||3)));
      const reps=Number(spec[2]||10);
      return '<div class="set-exercise"><div class="workout-row"><div class="row-main"><b>'+x[0]+'</b><small>'+x[1]+'</small></div><button type="button" class="btn ghost" data-demo="'+encodeURIComponent(x[0])+'">VÍDEO ↗</button></div><div class="set-grid"><span>SÉRIE</span><span>REPS FEITAS</span><span>CARGA (KG)</span>'+Array.from({length:sets},(_,n)=>'<label>'+ (n+1) +'</label><input name="rep_'+i+'_'+n+'" type="number" min="0" max="200" value="'+reps+'" aria-label="Repetições da série '+(n+1)+'"><input name="kg_'+i+'_'+n+'" type="number" min="0" max="1000" step=".5" placeholder="0" aria-label="Carga em kg da série '+(n+1)+'">').join('')+'</div></div>';
    }).join('');
    const body='<form id="sessionForm"><div class="field"><label>Nome da sessão</label><input name="name" value="'+esc(w.name)+'" required></div><div class="field-row"><div class="field"><label>RPE (1–10)</label><input name="rpe" type="number" min="1" max="10" value="6" required></div><div class="field"><label>Duração (minutos)</label><input name="duration" type="number" min="1" value="45"></div></div><div class="field"><label>Registre cada série — repetições e carga utilizada</label>'+rows+'</div><div class="field"><label>Observações</label><textarea name="notes" rows="2" placeholder="Técnica, esforço, desconforto..."></textarea></div><button class="btn primary">CONCLUIR E SALVAR TREINO</button></form>';
    modal('Registrar treino e cargas',body);
    document.getElementById('sessionForm').addEventListener('submit',e=>{
      e.preventDefault();const f=new FormData(e.target),exerciseSets=[];
      w.items.forEach((x,i)=>{
        const sets=[];let n=0;
        while(f.has('rep_'+i+'_'+n)){
          sets.push({set:n+1,reps:Number(f.get('rep_'+i+'_'+n)||0),weight:Number(f.get('kg_'+i+'_'+n)||0)});n++;
        }
        exerciseSets.push({name:x[0],sets});
      });
      state.sessions.unshift({id:Date.now(),date:today(),name:f.get('name'),rpe:Number(f.get('rpe')),duration:Number(f.get('duration')),exercises:w.items.map(x=>x[0]),exerciseSets,notes:f.get('notes')});
      save();closeModal();nav('treino');toast('Treino e cargas registrados.');
    });
  };
  document.addEventListener('click',e=>{
    const d=e.target.closest('[data-demo]');
    if(d){window.open(demo(decodeURIComponent(d.dataset.demo)),'_blank','noopener');return;}
    const g=e.target.closest('[data-exgroup]');
    if(g){document.querySelectorAll('[data-exgroup]').forEach(b=>b.classList.toggle('active',b===g));const q=g.dataset.exgroup.toLowerCase();document.querySelectorAll('.exercise-card').forEach(card=>{const s=card.dataset.search;card.style.display=(q==='todos'||s.includes(q)|| (q==='peito'&&s.includes('peitoral'))||(q==='cardio'&&s.includes('cardiorrespiratório')))?'':'none';});}
  });
  document.addEventListener('input',e=>{
    if(e.target.id==='exerciseSearch'){const q=e.target.value.toLowerCase();document.querySelectorAll('.exercise-card').forEach(c=>c.style.display=c.dataset.search.includes(q)?'':'none');}
  });
})();

/* WAZO V2.2 — acabamento visual e histórico detalhado */
(function(){
  const baseDemo = (name) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(name + ' execução correta demonstração');
  document.addEventListener('click', (ev) => {
    const button = ev.target.closest('[data-demo]');
    if (!button) return;
    const name = decodeURIComponent(button.dataset.demo);
    window.open(baseDemo(name), '_blank', 'noopener,noreferrer');
  });
  const oldWorkoutView = views.treino;
  views.treino = function(){
    let html = oldWorkoutView();
    const history = state.sessions.slice(0,8).map(session => {
      const details = (session.exerciseSets || []).map(ex => {
        const sets = (ex.sets || []).map(s => `S${s.set}: ${s.reps} reps · ${s.weight} kg`).join('  |  ');
        return `<div class="saved-set"><b>${esc(ex.name)}</b><small>${esc(sets || 'Sem carga registrada')}</small></div>`;
      }).join('');
      return `<article class="saved-session"><div class="history-row"><div class="row-main"><b>${esc(session.name)}</b><small>${dateBR(session.date)} · ${session.duration || '—'} min · RPE ${session.rpe || '—'}</small></div><span class="tag lime-tag">${session.exercises?.length || 0} exercícios</span></div>${details ? '<div class="saved-sets">' + details + '</div>' : ''}</article>`;
    }).join('');
    const target = [...document.querySelectorAll('.panel')].find(p => p.textContent.includes('HISTÓRICO DE SESSÕES'));
    if (target && state.sessions.length) {
      const body = target.querySelector('.history-row')?.parentElement || target;
      body.innerHTML = history;
    }
    return html;
  };
  document.addEventListener('DOMContentLoaded',()=>{});
})();

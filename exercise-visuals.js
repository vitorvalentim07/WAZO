(function(){
 const legacy=window.exerciseVisual;
 const map=[
  [/chest press maquina/,'chest-press-machine'],
  [/chest press|supino reto|supino com halteres/,'dumbbell-chest-press'],
  [/supino inclinado/,'incline-bench-press'],
  [/remada com apoio no peito/,'chest-supported-dumbbell-row'],
  [/remada baixa/,'seated-cable-row'],
  [/remada unilateral|remada com halter/,'dumbbell-row'],
  [/puxada pegada neutra|pegada fechada/,'close-grip-lat-pulldown'],
  [/puxada frontal/,'lat-pulldown'],
  [/elevacao lateral/,'machine-lateral-raise'],
  [/triceps na polia|triceps.*corda/,'cable-overhead-triceps-extension'],
  [/rosca biceps na polia/,'biceps-curl'],
  [/rosca biceps|rosca.*halter/,'biceps-curl'],
  [/leg press/,'leg-press'],
  [/mesa flexora/,'seated-leg-curl'],
  [/cadeira extensora/,'leg-extension'],
  [/elevacao pelvica/,'hip-thrust-machine'],
  [/panturrilha/,'seated-calf-raise-machine'],
  [/dead bug/,'dead-bug'],
  [/desenvolvimento/,'shoulder-press-machine'],
  [/agachamento goblet/,'goblet-squat'],
  [/terra romeno|levantamento terra romeno/,'dumbbell-romanian-deadlift'],
  [/abdutora/,'hip-abduction-machine'],
  [/prancha/,'plank']
 ];
 const muscleFallback={
  'skierg':['Dorsais · ombros','Core · pernas'],
  'sled push':['Quadríceps · glúteos','Panturrilhas · core'],
  'sled pull':['Costas · bíceps','Pernas · core'],
  'burpee':['Corpo inteiro','Peito · pernas · core'],
  'rowing':['Pernas · costas','Braços · core'],
  'farmers carry':['Antebraços · trapézio','Core · pernas'],
  'sandbag lunges':['Quadríceps · glúteos','Core']
 };
 function norm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()}
 function findId(name){const n=norm(name);for(const [re,id] of map)if(re.test(n))return id;return null}
 function safe(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
 window.exerciseVisual=function(name){
  const id=findId(name),data=id&&window.WAZO_EXERCISE_ASSETS&&window.WAZO_EXERCISE_ASSETS.exercises[id];
  if(!data)return '<div class="wazo-anatomy-fallback">'+(typeof legacy==='function'?legacy(name):'<span class="wazo-anatomy-fallback-mark">W</span><span>Imagem ilustrativa não disponível para este movimento.</span>')+'</div>';
  const imgs=data.images||{},first=imgs.start||imgs.hold||imgs.mid||imgs.end,second=imgs.end||imgs.mid||first;
  const frames='<div class="wazo-anatomy-frames"><figure><img src="'+first+'" alt="Posição inicial de '+safe(name)+'" loading="lazy"><figcaption>'+(imgs.hold?'POSIÇÃO':'INÍCIO')+'</figcaption></figure>'+(second&&second!==first?'<figure><img src="'+second+'" alt="Posição final de '+safe(name)+'" loading="lazy"><figcaption>FINAL</figcaption></figure>':'')+'</div>';
  const tags='<div class="wazo-muscle-tags"><span><b>Principal:</b> '+safe(data.primary.join(' · '))+'</span>'+(data.secondary.length?'<span><b>Auxiliares:</b> '+safe(data.secondary.join(' · '))+'</span>':'')+'</div>';
  return '<div class="wazo-anatomy-visual">'+frames+tags+'<small class="wazo-anatomy-credit">Ilustrações anatômicas · Open Exercise Illustrations · CC0</small></div>';
 };
 window.wazoExerciseImageId=findId;
 if(typeof window.render==='function')window.render();
})();
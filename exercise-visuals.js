(function(){
 const map=[
  [/chest press|supino inclinado|supino com halteres/,'dumbbell-chest-press'],
  [/chest press máquina/,'chest-press-machine'],
  [/remada baixa|remada com apoio no peito/,'seated-cable-row'],
  [/puxada frontal|puxada pegada neutra/,'lat-pulldown'],
  [/elevação lateral/,'machine-lateral-raise'],
  [/tríceps na polia|tríceps.*corda/,'cable-overhead-triceps-extension'],
  [/rosca bíceps na polia/,'cable-curl'],
  [/rosca bíceps|rosca.*halter/,'biceps-curl'],
  [/leg press/,'leg-press'],
  [/mesa flexora/,'seated-leg-curl'],
  [/cadeira extensora/,'leg-extension'],
  [/elevação pélvica/,'hip-thrust-machine'],
  [/panturrilha/,'seated-calf-raise-machine'],
  [/dead bug/,'dead-bug'],
  [/desenvolvimento/,'shoulder-press-machine'],
  [/agachamento goblet/,'goblet-squat'],
  [/terra romeno|levantamento terra romeno/,'dumbbell-romanian-deadlift'],
  [/abdutora/,'hip-abduction-machine'],
  [/prancha/,'plank'],
  [/skierg|ski erg/,'ski-machine'],
  [/burpee/,'burpees'],
  [/rowing|remo erg/,'rowing-machine'],
  [/farmer|farmers carry/,'farmers-walk'],
  [/lunge|avanço/,'dumbbell-lunge']
 ];
 function findId(name){
  const n=String(name||'').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');
  for(const [re,id] of map)if(re.test(n))return id;
  return null;
 }
 window.exerciseVisual=function(name){
  const id=findId(name),data=window.WAZO_EXERCISE_ASSETS&&window.WAZO_EXERCISE_ASSETS[id];
  if(!data||!data.images)return '<div class="wazo-anatomy-fallback">'+(typeof window.wazoLegacyExerciseVisual==='function'?window.wazoLegacyExerciseVisual(name):'Ilustração do exercício indisponível')+'</div>';
  const imgs=data.images,first=imgs.start||imgs.hold||imgs.mid||imgs.end,second=imgs.end||imgs.mid||first;
  const frames=second&&second!==first?'<figure><img src="'+second+'" alt="Posição final de '+name+'" loading="lazy"><figcaption>FINAL</figcaption></figure>':'';
  const muscles='<div class="wazo-muscle-tags"><span><b>Principal:</b> '+data.primary.join(' · ')+'</span>'+(data.secondary.length?'<span><b>Auxiliares:</b> '+data.secondary.join(' · ')+'</span>':'')+'</div>';
  return '<div class="wazo-anatomy-visual"><div class="wazo-anatomy-frames"><figure><img src="'+first+'" alt="Posição inicial de '+name+'; músculos trabalhados destacados" loading="lazy"><figcaption>'+(imgs.hold?'POSIÇÃO':'INÍCIO')+'</figcaption></figure>'+frames+'</div>'+muscles+'<small class="wazo-anatomy-credit">Ilustração anatômica · Open Exercise Illustrations (CC0)</small></div>';
 };
 window.wazoExerciseImageId=findId;
 if(typeof window.render==='function')window.render();
})();
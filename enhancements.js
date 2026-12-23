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

  const requestedLibrary = [["Peito",["Supino reto com barra","Supino reto com halteres","Supino inclinado com barra","Supino inclinado com halteres","Supino declinado com barra","Supino declinado com halteres","Chest press máquina","Supino articulado","Crucifixo reto com halteres","Crucifixo inclinado","Crucifixo declinado","Crossover alto para baixo","Crossover baixo para cima","Crossover na linha do peito","Peck deck","Flexão tradicional","Flexão inclinada","Flexão declinada","Flexão com pegada aberta","Flexão diamante","Flexão com apoio nos joelhos","Flexão explosiva","Supino unilateral com halter","Press de peito no cabo","Pullover com halter"]],["Costas",["Puxada frontal aberta","Puxada frontal fechada","Puxada frontal supinada","Puxada unilateral","Puxada neutra","Barra fixa pronada","Barra fixa supinada","Barra fixa neutra","Remada baixa aberta","Remada baixa fechada","Remada unilateral com halter","Remada curvada com barra","Remada curvada com halteres","Remada cavalinho","Remada articulada","Remada máquina com apoio no peito","Remada serrote","Pulldown com braços estendidos","Pullover no cabo","Remada alta no cabo","Remada invertida","Levantamento terra convencional","Levantamento terra sumô","Extensão lombar","Superman no solo"]],["Pernas e glúteos",["Agachamento livre","Agachamento frontal","Agachamento no Smith","Agachamento sumô","Agachamento goblet","Agachamento hack","Leg press 45°","Leg press horizontal","Leg press unilateral","Cadeira extensora","Cadeira extensora unilateral","Agachamento búlgaro","Passada andando","Passada reversa","Afundo no Smith","Mesa flexora","Cadeira flexora","Flexora unilateral","Stiff com barra","Stiff com halteres","Terra romeno","Good morning","Nordic curl","Flexão de joelho com bola suíça","Pull-through no cabo","Elevação pélvica com barra","Elevação pélvica na máquina","Elevação pélvica unilateral","Glúteo no cabo","Coice na máquina","Coice com caneleira","Abdução de quadril na máquina","Abdução com miniband","Adução na máquina","Frog pumps","Panturrilha em pé","Panturrilha sentada","Panturrilha no leg press","Panturrilha unilateral","Panturrilha no Smith"]],["Ombros",["Desenvolvimento militar com barra","Desenvolvimento com halteres","Desenvolvimento Arnold","Desenvolvimento na máquina","Desenvolvimento unilateral","Elevação lateral com halteres","Elevação lateral no cabo","Elevação lateral na máquina","Elevação lateral inclinada","Elevação frontal com halteres","Elevação frontal com barra","Elevação frontal no cabo","Crucifixo inverso","Crucifixo inverso na máquina","Crucifixo inverso no cabo","Face pull","Remada alta com barra","Remada alta no cabo","Encolhimento com halteres","Encolhimento com barra","Encolhimento na máquina","Rotação externa no cabo","Rotação externa com elástico","Rotação interna no cabo","Y-raise com halteres"]],["Braços",["Rosca direta com barra","Rosca direta com halteres","Rosca alternada","Rosca martelo","Rosca martelo cruzada","Rosca concentrada","Rosca Scott","Rosca Scott na máquina","Rosca no banco inclinado","Rosca no cabo","Rosca inversa","Rosca spider","Rosca 21","Rosca unilateral no cabo","Rosca com barra W","Tríceps pulley com barra","Tríceps pulley com corda","Tríceps testa com barra","Tríceps testa com halteres","Tríceps francês unilateral","Tríceps francês bilateral","Tríceps coice","Tríceps banco","Mergulho nas paralelas","Tríceps máquina","Extensão unilateral no cabo","Tríceps acima da cabeça no cabo","Supino fechado","Flexão fechada","Extensão de tríceps com elástico"]],["Cardio",["Esteira caminhada","Esteira corrida leve","Esteira corrida moderada","Esteira intervalada","Corrida com inclinação","Bicicleta ergométrica","Spinning","Bicicleta reclinada","Elíptico","Escada ergométrica","Remo ergométrico","Air Bike","Caminhada inclinada","Corrida contínua","Corrida progressiva","Sprint curto","Corrida intervalada","Pular corda","Corda alternada","Polichinelo","Mountain climber","Burpee","Jumping jack","Skipping","Corrida estacionária"]],["CrossFit e funcional",["Wall Ball","Box Jump","Box Step-up","Burpee Over Bar","Burpee Over Box","Kettlebell Swing","Kettlebell Clean","Kettlebell Snatch","Kettlebell Goblet Squat","Dumbbell Snatch","Dumbbell Clean","Dumbbell Thruster","Barbell Thruster","Power Clean","Hang Power Clean","Push Press","Push Jerk","Double Unders","Single Unders","Toes to Bar","Knee Raises","Sit-up","GHD Sit-up","Farmer Carry","Bear Crawl"]],["HYROX",["SkiErg","Sled Push","Sled Pull","Burpee Broad Jumps","Remo ergométrico","Farmer Carry","Sandbag Lunges","Wall Balls","Corrida de 1 km","Corrida intervalada de 400 m","Corrida intervalada de 800 m","Caminhada com trenó","Sled Push intervalado","Sled Pull intervalado","Sandbag Carry","Walking Lunges com halteres","Walking Lunges com kettlebells","Burpee Broad Jump intervalado","Wall Ball em séries","Circuito combinado de corrida e estações HYROX"]]];
  const categoryMeta = {"Peito":["Peitoral · tríceps","Barra, halteres, banco, polias ou máquina","Flexão inclinada / press com elástico"],"Costas":["Dorsais · romboides · bíceps","Barra, halteres, polia ou máquina","Remada com elástico / puxada leve"],"Pernas e glúteos":["Quadríceps · posteriores · glúteos","Barra, halteres, máquinas ou peso corporal","Agachamento goblet / ponte de glúteos"],"Ombros":["Deltoides · trapézio · manguito rotador","Halteres, barra, polia, elástico ou máquina","Elevação leve com elástico"],"Braços":["Bíceps · tríceps · antebraços","Barra, halteres, polia ou máquina","Variação com elástico / carga leve"],"Cardio":["Condicionamento cardiorrespiratório","Esteira, bike, remo, corda ou espaço livre","Caminhada confortável"],"CrossFit e funcional":["Condicionamento · força · coordenação","Kettlebell, halteres, barra, caixa ou peso corporal","Versão técnica adaptada e sem impacto"],"HYROX":["Resistência · força funcional · corrida","Trenó, SkiErg, remo, sandbag, wall ball","Reduzir carga, distância ou impacto"]};
  const existingNames = new Set(exercises.map(x => String(x[0]).toLowerCase()));
  requestedLibrary.forEach(([category, names]) => names.forEach(name => {
    if (existingNames.has(name.toLowerCase())) return;
    const info = categoryMeta[category];
    exercises.push([name, info[0], info[1], info[2], category]);
    existingNames.add(name.toLowerCase());
  }));
  const catalogExpansion = [
    ['Supino declinado com barra','Peitoral inferior · tríceps','Barra e banco declinado','Supino reto com halteres'],
    ['Supino máquina convergente','Peitoral · tríceps','Máquina','Supino com halteres'],
    ['Crossover alto para baixo','Peitoral','Polia dupla','Crucifixo com elástico'],
    ['Crossover baixo para cima','Peitoral superior','Polia dupla','Supino inclinado leve'],
    ['Flexão diamante','Tríceps · peitoral','Peso corporal','Flexão com mãos elevadas'],
    ['Flexão com joelhos apoiados','Peitoral · tríceps','Colchonete','Flexão inclinada'],
    ['Pullover com halter','Dorsais · peitoral','Halter e banco','Pullover na polia'],
    ['Barra fixa pronada','Dorsais · bíceps','Barra fixa','Puxada frontal assistida'],
    ['Barra fixa supinada','Dorsais · bíceps','Barra fixa','Puxada supinada na polia'],
    ['Puxada alta aberta','Dorsais','Polia','Puxada neutra'],
    ['Puxada unilateral','Dorsais','Polia','Remada unilateral'],
    ['Remada cavalinho','Costas · bíceps','Landmine ou máquina','Remada baixa'],
    ['Remada peito apoiado','Costas · bíceps','Banco inclinado e halteres','Remada máquina'],
    ['Remada serrote apoiada','Costas','Halter e banco','Remada unilateral leve'],
    ['Encolhimento de ombros','Trapézio','Halteres','Elevação escapular sem carga'],
    ['Desenvolvimento Arnold','Ombros · tríceps','Halteres','Desenvolvimento sentado'],
    ['Desenvolvimento militar','Ombros · tríceps','Barra','Desenvolvimento com halteres'],
    ['Elevação frontal','Deltoide anterior','Halteres','Elevação frontal sem carga'],
    ['Crucifixo inverso','Deltoide posterior','Halteres ou máquina','Face pull'],
    ['Rotação externa de ombro','Manguito rotador','Elástico','Rotação externa isométrica'],
    ['Rosca Scott','Bíceps','Banco Scott e barra W','Rosca alternada'],
    ['Rosca concentrada','Bíceps','Halter','Rosca martelo'],
    ['Rosca inversa','Braquial · antebraço','Barra W','Rosca com halteres leves'],
    ['Rosca no cabo','Bíceps','Polia baixa','Rosca direta'],
    ['Tríceps francês','Tríceps','Halter','Extensão de tríceps na polia'],
    ['Tríceps coice','Tríceps','Halteres','Extensão unilateral na polia'],
    ['Tríceps banco assistido','Tríceps','Banco','Extensão na polia'],
    ['Agachamento frontal','Quadríceps · core','Barra e rack','Goblet squat'],
    ['Agachamento hack','Quadríceps · glúteos','Máquina hack','Leg press'],
    ['Agachamento búlgaro','Quadríceps · glúteos','Banco e halteres','Afundo reverso assistido'],
    ['Agachamento caixa','Quadríceps · glúteos','Caixa ou banco','Sentar e levantar'],
    ['Agachamento pausado','Quadríceps · glúteos','Barra ou peso corporal','Agachamento goblet leve'],
    ['Leg press unilateral','Quadríceps · glúteos','Máquina','Step-up baixo'],
    ['Passada caminhando','Quadríceps · glúteos','Halteres ou peso corporal','Afundo reverso'],
    ['Passada lateral','Adutores · glúteos','Peso corporal','Deslocamento lateral curto'],
    ['Step-down','Quadríceps · controle do joelho','Caixa baixa','Agachamento assistido'],
    ['Cadeira flexora','Posterior de coxa','Máquina','Flexão de joelho com bola'],
    ['Flexora unilateral','Posterior de coxa','Máquina','Ponte com caminhada dos pés'],
    ['Terra convencional','Posterior · glúteos · costas','Barra e anilhas','Kettlebell deadlift'],
    ['Terra sumô','Glúteos · adutores · pernas','Barra ou kettlebell','Agachamento sumô'],
    ['Good morning leve','Posterior · glúteos','Barra leve','Dobradiça de quadril sem carga'],
    ['Extensão de quadril na polia','Glúteos','Polia e tornozeleira','Coice de glúteo sem carga'],
    ['Coice de glúteo','Glúteos','Máquina ou polia','Ponte de glúteos'],
    ['Abdução de quadril deitado','Glúteo médio','Miniband ou peso corporal','Cadeira abdutora'],
    ['Adutor na máquina','Adutores','Máquina','Adução com bola'],
    ['Panturrilha sentado','Sóleo · panturrilha','Máquina','Panturrilha sentado sem carga'],
    ['Panturrilha no leg press','Panturrilhas','Leg press','Panturrilha em pé'],
    ['Tibial anterior','Tibial anterior','Parede ou máquina','Elevação da ponta dos pés'],
    ['Crunch abdominal','Reto abdominal','Colchonete','Dead bug'],
    ['Crunch na polia','Reto abdominal','Polia alta','Crunch no solo'],
    ['Elevação de joelhos suspenso','Core · flexores do quadril','Barra fixa','Elevação de joelhos deitado'],
    ['Elevação de pernas deitado','Core','Colchonete','Dead bug'],
    ['Pallof press','Core · anti-rotação','Polia ou elástico','Prancha frontal'],
    ['Prancha frontal','Core','Colchonete','Prancha com joelhos apoiados'],
    ['Prancha com toque no ombro','Core · estabilidade','Colchonete','Prancha estática'],
    ['Abdominal bicicleta','Core · oblíquos','Colchonete','Dead bug alternado'],
    ['Russian twist controlado','Oblíquos','Medicine ball leve','Rotação sentada sem carga'],
    ['Hollow hold','Core','Colchonete','Dead bug'],
    ['Superman','Lombar · glúteos','Colchonete','Bird dog'],
    ['Corrida intervalada','Cardiorrespiratório · corrida','Pista ou esteira','Caminhada e trote alternados'],
    ['Corrida tempo run','Cardiorrespiratório · corrida','Rua ou esteira','Trote confortável contínuo'],
    ['Corrida longa fácil','Resistência aeróbica · corrida','Rua ou esteira','Caminhada longa'],
    ['Tiros curtos de corrida','Velocidade · corrida','Pista','Acelerações progressivas curtas'],
    ['Caminhada rápida','Cardiorrespiratório','Rua ou esteira','Caminhada confortável'],
    ['Elíptico','Cardiorrespiratório','Elíptico','Bike ergométrica'],
    ['Air bike','Cardiorrespiratório · corpo inteiro','Air bike','Bicicleta ergométrica'],
    ['Escada ergométrica','Cardiorrespiratório · pernas','Stair climber','Step-up baixo'],
    ['Pular corda básico','Cardiorrespiratório · coordenação','Corda','Marcha rápida no lugar'],
    ['Corda naval','Cardiorrespiratório · ombros','Battle rope','Movimentos alternados sem corda'],
    ['SkiErg intervalado HYROX','HYROX · cardiorrespiratório','SkiErg','Remo ergômetro'],
    ['Remo intervalado HYROX','HYROX · cardiorrespiratório','Remo ergômetro','Bike'],
    ['Sled push HYROX','HYROX · quadríceps · glúteos','Trenó','Empurrar trenó leve'],
    ['Sled pull HYROX','HYROX · costas · pernas','Trenó e corda','Puxada baixa na polia'],
    ['Burpee broad jump HYROX','HYROX · corpo inteiro','Espaço livre','Step-back burpee sem salto'],
    ['Farmers carry HYROX','HYROX · pegada · core','Halteres pesados','Caminhada com cargas leves'],
    ['Sandbag lunges HYROX','HYROX · pernas','Saco de areia','Afundo sem carga'],
    ['Wall ball HYROX','HYROX · pernas · ombros','Medicine ball e alvo','Agachamento + arremesso leve'],
    ['Walking lunges','HYROX · quadríceps · glúteos','Peso corporal ou halteres','Afundo reverso'],
    ['Burpee step-back','HYROX · corpo inteiro','Colchonete','Agachamento + passo para trás'],
    ['Kettlebell swing','CrossFit · posterior · glúteos','Kettlebell','Dobradiça de quadril sem carga'],
    ['Kettlebell clean','CrossFit · corpo inteiro','Kettlebell','Levantamento alto controlado'],
    ['Kettlebell snatch','CrossFit · corpo inteiro','Kettlebell','Kettlebell high pull leve'],
    ['Goblet squat CrossFit','CrossFit · pernas','Kettlebell','Agachamento livre'],
    ['Thruster','CrossFit · pernas · ombros','Barra ou halteres','Agachamento + desenvolvimento leve'],
    ['Push press','CrossFit · ombros · pernas','Barra ou halteres','Desenvolvimento estrito leve'],
    ['Push jerk técnico','CrossFit · potência','Barra leve','Push press controlado'],
    ['Hang power clean','CrossFit · potência','Barra técnica','Kettlebell deadlift'],
    ['Power clean do chão','CrossFit · potência','Barra técnica','Levantamento com kettlebell leve'],
    ['Deadlift CrossFit','CrossFit · posterior · glúteos','Barra','Kettlebell deadlift'],
    ['Box step-up','CrossFit · pernas','Caixa baixa','Subida em degrau'],
    ['Box jump baixo','CrossFit · potência','Caixa baixa','Step-up sem salto'],
    ['Wall walk adaptado','CrossFit · ombros · core','Parede e colchonete','Prancha inclinada na parede'],
    ['Bear crawl','CrossFit · core · ombros','Espaço livre','Marcha quadrúpede estacionária'],
    ['Shuttle run','CrossFit · agilidade','Espaço demarcado','Deslocamento rápido curto'],
    ['Sit-up','CrossFit · core','Colchonete','Crunch abdominal'],
    ['Toes to bar adaptado','CrossFit · core','Barra fixa','Elevação de joelhos deitado'],
    ['Ring row','CrossFit · costas · bíceps','Argolas','Remada invertida na barra'],
    ['Remada invertida','CrossFit · costas','Barra baixa','Remada com elástico'],
    ['Flexão pike','CrossFit · ombros','Peso corporal','Desenvolvimento com halteres leve'],
    ['Hand-release push-up','CrossFit · peitoral · tríceps','Colchonete','Flexão inclinada'],
    ['Mobilidade de tornozelo na parede','Mobilidade · tornozelo','Parede','Alongamento de panturrilha'],
    ['Mobilidade 90/90 de quadril','Mobilidade · quadril','Colchonete','Rotação de quadril sentado'],
    ['Alongamento flexor do quadril','Mobilidade · quadril','Colchonete','Afundo estático confortável'],
    ['Alongamento posterior de coxa','Mobilidade · posterior','Colchonete','Dobradiça de quadril leve'],
    ['Rotação torácica em quatro apoios','Mobilidade · coluna torácica','Colchonete','Open book deitado'],
    ['Open book','Mobilidade · coluna torácica','Colchonete','Rotação torácica sentado'],
    ['Cat-cow','Mobilidade · coluna','Colchonete','Respiração e mobilidade suave'],
    ['World greatest stretch','Mobilidade · corpo inteiro','Colchonete','Afundo com rotação curta'],
    ['Alongamento peitoral na parede','Mobilidade · peitoral','Parede','Abertura de braços confortável'],
    ['Alongamento de panturrilha','Mobilidade · panturrilha','Parede','Mobilidade de tornozelo'],
    ['Respiração diafragmática','Recuperação · respiração','Colchonete','Respiração lenta sentado']
  ];

  const finishingMoves = [
    ['Agachamento com pausa goblet','Pernas · quadríceps · glúteos','Kettlebell','Agachamento livre controlado'],
    ['Remada alta com elástico','Ombros · trapézio','Elástico','Face pull leve'],
    ['Prancha com elevação alternada','Core · estabilidade','Colchonete','Bird dog'],
    ['Ponte unilateral','Glúteos · posterior','Colchonete','Ponte bilateral'],
    ['Mobilidade escapular na parede','Mobilidade · ombros','Parede','Deslizamento de braços na parede'],
    ['Skipping baixo','Corrida · coordenação','Espaço livre','Marcha dinâmica'],
    ['Drill de corrida A-skip','Corrida · técnica','Espaço livre','Marcha com elevação de joelhos'],
    ['Agachamento lateral Cossack adaptado','Mobilidade · adutores · pernas','Peso corporal','Passada lateral curta'],
    ['Remada curvada com barra','CrossFit · costas','Barra','Remada com halteres'],
    ['Complexo leve de barra','CrossFit · corpo inteiro','Barra técnica','Sequência com bastão leve']
  ];
  finishingMoves.forEach(x => exercises.push(x));

  catalogExpansion.forEach(x => exercises.push(x));

  moreExercises.forEach(x=>exercises.push(x));
  const demo=(name)=>'https://www.youtube.com/results?search_query='+encodeURIComponent(name+' execução correta exercício');
  views.biblioteca=function(){
    const groups=['Todos','Peito','Costas','Pernas e glúteos','Ombros','Braços','Cardio','CrossFit e funcional','HYROX','Mobilidade e recuperação'];
    const cards=exercises.map(x=>{
      const category=x[4]||((/mobilidade|alongamento|respiração|recuperação/i.test(x[0]+' '+x[1])?'Mobilidade e recuperação':/peito|peitoral/i.test(x[1])?'Peito':/costas|dorsais/i.test(x[1])?'Costas':/ombro|deltoide/i.test(x[1])?'Ombros':/bíceps|tríceps|braquial/i.test(x[1])?'Braços':/cardio|corrida|cardiorrespiratório/i.test(x[1])?'Cardio':/hyrox/i.test(x[0])?'HYROX':/crossfit|kettlebell|burpee|box jump|wall ball/i.test(x[0])?'CrossFit e funcional':'Pernas e glúteos'));
      const hay=[...x,category].join(' ').toLowerCase();
      const muscle=String(x[1]||'').toLowerCase();
      const kind=/mobilidade|alongamento|respiração|recuperação/.test((x[0]+' '+muscle).toLowerCase())?'conditioning':/peito|peitoral/.test(muscle)?'chest':/costas|dorsais/.test(muscle)?'back':/ombro|deltoide/.test(muscle)?'shoulders':/bíceps|tríceps|braquial/.test(muscle)?'arms':/cardio|corrida|cardiorrespiratório|hyrox/.test(muscle+' '+x[0].toLowerCase())?'conditioning':'legs';
      const photoMap={
        chest:'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=760&q=82',
        back:'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=760&q=82',
        shoulders:'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=760&q=82',
        arms:'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=760&q=82',
        legs:'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=760&q=82',
        conditioning:'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=760&q=82'
      };
      const img=photoMap[kind]||photoMap.conditioning;
      const fallback='./assets/exercise-'+kind+'.svg';
      return '<article class="panel exercise-card" data-category="'+category+'" data-search="'+hay+'"><div class="exercise-visual-wrap"><img class="exercise-visual" src="'+img+'" alt="Atleta demonstrando exercício de '+category+'" loading="lazy" onerror="this.onerror=null;this.src=&quot;'+fallback+'&quot;"><span class="exercise-visual-tag">'+category+'</span></div><div class="exercise-card-body"><div class="exercise-card-title"><b>'+x[0]+'</b><small>'+x[1]+'</small></div><div class="exercise-card-meta"><span>Equipamento: '+x[2]+'</span><span>Alternativa: '+x[3]+'</span></div><button class="btn ghost exercise-demo-btn" data-demo="'+encodeURIComponent(x[0])+'">VER DEMONSTRAÇÃO ↗</button></div></article>';
    }).join('');
    return '<div class="panel-head"><div><div class="eyebrow">MOVIMENTO COM QUALIDADE</div><div class="panel-title" style="font-size:23px">Biblioteca de exercícios</div><div class="muted small">'+exercises.length+' movimentos · filtros por grupo, busca e demonstrações.</div></div><input id="exerciseSearch" placeholder="Buscar exercício..." style="max-width:220px;background:#111719;border:1px solid #344047;color:white;padding:10px;border-radius:8px"></div><div class="tabs">'+groups.map(g=>'<button class="tab" data-exgroup="'+g+'">'+g+'</button>').join('')+'</div><div class="grid grid-2" id="exerciseList">'+cards+'</div>';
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
    if(g){document.querySelectorAll('[data-exgroup]').forEach(b=>b.classList.toggle('active',b===g));const q=g.dataset.exgroup;document.querySelectorAll('.exercise-card').forEach(card=>{card.style.display=(q==='Todos'||card.dataset.category===q)?'':'none';});}
  });
  document.addEventListener('input',e=>{
    if(e.target.id==='exerciseSearch'){const q=e.target.value.toLowerCase();document.querySelectorAll('.exercise-card').forEach(c=>c.style.display=c.dataset.search.includes(q)?'':'none');}
  });
})();

/* WAZO V2.2 — histórico detalhado de cargas */
(function(){
  const oldWorkoutView = views.treino;
  views.treino = function(){
    const html = oldWorkoutView();
    if (!state.sessions.length) return html;
    const rows = state.sessions.slice(0,8).map(session => {
      const details = (session.exerciseSets || []).map(ex => {
        const sets = (ex.sets || []).map(s => 'S' + s.set + ': ' + s.reps + ' reps · ' + s.weight + ' kg').join('  |  ');
        return '<div class="saved-set"><b>' + esc(ex.name) + '</b><small>' + esc(sets || 'Sem carga registrada') + '</small></div>';
      }).join('');
      return '<article class="saved-session"><div class="history-row"><div class="row-main"><b>' + esc(session.name) + '</b><small>' + dateBR(session.date) + ' · ' + (session.duration || '—') + ' min · RPE ' + (session.rpe || '—') + '</small></div><span class="tag lime-tag">' + (session.exercises?.length || 0) + ' exercícios</span></div>' + (details ? '<div class="saved-sets">' + details + '</div>' : '') + '</article>';
    }).join('');
    return html + '<section class="panel section"><div class="panel-head"><div><div class="eyebrow lime">CARGAS E REPETIÇÕES</div><div class="panel-title">Histórico detalhado por série</div></div><span class="tag">REGISTROS</span></div>' + rows + '</section>';
  };
})();

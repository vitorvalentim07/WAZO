/* WAZO V2 — secure personal cloud sync via Supabase Auth + RLS */
(function(){
  'use strict';
  const SUPABASE_URL='https://totbpujwbrhscwxuosbf.supabase.co';
  const SUPABASE_KEY='sb_publishable_yQlkuHcr73q0iqnjbqa2lQ_BnEhtaBP';
  const TABLE='wazo_user_data';
  const client=window.supabase?.createClient(SUPABASE_URL,SUPABASE_KEY);
  let currentUser=null,ready=false,hydrating=false,pending=null,lastUserId=null,localRevision=0;
  // Preserve cadastro fields if the settings view is re-rendered while the user moves between inputs.
  let authDraft={email:'',password:''};
  const attr=value=>String(value||'').replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
  document.addEventListener('input',e=>{if(e.target?.form?.id==='wazoAuthForm'&&e.target.name in authDraft)authDraft[e.target.name]=e.target.value;},true);
  const originalSave=save;
  function status(message,kind){
    const el=document.getElementById('wazoCloudStatus');
    if(el){el.textContent=message;el.dataset.kind=kind||'info';}
    const local=document.querySelector('.local-status small');
    if(local)local.textContent=currentUser?'Conta protegida · sincronização em nuvem':'Backup local disponível';
  }
  function message(text){
    const el=document.getElementById('wazoAuthMessage');
    if(el)el.textContent=text;
    else if(typeof toast==='function')toast(text);
  }
  function localData(){
    try{return JSON.parse(localStorage.getItem('wazo_v2_data')||'{}')}catch(_){return {}}
  }
  async function push(){
    if(!currentUser||!ready||hydrating)return;
    const snapshot=localData();
    status('Sincronizando dados…','loading');
    const {error}=await client.from(TABLE).upsert({
      user_id:currentUser.id,
      data:snapshot,
      updated_at:new Date().toISOString()
    },{onConflict:'user_id'});
    if(error){status('Falha ao sincronizar. Seus dados locais continuam salvos.','error');console.error('WAZO cloud sync:',error);return}
    status('Sincronizado · '+new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}),'success');
  }
  function schedule(){
    clearTimeout(pending);
    if(currentUser&&ready)pending=setTimeout(push,900);
  }
  save=function(){
    originalSave();
    localRevision++;
    schedule();
  };
  async function loadAccount(user){
    if(!user||hydrating)return;
    let syncAfterLoad=false;
    const revisionAtStart=localRevision;
    hydrating=true;ready=false;currentUser=user;
    status('Carregando seus dados protegidos…','loading');
    try{
      const {data,error}=await client.from(TABLE).select('data,updated_at').eq('user_id',user.id).maybeSingle();
      if(error)throw error;
      if(localRevision!==revisionAtStart){
        // O atleta salvou dados enquanto a nuvem carregava: preservar a versão local.
        ready=true;lastUserId=user.id;syncAfterLoad=true;
        status('Dados locais preservados · sincronizando alterações recentes','info');
        return;
      }
      const active=document.activeElement;
      const userEditing=!!(active&&document.getElementById('content')?.contains(active)&&/^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName)&&active.type!=='file');
      if(userEditing){
        // Não substituir dados locais enquanto o atleta estiver preenchendo um campo.
        ready=true;
        lastUserId=user.id;
        status('Edição em andamento · mantendo seus dados locais','info');
        syncAfterLoad=true;
        return;
      }
      if(data&&data.data&&typeof data.data==='object'){
        state={...seed(),...data.data};
        originalSave();
        status('Dados da nuvem carregados · '+new Date(data.updated_at).toLocaleString('pt-BR'),'success');
      }else{
        originalSave();
        ready=true;
        syncAfterLoad=true;
      }
      ready=true;
      lastUserId=user.id;
      render();
    }catch(err){
      status('Não foi possível carregar a nuvem. Os dados locais foram preservados.','error');
      console.error('WAZO cloud load:',err);
    }finally{
      hydrating=false;
      if(syncAfterLoad){ready=true;schedule();}
    }
  }
  async function authAction(action){
    const form=document.getElementById('wazoAuthForm');
    if(!form)return;
    const email=String(form.elements.namedItem('email')?.value||'').trim();
    const password=String(form.elements.namedItem('password')?.value||'');
    if(!email||!password){message('Informe e-mail e senha.');return}
    if(password.length<8){message('Use uma senha com pelo menos 8 caracteres.');return}
    message('Conectando com segurança…');
    let result;
    if(action==='signup'){
      result=await client.auth.signUp({
        email,password,
        options:{emailRedirectTo:location.origin+location.pathname}
      });
      if(!result.error&&!result.data.session){
        message('Conta criada. Confira seu e-mail para confirmar o cadastro e depois entre no WAZO.');
        return;
      }
    }else{
      result=await client.auth.signInWithPassword({email,password});
    }
    if(result.error){message(result.error.message==='Invalid login credentials'?'E-mail ou senha incorretos.':result.error.message);return}
    message('Autenticação concluída. Preparando seus dados…');
  }
  function cloudPanel(){
    const email=currentUser?.email||'Não conectado';
    return '<section class="panel section wazo-cloud-panel"><div class="panel-head"><div><div class="eyebrow">WAZO CLOUD · MOTOTRACK</div><div class="panel-title">Sua conta e sincronização</div></div><span class="tag">ACESSO PRIVADO</span></div>'+
      '<p class="muted small">Crie sua conta ou entre para manter treinos, corridas, medidas, fichas e preferências sincronizados entre dispositivos. Cada conta só acessa os próprios dados.</p>'+
      '<div class="cloud-account"><b>Estado da conta</b><span id="wazoCloudStatus" data-kind="info">'+(currentUser?'Conectado: '+email:'Ainda não conectado')+'</span></div>'+
      (currentUser?'<div class="field"><label>Conta conectada</label><input value="'+String(email).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))+'" readonly></div><button class="btn ghost" type="button" data-wazo-signout>SAIR DA CONTA</button>':
      '<form id="wazoAuthForm" class="wazo-auth-form"><div class="field"><label>E-mail</label><input name="email" type="email" autocomplete="email" placeholder="seu@email.com" value="'+attr(authDraft.email)+'" required></div><div class="field"><label>Senha (mínimo 8 caracteres)</label><input name="password" type="password" autocomplete="new-password" minlength="8" value="'+attr(authDraft.password)+'" required></div><div class="modal-actions"><button class="btn primary" type="submit" data-wazo-auth="login">ENTRAR</button><button class="btn ghost" type="button" data-wazo-auth="signup">CRIAR CONTA</button></div></form>')+
      '<p id="wazoAuthMessage" class="muted small" aria-live="polite"></p><p class="muted small">A chave pública do aplicativo não concede acesso aos dados de outras contas. O banco aplica políticas RLS por usuário. Não compartilhe sua senha.</p></section>';
  }
  const originalConfig=views.config;
  views.config=function(){return originalConfig()+cloudPanel()};
  document.addEventListener('click',async function(e){
    const b=e.target.closest('[data-wazo-auth]');
    if(b){e.preventDefault();await authAction(b.dataset.wazoAuth);return}
    if(e.target.closest('[data-wazo-signout]')){
      const {error}=await client.auth.signOut();
      if(error){message(error.message);return}
      currentUser=null;ready=false;lastUserId=null;status('Sessão encerrada. Dados locais preservados.','info');render();
    }
  });
  document.addEventListener('submit',function(e){
    if(e.target.id==='wazoAuthForm'){e.preventDefault();authAction('login')}
  });
  if(!client){console.error('Supabase JS client indisponível.');return}
  client.auth.onAuthStateChange((event,session)=>{
    const user=session?.user||null;
    if(user&&user.id!==lastUserId&&!hydrating){
      setTimeout(()=>loadAccount(user),0);
    }else if(!user){
      currentUser=null;ready=false;lastUserId=null;
      status('Ainda não conectado · dados salvos neste dispositivo','info');
    }
  });
  client.auth.getSession().then(({data,error})=>{
    if(error){status('Não foi possível verificar a sessão.','error');return}
    if(data.session?.user)loadAccount(data.session.user);
    else status('Ainda não conectado · dados salvos neste dispositivo','info');
  });
async function askCoach(payload){
    const {data:{session},error:sessionError}=await client.auth.getSession();
    if(sessionError)throw sessionError;
    if(!session)throw new Error('Entre na sua conta WAZO para conversar com o treinador.');
    const {data,error}=await client.functions.invoke('wazo-coach',{body:payload});
    if(error)throw new Error(error.message||'Não foi possível acessar o treinador.');
    if(!data||typeof data.reply!=='string')throw new Error('Resposta inválida do treinador.');
    return data.reply;
  }
  document.addEventListener('submit',async function(e){
    if(e.target.id!=='wazoCoachForm')return;
    e.preventDefault();
    const form=e.target,button=form.querySelector('button[type="submit"]'),status=document.getElementById('wazoCoachStatus');
    const messageText=String(new FormData(form).get('message')||'').trim();
    if(!messageText){status.textContent='Digite sua mensagem antes de enviar.';form.elements.message.focus();return}
    if(!form.elements.consent.checked){status.textContent='Marque a autorização de envio para continuar.';return}
    button.disabled=true;status.textContent='Verificando sua conta…';
    try{
      const {data:{session},error:sessionError}=await client.auth.getSession();
      if(sessionError)throw sessionError;
      if(!session){status.textContent='Sua sessão não está ativa. Entre na sua conta WAZO em Configurações e tente novamente.';return}
      if(!currentUser||currentUser.id!==session.user.id)currentUser=session.user;
      const history=Array.isArray(state.aiMessages)?state.aiMessages:[];
      const context={profile:{goal:state.profile.goal,level:state.profile.level,trainingDays:state.profile.trainingDays,trainingDuration:state.profile.trainingDuration,equipment:state.profile.equipment,limitations:state.profile.limitations,preferences:state.profile.preferences},workouts:(state.workouts||[]).map(w=>({name:w.name,focus:w.focus,items:w.items})),sessions:(state.sessions||[]).slice(0,8).map(x=>({date:x.date,name:x.name,rpe:x.rpe,duration:x.duration,notes:x.notes})),recovery:(state.recovery||[]).slice(-8).map(x=>({date:x.date,sleep:x.sleep,quality:x.quality,fatigue:x.fatigue,pain:x.pain,notes:x.notes}))};
      status.textContent='WAZO AI está enviando sua mensagem…';
      const reply=await askCoach({message:messageText,history:history.slice(-8).map(x=>({role:x.role,content:x.content})),context,consent:true});
      state.aiMessages=history.concat({role:'user',content:messageText},{role:'assistant',content:reply}).slice(-12);
      save();status.textContent='Resposta recebida · conversa salva na sua conta.';
      form.elements.message.value='';form.elements.consent.checked=false;
      const box=document.getElementById('wazoCoachMessages');
      if(box){box.innerHTML=state.aiMessages.slice(-10).map(m=>'<div class="wazo-coach-message '+(m.role==='user'?'user':'assistant')+'"><b>'+(m.role==='user'?'VOCÊ':'WAZO AI')+'</b><p>'+esc(m.content)+'</p></div>').join('');box.scrollTop=box.scrollHeight}
    }catch(err){
      console.error('WAZO AI:',err);
      let detail='';
      if(err&&err.context&&typeof err.context.clone==='function'){
        try{const body=await err.context.clone().json();detail=body?.error||body?.message||''}catch(_){}
      }
      const raw=String(err?.message||'');
      if(detail)status.textContent=detail;
      else if(/Failed to send a request|fetch|network/i.test(raw))status.textContent='Não foi possível alcançar a função wazo-coach. Confira se ela foi publicada e veja Functions → Logs no Supabase.';
      else if(/Invalid login|session|JWT|401/i.test(raw))status.textContent='Sua sessão expirou ou não foi reconhecida. Saia da conta, entre novamente e tente.';
      else status.textContent='Não foi possível enviar: '+(raw||'erro desconhecido')+'. Sua mensagem continua no campo; tente novamente.';
    }finally{button.disabled=false}
  });
    window.WAZOCloud={syncNow:push,client,askCoach};
})();

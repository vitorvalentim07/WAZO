import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const corsHeaders=(origin:string)=>({"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS","Vary":"Origin"});
const json=(body:unknown,status:number,headers:Record<string,string>)=>new Response(JSON.stringify(body),{status,headers:{...headers,"Content-Type":"application/json"}});
Deno.serve(async(req)=>{
 const origin=req.headers.get("origin")||"",allowed=Deno.env.get("APP_ORIGIN")||"https://vitorvalentim07.github.io",headers=corsHeaders(allowed);
 if(req.method==="OPTIONS")return new Response("ok",{headers});
 if(origin&&origin!==allowed)return json({error:"Origem não autorizada."},403,headers);
 if(req.method!=="POST")return json({error:"Método não permitido."},405,headers);
 const url=Deno.env.get("SUPABASE_URL"),anon=Deno.env.get("SUPABASE_ANON_KEY"),apiKey=Deno.env.get("OPENAI_API_KEY");
 if(!url||!anon||!apiKey)return json({error:"Serviço de IA não configurado."},503,headers);
 const authorization=req.headers.get("Authorization")||"";
 if(!authorization.startsWith("Bearer "))return json({error:"Faça login para continuar."},401,headers);
 const supabase=createClient(url,anon,{global:{headers:{Authorization:authorization}}});
 const {data:{user},error:authError}=await supabase.auth.getUser();
 if(authError||!user)return json({error:"Sessão inválida. Entre novamente."},401,headers);
 let body:any;try{body=await req.json()}catch{return json({error:"Solicitação inválida."},400,headers)}
 const message=typeof body?.message==="string"?body.message.trim():"";
 if(!message||message.length>2000||body?.consent!==true)return json({error:"Mensagem inválida ou consentimento ausente."},400,headers);
 const context=body?.context&&typeof body.context==="object"?JSON.stringify(body.context).slice(0,12000):"{}";
 const history=Array.isArray(body?.history)?body.history.slice(-8).filter((m:any)=>m&&["user","assistant"].includes(m.role)&&typeof m.content==="string").map((m:any)=>({role:m.role,content:m.content.slice(0,2000)})):[];
 const system=`Você é o WAZO AI, treinador virtual de apoio ao treinamento. Responda em português brasileiro, com clareza, empatia e orientação prática. Use o contexto como referência, sem inventar dados. Diferencie fatos de hipóteses. Não diagnostique doenças ou lesões, não estime composição corporal por texto e não prescreva tratamento. Dor, tontura, falta de ar incomum, lesão ou restrições exigem cautela: recomende interromper movimentos que provoquem sintomas e buscar avaliação profissional quando apropriado. Não incentive treino até a falha, perda rápida de peso, desidratação ou uso de substâncias. Não altere fichas nem afirme ter registrado alterações; apenas proponha opções para aprovação explícita do atleta. Se faltarem dados, faça uma pergunta objetiva. Contexto recente do atleta (enviado com consentimento): ${context}`;
 try{
  const response=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Authorization":`Bearer ${apiKey}`,"Content-Type":"application/json"},body:JSON.stringify({model:Deno.env.get("OPENAI_MODEL")||"gpt-4.1-mini",messages:[{role:"system",content:system},...history,{role:"user",content:message}],temperature:0.4,max_tokens:700})});
  if(!response.ok){const detail=await response.text();console.error("WAZO AI provider error",response.status,detail.slice(0,500));return json({error:"O treinador está temporariamente indisponível. Tente novamente."},502,headers)}
  const result=await response.json(),reply=result?.choices?.[0]?.message?.content;
  if(typeof reply!=="string"||!reply.trim())return json({error:"O treinador não retornou uma resposta válida."},502,headers);
  return json({reply:reply.trim()},200,headers);
 }catch(error){console.error("WAZO AI request failed",error);return json({error:"Falha de conexão com o treinador. Tente novamente."},502,headers)}
});
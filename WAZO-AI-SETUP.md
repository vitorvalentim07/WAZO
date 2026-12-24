# Ativação do WAZO AI (backend seguro)

O frontend chama a Edge Function autenticada `wazo-coach`. A chave OpenAI nunca deve ser colocada no GitHub Pages ou em arquivos JavaScript do cliente.

## Pré-requisitos
- Supabase CLI e acesso ao projeto `qwdmifxsqhjuvpivwede`.
- Chave de API OpenAI ativa.
- Auth do Supabase habilitado e tabela `wazo_user_data` protegida por RLS.

## Publicar
Na raiz do repositório:

```bash
supabase login
supabase link --project-ref qwdmifxsqhjuvpivwede
supabase secrets set OPENAI_API_KEY=sua_chave_aqui
supabase secrets set APP_ORIGIN=https://vitorvalentim07.github.io
supabase functions deploy wazo-coach
```

Opcional: configure `OPENAI_MODEL` para um modelo habilitado. O padrão é `gpt-4.1-mini`. Supabase injeta `SUPABASE_URL` e `SUPABASE_ANON_KEY` na função.

## Proteções
- Exige sessão Supabase válida e verifica o usuário no servidor.
- Exige consentimento explícito por mensagem.
- Limita mensagem, histórico e contexto.
- A chave OpenAI fica somente nos secrets do Supabase.
- Não recebe fotos/vídeos; análise visual será uma etapa separada.
- A resposta não altera a ficha automaticamente.

## Teste
1. Publique a função e abra https://vitorvalentim07.github.io/WAZO/.
2. Entre na conta em Configurações.
3. Abra WAZO AI, marque o consentimento e envie uma pergunta.
4. Se houver falha, consulte `supabase functions logs wazo-coach`.

Sem publicar a função e configurar o secret, o chat informa indisponibilidade; não existem respostas simuladas.

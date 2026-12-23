# WAZO V2 — Performance System

Aplicação web responsiva e instalável (PWA), com armazenamento local e sincronização opcional entre dispositivos via Supabase Auth + Postgres + RLS.

## Executar localmente
A forma mais simples é servir esta pasta com um servidor HTTP:

```bash
python -m http.server 8000
```

Abra `http://localhost:8000`.

Também pode publicar o conteúdo desta pasta no GitHub Pages. Mantenha `index.html` na raiz publicada.

## Funcionalidades incluídas
- Painel inicial com indicadores derivados dos registros.
- Perfil editável.
- Fichas A/B/C editáveis e criação de fichas.
- Registro de sessões, exercícios realizados, duração, RPE e observações.
- Cronômetro de descanso.
- Biblioteca pesquisável com grupos musculares, equipamentos e alternativas.
- Introdução às oito estações HYROX com orientação e alternativas não oficiais.
- WAZO Adaptive Training com recomendações baseadas nos dados disponíveis e aprovação/rejeição manual.
- Registro de peso e medidas com gráfico de evolução.
- Registro de refeições, água, sono, fadiga e desconforto.
- Backup e restauração JSON.
- PWA com cache básico para uso após a primeira visita.
- WAZO Running com cronômetro, GPS do dispositivo, distância, pace médio, velocidade média, parciais, metas, planos iniciais e histórico.
- Conta WAZO Cloud com cadastro/login por e-mail e senha e sincronização privada dos registros via Supabase.

## Limitações importantes desta entrega
- Sem entrar na WAZO Cloud, os dados ficam apenas no `localStorage` do navegador. Ao entrar, o estado do app é sincronizado para uma linha privada por usuário.
- O cadastro pode exigir confirmação de e-mail; a URL do GitHub Pages precisa estar permitida em Authentication → URL Configuration no Supabase.
- GPS depende de HTTPS, permissão de localização e sinal do aparelho; execução contínua com tela bloqueada varia por navegador e sistema.
- Frequência cardíaca, cadência, VO₂ máx., sensores Bluetooth, mapas cartográficos e clima não são simulados: só devem aparecer quando houver integração/sensor real.
- Não há integração de vídeos externos, sensores, wearables ou notificações push.
- O Adaptive Training oferece regras transparentes e conservadoras, não diagnóstico nem prescrição clínica.
- As alternativas HYROX são exercícios de preparação e não equivalem às estações oficiais de competição.
- O conteúdo não substitui orientação individual de profissional de educação física ou saúde.

## Próximas etapas para operação multi-dispositivo
Para o cadastro por e-mail, confirme que `https://vitorvalentim07.github.io/WAZO/` está na lista de URLs de redirecionamento permitidas em Supabase → Authentication → URL Configuration. Faça um cadastro de teste, confirme o e-mail e valide login/sincronização em um segundo dispositivo antes de distribuir o app.

## Publicação no GitHub Pages
1. Extraia o ZIP.
2. Envie os arquivos e pastas para a raiz do repositório do site.
3. Em Settings → Pages, selecione a branch e a pasta raiz.
4. Aguarde o deploy e teste o endereço publicado em celular e desktop.

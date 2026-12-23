# WAZO V2 — Performance System

Aplicação web responsiva e instalável (PWA), com armazenamento local no navegador.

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

## Limitações importantes desta entrega
- Dados ficam no `localStorage` do navegador e não sincronizam entre dispositivos.
- Não há autenticação, backend ou banco remoto configurado.
- Não há integração de vídeos externos, sensores, wearables ou notificações push.
- O Adaptive Training oferece regras transparentes e conservadoras, não diagnóstico nem prescrição clínica.
- As alternativas HYROX são exercícios de preparação e não equivalem às estações oficiais de competição.
- O conteúdo não substitui orientação individual de profissional de educação física ou saúde.

## Próximas etapas para operação multi-dispositivo
Configurar Supabase (Auth + Postgres + Row Level Security), variáveis de ambiente e políticas de privacidade; validar autenticação, sincronização, backups remotos e recuperação de conta antes de abrir o acesso a múltiplos usuários.

## Publicação no GitHub Pages
1. Extraia o ZIP.
2. Envie os arquivos e pastas para a raiz do repositório do site.
3. Em Settings → Pages, selecione a branch e a pasta raiz.
4. Aguarde o deploy e teste o endereço publicado em celular e desktop.

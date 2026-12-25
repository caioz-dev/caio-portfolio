# CAIO_DEV — Portfólio

Portfólio estático com interface monocromática inspirada em Ultrakill.

## 🌐 Site (produção)

[🚀 Acessar o site](https://caiozdev-portfolio.vercel.app)

## Arquivos
- `index.html` — interface, navegação e conteúdo.
- `script.js` — menu, painéis, música e vídeo de fundo.
- `vercel.json` — build e cabeçalhos de segurança.

O `wallpaper.mp4` e o `music.mp3` não ficam no repositório: o build do Vercel baixa esses arquivos durante o deploy.

## Como executar
Para rodar localmente, coloque `wallpaper.mp4` e `music.mp3` na mesma pasta e abra `index.html` em um navegador moderno. Se o navegador bloquear o vídeo ao abrir o arquivo local, execute por um servidor local (por exemplo, Live Server no VS Code).

A música começa quando você clica em qualquer botão do menu (Projetos, Serviços, Sobre ou Contato), no botão de voltar ao menu ou no controle `♫ SOM: OFF`. Navegadores normalmente bloqueiam áudio automático antes de uma interação do visitante.

## Contato
O botão WhatsApp abre uma conversa com o número configurado no link do site.

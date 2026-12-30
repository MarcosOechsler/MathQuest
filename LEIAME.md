# App do MathQuest para o celular (PWA)

O app que o aluno instala no celular tem as mesmas telas do site: ficha, feitiços, Salão, casas, grimórios dominados, Fliperama, avatar, foto e "Sobre mim". Ele fica hospedado no GitHub Pages, como o ChesSheets, e lê e grava na mesma planilha pela API do Apps Script.

O professor entra pela mesma tela e cai no painel dele (`professor.html`). O painel também continua no site do Apps Script. Em **Alunos > Quem está online**, ele vê os alunos com o app aberto e o jogo de cada um.

## Como o aluno entra
O aluno entra com **e-mail + senha**, igual no site. No primeiro acesso ele usa o **código de acesso** que o professor entrega (painel, Alunos > Lista de alunos > Gerar códigos / Imprimir códigos) e cria a própria senha. Detalhes no LEIAME do `mathquest-apps-script`, seção "Acesso dos alunos".

## Instalação
1. Faça as duas implantações do Apps Script (LEIAME do `mathquest-apps-script`, seção 3) e copie o link da implantação **Alunos** (termina em `/exec`).
2. No repositório do GitHub (`MathQuest`), edite o `config.js` e cole esse link no lugar de `COLE_AQUI_A_URL_DA_API`.
3. Em **Settings > Pages**, escolha Branch `main` e a pasta `/ (root)`.
4. Depois de 1 ou 2 minutos, o app estará em `https://marcosoechsler.github.io/MathQuest/`.
5. Na aba **Config** da planilha, cole esse endereço na linha "Endereço do app dos alunos". Assim o botão "Abrir o app" aparece na ficha do site.

## Instalar no celular (para passar aos alunos)
- **Android (Chrome):** abra o endereço, toque no menu ⋮ e depois em **Instalar app** (ou "Adicionar à tela inicial").
- **iPhone (Safari):** abra o endereço, toque em **Compartilhar** e depois em **Adicionar à Tela de Início**.

## Atualizar o app depois
Sempre que as telas mudarem, rode `python3 mathquest-apps-script/ferramentas/montar_app.py`. Depois envie de novo o `index.html`, o `professor.html`, o `corrida-dados.json` e o `costas-dados.json` (desenhos dos jogos) e o `sw.js` (e os ícones, se mudarem) para o GitHub. O `config.js` não é sobrescrito.

A publicação leva cerca de 1 minuto. Se ela ficar parada na fila do GitHub (aba **Actions**, situação "Queued"), um novo envio para a `main` dispara outra.

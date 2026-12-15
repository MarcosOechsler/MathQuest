# App do MathQuest para o celular (PWA)

O app que o aluno instala no celular tem as mesmas telas do site: ficha, feitiços, Salão, casas, grimórios dominados, avatar, foto e "Sobre mim". Ele fica hospedado no GitHub Pages, como o ChesSheets, e lê e grava na mesma planilha pela API do Apps Script.

O painel do professor continua no site do Apps Script.

## Como o aluno entra

1. Uma vez, o aluno abre o **site** do MathQuest com a conta Google da escola. No fim da ficha, no quadro "App do MathQuest no celular", ele cria a **senha do app**.
2. No celular, ele abre o app e entra com o **e-mail da escola** e essa senha. O app lembra o login.
3. Se esquecer a senha, ele cria outra pelo site. No painel, em Menu > Alunos, a coluna "App" mostra quem já criou senha e tem o botão "apagar", que desconecta o app daquele aluno.

A planilha guarda só um hash da senha (coluna "Senha do app"). Ninguém consegue ler a senha, nem o professor. Depois de 8 tentativas erradas, o e-mail fica travado por 15 minutos.

## Instalação

### 1. Atualizar o Apps Script
Cole os arquivos novos de `mathquest-apps-script` no projeto. Depois vá em **Implantar > Gerenciar implantações**, clique no lápis da implantação do site e escolha **Nova versão**.

### 2. Publicar a API do app (segunda implantação)
1. Clique em **Implantar > Nova implantação > App da Web**.
2. Preencha:
   - Descrição: `API do app`
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
3. Clique em Implantar e copie a URL que termina em `/exec`.

Se a opção "Qualquer pessoa" não aparecer, a TI da escola bloqueou esse tipo de acesso. Me avise, porque aí a API precisa rodar a partir do seu Gmail pessoal, e eu preparo esse ajuste.

### 3. Colocar o app no GitHub Pages
1. No GitHub, crie um repositório público chamado `mathquest`.
2. Envie todos os arquivos desta pasta, **menos** `previa.html` e este LEIAME.
3. Edite o `config.js` e cole a URL da API no lugar de `COLE_AQUI_A_URL_DA_API`.
4. Vá em **Settings > Pages** e escolha Branch `main` e a pasta `/ (root)`.
5. Depois de 1 ou 2 minutos, o app estará em `https://SEU-USUARIO.github.io/mathquest/`.

### 4. Avisar a planilha
Na aba **Config**, cole o endereço do app na linha "Endereço do app dos alunos". Assim o botão "Abrir o app" aparece na ficha do site.

## Instalar no celular (para passar aos alunos)
- **Android (Chrome):** abra o endereço, toque no menu ⋮ e depois em **Instalar app** (ou "Adicionar à tela inicial").
- **iPhone (Safari):** abra o endereço, toque em **Compartilhar** e depois em **Adicionar à Tela de Início**.

## Atualizar o app depois
Sempre que as telas mudarem, rode `python3 mathquest-apps-script/ferramentas/montar_app.py`. Depois envie de novo o `index.html` (e os ícones, se mudarem) para o GitHub. O `config.js` não é sobrescrito.

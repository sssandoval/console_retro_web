# RetroConsole Web

Console retrô no navegador (menu estilo R36S) com emuladores em WebAssembly via EmulatorJS:
PSP, PS1, N64, SNES, NES, GBA, Game Boy/Color, Mega Drive, Arcade e PC Engine, mais uma aba de Ports web.

O site não traz nenhum jogo. Você escolhe o arquivo no seu navegador e ele não é enviado a nenhum servidor.

## Rodar local
`Iniciar.bat` (ou `python serve.py`) e abra http://localhost:8080 .
O servidor envia os cabeçalhos COOP/COEP exigidos pelo núcleo de PSP.

## Vercel
Site estático, sem build. O `vercel.json` já define os cabeçalhos COOP/COEP.

## Ports web
Coloque a pasta do jogo em `ports/` e liste em `ports/ports.json`.

Veja `LEIA-ME.txt` para mais detalhes.

## Imagens

- **Fotos dos consoles**: Wikimedia Commons, por Evan-Amos (domínio público ou CC BY-SA 3.0, conforme o arquivo). Carregadas direto do Commons; a lista está em `art.js` (`FOTOS`) com o link de cada arquivo. Se uma foto não carregar, o site usa o ícone desenhado.
- **Capas dos jogos**: baixadas no seu navegador do repositório público [libretro-thumbnails](https://github.com/libretro-thumbnails) (o mesmo do RetroArch). O site não guarda nem distribui capas. A capa só aparece se o nome do arquivo do jogo for parecido com o nome oficial (ex.: `Super Mario World (USA).sfc`); senão fica a capa gerada.
- O servidor usa `Cross-Origin-Embedder-Policy: credentialless` para permitir imagens externas sem perder o isolamento que o PSP precisa.

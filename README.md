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

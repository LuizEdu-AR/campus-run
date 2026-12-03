# Campus Run

Jogo acadêmico de plataforma 2D — UFERSA, Multimídia. React, Phaser, Vite e Firebase.

## Executar

Node.js 20+; `npm install` e `npm run dev`. Sem configuração Firebase, funciona em modo local. `npm run build` gera `dist`.

## Firebase

Crie um projeto, registre um app Web e copie `.env.example` para `.env.local`, preenchendo os quatro campos com a configuração pública do SDK. Habilite Authentication (Email/senha, Google e Anônimo), crie Firestore e publique `firestore.rules` e `firestore.indexes.json` pelo console ou Firebase CLI (`firebase deploy --only firestore --project SEU_ID`). Autorize localhost e o domínio Vercel em Authentication > Settings > Authorized domains. Nunca publique chaves administrativas. O ranking é demonstrativo: pontuação calculada no cliente não é resistente a fraude.

## Vercel

Envie o repositório ao GitHub, importe na Vercel (preset Vite), configure as mesmas variáveis de ambiente e faça deploy. Autorize o domínio no Firebase.

## Controles

A/D ou setas, W/espaço para pular, Esc pausa, R reinicia. Botões de toque disponíveis. Três fases, vidas, tempo, itens e recordes.

## Vídeo sugerido

Mostre login/visitante, menu, controles, coleta, dano, pausa, conclusão da primeira fase, desbloqueio da segunda e ranking. Demonstre configurações de áudio. Grave o jogo real após configurar e testar.

## Limitações da primeira versão

Arte geométrica procedural e áudio sintetizado; configurações de áudio locais; sem edição/exclusão de conta, sem validação de partidas no servidor. Testar instalação e integração Firebase antes da entrega acadêmica.

## Organização v1.1

Consulte [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

- `npm run format`: aplica Prettier.
- `npm run lint`: verifica código.
- `npm run check`: lint e build.

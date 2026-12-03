# Arquitetura

- `pages`: telas independentes.
- `components`: componentes de layout e jogo.
- `hooks`: estado e fluxo da aplicação.
- `routes`: seleção das telas por estado React.
- `services/firebase`: configuração, autenticação, progresso e ranking.
- `game`: configuração Phaser, fases, cena, áudio e fábricas gráficas.
- `utils`: armazenamento e cálculo de progresso.
- `styles`: CSS por responsabilidade.
- `scripts`: verificações de desenvolvimento.

A navegação continua baseada em estado, sem React Router nesta versão.

<div align="center">

# 🎮 Campus Run

**Corra pelo campus, supere os obstáculos e chegue à aula antes do sinal!**

Jogo de plataforma 2D desenvolvido como projeto acadêmico da disciplina de Multimídia — UFERSA.

[![React](https://img.shields.io/badge/React-18-20232A?logo=react&logoColor=61DAFB)](https://react.dev/)
[![Phaser](https://img.shields.io/badge/Phaser-3-7856B8)](https://phaser.io/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-11-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Vercel](https://img.shields.io/badge/Vercel-Deploy-000000?logo=vercel&logoColor=white)](https://vercel.com/)
[![Status](https://img.shields.io/badge/Status-Projeto%20acad%C3%AAmico-388E3C)](#contexto-acadêmico)

**[Jogar Campus Run](https://campus-run-roan.vercel.app/)** · [Instalação](#execução-local) · [Arquitetura](#arquitetura) · [Equipe](#equipe)

</div>

---

## Sobre o projeto

Campus Run é um jogo de plataforma 2D para navegadores, inspirado no cotidiano universitário. O jogador assume o papel de um estudante atrasado para a aula e precisa atravessar diferentes ambientes do campus, coletar materiais acadêmicos e superar obstáculos antes que o tempo termine.

O projeto combina desenvolvimento web, programação de jogos, interação humano-computador, design de interfaces, recursos multimídia e integração com serviços em nuvem.

> **Nota acadêmica:** este jogo foi desenvolvido com finalidade educacional, como atividade universitária da disciplina de Multimídia. A versão disponibilizada é uma implementação funcional de escopo acadêmico, não um produto comercial finalizado. Algumas mecânicas, recursos gráficos e aspectos técnicos são simplificados. O projeto poderá evoluir futuramente com novas fases, personagens, melhorias de acessibilidade, desempenho, segurança e experiência do jogador.

## Contexto acadêmico

| Informação | Descrição |
| --- | --- |
| Instituição | Universidade Federal Rural do Semi-Árido (UFERSA) |
| Unidade | Centro Multidisciplinar de Pau dos Ferros |
| Curso | Engenharia de Software |
| Disciplina | Multimídia |
| Docente | Reudisman Rolim de Sousa |
| Ano | 2026 |

O desenvolvimento foi orientado pelas atividades da disciplina, incluindo ideação, Google Design Sprint, arquitetura da informação, análise de concorrentes, identificação de vieses e elaboração do Game Design Document (GDD). Esses estudos serviram de referência para a concepção do jogo, seus fluxos e suas mecânicas.

## Funcionalidades

- Três fases com progressão de dificuldade e desbloqueio sequencial.
- Seis personagens selecionáveis: Alex, Luna, Davi, Nina, Theo e Bia.
- Sistema de vidas, cronômetro, coleta de itens e pontuação.
- Cenários e obstáculos distintos para cada ambiente.
- Plataformas fixas e móveis, pausa, reinício e telas de resultado.
- Controles por teclado e botões de toque.
- Configuração independente do volume de música e efeitos sonoros.
- Cadastro e login por e-mail e senha, autenticação Google e acesso anônimo.
- Recuperação de senha e envio de e-mail de verificação no cadastro.
- Perfil do jogador, troca de personagem e persistência de progresso.
- Recordes pessoais e ranking global para contas cadastradas.
- Modo local quando o Firebase não está configurado.

## Fases e mecânicas

| Fase | Ambiente | Tempo inicial | Características |
| --- | --- | --- | --- |
| 01 | Entrada do campus | 85 s | Introdução aos controles, plataformas e cones |
| 02 | Biblioteca | 80 s | Pilhas de livros e plataformas móveis |
| 03 | Bloco de salas | 75 s | Mochilas, plataformas e desafios combinados |

O jogador inicia cada fase com três vidas. Livros acrescentam 100 pontos, relógios acrescentam oito segundos e corações recuperam uma vida, até o limite de três. O contato com obstáculos reduz as vidas. A fase termina em derrota quando o tempo ou as vidas acabam, e em vitória quando o jogador alcança a saída. Na vitória, o tempo restante e as vidas preservadas concedem pontos adicionais.

### Controles

| Ação | Teclado |
| --- | --- |
| Mover para a esquerda | `A` ou `←` |
| Mover para a direita | `D` ou `→` |
| Saltar | `W`, `↑` ou `Espaço` |
| Pausar / continuar | `Esc` |
| Reiniciar | `R` |

Os botões de controle também estão disponíveis na interface durante a partida.

## Tecnologias

| Tecnologia | Responsabilidade |
| --- | --- |
| React | Interface, páginas e gerenciamento de estado |
| Phaser | Motor 2D, cenas, física, colisões e animações |
| JavaScript | Lógica da aplicação e do jogo |
| CSS | Estilização e responsividade |
| Vite | Servidor de desenvolvimento e build |
| Firebase Authentication | Identidade e autenticação dos jogadores |
| Cloud Firestore | Perfis, progresso e ranking |
| Web Audio API | Recursos sonoros sintetizados |
| Vercel | Hospedagem da aplicação web |
| ESLint e Prettier | Padronização e manutenção do código |

## Arquitetura

A aplicação separa a interface React da lógica de jogo Phaser e dos serviços de persistência. O frontend é hospedado na Vercel e utiliza o SDK do Firebase para autenticação e acesso ao Firestore, sem um servidor de aplicação próprio.

```mermaid
flowchart TD
    U[Jogador] --> R[Interface React]
    R --> H[Hooks e estado da aplicação]
    R --> P[Motor Phaser]
    P -->|Resultado da partida| H
    H --> S[Serviços Firebase]
    S --> A[Firebase Authentication]
    S --> D[Cloud Firestore]
    H --> L[LocalStorage]
```

### Estrutura de diretórios

```text
campus-run/
├── docs/                      # Documentação técnica e créditos
├── scripts/                   # Scripts auxiliares
├── src/
│   ├── assets/                # Personagens e cenários
│   ├── components/
│   │   ├── game/              # Integração Phaser e controles
│   │   └── layout/            # Componentes de interface
│   ├── game/
│   │   ├── config/            # Configuração do motor
│   │   ├── factories/         # Recursos gráficos e cenários
│   │   ├── scenes/            # Cenas e lógica de partida
│   │   ├── systems/           # Sistemas auxiliares, como áudio
│   │   ├── characters.js      # Catálogo de personagens
│   │   └── levels.js          # Configuração das fases
│   ├── hooks/                 # Estado e fluxos da aplicação
│   ├── pages/                 # Telas do jogo
│   ├── routes/                # Organização da navegação
│   ├── services/firebase/     # Autenticação, progresso e ranking
│   ├── styles/                # Estilos modularizados
│   ├── utils/                 # Funções auxiliares
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── firebase.json
├── firestore.indexes.json
├── firestore.rules
├── package.json
├── vercel.json
└── README.md
```

Consulte também [a documentação de arquitetura](docs/ARCHITECTURE.md) e [os créditos dos recursos gráficos](docs/ASSETS_CREDITS.md).

## Execução local

### Pré-requisitos

- Node.js 20 ou superior (preferencialmente uma versão LTS suportada).
- npm e Git.
- Projeto Firebase próprio, caso deseje testar os recursos online.

```bash
git clone https://github.com/LuizEdu-AR/campus-run.git
cd campus-run
npm install
npm run dev
```

Acesse `http://localhost:5173` (ou a porta indicada no terminal). Sem as variáveis do Firebase, o jogo funciona em modo local, com progresso armazenado no navegador e sem ranking global online.

### Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção em `dist/` |
| `npm run preview` | Visualiza o build localmente |
| `npm run format` | Formata o projeto com Prettier |
| `npm run format:check` | Verifica a formatação |
| `npm run lint` | Analisa o código com ESLint |
| `npm run check` | Executa lint e build |

## Configuração do Firebase

1. Crie um projeto no [Firebase Console](https://console.firebase.google.com/) e registre uma aplicação Web.
2. Em Authentication, habilite E-mail/senha, Google e Anônimo.
3. Crie um banco Cloud Firestore.
4. Copie `.env.example` para `.env.local` ou `.env` e preencha as variáveis com os dados do SDK Web do seu projeto.

```dotenv
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_APP_ID=
```

5. Publique as regras e índices presentes no repositório pelo console ou pela Firebase CLI:

```bash
npx firebase-tools login
npx firebase-tools deploy --only firestore --project SEU_PROJECT_ID
```

6. Em Authentication → Configurações → Domínios autorizados, adicione `localhost` e o domínio de produção.
7. Reinicie o servidor Vite após alterar as variáveis.

Não envie arquivos `.env` ao GitHub nem utilize credenciais administrativas no frontend. As variáveis `VITE_` são públicas no navegador; o controle de acesso depende das regras do Firestore e da autenticação.

### Modelo de dados

| Coleção | Documento | Campos principais |
| --- | --- | --- |
| `users` | UID do jogador | `character`, `unlocked`, `best`, `matches` |
| `leaderboard` | UID do jogador | `name`, `score`, `time` |

Os recordes por fase são atualizados em caso de vitória e melhoria de desempenho. O ranking reúne a soma dos melhores resultados, ordenando por pontuação decrescente e tempo crescente em caso de empate, com até 30 registros. Visitantes autenticados anonimamente podem salvar o próprio progresso, mas não publicar pontuações no ranking.

O índice composto da coleção `leaderboard` deve conter `score` decrescente e `time` crescente. Aguarde sua ativação antes de testar o ranking.

As regras restringem o acesso aos perfis por UID e validam campos do ranking. Entretanto, como os resultados são calculados no cliente, não existe proteção completa contra adulteração de pontuações. O ranking tem finalidade demonstrativa e acadêmica.

## Publicação na Vercel

1. Importe o repositório GitHub na Vercel.
2. Selecione o preset **Vite** e a raiz do projeto.
3. Configure `npm run build` como comando de build e `dist` como diretório de saída.
4. Cadastre as quatro variáveis de ambiente do Firebase.
5. Realize o deploy e autorize o domínio publicado no Firebase Authentication.

A versão publicada pela equipe está disponível em **https://campus-run-roan.vercel.app/**.

## Evolução futura

As possibilidades abaixo representam melhorias planejáveis, não funcionalidades já entregues nem compromissos com datas de lançamento:

- [ ] Expandir o número de fases, obstáculos e desafios.
- [ ] Aprimorar sprites, animações, cenários e efeitos visuais.
- [ ] Expandir a personalização dos personagens.
- [ ] Adicionar conquistas e novos objetivos.
- [ ] Melhorar acessibilidade, controles e experiência em dispositivos móveis.
- [ ] Aprimorar trilha sonora e efeitos sonoros.
- [ ] Implementar validação de partidas no servidor e proteção do ranking.
- [ ] Ampliar testes automatizados, desempenho e tratamento de erros.
- [ ] Evoluir o gerenciamento de contas e dados pessoais.

## Contribuições

Sugestões, relatos de problemas e propostas de melhoria são bem-vindos por meio das Issues e Pull Requests do GitHub. Antes de contribuir, consulte a estrutura do projeto, mantenha o código legível e modularizado e execute as verificações disponíveis. Não inclua credenciais, dependências instaladas ou arquivos de build nos commits.

## Equipe

| Integrante |
| --- |
| [Luiz Eduardo de Almeida Rodrigues](https://github.com/LuizEdu-AR) |
| Everson Alisson Queiroz Silva |
| Paulo Gabriel Vieira de Souza Paiva |

Projeto desenvolvido no curso de Engenharia de Software da UFERSA, sob orientação da disciplina de Multimídia.

## Créditos e referências

- [React](https://react.dev/), [Phaser](https://phaser.io/), [Vite](https://vite.dev/) e [Firebase](https://firebase.google.com/docs/web/setup): documentação técnica.
- [Vercel](https://vercel.com/docs): documentação de hospedagem.
- Materiais didáticos da disciplina de Multimídia e atividades acadêmicas desenvolvidas pela equipe.
- Recursos gráficos e sonoros: consulte [docs/ASSETS_CREDITS.md](docs/ASSETS_CREDITS.md).

O projeto possui finalidade educacional. Não se presume uma licença de código aberto sem uma definição explícita da equipe responsável.

---

<div align="center">

**Campus Run — UFERSA · Engenharia de Software · Multimídia · 2026**

Uma experiência universitária transformada em jogo.

</div>

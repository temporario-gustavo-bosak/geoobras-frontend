# GeoObras

> Plataforma web interativa para visualização, auditoria e análise de obras públicas no estado do Rio de Janeiro.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38BDF8?logo=tailwindcss)
![License](https://img.shields.io/badge/licença-MIT-green)

---

## Sobre o projeto

A **GeoObras** nasceu como projeto de hackathon com o objetivo de tornar dados de obras públicas mais acessíveis, compreensíveis e auditáveis pela população e por agentes de controle.

A aplicação consome dados do [GeoObras Pipeline ETL](https://github.com/GeoObras-Hackathon/GeoObras-Pipeline-ETL) — que integra ObrasGov.br (federal), TCE-RJ (estadual) e convênios municipais — e os exibe em uma interface cartográfica interativa com índices de eficiência calculados por obra.

A versão atual tem foco no município de **Macaé/RJ**, com +20.000 obras processadas.

---

## Deploy

Disponível em **[geoobras.vercel.app](https://geo-obras.vercel.app/)**

---

## Ecossistema

| Repositório | Descrição |
|---|---|
| [GeoObras-React](https://github.com/GeoObras-Hackathon/GeoObras-React) | Este repositório — frontend React |
| [GeoObras-Pipeline-ETL](https://github.com/GeoObras-Hackathon/GeoObras-Pipeline-ETL) | API FastAPI + pipeline de dados |

---

## Funcionalidades

- **Mapa interativo** com clustering automático de 20k+ marcadores (Leaflet + markercluster)
- **Marcadores coloridos** pelo IEC Score — Índice de Eficiência Composta (0–100)
- **Painel de obra** em três estados: lista → resumo → detalhe expandido
- **4 abas de análise** por obra: Geral, Financeiro, Contato e Dashboard
- **Dashboard com gráficos** — execução físico-financeira, timeline de desembolso, distribuição por status e atraso
- **Análise por IA** com toggle de persona (Auditor técnico / Cidadão)
- **Filtros avançados** por status, inconsistências, localização e valor mínimo
- **Favoritos persistidos** em localStorage para acesso rápido
- **Tema claro/escuro** com detecção da preferência do sistema e persistência
- **Mobile first** — layout responsivo com painel adaptado para telas pequenas

---

## Stack

### Core

| Tecnologia | Versão | Uso |
|---|---|---|
| [React](https://react.dev/) | 19 | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | 5.x | Tipagem estática |
| [Vite](https://vitejs.dev/) | 8.x | Build tool e dev server |

### Mapa

| Tecnologia | Versão | Uso |
|---|---|---|
| [Leaflet](https://leafletjs.com/) | 1.9.x | Engine de mapa |
| [react-leaflet](https://react-leaflet.js.org/) | 4.x | Integração declarativa com React |
| [leaflet.markercluster](https://github.com/Leaflet/Leaflet.markercluster) | 1.5.x | Clustering de marcadores |

### UI e Estilização

| Tecnologia | Versão | Uso |
|---|---|---|
| [Tailwind CSS](https://tailwindcss.com/) | 4.x | Estilização utility-first sem `tailwind.config.js` |
| [Framer Motion](https://www.framer.com/motion/) | 12.x | Animações e transições |
| [Recharts](https://recharts.org/) | 2.x | Gráficos do dashboard |
| [Lucide React](https://lucide.dev/) | latest | Ícones |

### Estado e dados

| Tecnologia | Versão | Uso |
|---|---|---|
| [Zustand](https://zustand-demo.pmnd.rs/) | 5.x | Estado global com persistência |

---

## Estrutura de diretórios

```
src/
├── assets/
│   ├── images/                   # Logos (claro e escuro)
│   └── fonts/                    # Jost.ttf (display) · Roboto.ttf (body)
│
├── components/
│   ├── homepage/
│   │   ├── Homepage.tsx          # Orquestrador principal
│   │   ├── Header.tsx            # Cabeçalho fixo com ações
│   │   ├── MapView.tsx           # Leaflet map + clustering comentado
│   │   ├── SidePanel.tsx         # Lista de obras com busca
│   │   ├── ObraListItem.tsx      # Item de lista
│   │   ├── ObraSummaryCard.tsx   # Card resumido pós-seleção
│   │   ├── ObraDetailPanel.tsx   # Painel expandido com abas
│   │   ├── ObraCharts.tsx        # Dashboard de gráficos
│   │   ├── InsightBox.tsx        # Análise por IA (auditor / cidadão)
│   │   ├── FilterPanel.tsx       # Overlay de filtros
│   │   ├── FavoritesPanel.tsx    # Overlay de favoritos
│   │   ├── IecBadge.tsx          # Badge colorido pelo IEC Score
│   │   └── StatusBadge.tsx       # Badge de status da obra
│   ├── loadingpage/
│   │   └── LoadingPage.tsx       # Tela de carregamento inicial
│   └── errorpage/
│       └── ErrorPage.tsx         # Template de erro reutilizável
│
├── store/
│   └── appStore.ts               # Zustand: tema, obras, seleção, favoritos, filtros
│
├── types/
│   └── api.ts                    # Tipos TypeScript dos schemas da API
│
├── utils/
│   ├── api.ts                    # Funções de fetch + mock para desenvolvimento
│   └── formatters.ts             # Helpers: moeda, data, IEC, status
│
├── App.tsx                       # Root: loading → error → homepage
├── index.css                     # Tailwind v4 + @theme + classes @apply
└── main.tsx                      # Entry point
```

---

## Como executar

```bash
# Clone o repositório
git clone https://github.com/GeoObras-Hackathon/GeoObras-React
cd GeoObras-React

# Instale as dependências
npm install

# Inicie em modo de desenvolvimento (com mock data)
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`.

### Outros comandos

```bash
npm run build      # Build de produção
npm run preview    # Preview da build local
npm run lint       # ESLint
```

---

## Arquitetura do mapa

O `MapView.tsx` é documentado com comentários extensos sobre as decisões técnicas. Os pontos principais:

- **`leaflet.markercluster`** é adicionado imperativamemnte via `useMap()` pois não há integração oficial com react-leaflet — o ciclo de vida da layer é controlado com `useEffect` + cleanup
- **`chunkedLoading: true`** renderiza os 20k+ marcadores em batches para não travar a UI
- **`preferCanvas: true`** no `MapContainer` aumenta a performance com muitos marcadores
- **Ícones SVG DivIcon** coloridos pelo IEC Score de cada obra (triângulo de alerta → escudo com checkmark ao selecionar)
- **`flyTo`** animado ao clicar em obra da lista ou no mapa

---

## Fluxo de estados de UI

```
App
 └── LoadingPage        ← API health check em andamento
 └── ErrorPage          ← Falha no health check (sem botão de voltar)
 └── Homepage
      ├── panelMode: null      → SidePanel (lista + busca)
      ├── panelMode: 'summary' → ObraSummaryCard (card compacto)
      └── panelMode: 'detail'  → ObraDetailPanel (abas completas)
```

Animações de entrada e saída são controladas pelo `AnimatePresence` do Framer Motion.

---

## Acessibilidade

- Semântica HTML: `<header>`, `<main>`, `<aside>`, `<nav>`, `<ul role="listbox">`
- `aria-label` em todos os elementos interativos
- `aria-live="polite"` em regiões de conteúdo dinâmico
- `role="progressbar"`, `role="switch"`, `role="meter"` onde aplicável
- `aria-busy` durante estados de loading
- Focus visible com outline na cor primária (`#0066A6`)

---

## Equipe

Projeto desenvolvido por:

- **Felipe Ferrete** — [github.com/FelipeFerrete](https://github.com/FelipeFerrete)
- **Gustavo Bosak** — [github.com/Gustavo-Bosak](https://github.com/Gustavo-Bosak)

---

## Licença

MIT — veja o arquivo [LICENSE](./LICENSE) para detalhes.
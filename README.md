# PouPanda — Protótipo de Alta Fidelidade

Protótipo interativo do app de educação financeira infantil **PouPanda**, desenvolvido para a disciplina de
Interação Humano-Computador I.

## Como rodar

Basta abrir `index.html` em qualquer navegador (duplo clique funciona —
não é necessário servidor local, pois os scripts são carregados como
`<script src="...">` comuns, sem módulos ES). É necessário acesso à internet
para carregar a fonte (Google Fonts) e o Tailwind CSS via CDN.

## Estrutura de pastas

```
poupanda/
├── index.html            # Apenas a marcação (HTML) das 7 telas + moldura do celular
├── css/
│   └── styles.css        # Design tokens, animações e estilos "cartoon" customizados
└── js/
    ├── data.js            # Catálogo de itens da loja + rodadas do minijogo (dados estáticos)
    ├── state.js           # Estado global compartilhado (perfis Sofia/Lucas) + helpers
    ├── audio.js           # Som sintetizado (Web Audio API) e narração por voz
    ├── icons.js            # Ilustrações SVG (mascote, avatares, ícones da loja)
    ├── ui.js               # Toasts, modal genérico, partículas de moedas, navegação,
    │                       # botão "Voltar" reutilizável
    ├── screens/            # Uma função de renderização por tela
    │   ├── welcome.js       # Tela 1 — Boas-vindas / Seleção de Perfil
    │   ├── home.js          # Tela 2 — Home do PouPanda
    │   ├── piggy.js         # Tela 3 — Cofrinho e Metas
    │   ├── missions.js      # Tela 4 — Quadro de Missões
    │   ├── shop.js          # Tela 5 — Loja do Mascote
    │   ├── minigame.js      # Tela 6 — Minijogo Mercadinho
    │   └── parent.js        # Tela 7 — Painel de Controle Parental
    ├── actions.js           # Ações interativas e modais (PIN, depósito, compra, missões)
    └── main.js              # Função render() principal, relógio da status bar e boot do app
```

## Ordem de carregamento dos scripts

A ordem em `index.html` segue a camada de dependência: **dados → estado → utilitários (áudio/ícones/ui) → telas (view) → ações (controller) → boot**. Como os arquivos usam `<script src>` tradicional (sem `import`/`export`), todas as funções e variáveis ficam no escopo global — por isso a ordem dos `<script>` no `index.html` deve ser mantida ao editar o projeto.


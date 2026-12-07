    /* =========================================================================
       5. ILUSTRAÇÕES SVG VETORIAIS CAPRICHADAS 
       ========================================================================= */

    // Panda da Tela 1:
    function svgPandaReading() {
      return `
      <svg viewBox="0 0 220 205" class="w-44 h-40 mx-auto drop-shadow-md select-none" aria-label="Mascote PouPanda lendo um livro">
        <!-- Sombra no chão -->
        <ellipse cx="110" cy="188" rx="60" ry="11" fill="rgba(26,26,26,0.14)" />
        <!-- Rabinho -->
        <circle cx="163" cy="158" r="10" fill="#ffffff" stroke="#1a1a1a" stroke-width="3.5" />
        <!-- Corpo sentado -->
        <ellipse cx="110" cy="144" rx="50" ry="42" fill="#1a1a1a" />
        <ellipse cx="110" cy="146" rx="34" ry="30" fill="#ffffff" />
        <!-- Patinhas de baixo -->
        <ellipse cx="78" cy="175" rx="18" ry="12" transform="rotate(-14 78 175)" fill="#1a1a1a" />
        <ellipse cx="78" cy="175" rx="10" ry="6" transform="rotate(-14 78 175)" fill="#4b5563" />
        <ellipse cx="142" cy="175" rx="18" ry="12" transform="rotate(14 142 175)" fill="#1a1a1a" />
        <ellipse cx="142" cy="175" rx="10" ry="6" transform="rotate(14 142 175)" fill="#4b5563" />
        <!-- Orelhas -->
        <circle cx="67" cy="48" r="19" fill="#1a1a1a" />
        <circle cx="153" cy="48" r="19" fill="#1a1a1a" />
        <!-- Cabeça -->
        <ellipse cx="110" cy="84" rx="56" ry="47" fill="#ffffff" stroke="#1a1a1a" stroke-width="4" />
        <!-- Manchas dos olhos -->
        <ellipse cx="87" cy="85" rx="16" ry="19" transform="rotate(-12 87 85)" fill="#1a1a1a" />
        <ellipse cx="133" cy="85" rx="16" ry="19" transform="rotate(12 133 85)" fill="#1a1a1a" />
        <!-- Olhos brilhantes -->
        <circle cx="88" cy="83" r="6" fill="#ffffff" />
        <circle cx="89" cy="83" r="3" fill="#1a1a1a" />
        <circle cx="91" cy="81" r="1.5" fill="#ffffff" />
        <circle cx="132" cy="83" r="6" fill="#ffffff" />
        <circle cx="131" cy="83" r="3" fill="#1a1a1a" />
        <circle cx="133" cy="81" r="1.5" fill="#ffffff" />
        <!-- Óculos Vermelhos (igual à Tela 1 do Canva) -->
        <g stroke="#dc2626" stroke-width="5.5" fill="rgba(255,255,255,0.18)">
          <rect x="61" y="65" width="44" height="33" rx="12" />
          <rect x="115" y="65" width="44" height="33" rx="12" />
        </g>
        <path d="M105 80 Q110 76 115 80" stroke="#dc2626" stroke-width="5" fill="none" />
        <path d="M55 75 L61 78 M159 78 L165 75" stroke="#dc2626" stroke-width="5" stroke-linecap="round" />
        <!-- Nariz e sorrisinho -->
        <ellipse cx="110" cy="99" rx="7.5" ry="5" fill="#1a1a1a" />
        <path d="M101 107 Q110 116 119 107" stroke="#1a1a1a" stroke-width="3" fill="#f43f5e" stroke-linecap="round" />
        <!-- Bochechas rosadas -->
        <ellipse cx="70" cy="102" rx="7" ry="4" fill="#fda4af" opacity="0.7" />
        <ellipse cx="150" cy="102" rx="7" ry="4" fill="#fda4af" opacity="0.7" />
        <!-- Livro Verde Aberto -->
        <g transform="translate(0, 3)">
          <!-- Capa esquerda -->
          <path d="M58 118 L108 134 L104 180 L65 162 Z" fill="#65a30d" stroke="#1a1a1a" stroke-width="3.5" stroke-linejoin="round" />
          <!-- Capa direita -->
          <path d="M162 118 L112 134 L116 180 L155 162 Z" fill="#84cc16" stroke="#1a1a1a" stroke-width="3.5" stroke-linejoin="round" />
          <!-- Páginas -->
          <path d="M64 114 L108 128 L108 134 L60 119 Z" fill="#fefce8" stroke="#1a1a1a" stroke-width="2" />
          <path d="M156 114 L112 128 L112 134 L160 119 Z" fill="#fefce8" stroke="#1a1a1a" stroke-width="2" />
          <!-- Lombada -->
          <line x1="110" y1="132" x2="110" y2="180" stroke="#1a1a1a" stroke-width="3.5" />
        </g>
        <!-- Patinhas segurando o livro -->
        <ellipse cx="62" cy="144" rx="12" ry="15" transform="rotate(-15 62 144)" fill="#1a1a1a" />
        <ellipse cx="158" cy="144" rx="12" ry="15" transform="rotate(15 158 144)" fill="#1a1a1a" />
      </svg>`;
    }

    // Panda Feliz da Home e do Cofrinho
    function svgPandaHappy(equipped = {}, sizeClass = 'w-48 h-44') {
      const hasCap = equipped.head === 'cap';
      const hasGlasses = equipped.eyes === 'glasses';
      const topItem = equipped.top;       // striped | tank | blouse
      const bottomItem = equipped.bottom; // short | jeans | skirt
      const hasSocks = equipped.feet === 'socks';

      return `
      <svg viewBox="0 0 260 220" class="${sizeClass} mx-auto drop-shadow-md select-none" aria-label="Mascote PouPanda feliz com saco de moedas">
        <!-- Cédulas e moedas flutuando ao redor (igual à Tela 2 e 3 do Canva) -->
        <g opacity="0.95">
          <!-- Nota verde esquerda cima -->
          <g transform="translate(36, 78) rotate(24)">
            <rect x="0" y="0" width="34" height="18" rx="4" fill="#22c55e" stroke="#15803d" stroke-width="2.5" />
            <circle cx="17" cy="9" r="5" fill="#86efac" />
          </g>
          <!-- Nota verde direita cima -->
          <g transform="translate(192, 92) rotate(-26)">
            <rect x="0" y="0" width="34" height="18" rx="4" fill="#22c55e" stroke="#15803d" stroke-width="2.5" />
            <circle cx="17" cy="9" r="5" fill="#86efac" />
          </g>
          <!-- Nota verde esquerda baixo -->
          <g transform="translate(46, 174) rotate(-32)">
            <rect x="0" y="0" width="32" height="17" rx="4" fill="#22c55e" stroke="#15803d" stroke-width="2.5" />
            <circle cx="16" cy="8.5" r="4.5" fill="#86efac" />
          </g>
          <!-- Nota verde direita baixo -->
          <g transform="translate(182, 162) rotate(28)">
            <rect x="0" y="0" width="32" height="17" rx="4" fill="#22c55e" stroke="#15803d" stroke-width="2.5" />
            <circle cx="16" cy="8.5" r="4.5" fill="#86efac" />
          </g>
          <!-- Moedas laranja/douradas -->
          <ellipse cx="48" cy="134" rx="11" ry="7" transform="rotate(14 48 134)" fill="#f59e0b" stroke="#b45309" stroke-width="2" />
          <ellipse cx="212" cy="134" rx="11" ry="7" transform="rotate(-14 212 134)" fill="#f59e0b" stroke="#b45309" stroke-width="2" />
        </g>

        <!-- Sombra no chão -->
        <ellipse cx="130" cy="204" rx="68" ry="10" fill="rgba(26,26,26,0.16)" />

        <!-- Corpo do Panda -->
        <ellipse cx="130" cy="158" rx="48" ry="38" fill="#ffffff" stroke="#1a1a1a" stroke-width="4" />

        <!-- Roupinhas de Cima (Top) equipadas na Loja -->
        ${topItem === 'striped' ? `
          <clipPath id="clipTorso"><ellipse cx="130" cy="156" rx="46" ry="34" /></clipPath>
          <g clip-path="url(#clipTorso)">
            <rect x="82" y="122" width="96" height="46" fill="#ffffff" />
            <rect x="82" y="128" width="96" height="6" fill="#1d4ed8" />
            <rect x="82" y="140" width="96" height="6" fill="#1d4ed8" />
            <rect x="82" y="152" width="96" height="6" fill="#1d4ed8" />
          </g>
        ` : ''}
        ${topItem === 'tank' ? `
          <path d="M94 128 L166 128 L172 168 L88 168 Z" fill="#7dd3fc" stroke="#0284c7" stroke-width="2.5" />
        ` : ''}
        ${topItem === 'blouse' ? `
          <path d="M90 128 L170 128 L176 168 L84 168 Z" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2.5" />
          <path d="M116 128 L130 142 L144 128" fill="#fef3c7" stroke="#6d28d9" stroke-width="2" />
        ` : ''}

        <!-- Roupinhas de Baixo (Bottom) equipadas na Loja -->
        ${bottomItem === 'short' ? `
          <path d="M90 162 L170 162 L174 190 L138 190 L130 176 L122 190 L86 190 Z" fill="#334155" stroke="#1a1a1a" stroke-width="2.5" />
          <line x1="93" y1="165" x2="90" y2="188" stroke="#ffffff" stroke-width="2.5" />
          <line x1="167" y1="165" x2="170" y2="188" stroke="#ffffff" stroke-width="2.5" />
        ` : ''}
        ${bottomItem === 'jeans' ? `
          <path d="M90 162 L170 162 L172 194 L138 194 L130 178 L122 194 L88 194 Z" fill="#4f83b8" stroke="#1e3a5f" stroke-width="2.5" />
        ` : ''}
        ${bottomItem === 'skirt' ? `
          <path d="M92 160 L168 160 L182 192 L78 192 Z" fill="#818cf8" stroke="#312e81" stroke-width="2.5" />
          <text x="130" y="183" text-anchor="middle" font-size="14" fill="#fde047">★ ★ ★</text>
        ` : ''}

        <!-- Braços fofinhos -->
        <ellipse cx="82" cy="148" rx="18" ry="12" transform="rotate(28 82 148)" fill="#1a1a1a" />
        <ellipse cx="178" cy="148" rx="18" ry="12" transform="rotate(-28 178 148)" fill="#1a1a1a" />

        <!-- Patinhas de baixo (ou Meias Rosas se equipadas!) -->
        <g>
          <ellipse cx="86" cy="190" rx="17" ry="15" transform="rotate(-15 86 190)" fill="${hasSocks ? '#f472b6' : '#1a1a1a'}" stroke="#1a1a1a" stroke-width="3" />
          ${hasSocks
            ? `<path d="M74 185 L97 181" stroke="#fbcfe8" stroke-width="3" />`
            : `<ellipse cx="86" cy="191" rx="9" ry="8" fill="#ffffff" /><circle cx="86" cy="193" r="3.5" fill="#1a1a1a" /><circle cx="81" cy="187" r="2" fill="#1a1a1a" /><circle cx="86" cy="185" r="2" fill="#1a1a1a" /><circle cx="91" cy="187" r="2" fill="#1a1a1a" />`
          }
          <ellipse cx="174" cy="190" rx="17" ry="15" transform="rotate(15 174 190)" fill="${hasSocks ? '#f472b6' : '#1a1a1a'}" stroke="#1a1a1a" stroke-width="3" />
          ${hasSocks
            ? `<path d="M163 181 L186 185" stroke="#fbcfe8" stroke-width="3" />`
            : `<ellipse cx="174" cy="191" rx="9" ry="8" fill="#ffffff" /><circle cx="174" cy="193" r="3.5" fill="#1a1a1a" /><circle cx="169" cy="187" r="2" fill="#1a1a1a" /><circle cx="174" cy="185" r="2" fill="#1a1a1a" /><circle cx="179" cy="187" r="2" fill="#1a1a1a" />`
          }
        </g>

        <!-- Saco de Moedas (central, igual ao Canva) -->
        <g transform="translate(0, 2)">
          <!-- Dinheiro saindo do saco -->
          <rect x="112" y="138" width="16" height="14" rx="2" transform="rotate(-12 112 138)" fill="#22c55e" stroke="#15803d" stroke-width="2" />
          <rect x="134" y="136" width="16" height="14" rx="2" transform="rotate(12 134 136)" fill="#22c55e" stroke="#15803d" stroke-width="2" />
          <circle cx="122" cy="148" r="6" fill="#fbbf24" stroke="#b45309" stroke-width="1.8" />
          <circle cx="137" cy="148" r="6" fill="#fbbf24" stroke="#b45309" stroke-width="1.8" />
          <!-- Corpo do saco -->
          <path d="M107 152 Q130 144 153 152 C168 164 168 198 130 198 C92 198 92 164 107 152 Z" fill="#fed7aa" stroke="#7c2d12" stroke-width="3.2" />
          <path d="M108 156 Q130 163 152 156" stroke="#c2410c" stroke-width="3" fill="none" />
          <text x="130" y="187" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="27" font-weight="700" fill="#431407">$</text>
        </g>

        <!-- Orelhas com interior rosado -->
        <circle cx="84" cy="58" r="20" fill="#1a1a1a" />
        <circle cx="84" cy="58" r="10" fill="#f9a8d4" />
        <circle cx="176" cy="58" r="20" fill="#1a1a1a" />
        <circle cx="176" cy="58" r="10" fill="#f9a8d4" />

        <!-- Cabeça com topetinho -->
        <path d="M120 44 Q129 28 138 43 Q145 36 146 46 C172 52 184 74 184 96 C184 126 160 142 130 142 C100 142 76 126 76 96 C76 70 94 48 120 44 Z" fill="#ffffff" stroke="#1a1a1a" stroke-width="4" stroke-linejoin="round" />

        <!-- Manchas e olhinhos felizes sorrindo (^^) -->
        <ellipse cx="105" cy="96" rx="17" ry="15" transform="rotate(-14 105 96)" fill="#1a1a1a" />
        <ellipse cx="155" cy="96" rx="17" ry="15" transform="rotate(14 155 96)" fill="#1a1a1a" />
        <path d="M97 96 Q105 86 113 96" stroke="#ffffff" stroke-width="3.5" fill="none" stroke-linecap="round" />
        <path d="M147 96 Q155 86 163 96" stroke="#ffffff" stroke-width="3.5" fill="none" stroke-linecap="round" />

        <!-- Bochechas, nariz e boca sorridente -->
        <ellipse cx="94" cy="112" rx="7" ry="4" fill="#f472b6" opacity="0.75" />
        <ellipse cx="166" cy="112" rx="7" ry="4" fill="#f472b6" opacity="0.75" />
        <ellipse cx="130" cy="107" rx="8" ry="5.5" fill="#1a1a1a" />
        <path d="M119 116 Q130 136 141 116 Z" fill="#1a1a1a" />
        <ellipse cx="130" cy="127" rx="6" ry="3.5" fill="#ef4444" />

        <!-- Óculos Estilosos equipados na Loja -->
        ${hasGlasses ? `
          <g>
            <rect x="86" y="81" width="38" height="26" rx="10" fill="rgba(120,53,15,0.72)" stroke="#b45309" stroke-width="4" />
            <rect x="136" y="81" width="38" height="26" rx="10" fill="rgba(120,53,15,0.72)" stroke="#b45309" stroke-width="4" />
            <line x1="124" y1="92" x2="136" y2="92" stroke="#b45309" stroke-width="4" />
            <line x1="93" y1="87" x2="103" y2="87" stroke="#fde68a" stroke-width="2.5" stroke-linecap="round" />
            <line x1="143" y1="87" x2="153" y2="87" stroke="#fde68a" stroke-width="2.5" stroke-linecap="round" />
          </g>
        ` : ''}

        <!-- Boné Vermelho equipado na Loja -->
        ${hasCap ? `
          <g transform="translate(0, -4)">
            <path d="M88 60 C92 28 168 28 172 60 Z" fill="#ef4444" stroke="#1a1a1a" stroke-width="3.2" />
            <path d="M84 59 Q130 48 188 62 Q164 72 86 64 Z" fill="#f59e0b" stroke="#1a1a1a" stroke-width="3" />
            <circle cx="130" cy="34" r="5" fill="#f59e0b" stroke="#1a1a1a" stroke-width="2" />
          </g>
        ` : ''}

        <!-- Balãozinho de coração igual ao Canva -->
        <g transform="translate(56, 40)">
          <path d="M4 18 C4 6 28 6 28 18 C28 27 19 30 13 30 L5 35 L7 28 C5 25 4 22 4 18 Z" fill="#ffffff" stroke="#1a1a1a" stroke-width="2.5" />
          <path d="M16 24 C16 24 10 19.5 10 16 C10 13.8 11.8 12.5 13.5 12.5 C14.7 12.5 15.5 13.2 16 14 C16.5 13.2 17.3 12.5 18.5 12.5 C20.2 12.5 22 13.8 22 16 C22 19.5 16 24 16 24 Z" fill="#ef4444" />
        </g>
      </svg>`;
    }

    // Ícone de moeda dourada vetorial (usado em várias telas)
    function svgCoin(size = 'w-7 h-7') {
      return `
      <svg viewBox="0 0 48 48" class="${size} shrink-0 drop-shadow-sm" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="#f59e0b" stroke="#b45309" stroke-width="2.5" />
        <circle cx="24" cy="24" r="16" fill="#fde047" stroke="#eab308" stroke-width="2" />
        <text x="24" y="31" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="22" font-weight="700" fill="#b45309">$</text>
      </svg>`;
    }

    // Avatar circular de paisagem/perfil (fiel ao avatar do topo das Telas 2, 3 e 4)
    function svgChildAvatar(profileId) {
      const accent = profileId === 'sofia' ? '#ec4899' : '#0284c7';
      return `
      <svg viewBox="0 0 64 64" class="w-12 h-12 rounded-full border-[2.5px] border-[#1a1a1a] bg-sky-100 shrink-0 shadow-sm">
        <rect width="64" height="64" fill="#e0f2fe" />
        <ellipse cx="32" cy="14" rx="12" ry="6" fill="#ffffff" />
        <path d="M0 48 Q22 38 42 46 Q56 51 64 45 L64 64 L0 64 Z" fill="#84be3c" />
        <!-- Rostinho simpático do avatar -->
        <circle cx="32" cy="34" r="14" fill="#ffffff" stroke="#1a1a1a" stroke-width="2.2" />
        <circle cx="22" cy="24" r="5" fill="#1a1a1a" />
        <circle cx="42" cy="24" r="5" fill="#1a1a1a" />
        <circle cx="27" cy="34" r="3" fill="#1a1a1a" />
        <circle cx="37" cy="34" r="3" fill="#1a1a1a" />
        <path d="M29 40 Q32 43 35 40" stroke="#1a1a1a" stroke-width="2" fill="none" stroke-linecap="round" />
        <circle cx="48" cy="50" r="8" fill="${accent}" stroke="#ffffff" stroke-width="2" />
      </svg>`;
    }

    // SVGs dos 9 itens da Loja 
    function svgShopItem(id) {
      const items = {
        short: `<svg viewBox="0 0 80 80" class="w-14 h-14">
          <path d="M18 18 L62 18 L66 60 L44 60 L40 42 L36 60 L14 60 Z" fill="#334155" stroke="#1e293b" stroke-width="3" stroke-linejoin="round" />
          <line x1="20" y1="22" x2="17" y2="57" stroke="#ffffff" stroke-width="3" />
          <line x1="60" y1="22" x2="63" y2="57" stroke="#ffffff" stroke-width="3" />
          <path d="M36 18 L36 28 M44 18 L44 28" stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round" />
        </svg>`,
        striped: `<svg viewBox="0 0 80 80" class="w-14 h-14">
          <path d="M24 18 L56 18 L70 30 L62 42 L56 37 L56 64 L24 64 L24 37 L18 42 L10 30 Z" fill="#ffffff" stroke="#1e3a8a" stroke-width="2.8" stroke-linejoin="round" />
          <line x1="24" y1="28" x2="56" y2="28" stroke="#1d4ed8" stroke-width="3.5" />
          <line x1="24" y1="38" x2="56" y2="38" stroke="#1d4ed8" stroke-width="3.5" />
          <line x1="24" y1="48" x2="56" y2="48" stroke="#1d4ed8" stroke-width="3.5" />
          <line x1="24" y1="57" x2="56" y2="57" stroke="#1d4ed8" stroke-width="3.5" />
        </svg>`,
        tank: `<svg viewBox="0 0 80 80" class="w-14 h-14">
          <path d="M26 14 L32 14 L34 26 Q40 31 46 26 L48 14 L54 14 L58 64 L22 64 Z" fill="#93c5fd" stroke="#0369a1" stroke-width="2.8" stroke-linejoin="round" />
        </svg>`,
        cap: `<svg viewBox="0 0 80 80" class="w-14 h-14">
          <path d="M18 48 C18 22 60 22 62 48 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2.8" />
          <path d="M12 48 Q40 42 70 50 Q52 60 12 52 Z" fill="#f59e0b" stroke="#92400e" stroke-width="2.5" />
          <circle cx="40" cy="25" r="3.5" fill="#f59e0b" />
        </svg>`,
        jeans: `<svg viewBox="0 0 80 80" class="w-14 h-14">
          <path d="M22 14 L58 14 L60 66 L44 66 L40 38 L36 66 L20 66 Z" fill="#60a5fa" stroke="#1e40af" stroke-width="2.8" stroke-linejoin="round" />
          <line x1="23" y1="22" x2="57" y2="22" stroke="#1e40af" stroke-width="2" />
          <line x1="40" y1="22" x2="40" y2="34" stroke="#1e40af" stroke-width="2" />
        </svg>`,
        socks: `<svg viewBox="0 0 80 80" class="w-14 h-14">
          <path d="M18 16 L34 16 L34 46 L42 54 C46 58 42 66 34 64 L18 52 Z" fill="#f472b6" stroke="#9d174d" stroke-width="2.6" stroke-linejoin="round" />
          <path d="M44 16 L60 16 L60 46 L68 54 C72 58 68 66 60 64 L44 52 Z" fill="#f9a8d4" stroke="#9d174d" stroke-width="2.6" stroke-linejoin="round" />
          <line x1="18" y1="23" x2="34" y2="23" stroke="#fce7f3" stroke-width="3" />
          <line x1="44" y1="23" x2="60" y2="23" stroke="#fce7f3" stroke-width="3" />
        </svg>`,
        blouse: `<svg viewBox="0 0 80 80" class="w-14 h-14">
          <path d="M24 18 L56 18 L68 32 L60 42 L55 38 L58 64 L22 64 L25 38 L20 42 L12 32 Z" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2.6" stroke-linejoin="round" />
          <path d="M30 18 L40 30 L50 18" fill="#fef3c7" stroke="#6d28d9" stroke-width="2.2" />
          <circle cx="40" cy="32" r="3" fill="#f59e0b" />
        </svg>`,
        glasses: `<svg viewBox="0 0 80 80" class="w-14 h-14">
          <rect x="10" y="28" width="26" height="22" rx="8" fill="#78350f" stroke="#d97706" stroke-width="3.5" />
          <rect x="44" y="28" width="26" height="22" rx="8" fill="#78350f" stroke="#d97706" stroke-width="3.5" />
          <line x1="36" y1="37" x2="44" y2="37" stroke="#d97706" stroke-width="3.5" />
          <line x1="15" y1="34" x2="24" y2="34" stroke="#fde68a" stroke-width="2.5" stroke-linecap="round" />
          <line x1="49" y1="34" x2="58" y2="34" stroke="#fde68a" stroke-width="2.5" stroke-linecap="round" />
        </svg>`,
        skirt: `<svg viewBox="0 0 80 80" class="w-14 h-14">
          <path d="M24 20 L56 20 L68 62 L12 62 Z" fill="#818cf8" stroke="#312e81" stroke-width="2.8" stroke-linejoin="round" />
          <line x1="32" y1="22" x2="26" y2="60" stroke="#c7d2fe" stroke-width="2.2" />
          <line x1="48" y1="22" x2="54" y2="60" stroke="#c7d2fe" stroke-width="2.2" />
          <text x="40" y="50" text-anchor="middle" font-size="16" fill="#fde047">★</text>
        </svg>`
      };
      return items[id] || '';
    }


    // ---------- TELA 2: HOME DO POUPANDA (PERFIL CRIANÇA) ----------
    function renderHomeScreen() {
      const child = getActiveChild();
      const readyMissions = child.missions.filter(m => m.status === 'ready').length;
      const pandaSpeech = state.pandaMessage || `Oi ${child.name}! Você tem ${formatBRL(child.balance)} livres na mesada!`;
      const pandaAnimClass = state.celebrateTick > 0 ? 'animate-panda-celebrate' : 'animate-panda-float';

      return `
      <div class="flex-1 flex flex-col justify-between overflow-hidden">
        <!-- Parte superior no céu azul -->
        <div class="px-4 pt-1.5 flex flex-col gap-3">
          <!-- Header: Avatar + Nome/Nível + Áudio + Sair -->
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              ${svgChildAvatar(child.id)}
              <div>
                <div class="text-[17px] font-extrabold text-slate-950 leading-tight">
                  Olá, <span class="underline decoration-2">${child.name}</span>
                </div>
                <div class="text-sm font-extrabold text-slate-800 leading-tight">
                  Lv. ${child.level} <span class="text-[11px] text-slate-600 font-bold">• ${child.age} anos</span>
                </div>
              </div>
            </div>

            <div class="flex items-center gap-2">
              <button
                onclick="speakText('Olá ${child.name}! Sua mesada livre é de ${formatBRL(child.balance)}. Você já guardou ${formatBRL(child.piggyBank)} no cofrinho para sua meta ${child.goal.title}. Escolha Missões, Loja, Cofrinho ou Jogar!')"
                class="w-10 h-10 rounded-full bg-white cartoon-btn flex items-center justify-center text-lg"
                title="Ouvir em áudio (RU02)"
                aria-label="Ouvir tela inicial"
              >🔊</button>
              <button
                onclick="navigate('welcome')"
                class="h-10 px-3 rounded-full bg-white/90 cartoon-btn text-xs font-extrabold text-slate-900 flex items-center gap-1"
                title="Trocar perfil"
              >
                <span>⇄</span><span>Perfis</span>
              </button>
            </div>
          </div>

          <!-- Barras ENERGIA e RENDIMENTO (idênticas à Tela 2 do Canva) -->
          <div class="grid grid-cols-2 gap-3.5 px-0.5">
            <div>
              <div class="text-center font-display font-bold text-sm tracking-wide text-slate-950 mb-1">
                ENERGIA
              </div>
              <div class="stat-track">
                <div class="stat-fill" style="width:${Math.min(100, child.energy)}%"></div>
                <span class="absolute left-2 top-1/2 -translate-y-1/2 text-sm drop-shadow">⚡</span>
                <span class="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-black text-white drop-shadow">${child.energy}%</span>
              </div>
            </div>
            <div>
              <div class="text-center font-display font-bold text-sm tracking-wide text-slate-950 mb-1">
                RENDIMENTO
              </div>
              <div class="stat-track">
                <div class="stat-fill" style="width:${Math.min(100, child.yieldStat)}%"></div>
                <span class="absolute left-1.5 top-1/2 -translate-y-1/2 text-sm drop-shadow">😄</span>
                <span class="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-black text-white drop-shadow">${child.yieldStat}%</span>
              </div>
            </div>
          </div>

          <!-- Indicador Central MESADA (cápsula amarela + moedas) -->
          <div class="flex flex-col items-center">
            <div class="font-display font-bold text-base tracking-wide text-slate-950 mb-1">
              MESADA
            </div>
            <button
              onclick="navigate('piggy')"
              class="relative inline-flex items-center bg-[#fbd043] border-[2.5px] border-[#1a1a1a] rounded-full pl-9 pr-5 py-1.5 shadow-[0_3px_0_#1a1a1a] hover:brightness-105 active:translate-y-0.5 transition cursor-pointer"
              title="Toque para abrir o Painel da Mesada"
            >
              <span class="absolute -left-2.5 -top-1 text-2xl drop-shadow">🪙</span>
              <span class="font-display text-xl font-bold italic text-slate-950 tracking-wide">
                ${formatBRL(child.balance)}
              </span>
            </button>
          </div>
        </div>

        <!-- Balão de fala + Mascote sobre a colina verde curva -->
        <div class="relative flex-1 flex flex-col justify-end mt-1">
          <!-- Balão de fala amigável do PouPanda -->
          <div class="mx-auto mb-1 max-w-[86%] bg-white/95 border-2 border-[#1a1a1a] rounded-2xl px-3.5 py-2 text-center shadow-sm animate-pop z-20">
            <p class="text-xs font-extrabold text-slate-900 leading-snug">
              ${pandaSpeech}
            </p>
          </div>

          <!-- Mascote posicionado sobre a curva da colina -->
          <div class="relative z-10 -mb-14 flex justify-center">
            <div class="${pandaAnimClass} cursor-pointer" onclick="petPanda()" title="Toque no PouPanda!">
              ${svgPandaHappy(child.equippedItems, 'w-48 h-44')}
            </div>
          </div>

          <!-- Colina verde inferior com 4 botões circulares azuis (Menu Raso RU03) -->
          <div class="home-hill pt-16 pb-5 px-3.5 z-0">
            <div class="grid grid-cols-4 gap-2">
              <!-- MISSÕES -->
              <button onclick="navigate('missions')" class="flex flex-col items-center group cursor-pointer">
                <div class="relative w-[72px] h-[72px] rounded-full bg-[#007cc3] cartoon-btn flex items-center justify-center">
                  <span class="text-3xl drop-shadow">🏆</span>
                  ${readyMissions > 0 ? `<span class="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-rose-500 text-white text-xs font-black border-2 border-[#1a1a1a] flex items-center justify-center animate-bounce">${readyMissions}</span>` : ''}
                </div>
                <span class="font-display font-bold text-[12px] tracking-wide mt-1.5 text-stroke">MISSÕES</span>
              </button>

              <!-- LOJA -->
              <button onclick="navigate('shop')" class="flex flex-col items-center group cursor-pointer">
                <div class="w-[72px] h-[72px] rounded-full bg-[#007cc3] cartoon-btn flex items-center justify-center">
                  <span class="text-3xl drop-shadow">🛍️</span>
                </div>
                <span class="font-display font-bold text-[12px] tracking-wide mt-1.5 text-stroke">LOJA</span>
              </button>

              <!-- COFRINHO -->
              <button onclick="navigate('piggy')" class="flex flex-col items-center group cursor-pointer">
                <div class="w-[72px] h-[72px] rounded-full bg-[#007cc3] cartoon-btn flex items-center justify-center">
                  <span class="text-3xl drop-shadow">🐷</span>
                </div>
                <span class="font-display font-bold text-[12px] tracking-wide mt-1.5 text-stroke">COFRINHO</span>
              </button>

              <!-- JOGAR (Minijogo Mercadinho RF04) -->
              <button onclick="navigate('minigame')" class="flex flex-col items-center group cursor-pointer">
                <div class="w-[72px] h-[72px] rounded-full bg-[#007cc3] cartoon-btn flex items-center justify-center">
                  <span class="text-3xl drop-shadow">🎮</span>
                </div>
                <span class="font-display font-bold text-[12px] tracking-wide mt-1.5 text-stroke">JOGAR</span>
              </button>
            </div>
          </div>
        </div>
      </div>`;
    }


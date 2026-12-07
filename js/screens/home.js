// ---------- TELA 2: HOME DO POUPANDA (PERFIL CRIANÇA) ----------
    function renderHomeScreen() {
      const child = getActiveChild();
      const readyMissions = child.missions.filter(m => m.status === 'ready').length;
      const piggyPct = Math.min(100, Math.round((child.piggyBank / Math.max(1, child.goal.target)) * 100));
      const pandaSpeech = state.pandaMessage || `Oi ${child.name}! Você tem ${formatBRL(child.balance)} livres na mesada!`;
      const pandaAnimClass = state.celebrateTick > 0 ? 'animate-panda-celebrate' : 'animate-panda-float';

      return `
      <div class="flex-1 flex flex-col justify-between overflow-hidden">
        <!-- Parte superior no céu azul -->
        <div class="px-4 pt-1.5 flex flex-col gap-2.5">
          <!-- Header padronizado (H05): Avatar à esquerda | Perfis + Áudio fixo à direita -->
          <div class="v2-header">
            <div class="flex items-center gap-2 min-w-0">
              ${svgChildAvatar(child.id)}
              <div class="min-w-0">
                <div class="text-[16px] font-extrabold text-slate-950 leading-tight truncate">
                  Olá, <span class="underline decoration-2">${child.name}</span>
                </div>
                <div class="text-xs font-extrabold text-slate-800 leading-tight">
                  Lv. ${child.level} <span class="text-[11px] text-slate-600 font-bold">• ${child.age} anos</span>
                </div>
              </div>
            </div>

            <div class="flex items-center gap-2.5 shrink-0">
              <button
                onclick="navigate('welcome')"
                class="min-h-[42px] px-3 rounded-full bg-white/95 cartoon-btn text-xs font-extrabold text-slate-900 flex items-center gap-1"
                title="Trocar perfil"
              >
                <span>⇄</span><span>Perfis</span>
              </button>
              <button
                onclick="speakText('Olá ${child.name}! Sua mesada livre é de ${formatBRL(child.balance)}. O progresso do seu cofrinho está em ${piggyPct} por cento para a meta ${child.goal.title}. Escolha Missões, Loja, Cofrinho ou Jogar!')"
                class="v2-audio-btn"
                title="Ouvir em áudio (RU02)"
                aria-label="Ouvir tela inicial"
              >
                <span class="text-base">🔊</span><span>Ouvir</span>
              </button>
            </div>
          </div>

          <!-- Barras lúdicas com balão explicativo ao tocar (H01 / Prob. 2) -->
          <div class="grid grid-cols-2 gap-3 px-0.5">
            <button
              onclick="openStatInfoModal('energy')"
              class="text-left group cursor-pointer focus:outline-none"
              title="Toque para saber o que é o Ânimo do Panda"
            >
              <div class="flex items-center justify-center gap-1 font-display font-bold text-[11px] tracking-wide text-slate-950 mb-1">
                <span>ÂNIMO DO PANDA</span>
                <span class="w-4 h-4 rounded-full bg-white/90 border border-slate-900 text-[10px] font-black flex items-center justify-center text-[#007cc3]">?</span>
              </div>
              <div class="stat-track group-active:scale-[0.98] transition">
                <div class="stat-fill" style="width:${Math.min(100, child.energy)}%"></div>
                <span class="absolute left-2 top-1/2 -translate-y-1/2 text-sm drop-shadow">⚡</span>
                <span class="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-black text-white drop-shadow">${child.energy}%</span>
              </div>
            </button>

            <button
              onclick="openStatInfoModal('piggy')"
              class="text-left group cursor-pointer focus:outline-none"
              title="Toque para saber o que é o Progresso do Cofrinho"
            >
              <div class="flex items-center justify-center gap-1 font-display font-bold text-[11px] tracking-wide text-slate-950 mb-1">
                <span>PROGR. COFRINHO</span>
                <span class="w-4 h-4 rounded-full bg-white/90 border border-slate-900 text-[10px] font-black flex items-center justify-center text-[#007cc3]">?</span>
              </div>
              <div class="stat-track group-active:scale-[0.98] transition">
                <div class="stat-fill" style="width:${piggyPct}%"></div>
                <span class="absolute left-1.5 top-1/2 -translate-y-1/2 text-sm drop-shadow">🐷</span>
                <span class="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-black text-white drop-shadow">${piggyPct}%</span>
              </div>
            </button>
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
          <div class="mx-auto mb-1 max-w-[86%] bg-white/95 border-2 border-[#1a1a1a] rounded-2xl px-3.5 py-2 text-center shadow-sm animate-pop z-20">
            <p class="text-xs font-extrabold text-slate-900 leading-snug">
              ${pandaSpeech}
            </p>
          </div>

          <div class="relative z-10 -mb-14 flex justify-center">
            <div class="${pandaAnimClass} cursor-pointer" onclick="petPanda()" title="Toque no PouPanda!">
              ${svgPandaHappy(child.equippedItems, 'w-48 h-44')}
            </div>
          </div>

          <!-- Colina verde inferior com 4 botões circulares azuis (Menu Raso RU03) -->
          <div class="home-hill pt-16 pb-5 px-3.5 z-0">
            <div class="grid grid-cols-4 gap-2">
              <button onclick="navigate('missions')" class="flex flex-col items-center group cursor-pointer">
                <div class="relative w-[72px] h-[72px] rounded-full bg-[#007cc3] cartoon-btn flex items-center justify-center">
                  <span class="text-3xl drop-shadow">🏆</span>
                  ${readyMissions > 0 ? `<span class="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-rose-500 text-white text-xs font-black border-2 border-[#1a1a1a] flex items-center justify-center animate-bounce">${readyMissions}</span>` : ''}
                </div>
                <span class="font-display font-bold text-[12px] tracking-wide mt-1.5 text-stroke">MISSÕES</span>
              </button>

              <button onclick="navigate('shop')" class="flex flex-col items-center group cursor-pointer">
                <div class="w-[72px] h-[72px] rounded-full bg-[#007cc3] cartoon-btn flex items-center justify-center">
                  <span class="text-3xl drop-shadow">🛍️</span>
                </div>
                <span class="font-display font-bold text-[12px] tracking-wide mt-1.5 text-stroke">LOJA</span>
              </button>

              <button onclick="navigate('piggy')" class="flex flex-col items-center group cursor-pointer">
                <div class="w-[72px] h-[72px] rounded-full bg-[#007cc3] cartoon-btn flex items-center justify-center">
                  <span class="text-3xl drop-shadow">🐷</span>
                </div>
                <span class="font-display font-bold text-[12px] tracking-wide mt-1.5 text-stroke">COFRINHO</span>
              </button>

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
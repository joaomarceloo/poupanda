    // ---------- TELA 4: PAINEL DE MISSÕES (RF03) ----------
    function renderMissionsScreen() {
      const child = getActiveChild();

      const missionCards = child.missions.map(m => {
        let statusPill = '';
        let actionAttr = '';
        let leftBg = 'bg-[#84be3c]';
        let rightBg = 'bg-[#4c7c15]';

        if (m.status === 'ready') {
          statusPill = `<span class="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#fbd043] text-slate-950 text-[10px] font-black border border-[#1a1a1a] animate-pulse">✨ Pronta para resgatar!</span>`;
          actionAttr = `onclick="interactMission('${m.id}')"`;
        } else if (m.status === 'pending') {
          statusPill = `<span class="inline-block mt-1 px-2 py-0.5 rounded-full bg-white/85 text-slate-900 text-[10px] font-extrabold">Toque ao concluir ✓</span>`;
          actionAttr = `onclick="interactMission('${m.id}')"`;
        } else if (m.status === 'waiting') {
          leftBg = 'bg-amber-300';
          rightBg = 'bg-amber-600';
          statusPill = `<span class="inline-block mt-1 px-2 py-0.5 rounded-full bg-white text-amber-900 text-[10px] font-extrabold">⏳ Aguardando pais</span>`;
          actionAttr = `onclick="showToast('Seus pais podem aprovar esta missão na Área dos Pais (PIN 1234)!', 'info')"`;
        } else {
          leftBg = 'bg-slate-200';
          rightBg = 'bg-emerald-700';
          statusPill = `<span class="inline-block mt-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-extrabold">✓ Concluída e paga!</span>`;
          actionAttr = '';
        }

        return `
        <button
          ${actionAttr}
          class="w-full rounded-[22px] overflow-hidden flex items-stretch text-left border-2 border-[#1a1a1a] shadow-[0_3px_0_#1a1a1a] transition active:translate-y-0.5 ${m.status === 'done' ? 'opacity-80 cursor-default' : 'cursor-pointer hover:brightness-105'} ${leftBg}"
        >
          <div class="flex-1 p-3 flex flex-col justify-center">
            <div class="flex items-center gap-2">
              <span class="text-xl">${m.icon || '⭐'}</span>
              <span class="font-extrabold text-[13px] text-slate-950 leading-tight uppercase">${m.title}</span>
            </div>
            <div>${statusPill}</div>
          </div>
          <div class="${rightBg} w-[112px] p-2.5 rounded-l-[20px] flex flex-col items-center justify-center text-center text-white shrink-0">
            ${svgCoin('w-8 h-8 mb-0.5')}
            <span class="text-[10px] font-bold opacity-95 leading-none">Recompensa:</span>
            <span class="font-display text-sm font-bold text-[#fde047] mt-0.5">${formatBRL(m.reward)}</span>
          </div>
        </button>`;
      }).join('');

      return `
      <div class="flex-1 flex flex-col px-4 pt-1.5 pb-4 overflow-hidden">
        <!-- Cabeçalho -->
        <div class="flex items-center justify-between mb-3 shrink-0">
          ${renderBackButton()}
          <div class="flex items-center gap-2">
            ${svgChildAvatar(child.id)}
            <div class="text-left leading-tight">
              <div class="text-sm font-extrabold text-slate-950">Olá, <span class="underline">${child.name}</span></div>
              <div class="text-xs font-bold text-slate-700">Mesada: ${formatBRL(child.balance)}</div>
            </div>
          </div>
          <button
            onclick="speakText('Painel de Missões! Cumpra suas tarefas do dia a dia e toque na missão para ganhar moedas de recompensa!')"
            class="w-10 h-10 rounded-full bg-white cartoon-btn flex items-center justify-center text-lg"
            aria-label="Ouvir painel de missões"
          >🔊</button>
        </div>

        <!-- Card branco central com cápsula elevada "PAINEL DE MISSÕES" (fiel à Tela 4) -->
        <div class="relative flex-1 flex flex-col mt-4 overflow-hidden">
          <div class="mx-auto -mb-5 z-10 bg-white px-6 py-2.5 rounded-2xl shadow-md border-2 border-slate-200">
            <h2 class="font-display text-[22px] font-bold italic text-[#4c7c15] tracking-wide">
              PAINEL DE MISSÕES
            </h2>
          </div>

          <div class="flex-1 bg-white rounded-[28px] pt-8 pb-4 px-3.5 shadow-lg border-2 border-white flex flex-col gap-3 app-scroll">
            ${missionCards}
            <p class="text-[11px] text-center text-slate-500 font-bold pt-1">
              💡 Dica: novas missões criadas na Área dos Pais aparecem aqui na hora!
            </p>
          </div>
        </div>
      </div>`;
    }


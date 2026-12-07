// ---------- TELA 4: PAINEL DE MISSÕES (RF03) ----------
    function renderMissionsScreen() {
      const child = getActiveChild();

      const missionCards = child.missions.map(m => {
        let statusPill = '';
        let actionAttr = '';
        let leftBg = 'bg-[#84be3c]';
        let rightBg = 'bg-[#4c7c15]';
        let statusSpeech = '';

        if (m.status === 'ready') {
          statusPill = `<span class="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#fbd043] text-slate-950 text-[10px] font-black border border-[#1a1a1a] animate-pulse">✨ Pronta para resgatar!</span>`;
          actionAttr = `onclick="interactMission('${m.id}')"`;
          statusSpeech = 'Esta missão está pronta para resgatar!';
        } else if (m.status === 'pending') {
          statusPill = `<span class="inline-block mt-1 px-2 py-0.5 rounded-full bg-white/85 text-slate-900 text-[10px] font-extrabold">Toque ao concluir ✓</span>`;
          actionAttr = `onclick="interactMission('${m.id}')"`;
          statusSpeech = 'Toque no cartão quando terminar esta tarefa.';
        } else if (m.status === 'waiting') {
          leftBg = 'bg-amber-300';
          rightBg = 'bg-amber-600';
          statusPill = `<span class="inline-block mt-1 px-2 py-0.5 rounded-full bg-white text-amber-900 text-[10px] font-extrabold">⏳ Aguardando pais</span>`;
          actionAttr = `onclick="showToast('Seus pais podem aprovar esta missão na Área dos Pais (PIN ${state.parentPin || '1234'})!', 'info')"`;
          statusSpeech = 'Aguardando os pais aprovarem.';
        } else {
          leftBg = 'bg-slate-200';
          rightBg = 'bg-emerald-700';
          statusPill = `<span class="inline-block mt-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-extrabold">✓ Concluída e paga!</span>`;
          actionAttr = '';
          statusSpeech = 'Missão já concluída e paga.';
        }

        const safeMissionSpeech = `Missão: ${m.title}. Recompensa de ${formatBRL(m.reward)}. ${statusSpeech}`.replace(/'/g, "\\'");

        return `
        <div
          role="button"
          tabindex="0"
          ${actionAttr}
          class="w-full rounded-[22px] overflow-hidden flex items-stretch text-left border-2 border-[#1a1a1a] shadow-[0_3px_0_#1a1a1a] transition active:translate-y-0.5 ${m.status === 'done' ? 'opacity-80 cursor-default' : 'cursor-pointer hover:brightness-105'} ${leftBg}"
        >
          <div class="flex-1 p-3 flex flex-col justify-center min-w-0">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <span class="text-xl shrink-0">${m.icon || '⭐'}</span>
                <span class="font-extrabold text-[13px] text-slate-950 leading-tight uppercase">${m.title}</span>
              </div>
              <!-- Botão de áudio individual no card de missão (RU02 / Prob. 1) -->
              <button
                type="button"
                onclick="event.stopPropagation(); speakText('${safeMissionSpeech}')"
                class="w-8 h-8 rounded-full bg-[#fbd043] border-2 border-[#1a1a1a] flex items-center justify-center text-sm shrink-0 cursor-pointer shadow-sm hover:scale-105 transition"
                title="Ouvir esta missão"
                aria-label="Ouvir missão ${m.title}"
              >🔊</button>
            </div>
            <div>${statusPill}</div>
          </div>
          <div class="${rightBg} w-[104px] p-2 rounded-l-[20px] flex flex-col items-center justify-center text-center text-white shrink-0">
            ${svgCoin('w-8 h-8 mb-0.5')}
            <span class="text-[10px] font-bold opacity-95 leading-none">Recompensa:</span>
            <span class="font-display text-sm font-bold text-[#fde047] mt-0.5">${formatBRL(m.reward)}</span>
          </div>
        </div>`;
      }).join('');

      return `
      <div class="flex-1 flex flex-col px-4 pt-1.5 pb-4 overflow-hidden">
        <!-- Cabeçalho padronizado (H05) -->
        <div class="v2-header mb-3 shrink-0">
          ${renderBackButton()}
          <div class="flex items-center gap-1.5 min-w-0">
            ${svgChildAvatar(child.id)}
            <div class="text-left leading-tight min-w-0">
              <div class="text-xs font-extrabold text-slate-950 truncate">Olá, <span class="underline">${child.name}</span></div>
              <div class="text-[11px] font-bold text-slate-700 truncate">Mesada: ${formatBRL(child.balance)}</div>
            </div>
          </div>
          <button
            onclick="speakText('Painel de Missões! Cumpra suas tarefas do dia a dia e toque na missão para ganhar moedas. Você também pode tocar no botão amarelo em cada cartão para ouvir a tarefa!')"
            class="v2-audio-btn"
            aria-label="Ouvir painel de missões"
          >
            <span class="text-base">🔊</span><span>Ouvir</span>
          </button>
        </div>

        <!-- Card branco central com cápsula elevada "PAINEL DE MISSÕES" -->
        <div class="relative flex-1 flex flex-col mt-4 overflow-hidden">
          <div class="mx-auto -mb-5 z-10 bg-white px-6 py-2.5 rounded-2xl shadow-md border-2 border-slate-200">
            <h2 class="font-display text-[22px] font-bold italic text-[#4c7c15] tracking-wide">
              PAINEL DE MISSÕES
            </h2>
          </div>

          <div class="flex-1 bg-white rounded-[28px] pt-8 pb-4 px-3.5 shadow-lg border-2 border-white flex flex-col gap-3 app-scroll">
            ${missionCards}
            <p class="text-[11px] text-center text-slate-500 font-bold pt-1">
              💡 Dica: toque no ícone 🔊 de qualquer missão para ouvir em voz alta!
            </p>
          </div>
        </div>
      </div>`;
    }
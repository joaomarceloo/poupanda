    // ---------- TELA 6: MINIJOGO EDUCATIVO — MERCADINHO DO POUPANDA (RF04) ----------
    function renderMinigameScreen() {
      const mg = state.minigame;

      // Tela final do minijogo
      if (mg.finished) {
        const reward = mg.score * 2;
        return `
        <div class="flex-1 flex flex-col items-center justify-between px-5 pt-4 pb-6 app-scroll">
          <div class="w-full flex justify-start">
            ${renderBackButton('Voltar à Home')}
          </div>

          <div class="bg-white rounded-3xl p-5 cartoon-box text-center w-full my-auto">
            <div class="text-4xl mb-2">${mg.score >= 2 ? '🏆🎉' : '🌟🐼'}</div>
            <h2 class="font-display text-2xl font-bold text-[#4c7c15]">
              Fim do Mercadinho!
            </h2>
            <p class="text-sm font-extrabold text-slate-700 mt-1">
              Você acertou <span class="text-[#007cc3]">${mg.score} de ${MINIGAME_ROUNDS.length}</span> decisões financeiras!
            </p>
            <div class="my-4 bg-[#fbd043] border-2 border-[#1a1a1a] rounded-2xl p-3 flex items-center justify-center gap-2">
              ${svgCoin('w-9 h-9')}
              <div class="text-left">
                <div class="text-[11px] font-black uppercase text-slate-800">Recompensa creditada</div>
                <div class="font-display text-xl font-bold text-slate-950">+ ${formatBRL(reward)} na Mesada!</div>
              </div>
            </div>
            <p class="text-xs font-bold text-slate-600 mb-4">
              Dica do PouPanda: pensar antes de gastar e fugir de apostas deixa seu cofrinho sempre forte!
            </p>
            <div class="grid grid-cols-2 gap-2.5">
              <button onclick="navigate('minigame')" class="cartoon-btn bg-[#84be3c] text-white font-display font-bold text-sm py-2.5 rounded-2xl text-stroke">
                JOGAR DE NOVO
              </button>
              <button onclick="navigate('piggy')" class="cartoon-btn bg-[#007cc3] text-white font-display font-bold text-sm py-2.5 rounded-2xl">
                IR AO COFRINHO
              </button>
            </div>
          </div>
        </div>`;
      }

      const round = MINIGAME_ROUNDS[mg.roundIndex];
      const progressPct = Math.round(((mg.roundIndex + (mg.answered ? 1 : 0)) / MINIGAME_ROUNDS.length) * 100);

      const optionsHtml = round.options.map((opt, idx) => {
        let style = 'bg-white hover:bg-sky-50 text-slate-900 border-[#1a1a1a]';
        if (mg.answered) {
          if (opt.correct) {
            style = 'bg-emerald-100 border-emerald-700 text-emerald-950';
          } else if (mg.selectedIdx === idx) {
            style = 'bg-rose-100 border-rose-600 text-rose-950';
          } else {
            style = 'bg-slate-100 border-slate-300 text-slate-500 opacity-75';
          }
        }
        return `
        <button
          onclick="answerMinigame(${idx})"
          ${mg.answered ? 'disabled' : ''}
          class="w-full text-left p-3 rounded-2xl border-2 font-extrabold text-xs leading-snug transition flex items-start gap-2.5 ${style} ${mg.answered ? '' : 'shadow-[0_3px_0_#1a1a1a] active:translate-y-0.5 cursor-pointer'}"
        >
          <span class="w-6 h-6 rounded-full bg-[#007cc3] text-white flex items-center justify-center text-xs font-black shrink-0">${String.fromCharCode(65 + idx)}</span>
          <span>${opt.label}</span>
        </button>`;
      }).join('');

      const selectedOpt = mg.answered ? round.options[mg.selectedIdx] : null;

      return `
      <div class="flex-1 flex flex-col px-4 pt-1.5 pb-4 app-scroll">
        <!-- Cabeçalho com Sair do Jogo (Desativação CTTE [>) -->
        <div class="flex items-center justify-between mb-2">
          ${renderBackButton('Sair do Jogo')}
          <span class="font-display text-sm font-bold text-[#4c7c15] bg-white/85 px-3 py-1 rounded-full border border-[#4c7c15]/30">
            🛒 Mercadinho
          </span>
          <button
            onclick="speakText('${round.title}. ${round.question}')"
            class="w-9 h-9 rounded-full bg-white cartoon-btn flex items-center justify-center text-base"
            aria-label="Ouvir desafio do minijogo"
          >🔊</button>
        </div>

        <!-- Barra de progresso das rodadas -->
        <div class="mb-3">
          <div class="flex justify-between text-[11px] font-extrabold text-slate-800 mb-1">
            <span>${round.badge}</span>
            <span>Acertos: ${mg.score}/${MINIGAME_ROUNDS.length}</span>
          </div>
          <div class="h-3.5 bg-white/80 rounded-full border-2 border-[#1a1a1a] overflow-hidden">
            <div class="h-full bg-[#84be3c] transition-all duration-500" style="width:${progressPct}%"></div>
          </div>
        </div>

        <!-- Card do Desafio -->
        <div class="bg-white rounded-3xl p-4 cartoon-box mb-3">
          <div class="text-center text-3xl mb-1.5">${round.sceneEmoji}</div>
          <h3 class="font-display text-lg font-bold text-center text-[#004b87] leading-tight">
            ${round.title}
          </h3>
          <p class="text-xs font-bold text-slate-700 text-center mt-1.5 leading-relaxed">
            ${round.question}
          </p>
        </div>

        <!-- Opções -->
        <div class="space-y-2.5">
          ${optionsHtml}
        </div>

        <!-- Feedback Imediato da Rodada -->
        ${mg.answered ? `
          <div class="animate-pop mt-3 p-3 rounded-2xl border-2 ${selectedOpt.correct ? 'bg-emerald-50 border-emerald-600 text-emerald-950' : 'bg-amber-50 border-amber-600 text-amber-950'}">
            <div class="text-xs font-black mb-0.5">${selectedOpt.correct ? '🎉 Muito bem! +R$ 2,00 garantidos!' : '💡 Vamos aprender juntos!'}</div>
            <p class="text-xs font-bold leading-snug">${selectedOpt.feedback}</p>
            <button
              onclick="nextMinigameRound()"
              class="mt-2.5 w-full cartoon-btn bg-[#84be3c] rounded-xl py-2 font-display font-bold text-sm text-stroke"
            >
              ${mg.roundIndex + 1 < MINIGAME_ROUNDS.length ? 'PRÓXIMA RODADA →' : 'VER RECOMPENSA FINAL 🏆'}
            </button>
          </div>
        ` : ''}
      </div>`;
    }


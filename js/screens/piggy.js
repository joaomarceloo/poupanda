    // ---------- TELA 3: PAINEL DA MESADA / COFRINHO (RF01 & RF02) ----------
    function renderPiggyScreen() {
      const child = getActiveChild();
      const goal = child.goal;
      const pct = Math.min(100, Math.round((child.piggyBank / goal.target) * 100));
      const remaining = Math.max(0, goal.target - child.piggyBank);

      return `
      <div class="flex-1 flex flex-col px-4 pt-1.5 pb-5 app-scroll">
        <!-- Cabeçalho com Voltar + Avatar + Áudio -->
        <div class="flex items-center justify-between mb-3">
          ${renderBackButton()}
          <div class="flex items-center gap-2">
            ${svgChildAvatar(child.id)}
            <div class="text-left leading-tight">
              <div class="text-sm font-extrabold text-slate-950">Olá, <span class="underline">${child.name}</span></div>
              <div class="text-xs font-bold text-slate-700">Lv. ${child.level}</div>
            </div>
          </div>
          <button
            onclick="speakText('Painel da Mesada! Sua meta é ${goal.title}. Você já economizou ${formatBRL(child.piggyBank)} de ${formatBRL(goal.target)}. ${remaining > 0 ? 'Faltam ' + formatBRL(remaining) + ' para conquistar sua meta!' : 'Parabéns! Você atingiu sua meta!'}')"
            class="w-10 h-10 rounded-full bg-white cartoon-btn flex items-center justify-center text-lg"
            aria-label="Ouvir painel da mesada"
          >🔊</button>
        </div>

        <!-- Título verde sublinhado (igual Tela 3 do Canva) -->
        <div class="text-center mt-1">
          <h2 class="font-display text-[26px] font-bold tracking-wide title-green-underline">
            PAINEL DA MESADA
          </h2>
        </div>

        <!-- Badge da Meta Ativa + Saldo Livre -->
        <div class="mt-3 flex flex-col items-center gap-1.5">
          <div class="bg-white/90 border-2 border-[#1a1a1a] rounded-2xl px-3.5 py-1.5 flex items-center gap-2 shadow-sm">
            <span class="text-lg">${goal.icon}</span>
            <span class="text-xs font-extrabold text-slate-900">
              Meta: ${goal.title}
              <span class="text-emerald-700">• Aprovada pela Mamãe ✓</span>
            </span>
          </div>
          <div class="text-xs font-extrabold text-slate-800 bg-[#fbd043]/90 border-2 border-[#1a1a1a] px-3 py-0.5 rounded-full">
            Mesada livre para depositar: ${formatBRL(child.balance)}
          </div>
        </div>

        <!-- Mascote PouPanda Feliz -->
        <div class="my-2 ${state.celebrateTick > 0 ? 'animate-panda-celebrate' : 'animate-panda-float'}">
          ${svgPandaHappy(child.equippedItems, 'w-44 h-40')}
        </div>

        <!-- Barra de Progresso Amarela e Azul com Moeda Dourada (fiel à Tela 3) -->
        <div class="mt-2 px-1">
          <div class="relative h-10 rounded-full bg-[#007cc3] border-[3px] border-[#18b3cf] shadow-inner overflow-visible flex items-center">
            <div
              class="h-full rounded-l-full ${pct >= 98 ? 'rounded-r-full' : ''} bg-gradient-to-r from-[#fbbf24] to-[#fde047] transition-all duration-500"
              style="width: ${Math.max(10, pct)}%"
            ></div>
            <!-- Moeda marcadora na ponta da barra -->
            <div
              class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-500 z-10"
              style="left: ${Math.min(94, Math.max(10, pct))}%"
            >
              ${svgCoin('w-11 h-11')}
            </div>
          </div>

          <!-- Rótulos ECONOMIZEI / META -->
          <div class="flex items-start justify-between mt-3 px-0.5">
            <div>
              <div class="text-xs font-black text-slate-900 uppercase">ECONOMIZEI:</div>
              <div class="font-display text-lg font-bold text-[#4c7c15]">${formatBRL(child.piggyBank)}</div>
            </div>
            <div class="text-center">
              <span class="inline-block bg-white/90 border border-slate-900/20 rounded-full px-2.5 py-0.5 text-[11px] font-black text-[#004b87]">
                ${pct}% da meta
              </span>
            </div>
            <div class="text-right">
              <div class="text-xs font-black text-slate-900 uppercase">META:</div>
              <div class="font-display text-lg font-bold text-[#004b87]">${formatBRL(goal.target)}</div>
            </div>
          </div>

          ${remaining === 0 ? `
            <div class="mt-2 bg-emerald-100 border-2 border-emerald-600 text-emerald-900 rounded-2xl p-2.5 text-center text-xs font-extrabold">
              🎉 Parabéns! Você completou sua meta "${goal.title}"! Mostre para os seus pais!
            </div>
          ` : `
            <p class="text-center text-xs font-bold text-slate-700 mt-1">
              Faltam apenas <strong>${formatBRL(remaining)}</strong> para alcançar seu objetivo!
            </p>
          `}
        </div>

        <!-- Dois botões verdes em pílula (fiel à Tela 3, com texto corrigido para TRANSAÇÕES) -->
        <div class="grid grid-cols-2 gap-3 mt-4">
          <button
            onclick="openDepositModal()"
            class="cartoon-btn bg-[#84be3c] rounded-full py-3 px-2.5 text-center leading-tight"
          >
            <span class="font-display font-bold text-[14px] text-stroke block">DEPOSITAR</span>
            <span class="font-display font-bold text-[14px] text-stroke block">NO COFRINHO</span>
          </button>

          <button
            onclick="openTransactionsModal()"
            class="cartoon-btn bg-[#84be3c] rounded-full py-3 px-2.5 text-center leading-tight"
          >
            <span class="font-display font-bold text-[14px] text-stroke block">VER MINHAS</span>
            <span class="font-display font-bold text-[14px] text-stroke block">TRANSAÇÕES</span>
          </button>
        </div>

        <!-- Botão Propor Nova Meta (RF02 -> vai para aprovação no Painel Parental) -->
        <div class="mt-3">
          ${child.pendingGoal ? `
            <div class="bg-amber-100 border-2 border-[#1a1a1a] rounded-2xl p-2.5 text-center text-xs font-extrabold text-amber-950">
              ⏳ Nova meta enviada para aprovação dos pais: ${child.pendingGoal.icon} ${child.pendingGoal.title} (${formatBRL(child.pendingGoal.target)})
            </div>
          ` : `
            <button
              onclick="openProposeGoalModal()"
              class="w-full cartoon-btn bg-[#fbd043] rounded-2xl py-2.5 px-4 font-display font-bold text-sm text-slate-950 flex items-center justify-center gap-2"
            >
              <span>🎯</span>
              <span>PROPOR NOVA META PARA OS PAIS</span>
            </button>
          `}
        </div>
      </div>`;
    }


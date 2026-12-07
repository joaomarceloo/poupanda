// ---------- TELA 7: ÁREA DOS PAIS / PAINEL PARENTAL (RF05 – Persona Mariana) ----------
    function renderParentScreen() {
      const child = getActiveChild();
      const waitingMissions = child.missions.filter(m => m.status === 'waiting');
      const doneCount = child.missions.filter(m => m.status === 'done').length;
      const goalPct = Math.min(100, Math.round((child.piggyBank / Math.max(1, child.goal.target)) * 100));

      let tabBody = '';

      if (state.parentTab === 'missions') {
        const waitingHtml = waitingMissions.length > 0
          ? waitingMissions.map(m => `
            <div class="bg-amber-50 border border-amber-300 rounded-2xl p-3 flex items-center justify-between gap-2">
              <div>
                <div class="text-xs font-extrabold text-slate-900">${m.icon} ${m.title}</div>
                <div class="text-[11px] font-bold text-amber-800">Recompensa: ${formatBRL(m.reward)} • Aguardando validação</div>
              </div>
              <div class="flex gap-1.5 shrink-0">
                <button onclick="parentApproveMission('${m.id}', true)" class="px-2.5 py-1.5 rounded-xl bg-emerald-600 text-white text-[11px] font-extrabold cursor-pointer">✓ Aprovar</button>
                <button onclick="parentApproveMission('${m.id}', false)" class="px-2.5 py-1.5 rounded-xl bg-rose-100 text-rose-700 text-[11px] font-extrabold cursor-pointer">✕</button>
              </div>
            </div>`).join('')
          : `<div class="text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-2xl p-3 text-center font-semibold">
               Nenhuma missão pendente de aprovação no momento.
             </div>`;

        const allMissionsHtml = child.missions.map(m => {
          const labels = {
            ready: 'Pronta p/ resgate',
            pending: 'Em andamento',
            waiting: 'Aguardando aprovação',
            done: 'Concluída ✓'
          };
          return `
          <div class="flex items-center justify-between py-2 border-b border-slate-100 last:border-0 text-xs">
            <span class="font-bold text-slate-800">${m.icon} ${m.title}</span>
            <span class="font-extrabold text-emerald-700">${formatBRL(m.reward)} <span class="text-[10px] text-slate-400 font-semibold">(${labels[m.status]})</span></span>
          </div>`;
        }).join('');

        tabBody = `
        <div class="space-y-3">
          <div>
            <h3 class="text-xs font-extrabold uppercase text-slate-500 mb-1.5">Aprovações Pendentes (${waitingMissions.length})</h3>
            <div class="space-y-2">${waitingHtml}</div>
          </div>

          <div class="bg-slate-50 border border-slate-200 rounded-2xl p-3">
            <h3 class="text-xs font-extrabold text-slate-800 mb-2">➕ Cadastrar Nova Missão</h3>
            <div class="space-y-2">
              <input id="newMissionTitle" type="text" placeholder="Ex: Regar as plantas" class="w-full px-3 py-2 text-xs font-bold rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-sky-500" />
              <div class="flex gap-2">
                <input id="newMissionReward" type="number" min="1" max="100" value="5" class="w-24 px-3 py-2 text-xs font-bold rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-sky-500" placeholder="R$" />
                <button onclick="parentCreateMission()" class="flex-1 bg-[#4c7c15] hover:bg-[#3f6811] text-white text-xs font-extrabold rounded-xl py-2 cursor-pointer transition">
                  Adicionar Missão
                </button>
              </div>
            </div>
          </div>

          <div class="bg-white border border-slate-200 rounded-2xl p-3">
            <h3 class="text-xs font-extrabold text-slate-700 mb-1">Missões Ativas de ${child.name}</h3>
            ${allMissionsHtml}
          </div>
        </div>`;
      } else if (state.parentTab === 'allowance') {
        tabBody = `
        <div class="space-y-3">
          <!-- Liberar Mesada Virtual Extra -->
          <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5">
            <h3 class="text-xs font-extrabold text-emerald-950 mb-1">💵 Liberar Mesada Virtual</h3>
            <p class="text-[11px] text-emerald-800 mb-2.5">Credita moedas imediatamente na conta de ${child.name}.</p>
            <div class="grid grid-cols-2 gap-2 mb-2">
              <button onclick="parentAddAllowance(10)" class="py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer">+ R$ 10,00</button>
              <button onclick="parentAddAllowance(20)" class="py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer">+ R$ 20,00</button>
            </div>
            <div class="flex gap-2">
              <input id="customAllowanceInput" type="number" min="1" max="500" placeholder="Outro valor (R$)" class="flex-1 px-3 py-2 text-xs font-bold rounded-xl border border-emerald-300 bg-white" />
              <button onclick="parentAddCustomAllowance()" class="px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-extrabold cursor-pointer">Enviar</button>
            </div>
          </div>

          <!-- Meta Atual e Aprovação de Nova Meta -->
          <div class="bg-white border border-slate-200 rounded-2xl p-3.5">
            <h3 class="text-xs font-extrabold text-slate-800 mb-1.5">🎯 Meta Atual de Economia</h3>
            <div class="flex items-center justify-between text-xs font-bold bg-slate-50 p-2.5 rounded-xl">
              <span>${child.goal.icon} ${child.goal.title}</span>
              <span class="text-[#004b87]">${formatBRL(child.piggyBank)} / ${formatBRL(child.goal.target)} (${goalPct}%)</span>
            </div>

            ${child.pendingGoal ? `
              <div class="mt-3 bg-amber-50 border border-amber-300 rounded-xl p-3">
                <div class="text-xs font-extrabold text-amber-950">🔔 Nova meta sugerida por ${child.name}:</div>
                <div class="text-sm font-black text-slate-900 mt-1">${child.pendingGoal.icon} ${child.pendingGoal.title} — ${formatBRL(child.pendingGoal.target)}</div>
                <div class="grid grid-cols-2 gap-2 mt-2.5">
                  <button onclick="parentResolveGoal(true)" class="py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold cursor-pointer">✓ Aprovar Meta</button>
                  <button onclick="parentResolveGoal(false)" class="py-1.5 rounded-xl bg-rose-100 text-rose-700 text-xs font-extrabold cursor-pointer">✕ Recusar</button>
                </div>
              </div>
            ` : `
              <p class="text-[11px] text-slate-500 mt-2">
                Nenhuma nova meta aguardando aprovação. A criança pode propor metas no Cofrinho.
              </p>
            `}
          </div>

          <!-- Melhoria 3 (H02): Configuração de Dica e Recuperação do PIN -->
          <div class="bg-white border border-slate-200 rounded-2xl p-3.5">
            <h3 class="text-xs font-extrabold text-slate-800 mb-1">🔐 Segurança e Dica do PIN</h3>
            <p class="text-[11px] text-slate-500 mb-2">Exibida ao tocar em "Esqueci o PIN" na tela de entrada.</p>
            <div class="space-y-2">
              <input
                id="parentPinHintInput"
                type="text"
                value="${(state.parentPinHint || 'Sequência simples de 1 até 4').replace(/"/g, '&quot;')}"
                placeholder="Dica de recuperação do PIN"
                class="w-full px-3 py-2 text-xs font-bold rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:border-sky-500"
              />
              <div class="flex gap-2">
                <input
                  id="parentNewPinInput"
                  type="password"
                  inputmode="numeric"
                  maxlength="4"
                  placeholder="Novo PIN (4 dígitos)"
                  class="flex-1 px-3 py-2 text-xs font-bold rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:border-sky-500"
                />
                <button onclick="parentSavePinSettings()" class="px-3.5 py-2 rounded-xl bg-[#007cc3] text-white text-xs font-extrabold cursor-pointer">
                  Salvar PIN
                </button>
              </div>
            </div>
          </div>
        </div>`;
      } else {
        // Aba Relatório com ícones visuais de Entradas / Cofrinho / Saídas (H06)
        const totalFlow = Math.max(1, child.totalSaved + child.totalSpent);
        const savedPct = Math.round((child.totalSaved / totalFlow) * 100);
        const spentPct = 100 - savedPct;

        const recentTx = child.transactions.slice(0, 6).map(t => {
          const v = typeof v2GetTransactionVisual === 'function'
            ? v2GetTransactionVisual(t)
            : {
                icon: t.type === 'in' ? '💵' : (t.type === 'save' ? '🐷' : '🛍️'),
                tag: t.type === 'in' ? 'Entrada' : (t.type === 'save' ? 'Cofrinho' : 'Saída'),
                sign: t.type === 'out' ? '-' : (t.type === 'save' ? '→' : '+'),
                iconBg: t.type === 'in' ? 'bg-emerald-100 border-emerald-300' : (t.type === 'save' ? 'bg-sky-100 border-sky-300' : 'bg-rose-100 border-rose-300'),
                amountClass: t.type === 'in' ? 'text-emerald-700' : (t.type === 'save' ? 'text-sky-700' : 'text-rose-600'),
                tagClass: t.type === 'in' ? 'bg-emerald-100 text-emerald-800' : (t.type === 'save' ? 'bg-sky-100 text-sky-800' : 'bg-rose-100 text-rose-700')
              };
          return `
          <div class="flex items-center justify-between gap-2 py-2 border-b border-slate-100 last:border-0 text-xs">
            <div class="flex items-center gap-2 min-w-0">
              <span class="w-7 h-7 rounded-lg border ${v.iconBg} flex items-center justify-center text-sm shrink-0">${v.icon}</span>
              <div class="min-w-0">
                <div class="font-bold text-slate-800 truncate">${t.label}</div>
                <div class="flex items-center gap-1.5">
                  <span class="px-1.5 py-0.2 rounded text-[9px] font-black uppercase ${v.tagClass}">${v.tag}</span>
                  <span class="text-[10px] text-slate-400">${t.date}</span>
                </div>
              </div>
            </div>
            <span class="font-extrabold shrink-0 ${v.amountClass}">${v.sign} ${formatBRL(t.amount)}</span>
          </div>`;
        }).join('');

        tabBody = `
        <div class="space-y-3">
          <div class="bg-white border border-slate-200 rounded-2xl p-3.5">
            <h3 class="text-xs font-extrabold text-slate-800 mb-2">📊 Poupança vs. Gastos na Loja</h3>
            <div class="space-y-2">
              <div>
                <div class="flex justify-between text-[11px] font-bold mb-1">
                  <span class="text-emerald-700">🐷 Poupança no Cofrinho</span>
                  <span>${formatBRL(child.totalSaved)} (${savedPct}%)</span>
                </div>
                <div class="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div class="h-full bg-emerald-500 rounded-full" style="width:${savedPct}%"></div>
                </div>
              </div>
              <div>
                <div class="flex justify-between text-[11px] font-bold mb-1">
                  <span class="text-rose-600">🛍️ Gastos na Loja</span>
                  <span>${formatBRL(child.totalSpent)} (${spentPct}%)</span>
                </div>
                <div class="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div class="h-full bg-rose-400 rounded-full" style="width:${spentPct}%"></div>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-sky-50 border border-sky-200 rounded-2xl p-3 flex items-center justify-between">
            <div>
              <div class="text-xs font-extrabold text-sky-950">🎮 Consumo Consciente (Mercadinho)</div>
              <div class="text-[11px] text-sky-800">Partidas jogadas: ${child.minigameStats.played} • Última nota: ${child.minigameStats.lastScore}/3</div>
            </div>
            <span class="font-display text-lg font-bold bg-white px-2.5 py-1 rounded-xl border border-sky-200 text-sky-700">
              ${Math.round((child.minigameStats.bestScore / 3) * 100)}%
            </span>
          </div>

          <div class="bg-white border border-slate-200 rounded-2xl p-3">
            <h3 class="text-xs font-extrabold text-slate-700 mb-1">🧾 Movimentações Recentes</h3>
            ${recentTx}
          </div>
        </div>`;
      }

      return `
      <div class="flex-1 flex flex-col bg-slate-100 overflow-hidden">
        <!-- Cabeçalho Parental Limpo -->
        <div class="bg-slate-900 text-white px-4 pt-2 pb-3.5 rounded-b-3xl shadow-md shrink-0">
          <div class="flex items-center justify-between">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">Painel Parental • Mariana</span>
              <h2 class="font-display text-lg font-bold leading-tight">Acompanhando: ${child.name}</h2>
            </div>
            <button onclick="navigate('welcome')" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold border border-slate-700 cursor-pointer">
              Sair ↪
            </button>
          </div>

          <div class="flex gap-2 mt-2.5">
            <button onclick="switchChildProfile('sofia', false)" class="flex-1 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer ${child.id === 'sofia' ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300'}">
              👧 Sofia (10 anos)
            </button>
            <button onclick="switchChildProfile('lucas', false)" class="flex-1 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer ${child.id === 'lucas' ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300'}">
              👦 Lucas (7 anos)
            </button>
          </div>

          <div class="grid grid-cols-4 gap-1.5 mt-3 text-center">
            <div class="bg-slate-800/90 rounded-xl p-1.5">
              <div class="text-[9px] text-slate-400 font-bold uppercase">Livre</div>
              <div class="text-xs font-black text-amber-300">${formatBRL(child.balance)}</div>
            </div>
            <div class="bg-slate-800/90 rounded-xl p-1.5">
              <div class="text-[9px] text-slate-400 font-bold uppercase">Cofrinho</div>
              <div class="text-xs font-black text-emerald-400">${formatBRL(child.piggyBank)}</div>
            </div>
            <div class="bg-slate-800/90 rounded-xl p-1.5">
              <div class="text-[9px] text-slate-400 font-bold uppercase">Meta</div>
              <div class="text-xs font-black text-sky-300">${goalPct}%</div>
            </div>
            <div class="bg-slate-800/90 rounded-xl p-1.5">
              <div class="text-[9px] text-slate-400 font-bold uppercase">Missões</div>
              <div class="text-xs font-black text-white">${doneCount}/${child.missions.length}</div>
            </div>
          </div>
        </div>

        <!-- Abas de Navegação Parental -->
        <div class="grid grid-cols-3 gap-1.5 px-3.5 pt-3 pb-2 shrink-0">
          <button onclick="setParentTab('missions')" class="py-2 rounded-xl text-xs font-extrabold cursor-pointer transition relative ${state.parentTab === 'missions' ? 'bg-[#007cc3] text-white shadow' : 'bg-white text-slate-600 border border-slate-200'}">
            Missões ${waitingMissions.length > 0 ? `<span class="ml-0.5 bg-rose-500 text-white text-[10px] px-1.5 rounded-full">${waitingMissions.length}</span>` : ''}
          </button>
          <button onclick="setParentTab('allowance')" class="py-2 rounded-xl text-xs font-extrabold cursor-pointer transition relative ${state.parentTab === 'allowance' ? 'bg-[#007cc3] text-white shadow' : 'bg-white text-slate-600 border border-slate-200'}">
            Mesada/Metas ${child.pendingGoal ? `<span class="ml-0.5 bg-amber-400 text-slate-950 text-[10px] px-1.5 rounded-full">1</span>` : ''}
          </button>
          <button onclick="setParentTab('report')" class="py-2 rounded-xl text-xs font-extrabold cursor-pointer transition ${state.parentTab === 'report' ? 'bg-[#007cc3] text-white shadow' : 'bg-white text-slate-600 border border-slate-200'}">
            Relatório
          </button>
        </div>

        <!-- Conteúdo da Aba -->
        <div class="flex-1 px-3.5 pb-4 app-scroll">
          ${tabBody}
        </div>
      </div>`;
    }
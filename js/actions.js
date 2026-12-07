/* =========================================================================
       8. AÇÕES INTERATIVAS E MODAIS (V2 — MELHORIAS DA ETAPA 6 INTEGRADAS)
       ========================================================================= */

    function enterChildProfile() {
      const child = getActiveChild();
      state.pandaMessage = `Oi, ${child.name}! Que tal guardar um pouquinho no cofrinho hoje?`;
      navigate('home');
    }

    function petPanda() {
      playSound('celebrate');
      const child = getActiveChild();
      child.energy = Math.min(100, child.energy + 2);
      const phrases = [
        'Eba! Juntos vamos conquistar sua meta rapidinho!',
        'Guardar um pouquinho hoje traz conquistas gigantes amanhã!',
        'Que tal conferir o Painel de Missões para ganhar moedas?'
      ];
      state.pandaMessage = phrases[Math.floor(Math.random() * phrases.length)];
      state.celebrateTick++;
      render();
    }

    // ---- Melhoria 1 (H01 / Prob. 2): Balão explicativo nas barras da Home ----
    function openStatInfoModal(statType) {
      playSound('click');
      const child = getActiveChild();
      const piggyPct = Math.min(100, Math.round((child.piggyBank / Math.max(1, child.goal.target)) * 100));

      const isMood = statType === 'energy';
      const title = isMood ? '⚡ Ânimo do Panda' : '🐷 Progresso do Cofrinho';
      const valueText = isMood ? `${child.energy}%` : `${piggyPct}% da sua meta`;
      const explanation = isMood
        ? 'Mostra o quanto o PouPanda está feliz e animado! Essa barra sobe quando você faz missões, joga no Mercadinho e cuida bem das suas moedas.'
        : `Mostra quanto falta para encher seu cofrinho e conquistar "${child.goal.title}". Ela sobe toda vez que você guarda moedas no Cofrinho!`;
      const tip = isMood
        ? 'Dica: concluir uma missão ou fazer carinho no Panda deixa ele super animado!'
        : `Você já guardou ${formatBRL(child.piggyBank)} de ${formatBRL(child.goal.target)}.`;
      const speech = `${isMood ? 'Ânimo do Panda' : 'Progresso do Cofrinho'}. ${explanation} ${tip}`;

      openModal(`
        <div class="bg-white rounded-3xl p-5 cartoon-box text-center">
          <div class="text-4xl mb-1">${isMood ? '⚡🐼' : '🐷🎯'}</div>
          <h3 class="font-display text-xl font-bold text-[#004b87]">${title}</h3>
          <div class="inline-block mt-1.5 mb-3 px-3 py-0.5 rounded-full bg-[#84be3c]/20 border border-[#4c7c15] text-xs font-black text-[#4c7c15]">
            Agora: ${valueText}
          </div>
          <p class="text-xs font-bold text-slate-700 leading-relaxed mb-2.5">${explanation}</p>
          <div class="bg-amber-50 border border-amber-300 rounded-2xl p-2.5 text-[11px] font-extrabold text-amber-900 mb-4">
            💡 ${tip}
          </div>
          <div class="grid grid-cols-2 gap-2">
            <button onclick="speakText('${escapeJsAttr(speech)}')" class="cartoon-btn bg-[#fbd043] rounded-xl py-2.5 text-xs font-black text-slate-950 flex items-center justify-center gap-1">
              <span>🔊</span><span>Ouvir</span>
            </button>
            <button onclick="closeModal()" class="cartoon-btn bg-[#84be3c] rounded-xl py-2.5 text-xs font-black text-stroke">
              ENTENDI!
            </button>
          </div>
        </div>
      `);
    }

    // ---- Modal de Troca Rápida / Criar Conta Infantil ----
    function openSwitchProfileModal() {
      playSound('click');
      openModal(`
        <div class="bg-white rounded-3xl p-5 cartoon-box">
          <h3 class="font-display text-xl font-bold text-[#004b87] text-center">Escolher Perfil Infantil</h3>
          <p class="text-xs text-slate-600 text-center mt-1 mb-4">
            Alterne entre as personas da pesquisa de IHC para testar a adaptação do sistema:
          </p>
          <div class="space-y-2.5">
            <button onclick="switchChildProfile('sofia', true); closeModal();" class="w-full p-3 rounded-2xl border-2 ${state.activeProfileId === 'sofia' ? 'border-emerald-600 bg-emerald-50' : 'border-slate-200 bg-white'} flex items-center justify-between text-left cursor-pointer">
              <div>
                <div class="font-extrabold text-sm text-slate-900">👧 Sofia Mendes (10 anos)</div>
                <div class="text-[11px] text-slate-600">Lv. 5 • 5º ano • Foco em metas e loja</div>
              </div>
              <span class="text-xs font-black text-emerald-700">${formatBRL(state.profiles.sofia.balance)}</span>
            </button>
            <button onclick="switchChildProfile('lucas', true); closeModal();" class="w-full p-3 rounded-2xl border-2 ${state.activeProfileId === 'lucas' ? 'border-sky-600 bg-sky-50' : 'border-slate-200 bg-white'} flex items-center justify-between text-left cursor-pointer">
              <div>
                <div class="font-extrabold text-sm text-slate-900">👦 Lucas Oliveira (7 anos)</div>
                <div class="text-[11px] text-slate-600">Lv. 2 • 2º ano • Leitura inicial + Áudio</div>
              </div>
              <span class="text-xs font-black text-sky-700">${formatBRL(state.profiles.lucas.balance)}</span>
            </button>
          </div>
          <button onclick="closeModal()" class="mt-4 w-full py-2.5 rounded-2xl bg-slate-200 font-extrabold text-xs text-slate-800 cursor-pointer">
            Fechar
          </button>
        </div>
      `);
    }

    function switchChildProfile(profileId, goToHomeIfWelcome) {
      playSound('click');
      state.activeProfileId = profileId;
      const child = getActiveChild();
      state.pandaMessage = `Bem-vindo(a), ${child.name}! Vamos cuidar das suas moedinhas?`;
      if (goToHomeIfWelcome && state.currentScreen === 'welcome') {
        state.currentScreen = 'home';
      }
      render();
      showToast(`Perfil ativo: ${child.fullName} (${child.age} anos)`, 'info');
    }

    // ---- Modal de Ajuda Visual + Áudio ----
    function openHelpModal() {
      playSound('click');
      openModal(`
        <div class="bg-white rounded-3xl p-5 cartoon-box">
          <div class="text-center text-3xl mb-1">🐼💡</div>
          <h3 class="font-display text-xl font-bold text-[#4c7c15] text-center">Como funciona o PouPanda?</h3>
          <ul class="mt-3 space-y-2 text-xs font-bold text-slate-700">
            <li>🏆 <strong>Missões:</strong> Cumpra tarefas em casa para ganhar moedas.</li>
            <li>🐷 <strong>Cofrinho:</strong> Guarde moedas para encher a barra da sua meta!</li>
            <li>🛍️ <strong>Loja:</strong> Vista o seu Panda com confirmação segura antes de gastar.</li>
            <li>🎮 <strong>Jogar:</strong> Pratique troco e escolhas inteligentes no Mercadinho.</li>
            <li>🔒 <strong>Área dos Pais:</strong> Use o PIN <strong>${state.parentPin}</strong> para cadastrar missões e aprovar metas.</li>
          </ul>
          <div class="grid grid-cols-2 gap-2 mt-4">
            <button onclick="speakText('No PouPanda você ganha moedas cumprindo missões, guarda no cofrinho para bater sua meta, joga no mercadinho e personaliza seu amigo Panda!')" class="cartoon-btn bg-[#fbd043] rounded-xl py-2 text-xs font-black text-slate-950">
              🔊 Ouvir Ajuda
            </button>
            <button onclick="closeModal()" class="cartoon-btn bg-[#84be3c] rounded-xl py-2 text-xs font-black text-stroke">
              Entendi!
            </button>
          </div>
        </div>
      `);
    }

    // ---- Melhoria 3 (H02): Modal de PIN com 4 espaços, erro persistente e "Esqueci o PIN" ----
    let pinBuffer = '';
    let pinErrorMsg = '';
    let pinHintVisible = false;
    let _pinKeyHandler = null;

    function detachPinKeyboard() {
      if (_pinKeyHandler) {
        window.removeEventListener('keydown', _pinKeyHandler);
        _pinKeyHandler = null;
      }
    }

    function openPinModal() {
      playSound('click');
      pinBuffer = '';
      pinErrorMsg = '';
      pinHintVisible = false;
      renderPinModal(false);

      detachPinKeyboard();
      _pinKeyHandler = function (e) {
        if (e.key >= '0' && e.key <= '9') {
          e.preventDefault();
          pressPinKey(e.key);
        } else if (e.key === 'Backspace') {
          e.preventDefault();
          pressPinKey('⌫');
        } else if (e.key === 'Escape') {
          closeModal();
        }
      };
      window.addEventListener('keydown', _pinKeyHandler);
    }

    function renderPinModal(shake = false) {
      const missing = 4 - pinBuffer.length;
      const slots = [0, 1, 2, 3].map(i => {
        const filled = pinBuffer.length > i;
        const cls = pinErrorMsg ? 'error' : (filled ? 'filled' : '');
        return `<div class="v2-pin-slot ${cls}">${filled ? '●' : ''}</div>`;
      }).join('');

      const keys = ['1','2','3','4','5','6','7','8','9','C','0','⌫'].map(k => {
        if (k === 'C') {
          return `<button onclick="pressPinKey('C')" class="cartoon-btn bg-slate-100 rounded-xl py-2.5 font-extrabold text-xs text-slate-700">Limpar</button>`;
        }
        return `<button onclick="pressPinKey('${k}')" class="cartoon-btn bg-white rounded-xl py-2.5 font-display text-lg font-bold text-slate-900">${k}</button>`;
      }).join('');

      openModal(`
        <div class="bg-white rounded-3xl p-5 cartoon-box text-center">
          <div class="flex items-center justify-between mb-1">
            <div class="flex items-center gap-2 text-left">
              <span class="w-8 h-8 rounded-full bg-[#fbd043] border-2 border-[#1a1a1a] flex items-center justify-center text-base">🔒</span>
              <div class="leading-tight">
                <h3 class="font-display text-lg font-bold text-slate-900">Área dos Pais</h3>
                <p class="text-[11px] font-bold text-slate-500">Acesso protegido por PIN</p>
              </div>
            </div>
            <button onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-sm cursor-pointer" aria-label="Fechar">✕</button>
          </div>

          <div class="flex justify-center gap-2.5 my-3 ${shake ? 'animate-pin-shake' : ''}">${slots}</div>

          ${pinErrorMsg ? `
            <div class="mb-3 bg-rose-50 border-2 border-rose-300 text-rose-800 rounded-2xl px-3 py-2 text-xs font-extrabold leading-snug">
              ⚠️ ${pinErrorMsg}
            </div>
          ` : `
            <p class="text-xs font-extrabold text-slate-600 mb-3">
              ${missing > 0 ? `Digite os 4 dígitos (faltam ${missing})` : 'Validando PIN...'}
            </p>
          `}

          <div class="grid grid-cols-3 gap-2">${keys}</div>

          <div class="mt-3 pt-2.5 border-t border-slate-100">
            <button onclick="togglePinHint()" class="text-xs font-extrabold text-[#007cc3] underline cursor-pointer">
              ${pinHintVisible ? 'Ocultar ajuda do PIN' : 'Esqueci o PIN'}
            </button>

            ${pinHintVisible ? `
              <div class="mt-2 bg-sky-50 border border-sky-200 rounded-2xl p-2.5 text-left text-[11px] font-bold text-sky-950 space-y-1.5">
                <div>💡 <strong>Dica salva pelo responsável:</strong> ${state.parentPinHint}</div>
                <div class="flex items-center justify-between pt-1">
                  <span class="text-[10px] text-slate-600">Precisa redefinir agora?</span>
                  <button onclick="resetDefaultPin()" class="px-2.5 py-1 rounded-lg bg-[#007cc3] text-white text-[10px] font-extrabold cursor-pointer">
                    Restaurar (1234)
                  </button>
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      `);
    }

    function togglePinHint() {
      playSound('click');
      pinHintVisible = !pinHintVisible;
      renderPinModal(false);
    }

    function resetDefaultPin() {
      state.parentPin = '1234';
      pinBuffer = '';
      pinErrorMsg = '';
      playSound('coin');
      showToast('PIN restaurado para 1234!', 'info');
      renderPinModal(false);
    }

    function pressPinKey(key) {
      if (key === 'C') {
        playSound('click');
        pinBuffer = '';
        pinErrorMsg = '';
        renderPinModal(false);
        return;
      }
      if (key === '⌫') {
        playSound('click');
        pinBuffer = pinBuffer.slice(0, -1);
        renderPinModal(false);
        return;
      }
      if (pinBuffer.length < 4) {
        playSound('click');
        pinErrorMsg = '';
        pinBuffer += key;
        if (pinBuffer.length === 4) {
          if (pinBuffer === String(state.parentPin || '1234')) {
            playSound('celebrate');
            closeModal();
            navigate('parent');
            showToast('Bem-vinda à Área dos Pais, Mariana!', 'success');
          } else {
            playSound('error');
            pinBuffer = '';
            pinErrorMsg = 'PIN incorreto! Digite novamente os 4 dígitos ou toque em "Esqueci o PIN".';
            renderPinModal(true);
          }
        } else {
          renderPinModal(false);
        }
      }
    }

    // ---- Melhoria 6 (H04): Depositar no Cofrinho com Confirmação p/ altos valores + "Desfazer" (5s) ----
    function openDepositModal() {
      playSound('click');
      const child = getActiveChild();

      if (child.balance <= 0) {
        openModal(`
          <div class="bg-white rounded-3xl p-5 cartoon-box text-center">
            <div class="text-4xl mb-2">🐷💨</div>
            <h3 class="font-display text-lg font-bold text-slate-900">Mesada livre zerada!</h3>
            <p class="text-xs font-bold text-slate-600 mt-1 mb-4">
              Cumpra missões ou jogue o Mercadinho para ganhar mais moedas e depositar no cofrinho.
            </p>
            <div class="grid grid-cols-2 gap-2">
              <button onclick="closeModal(); navigate('missions');" class="cartoon-btn bg-[#84be3c] rounded-xl py-2.5 text-xs font-black text-stroke">MISSÕES</button>
              <button onclick="closeModal()" class="cartoon-btn bg-slate-200 rounded-xl py-2.5 text-xs font-black text-slate-800">FECHAR</button>
            </div>
          </div>
        `);
        return;
      }

      openModal(`
        <div class="bg-white rounded-3xl p-5 cartoon-box">
          <div class="flex items-center justify-between mb-1">
            <h3 class="font-display text-xl font-bold text-[#4c7c15]">🐷 Depositar no Cofrinho</h3>
            <button onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 text-slate-700 font-black text-sm cursor-pointer">✕</button>
          </div>
          <p class="text-xs font-bold text-slate-600 mt-0.5">
            Mesada livre disponível: <strong class="text-slate-900">${formatBRL(child.balance)}</strong>
          </p>

          <div class="grid grid-cols-2 gap-2 mt-3.5">
            ${[2, 5, 10, 20].map(val => `
              <button
                onclick="executeDeposit(${val})"
                ${child.balance < val ? 'disabled' : ''}
                class="cartoon-btn ${child.balance >= val ? 'bg-[#fbd043] text-slate-950' : 'bg-slate-200 text-slate-400'} rounded-2xl py-2.5 font-display font-bold text-sm"
              >+ R$ ${val},00</button>`).join('')}
          </div>

          <div class="mt-3 flex gap-2">
            <input id="freeDepositInput" type="number" min="1" max="${child.balance}" placeholder="Outro valor (R$)" class="flex-1 px-3 py-2 text-xs font-extrabold rounded-xl border-2 border-[#1a1a1a]" />
            <button onclick="executeFreeDeposit()" class="cartoon-btn bg-[#84be3c] rounded-xl px-3.5 py-2 font-display font-bold text-xs text-stroke">
              GUARDAR
            </button>
          </div>
        </div>
      `);
    }

    function executeFreeDeposit() {
      const input = document.getElementById('freeDepositInput');
      const val = parseFloat(input ? input.value : '0');
      if (isNaN(val) || val <= 0) {
        playSound('error');
        showToast('Digite um valor maior que zero!', 'warn');
        return;
      }
      executeDeposit(val);
    }

    function executeDeposit(amount, skipConfirm = false) {
      const child = getActiveChild();
      if (amount > child.balance) {
        playSound('error');
        showToast('Você não tem esse valor livre na mesada.', 'warn');
        return;
      }

      // Confirmação rápida para depósitos altos (>= R$ 20 ou >= 60% do saldo livre)
      const isHighDeposit = amount >= 20 || (child.balance >= 10 && amount >= child.balance * 0.6);
      if (!skipConfirm && isHighDeposit) {
        playSound('click');
        const remainingAfter = +(child.balance - amount).toFixed(2);
        openModal(`
          <div class="bg-white rounded-3xl p-5 cartoon-box text-center">
            <div class="text-4xl mb-1">🐷✨</div>
            <h3 class="font-display text-lg font-bold text-[#004b87]">Confirmar depósito alto?</h3>
            <p class="text-xs font-bold text-slate-700 mt-1.5 mb-3 leading-relaxed">
              Você vai guardar <strong>${formatBRL(amount)}</strong> no Cofrinho.<br/>
              Sua mesada livre ficará com <strong>${formatBRL(remainingAfter)}</strong>.
            </p>
            <div class="grid grid-cols-2 gap-2">
              <button onclick="openDepositModal()" class="cartoon-btn bg-slate-200 rounded-xl py-2.5 text-xs font-black text-slate-800">
                CANCELAR
              </button>
              <button onclick="executeDeposit(${amount}, true)" class="cartoon-btn bg-[#84be3c] rounded-xl py-2.5 text-xs font-black text-stroke">
                SIM, GUARDAR!
              </button>
            </div>
          </div>
        `);
        return;
      }

      // Snapshot para botão "Desfazer" (5s)
      const prevState = {
        profileId: child.id,
        amount,
        prevBalance: child.balance,
        prevPiggyBank: child.piggyBank,
        prevTotalSaved: child.totalSaved,
        prevYieldStat: child.yieldStat,
        prevEnergy: child.energy
      };

      child.balance = +(child.balance - amount).toFixed(2);
      child.piggyBank = +(child.piggyBank + amount).toFixed(2);
      child.totalSaved = +(child.totalSaved + amount).toFixed(2);
      child.yieldStat = Math.min(100, Math.round((child.piggyBank / Math.max(1, child.goal.target)) * 100));
      child.energy = Math.min(100, child.energy + 4);

      const tx = addTransaction(child, 'save', 'Depósito no Cofrinho', amount);
      prevState.txId = tx.id;
      state.lastDepositUndo = prevState;

      state.pandaMessage = `Uhuul! Você guardou ${formatBRL(amount)} no cofrinho! 🎉`;
      state.celebrateTick++;

      closeModal();
      playSound('celebrate');
      spawnCoinsEffect();
      render();
      showUndoDepositToast(amount);
    }

    function undoLastDeposit() {
      const snap = state.lastDepositUndo;
      if (!snap) return;

      const child = state.profiles[snap.profileId];
      if (child) {
        child.balance = snap.prevBalance;
        child.piggyBank = snap.prevPiggyBank;
        child.totalSaved = snap.prevTotalSaved;
        child.yieldStat = snap.prevYieldStat;
        child.energy = snap.prevEnergy;
        const idx = child.transactions.findIndex(t => t.id === snap.txId);
        if (idx !== -1) child.transactions.splice(idx, 1);
      }

      state.lastDepositUndo = null;
      clearUndoDepositToast();
      state.pandaMessage = `Tudo bem! Os ${formatBRL(snap.amount)} voltaram para sua mesada livre.`;
      playSound('click');
      render();
      showToast(`↩ Depósito de ${formatBRL(snap.amount)} desfeito!`, 'info');
    }

    // ---- Melhoria 8 (H06): Histórico de Transações com ícones e categorias visuais ----
    function openTransactionsModal() {
      playSound('click');
      const child = getActiveChild();
      const rows = child.transactions.map(t => {
        const v = getTransactionVisual(t);
        return `
        <div class="flex items-center justify-between gap-2 py-2.5 border-b border-slate-100 last:border-0">
          <div class="flex items-center gap-2.5 min-w-0">
            <span class="w-9 h-9 rounded-xl border ${v.iconBg} flex items-center justify-center text-base shrink-0">${v.icon}</span>
            <div class="min-w-0">
              <div class="text-xs font-extrabold text-slate-900 leading-tight truncate">${t.label}</div>
              <div class="flex items-center gap-1.5 mt-0.5">
                <span class="px-1.5 py-0.5 rounded-md text-[9px] font-black uppercase ${v.tagClass}">${v.tag}</span>
                <span class="text-[10px] font-bold text-slate-400">${t.date}</span>
              </div>
            </div>
          </div>
          <span class="font-display font-bold text-xs shrink-0 ${v.amountClass}">${v.sign} ${formatBRL(t.amount)}</span>
        </div>`;
      }).join('');

      openModal(`
        <div class="bg-white rounded-3xl p-5 cartoon-box max-h-[78vh] flex flex-col">
          <div class="flex items-center justify-between mb-2 shrink-0">
            <h3 class="font-display text-lg font-bold text-[#004b87]">🧾 Minhas Transações</h3>
            <button onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 text-slate-700 font-black text-sm cursor-pointer">✕</button>
          </div>
          <div class="flex items-center justify-center gap-1.5 mb-2.5 text-[10px] font-black shrink-0">
            <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">💵 Entradas</span>
            <span class="px-2 py-0.5 rounded-full bg-sky-100 text-sky-800">🐷 Cofrinho</span>
            <span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">🛍️ Saídas</span>
          </div>
          <div class="overflow-y-auto pr-1 flex-1">
            ${rows}
          </div>
          <button onclick="closeModal()" class="mt-3 w-full cartoon-btn bg-[#84be3c] rounded-2xl py-2 font-display font-bold text-sm text-stroke shrink-0">
            FECHAR
          </button>
        </div>
      `);
    }

    // ---- Modal Propor Nova Meta (RF02) ----
    function openProposeGoalModal() {
      playSound('click');
      const suggestions = [
        { title: 'Bicicleta Verde', icon: '🚲', target: 150 },
        { title: 'Fone de Ouvido', icon: '🎧', target: 90 },
        { title: 'Kit de Desenho', icon: '🎨', target: 60 },
        { title: 'Capa Heroi Panda', icon: '🦸', target: 70 }
      ];
      openModal(`
        <div class="bg-white rounded-3xl p-5 cartoon-box">
          <h3 class="font-display text-xl font-bold text-[#4c7c15] text-center">🎯 Propor Nova Meta</h3>
          <p class="text-xs font-bold text-slate-600 text-center mt-1 mb-3">
            Escolha um objetivo para enviar aos seus pais aprovarem:
          </p>
          <div class="grid grid-cols-2 gap-2">
            ${suggestions.map(s => `
              <button onclick="submitProposedGoal('${s.title}', '${s.icon}', ${s.target})" class="cartoon-btn bg-sky-50 rounded-2xl p-2.5 text-center">
                <div class="text-2xl">${s.icon}</div>
                <div class="text-xs font-extrabold text-slate-900 mt-1">${s.title}</div>
                <div class="text-[11px] font-black text-[#007cc3]">${formatBRL(s.target)}</div>
              </button>`).join('')}
          </div>
          <button onclick="closeModal()" class="mt-3 w-full py-2 text-xs font-extrabold text-slate-500 cursor-pointer">
            Cancelar
          </button>
        </div>
      `);
    }

    function submitProposedGoal(title, icon, target) {
      const child = getActiveChild();
      child.pendingGoal = { title, icon, target };
      playSound('coin');
      closeModal();
      render();
      showToast(`Meta enviada! Aprove na Área dos Pais (PIN ${state.parentPin}).`, 'info');
    }

    // ---- Interação nas Missões (RF03) ----
    function interactMission(missionId) {
      const child = getActiveChild();
      const mission = child.missions.find(m => m.id === missionId);
      if (!mission) return;

      if (mission.status === 'ready') {
        mission.status = 'done';
        child.balance = +(child.balance + mission.reward).toFixed(2);
        child.energy = Math.min(100, child.energy + 8);
        addTransaction(child, 'in', `Missão: ${mission.title}`, mission.reward);
        state.pandaMessage = `Parabéns! Você ganhou ${formatBRL(mission.reward)} pela missão "${mission.title}"! 🏆`;
        state.celebrateTick++;
        playSound('celebrate');
        spawnCoinsEffect();
        render();
        showToast(`🏆 +${formatBRL(mission.reward)} creditados na sua Mesada!`, 'success');
      } else if (mission.status === 'pending') {
        mission.status = 'waiting';
        playSound('coin');
        render();
        showToast('Missão marcada! Aguardando aprovação na Área dos Pais.', 'info');
      }
    }

    // ---- Melhoria 4 (Prob. 3): Feedback visual de quanto falta nos itens bloqueados da Loja ----
    function openLockedItemFeedback(itemId) {
      const child = getActiveChild();
      const item = SHOP_ITEMS.find(i => i.id === itemId);
      if (!item) return;
      const missing = +(item.price - child.balance).toFixed(2);
      const speech = `O item ${item.name} custa ${formatBRL(item.price)}. Você tem ${formatBRL(child.balance)}. Ainda faltam ${formatBRL(missing)}! Cumpra missões ou jogue no Mercadinho para conquistar!`;

      playSound('error');
      openModal(`
        <div class="bg-white rounded-3xl p-5 cartoon-box text-center">
          <div class="w-20 h-20 mx-auto rounded-2xl bg-[#6ec4d2]/60 flex items-center justify-center mb-2 relative">
            ${svgShopItem(item.id)}
            <span class="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-slate-900 text-white text-sm flex items-center justify-center border-2 border-white">🔒</span>
          </div>
          <h3 class="font-display text-lg font-bold text-slate-900">${item.name}</h3>
          <p class="text-xs font-bold text-slate-600 mt-0.5 mb-3">Veja quantas moedinhas ainda faltam:</p>

          <div class="bg-slate-50 border-2 border-slate-200 rounded-2xl p-3 space-y-1.5 text-xs mb-3">
            <div class="flex justify-between font-bold text-slate-700">
              <span>Preço do item:</span>
              <span>${formatBRL(item.price)}</span>
            </div>
            <div class="flex justify-between font-bold text-emerald-700">
              <span>Seu saldo livre:</span>
              <span>${formatBRL(child.balance)}</span>
            </div>
            <div class="border-t border-slate-300 pt-1.5 flex justify-between font-black text-amber-900 text-sm">
              <span>Ainda faltam:</span>
              <span class="bg-amber-200 px-2 py-0.5 rounded-lg">${formatBRL(missing)}</span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2">
            <button onclick="speakText('${escapeJsAttr(speech)}')" class="cartoon-btn bg-[#fbd043] rounded-xl py-2.5 text-xs font-black text-slate-950">
              🔊 Ouvir
            </button>
            <button onclick="closeModal(); navigate('missions');" class="cartoon-btn bg-[#84be3c] rounded-xl py-2.5 text-xs font-black text-stroke">
              VER MISSÕES
            </button>
          </div>
          <button onclick="closeModal()" class="mt-2.5 text-xs font-extrabold text-slate-500 underline cursor-pointer">
            Voltar para a Loja
          </button>
        </div>
      `);
    }

    function openPurchaseConfirmModal(itemId) {
      playSound('click');
      const child = getActiveChild();
      const item = SHOP_ITEMS.find(i => i.id === itemId);
      if (!item || child.balance < item.price) return;

      const balanceAfter = +(child.balance - item.price).toFixed(2);
      const potentialWithSaving = Math.min(100, Math.round(((child.piggyBank + item.price) / child.goal.target) * 100));
      const currentGoalPct = Math.min(100, Math.round((child.piggyBank / child.goal.target) * 100));

      openModal(`
        <div class="bg-white rounded-3xl p-5 cartoon-box">
          <div class="flex items-center justify-center gap-1.5 text-amber-700 font-black text-[11px] uppercase tracking-wide mb-1">
            <span>🛡️</span><span>Confirmação Segura (RU05)</span>
          </div>
          <h3 class="font-display text-xl font-bold text-slate-900 text-center">
            Tem certeza que deseja comprar?
          </h3>

          <div class="my-3 bg-sky-50 border-2 border-sky-200 rounded-2xl p-3 flex items-center gap-3">
            <div class="w-16 h-16 rounded-xl bg-[#6ec4d2]/75 flex items-center justify-center shrink-0">
              ${svgShopItem(item.id)}
            </div>
            <div>
              <div class="font-extrabold text-sm text-slate-900">${item.name}</div>
              <div class="font-display text-base font-bold text-[#004b87]">Preço: ${formatBRL(item.price)}</div>
              <div class="text-[11px] font-bold text-slate-600">
                Saldo: ${formatBRL(child.balance)} → <strong class="text-rose-600">${formatBRL(balanceAfter)}</strong>
              </div>
            </div>
          </div>

          <div class="bg-amber-50 border-2 border-amber-400 rounded-2xl p-3 mb-4">
            <div class="text-[11px] font-black text-amber-950 mb-1">
              ⚠️ Impacto na sua meta "${child.goal.title}":
            </div>
            <p class="text-[11px] font-bold text-amber-900 leading-snug mb-2">
              Se você guardar esses <strong>${formatBRL(item.price)}</strong> no Cofrinho em vez de gastar, sua meta sobe de <strong>${currentGoalPct}%</strong> para <strong>${potentialWithSaving}%</strong>!
            </p>
            <div class="h-3 bg-slate-200 rounded-full overflow-hidden flex border border-slate-400">
              <div class="bg-emerald-500 h-full" style="width:${currentGoalPct}%"></div>
              <div class="bg-amber-400 h-full animate-pulse" style="width:${Math.max(0, potentialWithSaving - currentGoalPct)}%"></div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2.5">
            <button onclick="closeModal(); playSound('click'); showToast('Boa reflexão! Suas moedas continuam seguras.', 'info');" class="cartoon-btn bg-[#84be3c] rounded-2xl py-2.5 px-2 text-center leading-tight">
              <span class="font-display font-bold text-xs text-stroke block">CANCELAR</span>
              <span class="font-display font-bold text-xs text-stroke block">E POUPAR</span>
            </button>
            <button onclick="confirmPurchase('${item.id}')" class="cartoon-btn bg-[#007cc3] rounded-2xl py-2.5 px-2 text-center leading-tight text-white">
              <span class="font-display font-bold text-xs block">CONFIRMAR</span>
              <span class="font-display font-bold text-xs block">COMPRA</span>
            </button>
          </div>
        </div>
      `);
    }

    function confirmPurchase(itemId) {
      const child = getActiveChild();
      const item = SHOP_ITEMS.find(i => i.id === itemId);
      if (!item || child.balance < item.price) return;

      child.balance = +(child.balance - item.price).toFixed(2);
      child.totalSpent = +(child.totalSpent + item.price).toFixed(2);
      child.ownedItems.push(item.id);
      child.equippedItems[item.slot] = item.id;
      addTransaction(child, 'out', `Loja: ${item.name}`, item.price);
      state.pandaMessage = `Olha como fiquei estiloso com ${item.name}! 🐼✨`;
      state.celebrateTick++;

      closeModal();
      playSound('celebrate');
      render();
      showToast(`🛍️ ${item.name} comprado e equipado no PouPanda!`, 'success');
    }

    function toggleEquipItem(itemId) {
      const child = getActiveChild();
      const item = SHOP_ITEMS.find(i => i.id === itemId);
      if (!item) return;
      playSound('click');
      if (child.equippedItems[item.slot] === item.id) {
        child.equippedItems[item.slot] = null;
        showToast(`${item.name} guardado no armário.`, 'info');
      } else {
        child.equippedItems[item.slot] = item.id;
        showToast(`✨ ${item.name} equipado! Veja o Panda na Home!`, 'success');
      }
      render();
    }

    // ---- Melhorias 2 & 5 (Prob. 1 / RU02 / H03): Áudio automático + Tutorial do Minijogo ----
    function toggleAutoNarration() {
      playSound('click');
      state.autoNarration = !state.autoNarration;
      showToast(
        state.autoNarration ? '🔊 Narração automática ligada!' : '🔇 Narração automática desligada.',
        'info'
      );
      if (state.autoNarration) {
        speakText('Narração automática ligada!', true);
      } else {
        try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
      }
      render();
    }

    function speakMinigameRound(silentAuto = false) {
      if (!state.minigame || state.minigame.finished) return;
      const round = MINIGAME_ROUNDS[state.minigame.roundIndex];
      if (!round) return;
      const optsText = round.options
        .map((o, i) => `Opção ${String.fromCharCode(65 + i)}: ${o.label}`)
        .join('. ');
      speakText(`${round.title}. ${round.question} ${optsText}`, silentAuto);
    }

    function openMinigameHelpModal(isFirstVisit = false) {
      if (!isFirstVisit) playSound('click');
      const tutorialSpeech =
        'Como jogar o Mercadinho do PouPanda! Passo 1: leia ou toque no botão amarelo Ouvir para escutar a história e as opções. Passo 2: faça a escolha mais inteligente para o seu dinheiro e ganhe 2 reais por acerto!';

      openModal(`
        <div class="bg-white rounded-3xl p-5 cartoon-box">
          <div class="text-center mb-3">
            <span class="inline-block bg-sky-100 text-[#004b87] text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full mb-1">
              ${isFirstVisit ? 'Bem-vindo ao Mercadinho!' : 'Ajuda Rápida'}
            </span>
            <h3 class="font-display text-xl font-bold text-[#4c7c15]">🛒 Como Jogar?</h3>
          </div>

          <div class="space-y-2.5 mb-3.5">
            <div class="flex items-start gap-2.5 bg-amber-50 border-2 border-amber-300 rounded-2xl p-3">
              <span class="w-7 h-7 rounded-full bg-[#fbd043] border-2 border-[#1a1a1a] font-display font-bold text-sm flex items-center justify-center shrink-0">1</span>
              <div class="text-xs font-bold text-slate-800 leading-snug">
                <strong class="text-slate-950 block">Escute ou leia o desafio</strong>
                Toque no botão amarelo <strong>🔊 Ouvir</strong> sempre que quiser escutar a pergunta e as opções.
              </div>
            </div>

            <div class="flex items-start gap-2.5 bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-3">
              <span class="w-7 h-7 rounded-full bg-[#84be3c] border-2 border-[#1a1a1a] font-display font-bold text-sm text-white flex items-center justify-center shrink-0">2</span>
              <div class="text-xs font-bold text-slate-800 leading-snug">
                <strong class="text-slate-950 block">Escolha com consciência</strong>
                Cada decisão esperta vale <strong>+ R$ 2,00</strong> na sua mesada ao final das 3 rodadas!
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between bg-slate-100 rounded-xl px-3 py-2 mb-3">
            <span class="text-[11px] font-extrabold text-slate-700">🔊 Ler automaticamente</span>
            <button onclick="toggleAutoNarration(); openMinigameHelpModal(${isFirstVisit ? 'true' : 'false'});" class="px-2.5 py-1 rounded-full text-[11px] font-black cursor-pointer ${state.autoNarration ? 'bg-[#4c7c15] text-white' : 'bg-slate-300 text-slate-700'}">
              ${state.autoNarration ? 'LIGADA' : 'DESLIGADA'}
            </button>
          </div>

          <div class="grid grid-cols-2 gap-2">
            <button onclick="speakText('${escapeJsAttr(tutorialSpeech)}')" class="cartoon-btn bg-[#fbd043] rounded-xl py-2.5 text-xs font-black text-slate-950">
              🔊 Ouvir Guia
            </button>
            <button onclick="closeModal(); if(state.autoNarration){ setTimeout(() => speakMinigameRound(true), 250); }" class="cartoon-btn bg-[#84be3c] rounded-xl py-2.5 text-xs font-black text-stroke">
              VAMOS JOGAR!
            </button>
          </div>
        </div>
      `);

      if (isFirstVisit && state.autoNarration) {
        setTimeout(() => speakText(tutorialSpeech, true), 260);
      }
    }

    // ---- Minijogo: Respostas e Recompensa ----
    function answerMinigame(optIdx) {
      const mg = state.minigame;
      if (mg.answered) return;
      const round = MINIGAME_ROUNDS[mg.roundIndex];
      mg.answered = true;
      mg.selectedIdx = optIdx;
      if (round.options[optIdx].correct) {
        mg.score++;
        playSound('coin');
      } else {
        playSound('error');
      }
      render();
    }

    function nextMinigameRound() {
      playSound('click');
      const mg = state.minigame;
      if (mg.roundIndex + 1 < MINIGAME_ROUNDS.length) {
        mg.roundIndex++;
        mg.answered = false;
        mg.selectedIdx = null;
        render();
        if (state.autoNarration) {
          setTimeout(() => speakMinigameRound(true), 260);
        }
      } else {
        mg.finished = true;
        const child = getActiveChild();
        const reward = mg.score * 2;
        if (reward > 0) {
          child.balance = +(child.balance + reward).toFixed(2);
          child.energy = Math.min(100, child.energy + 6);
          addTransaction(child, 'in', `Minijogo Mercadinho (${mg.score}/3)`, reward);
        }
        child.minigameStats.played++;
        child.minigameStats.lastScore = mg.score;
        child.minigameStats.bestScore = Math.max(child.minigameStats.bestScore, mg.score);
        playSound('celebrate');
        spawnCoinsEffect();
        render();
      }
    }

    // ---- Ações do Painel Parental (RF05) ----
    function setParentTab(tab) {
      playSound('click');
      state.parentTab = tab;
      render();
    }

    function parentApproveMission(missionId, approve) {
      const child = getActiveChild();
      const mission = child.missions.find(m => m.id === missionId);
      if (!mission) return;
      if (approve) {
        mission.status = 'done';
        child.balance = +(child.balance + mission.reward).toFixed(2);
        addTransaction(child, 'in', `Missão aprovada: ${mission.title}`, mission.reward);
        playSound('celebrate');
        showToast(`Missão aprovada! +${formatBRL(mission.reward)} para ${child.name}.`, 'success');
      } else {
        mission.status = 'pending';
        playSound('click');
        showToast('Missão devolvida para a criança refazer.', 'warn');
      }
      render();
    }

    function parentCreateMission() {
      const titleEl = document.getElementById('newMissionTitle');
      const rewardEl = document.getElementById('newMissionReward');
      const title = titleEl ? titleEl.value.trim() : '';
      const reward = parseFloat(rewardEl ? rewardEl.value : '0');

      if (!title || isNaN(reward) || reward <= 0) {
        playSound('error');
        showToast('Preencha o nome da missão e um valor válido.', 'warn');
        return;
      }
      const child = getActiveChild();
      child.missions.unshift({
        id: 'pm_' + Date.now(),
        title,
        reward,
        icon: '⭐',
        status: 'pending'
      });
      playSound('coin');
      render();
      showToast(`Nova missão "${title}" adicionada para ${child.name}!`, 'success');
    }

    function parentAddAllowance(amount) {
      const child = getActiveChild();
      child.balance = +(child.balance + amount).toFixed(2);
      addTransaction(child, 'in', 'Mesada extra liberada pelos pais', amount);
      playSound('coin');
      render();
      showToast(`+${formatBRL(amount)} creditados na mesada de ${child.name}!`, 'success');
    }

    function parentAddCustomAllowance() {
      const input = document.getElementById('customAllowanceInput');
      const val = parseFloat(input ? input.value : '0');
      if (isNaN(val) || val <= 0) {
        playSound('error');
        showToast('Informe um valor válido em reais.', 'warn');
        return;
      }
      parentAddAllowance(val);
    }

    function parentResolveGoal(approve) {
      const child = getActiveChild();
      if (!child.pendingGoal) return;
      if (approve) {
        child.goal = { ...child.pendingGoal, approved: true };
        child.pendingGoal = null;
        child.yieldStat = Math.min(100, Math.round((child.piggyBank / Math.max(1, child.goal.target)) * 100));
        playSound('celebrate');
        showToast(`Nova meta "${child.goal.title}" aprovada!`, 'success');
      } else {
        child.pendingGoal = null;
        playSound('click');
        showToast('Proposta de nova meta recusada.', 'info');
      }
      render();
    }

    // Melhoria 3 (H02): Salvar dica e novo PIN no Painel Parental
    function parentSavePinSettings() {
      const hintInput = document.getElementById('parentPinHintInput');
      const pinInput = document.getElementById('parentNewPinInput');

      if (hintInput && hintInput.value.trim()) {
        state.parentPinHint = hintInput.value.trim();
      }
      if (pinInput && pinInput.value.trim()) {
        const cleanPin = pinInput.value.replace(/\D/g, '');
        if (cleanPin.length !== 4) {
          playSound('error');
          showToast('O novo PIN precisa ter exatamente 4 números.', 'warn');
          return;
        }
        state.parentPin = cleanPin;
      }
      playSound('celebrate');
      showToast('🔐 Configurações do PIN salvas com sucesso!', 'success');
      render();
    }
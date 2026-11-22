    /* =========================================================================
       8. AÇÕES INTERATIVAS E MODAIS (PIN, DEPÓSITO, TRANSAÇÕES, COMPRA RU05)
       ========================================================================= */

    function enterChildProfile() {
      const child = getActiveChild();
      state.pandaMessage = `Oi, ${child.name}! Que tal guardar um pouquinho no cofrinho hoje?`;
      navigate('home');
    }

    function petPanda() {
      playSound('celebrate');
      const phrases = [
        'Eba! Juntos vamos conquistar sua meta rapidinho!',
        'Guardar um pouquinho hoje traz conquistas gigantes amanhã!',
        'Que tal conferir o Painel de Missões para ganhar moedas?'
      ];
      state.pandaMessage = phrases[Math.floor(Math.random() * phrases.length)];
      state.celebrateTick++;
      render();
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
            <li>🔒 <strong>Área dos Pais:</strong> Use o PIN <strong>1234</strong> para cadastrar missões e aprovar metas.</li>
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

    // ---- Modal de PIN da Área dos Pais (Teclado Numérico 1234) ----
    let pinBuffer = '';
    function openPinModal() {
      playSound('click');
      pinBuffer = '';
      renderPinModal();
    }

    function renderPinModal(errorMsg = '') {
      const dots = [0, 1, 2, 3].map(i => `
        <div class="w-10 h-11 rounded-xl border-2 border-[#1a1a1a] flex items-center justify-center font-display text-xl font-bold ${pinBuffer.length > i ? 'bg-[#fbd043] text-slate-950' : 'bg-slate-100 text-slate-300'}">
          ${pinBuffer.length > i ? '●' : ''}
        </div>`).join('');

      const keys = ['1','2','3','4','5','6','7','8','9','C','0','⌫'].map(k => `
        <button onclick="pressPinKey('${k}')" class="cartoon-btn bg-white rounded-xl py-2.5 font-display text-lg font-bold text-slate-900">
          ${k}
        </button>`).join('');

      openModal(`
        <div class="bg-white rounded-3xl p-5 cartoon-box text-center">
          <div class="text-2xl mb-1">🔒</div>
          <h3 class="font-display text-xl font-bold text-slate-900">Área dos Pais</h3>
          <p class="text-xs font-bold text-slate-500 mt-0.5">Digite o PIN de 4 dígitos para continuar</p>
          <p class="text-[11px] font-extrabold text-amber-700 bg-amber-50 border border-amber-200 rounded-full inline-block px-3 py-0.5 mt-1.5">
            PIN demo: 1234
          </p>

          <div class="flex justify-center gap-2.5 my-3.5">${dots}</div>
          ${errorMsg ? `<div class="text-xs font-extrabold text-rose-600 mb-2">${errorMsg}</div>` : ''}

          <div class="grid grid-cols-3 gap-2">${keys}</div>

          <button onclick="closeModal()" class="mt-3 w-full py-2 text-xs font-extrabold text-slate-500 hover:text-slate-800 cursor-pointer">
            Cancelar
          </button>
        </div>
      `);
    }

    function pressPinKey(key) {
      playSound('click');
      if (key === 'C') {
        pinBuffer = '';
        renderPinModal();
        return;
      }
      if (key === '⌫') {
        pinBuffer = pinBuffer.slice(0, -1);
        renderPinModal();
        return;
      }
      if (pinBuffer.length < 4) {
        pinBuffer += key;
        if (pinBuffer.length === 4) {
          if (pinBuffer === '1234') {
            playSound('celebrate');
            closeModal();
            navigate('parent');
            showToast('Bem-vinda à Área dos Pais, Mariana!', 'success');
          } else {
            playSound('error');
            pinBuffer = '';
            renderPinModal('PIN incorreto! Use 1234 para testar.');
          }
        } else {
          renderPinModal();
        }
      }
    }

    // ---- Modal Depositar no Cofrinho (RF01) ----
    function openDepositModal() {
      playSound('click');
      const child = getActiveChild();
      openModal(`
        <div class="bg-white rounded-3xl p-5 cartoon-box">
          <div class="text-center text-3xl mb-1"></div>
          <h3 class="font-display text-xl font-bold text-[#4c7c15] text-center">Depositar no Cofrinho</h3>
          <p class="text-xs font-bold text-slate-600 text-center mt-1">
            Mesada livre disponível: <strong class="text-slate-900">${formatBRL(child.balance)}</strong>
          </p>

          <div class="grid grid-cols-3 gap-2 mt-4">
            ${[5, 10, 20].map(val => `
              <button
                onclick="executeDeposit(${val})"
                ${child.balance < val ? 'disabled' : ''}
                class="cartoon-btn ${child.balance >= val ? 'bg-[#fbd043] text-slate-950' : 'bg-slate-200 text-slate-400'} rounded-2xl py-2.5 font-display font-bold text-sm"
              >+ R$ ${val}</button>`).join('')}
          </div>

          <div class="mt-3 flex gap-2">
            <input id="freeDepositInput" type="number" min="1" max="${child.balance}" placeholder="Outro valor (R$)" class="flex-1 px-3 py-2 text-xs font-extrabold rounded-xl border-2 border-[#1a1a1a]" />
            <button onclick="executeFreeDeposit()" class="cartoon-btn bg-[#84be3c] rounded-xl px-3.5 py-2 font-display font-bold text-xs text-stroke">
              GUARDAR
            </button>
          </div>

          <button onclick="closeModal()" class="mt-3 w-full py-2 text-xs font-extrabold text-slate-500 cursor-pointer">
            Cancelar
          </button>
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

    function executeDeposit(amount) {
      const child = getActiveChild();
      if (amount > child.balance) {
        playSound('error');
        showToast('Você não tem esse valor livre na mesada.', 'warn');
        return;
      }
      child.balance = +(child.balance - amount).toFixed(2);
      child.piggyBank = +(child.piggyBank + amount).toFixed(2);
      child.totalSaved = +(child.totalSaved + amount).toFixed(2);
      child.yieldStat = Math.min(100, child.yieldStat + 6);
      child.energy = Math.min(100, child.energy + 4);
      addTransaction(child, 'save', 'Depósito no Cofrinho', amount);
      state.pandaMessage = `Uhuul! Você guardou ${formatBRL(amount)} no cofrinho! 🎉`;
      state.celebrateTick++;

      closeModal();
      playSound('celebrate');
      spawnCoinsEffect();
      render();
      showToast(`🐷 +${formatBRL(amount)} guardados no Cofrinho!`, 'success');
    }

    // ---- Modal Ver Minhas Transações (texto corrigido!) ----
    function openTransactionsModal() {
      playSound('click');
      const child = getActiveChild();
      const rows = child.transactions.map(t => {
        const icon = t.type === 'in' ? '⬇️' : (t.type === 'save' ? '🐷' : '🛍️');
        const cls = t.type === 'in' ? 'text-emerald-700' : (t.type === 'save' ? 'text-sky-700' : 'text-rose-600');
        const sign = t.type === 'out' ? '-' : '+';
        return `
        <div class="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
          <div class="flex items-center gap-2">
            <span class="text-base">${icon}</span>
            <div>
              <div class="text-xs font-extrabold text-slate-900 leading-tight">${t.label}</div>
              <div class="text-[10px] font-bold text-slate-400">${t.date}</div>
            </div>
          </div>
          <span class="font-display font-bold text-xs ${cls}">${sign} ${formatBRL(t.amount)}</span>
        </div>`;
      }).join('');

      openModal(`
        <div class="bg-white rounded-3xl p-5 cartoon-box max-h-[75vh] flex flex-col">
          <h3 class="font-display text-xl font-bold text-[#004b87] text-center mb-2">🧾 Minhas Transações</h3>
          <div class="overflow-y-auto pr-1 flex-1">
            ${rows}
          </div>
          <button onclick="closeModal()" class="mt-4 w-full cartoon-btn bg-[#84be3c] rounded-2xl py-2 font-display font-bold text-sm text-stroke">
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
      showToast('Meta enviada! Aprove na Área dos Pais (PIN 1234).', 'info');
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

    // ---- Loja: Modal de Confirmação Visual Obrigatória (RU05) ----
    function openLockedItemFeedback(itemId) {
      const child = getActiveChild();
      const item = SHOP_ITEMS.find(i => i.id === itemId);
      const missing = item.price - child.balance;
      playSound('error');
      openModal(`
        <div class="bg-white rounded-3xl p-5 cartoon-box text-center">
          <div class="text-3xl mb-1">🔒🐼</div>
          <h3 class="font-display text-lg font-bold text-slate-900">Item Bloqueado</h3>
          <p class="text-xs font-bold text-slate-600 mt-1">
            <strong>${item.name}</strong> custa <strong>${formatBRL(item.price)}</strong>, mas você tem <strong>${formatBRL(child.balance)}</strong> na mesada.
          </p>
          <div class="my-3 bg-amber-50 border-2 border-amber-400 rounded-2xl p-2.5 text-xs font-extrabold text-amber-950">
            Faltam ${formatBRL(missing)}! Cumpra missões ou jogue no Mercadinho para conquistar!
          </div>
          <div class="grid grid-cols-2 gap-2">
            <button onclick="closeModal(); navigate('missions');" class="cartoon-btn bg-[#84be3c] rounded-xl py-2 text-xs font-black text-stroke">
              VER MISSÕES
            </button>
            <button onclick="closeModal()" class="cartoon-btn bg-slate-200 rounded-xl py-2 text-xs font-black text-slate-800">
              VOLTAR
            </button>
          </div>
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

          <!-- Alerta Visual de Impacto na Meta (RU05 - Persona Sofia) -->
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
        playSound('celebrate');
        showToast(`Nova meta "${child.goal.title}" aprovada!`, 'success');
      } else {
        child.pendingGoal = null;
        playSound('click');
        showToast('Proposta de nova meta recusada.', 'info');
      }
      render();
    }


/* =========================================================================
       6. UTILITÁRIOS DE UI (Toasts, Modais, Desfazer 5s, Navegação e Extrato H06)
       ========================================================================= */
    let _undoToastTimer = null;

    function escapeJsAttr(str) {
      return String(str || '')
        .replace(/\\/g, '\\\\')
        .replace(/'/g, "\\'")
        .replace(/"/g, '&quot;')
        .replace(/\n/g, ' ');
    }

    function showToast(msg, variant = 'success') {
      const container = document.getElementById('toastContainer');
      const colors = {
        success: 'bg-emerald-600 text-white border-emerald-900',
        warn:    'bg-amber-400 text-slate-900 border-slate-900',
        info:    'bg-sky-700 text-white border-sky-950',
        danger:  'bg-rose-600 text-white border-rose-950'
      };
      const el = document.createElement('div');
      el.className = `animate-pop px-3.5 py-2 rounded-2xl border-2 text-xs font-extrabold shadow-lg text-center max-w-[92%] ${colors[variant] || colors.info}`;
      el.textContent = msg;
      container.appendChild(el);
      setTimeout(() => {
        el.style.transition = 'opacity 0.25s ease';
        el.style.opacity = '0';
        setTimeout(() => el.remove(), 260);
      }, 2400);
    }

    // Toast interativo com botão "Desfazer" por 5 segundos no depósito (H04)
    function showUndoDepositToast(amount) {
      const container = document.getElementById('toastContainer');
      if (!container) return;

      clearUndoDepositToast();

      const toast = document.createElement('div');
      toast.id = 'v2UndoToast';
      toast.className = 'pointer-events-auto w-full bg-slate-900 text-white rounded-2xl border-2 border-[#fbd043] shadow-xl overflow-hidden animate-pop';
      toast.innerHTML = `
        <div class="px-3.5 py-2.5 flex items-center justify-between gap-2">
          <div class="text-xs font-extrabold leading-tight">
            🐷 Guardou <span class="text-[#fbd043]">${formatBRL(amount)}</span> no cofrinho!
          </div>
          <button
            onclick="undoLastDeposit()"
            class="shrink-0 px-3 py-1.5 rounded-xl bg-[#fbd043] text-slate-950 font-black text-xs border border-[#1a1a1a] cursor-pointer hover:brightness-105"
          >
            ↩ Desfazer
          </button>
        </div>
        <div class="h-1 bg-slate-700 w-full">
          <div class="h-full bg-[#fbd043] undo-progress-bar"></div>
        </div>
      `;
      container.appendChild(toast);

      _undoToastTimer = setTimeout(() => {
        clearUndoDepositToast();
        state.lastDepositUndo = null;
      }, 5000);
    }

    function clearUndoDepositToast() {
      if (_undoToastTimer) {
        clearTimeout(_undoToastTimer);
        _undoToastTimer = null;
      }
      const existing = document.getElementById('v2UndoToast');
      if (existing) existing.remove();
    }

    function openModal(htmlContent) {
      const overlay = document.getElementById('modalOverlay');
      overlay.innerHTML = `<div class="animate-pop w-full max-w-[345px]">${htmlContent}</div>`;
      overlay.classList.remove('hidden');
      overlay.onclick = (e) => {
        if (e.target === overlay) closeModal();
      };
    }

    function closeModal() {
      if (typeof detachPinKeyboard === 'function') detachPinKeyboard();
      const overlay = document.getElementById('modalOverlay');
      overlay.classList.add('hidden');
      overlay.innerHTML = '';
      overlay.onclick = null;
    }

    function spawnCoinsEffect() {
      const screen = document.getElementById('phoneScreen');
      for (let i = 0; i < 7; i++) {
        const coin = document.createElement('div');
        coin.className = 'coin-particle text-2xl';
        coin.textContent = '🪙';
        coin.style.left = (22 + Math.random() * 56) + '%';
        coin.style.top = (30 + Math.random() * 18) + '%';
        coin.style.animationDelay = (i * 0.06) + 's';
        screen.appendChild(coin);
        setTimeout(() => coin.remove(), 1100);
      }
    }

    // Classificação visual das transações para o Extrato Infantil e Relatório Parental (H06)
    function getTransactionVisual(t) {
      const lbl = (t.label || '').toLowerCase();
      if (t.type === 'in') {
        let icon = '💵';
        let tag = 'Entrada';
        if (lbl.includes('miss')) { icon = '🏆'; tag = 'Missão'; }
        else if (lbl.includes('jogo') || lbl.includes('mercado')) { icon = '🎮'; tag = 'Minijogo'; }
        return {
          icon,
          tag,
          sign: '+',
          iconBg: 'bg-emerald-100 border-emerald-300',
          amountClass: 'text-emerald-700',
          tagClass: 'bg-emerald-100 text-emerald-800'
        };
      }
      if (t.type === 'save') {
        return {
          icon: '🐷',
          tag: 'Cofrinho',
          sign: '→',
          iconBg: 'bg-sky-100 border-sky-300',
          amountClass: 'text-sky-700',
          tagClass: 'bg-sky-100 text-sky-800'
        };
      }
      return {
        icon: '🛍️',
        tag: 'Loja',
        sign: '-',
        iconBg: 'bg-rose-100 border-rose-300',
        amountClass: 'text-rose-600',
        tagClass: 'bg-rose-100 text-rose-700'
      };
    }
    const v2GetTransactionVisual = getTransactionVisual;

    // Botão "Voltar" padronizado com área de toque ampliada (H05)
    function renderBackButton(label = 'Voltar') {
      return `
            <button onclick="navigate('home')" class="min-h-[42px] px-3.5 rounded-full bg-white cartoon-btn text-xs font-extrabold text-slate-900 flex items-center gap-1 shrink-0">
              <span>←</span><span>${label}</span>
            </button>`;
    }

    function navigate(screenName) {
      playSound('click');
      try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
      state.currentScreen = screenName;
      if (screenName === 'minigame') {
        state.minigame = { roundIndex: 0, score: 0, answered: false, selectedIdx: null, finished: false };
      }
      render();

      // Melhorias V2: Tutorial rápido na 1ª entrada do Minijogo (H03) + narração automática (RU02)
      if (screenName === 'minigame') {
        if (!state.minigameTutorialSeen) {
          state.minigameTutorialSeen = true;
          setTimeout(() => openMinigameHelpModal(true), 120);
        } else if (state.autoNarration) {
          setTimeout(() => speakMinigameRound(true), 280);
        }
      } else if (screenName === 'missions' && state.autoNarration && !state.visitedVoiceScreens.missions) {
        state.visitedVoiceScreens.missions = true;
        setTimeout(() => {
          speakText('Painel de Missões! Toque no botão amarelo em qualquer missão para ouvir a tarefa em voz alta.', true);
        }, 280);
      }
    }
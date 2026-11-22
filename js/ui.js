    /* =========================================================================
       6. UTILITÁRIOS DE UI 
       ========================================================================= */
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

    function openModal(htmlContent) {
      const overlay = document.getElementById('modalOverlay');
      overlay.innerHTML = `<div class="animate-pop w-full max-w-[345px]">${htmlContent}</div>`;
      overlay.classList.remove('hidden');
    }

    function closeModal() {
      const overlay = document.getElementById('modalOverlay');
      overlay.classList.add('hidden');
      overlay.innerHTML = '';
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

    // Botão "Voltar" padrão, reaproveitado pelas telas Cofrinho, Missões, Loja e Minijogo
    // (antes era um trecho de HTML quase idêntico repetido em cada tela)
    function renderBackButton(label = 'Voltar') {
      return `
            <button onclick="navigate('home')" class="h-10 px-3 rounded-full bg-white cartoon-btn text-xs font-extrabold text-slate-900 flex items-center gap-1">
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
    }


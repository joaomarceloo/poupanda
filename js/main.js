    /* =========================================================================
       9. RENDERIZAÇÃO PRINCIPAL E CICLO DE VIDA DO APP
       ========================================================================= */
    function resetDemoState() {
      playSound('click');
      state = createInitialState();
      closeModal();
      render();
      showToast('Protótipo reiniciado para o estado inicial!', 'info');
    }

    function render() {
      const root = document.getElementById('appRoot');
      const screen = document.getElementById('phoneScreen');
      const statusBar = document.getElementById('statusBar');

      if (state.currentScreen === 'parent') {
        screen.classList.remove('sky-clouds');
        screen.classList.add('bg-slate-900');
        statusBar.className = 'flex items-center justify-between px-5 pt-2.5 pb-1 text-[11px] font-extrabold text-white/90 select-none z-30 shrink-0 bg-slate-900';
      } else {
        screen.classList.add('sky-clouds');
        screen.classList.remove('bg-slate-900');
        statusBar.className = 'flex items-center justify-between px-5 pt-2.5 pb-1 text-[11px] font-extrabold text-slate-900/80 select-none z-30 shrink-0';
      }

      switch (state.currentScreen) {
        case 'welcome':  root.innerHTML = renderWelcomeScreen(); break;
        case 'home':     root.innerHTML = renderHomeScreen(); break;
        case 'piggy':    root.innerHTML = renderPiggyScreen(); break;
        case 'missions': root.innerHTML = renderMissionsScreen(); break;
        case 'shop':     root.innerHTML = renderShopScreen(); break;
        case 'minigame': root.innerHTML = renderMinigameScreen(); break;
        case 'parent':   root.innerHTML = renderParentScreen(); break;
        default:         root.innerHTML = renderWelcomeScreen();
      }

      // Reseta flag de celebração após renderizar para não repetir em navegações futuras
      if (state.celebrateTick > 0) {
        setTimeout(() => { state.celebrateTick = 0; }, 1300);
      }

    }

    // Relógio realista na barra do celular
    function updateClock() {
      const el = document.getElementById('statusClock');
      if (!el) return;
      const now = new Date();
      el.textContent = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    }

    window.addEventListener('load', () => {
      updateClock();
      setInterval(updateClock, 30000);
      render();
    });

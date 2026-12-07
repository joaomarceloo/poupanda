/* =========================================================================
       1. ÁUDIO SINTETIZADO (Web Audio API) E NARRAÇÃO EM VOZ (pt-BR / RU02)
       ========================================================================= */
    let soundEnabled = true;
    let audioCtx = null;

    function getAudioCtx() {
      try {
        if (!audioCtx) {
          const Ctx = window.AudioContext || window.webkitAudioContext;
          if (Ctx) audioCtx = new Ctx();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume();
        }
        return audioCtx;
      } catch (e) {
        return null;
      }
    }

    function playSound(type) {
      if (!soundEnabled) return;
      try {
        const ctx = getAudioCtx();
        if (!ctx) return;
        const now = ctx.currentTime;

        if (type === 'click') {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(520, now);
          osc.frequency.exponentialRampToValueAtTime(680, now + 0.06);
          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.07);
        } else if (type === 'coin') {
          [987.77, 1318.51].forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now + i * 0.09);
            gain.gain.setValueAtTime(0.18, now + i * 0.09);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.28);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + i * 0.09);
            osc.stop(now + i * 0.09 + 0.3);
          });
        } else if (type === 'celebrate') {
          [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now + i * 0.085);
            gain.gain.setValueAtTime(0.16, now + i * 0.085);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.085 + 0.32);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + i * 0.085);
            osc.stop(now + i * 0.085 + 0.34);
          });
        } else if (type === 'error') {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(280, now);
          osc.frequency.exponentialRampToValueAtTime(190, now + 0.22);
          gain.gain.setValueAtTime(0.15, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.25);
        }
      } catch (e) {
        // Silencia falhas em navegadores sem suporte a Web Audio
      }
    }

    // silentAuto = true evita som de clique e toast repetitivo na narração automática (RU02)
    function speakText(text, silentAuto = false) {
      if (!silentAuto) playSound('click');
      try {
        if (!('speechSynthesis' in window)) {
          if (!silentAuto) showToast('Narração de voz não suportada neste navegador.', 'info');
          return;
        }
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'pt-BR';
        utter.rate = 0.98;
        utter.pitch = 1.08;
        const voices = window.speechSynthesis.getVoices();
        const ptVoice = voices.find(v => v.lang && v.lang.toLowerCase().includes('pt-br')) ||
                        voices.find(v => v.lang && v.lang.toLowerCase().startsWith('pt'));
        if (ptVoice) utter.voice = ptVoice;
        window.speechSynthesis.speak(utter);
        if (!silentAuto) showToast('🔊 Ouvindo narração do PouPanda...', 'info');
      } catch (e) {
        if (!silentAuto) showToast('Não foi possível iniciar o áudio agora.', 'info');
      }
    }

    function toggleSound() {
      soundEnabled = !soundEnabled;
      const btn = document.getElementById('btnSoundToggle');
      if (btn) btn.textContent = soundEnabled ? '🔊 Sons: Ligados' : '🔇 Sons: Desligados';
      if (soundEnabled) playSound('click');
    }
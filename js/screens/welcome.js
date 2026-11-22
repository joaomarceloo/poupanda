    // ---------- TELA 1: BOAS-VINDAS / ESCOLHA DE PERFIL ----------
    function renderWelcomeScreen() {
      const child = getActiveChild();
      return `
      <div class="flex-1 flex flex-col items-center justify-between px-5 pt-3 pb-5 app-scroll">
        <!-- Título superior -->
        <div class="text-center mt-1">
          <h1 class="font-display text-[32px] font-bold tracking-wide text-[#4c7c15] leading-none drop-shadow-sm">
            SEJA BEM-VINDO!
          </h1>
          <p class="font-display text-lg font-semibold text-slate-900 tracking-wider mt-1">
            MUNDO POUPANDA
          </p>
        </div>

        <!-- Mascote Panda com óculos vermelhos lendo livro verde -->
        <div class="my-1 animate-panda-float">
          ${svgPandaReading()}
        </div>

        <!-- Cards grandes: Sou Criança (Verde) e Área dos Pais (Amarelo) -->
        <div class="w-full grid grid-cols-2 gap-3.5">
          <button
            onclick="enterChildProfile()"
            class="cartoon-btn bg-[#84be3c] rounded-[22px] p-3.5 flex flex-col items-center text-center"
          >
            <!-- Ícone vetorial de crianças -->
            <svg viewBox="0 0 80 62" class="w-16 h-12 mb-1.5" fill="none" stroke="#1a1a1a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="27" cy="22" r="12" />
              <path d="M16 19 Q27 11 38 19" />
              <path d="M12 52 C12 40 42 40 42 52" />
              <circle cx="53" cy="23" r="11.5" />
              <path d="M43 21 Q53 13 63 21" />
              <path d="M64 19 Q70 23 66 29" />
              <path d="M39 52 C39 41 67 41 67 52" />
            </svg>
            <span class="font-display text-[17px] font-bold text-slate-950 leading-tight">Sou Criança</span>
            <span class="text-[11px] font-bold text-slate-900/90 mt-1 leading-tight">
              Aprenda a ganhar &amp; economizar!
            </span>
          </button>

          <button
            onclick="openPinModal()"
            class="cartoon-btn bg-[#fbd043] rounded-[22px] p-3.5 flex flex-col items-center text-center"
          >
            <!-- Ícone vetorial de pais -->
            <svg viewBox="0 0 80 62" class="w-16 h-12 mb-1.5" fill="none" stroke="#1a1a1a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="26" cy="21" r="10.5" />
              <path d="M16 17 Q26 8 36 17" />
              <path d="M11 52 C11 38 41 38 41 52" />
              <circle cx="55" cy="22" r="10" />
              <circle cx="55" cy="9" r="4" />
              <path d="M41 52 C41 39 69 39 69 52" />
            </svg>
            <span class="font-display text-[17px] font-bold text-slate-950 leading-tight">Área dos Pais</span>
            <span class="text-[11px] font-bold text-slate-900/90 mt-1 leading-tight">
              Gerencie contas &amp; defina metas!
            </span>
          </button>
        </div>

        <!-- Rodapé de apoio e troca de perfil -->
        <div class="w-full text-center space-y-2.5 mt-3">
          <p class="text-[13px] font-extrabold text-slate-900">
            Selecione qual perfil deseja acessar
          </p>
          <p class="text-xs font-bold text-slate-800">
            Perfil infantil ativo: <span class="text-[#004b87] font-extrabold">${child.fullName} (${child.age} anos)</span>
          </p>
          <p class="text-[13px] font-bold text-slate-800">
            Não possui uma conta?
            <button onclick="openSwitchProfileModal()" class="text-[#007cc3] underline font-extrabold hover:text-[#004b87] cursor-pointer">
              Criar Login / Trocar
            </button>
          </p>
          <div class="flex items-center justify-center gap-3 pt-0.5">
            <button
              onclick="openHelpModal()"
              class="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-slate-900 bg-white/70 hover:bg-white px-3.5 py-1.5 rounded-full border border-slate-900/20 cursor-pointer transition"
            >
              <span class="w-5 h-5 rounded-full bg-[#007cc3] text-white text-xs flex items-center justify-center font-black">?</span>
              <span>Precisa de ajuda?</span>
            </button>
            <button
              onclick="speakText('Seja bem-vindo ao Mundo PouPanda! Toque no botão verde se você é criança, ou no botão amarelo para a área dos pais.')"
              class="w-9 h-9 rounded-full bg-white cartoon-btn flex items-center justify-center text-base"
              title="Ouvir instruções em áudio"
              aria-label="Ouvir instruções"
            >🔊</button>
          </div>
        </div>
      </div>`;
    }


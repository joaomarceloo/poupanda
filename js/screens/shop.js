// ---------- TELA 5: LOJA / PERSONALIZE SEU PANDA (RU05) ----------
    function renderShopScreen() {
      const child = getActiveChild();

      const gridItems = SHOP_ITEMS.map(item => {
        const owned = child.ownedItems.includes(item.id);
        const equipped = child.equippedItems[item.slot] === item.id;
        const canAfford = child.balance >= item.price;
        const missing = +(item.price - child.balance).toFixed(2);

        let buttonHtml = '';
        if (owned) {
          buttonHtml = equipped
            ? `<button onclick="toggleEquipItem('${item.id}')" class="w-full py-1.5 rounded-full bg-[#4c7c15] text-white text-[10px] font-black tracking-wide cursor-pointer">USANDO ✓</button>`
            : `<button onclick="toggleEquipItem('${item.id}')" class="w-full py-1.5 rounded-full bg-[#84be3c] text-slate-950 text-[10px] font-black tracking-wide border border-[#1a1a1a] cursor-pointer">EQUIPAR</button>`;
        } else if (canAfford) {
          buttonHtml = `<button onclick="openPurchaseConfirmModal('${item.id}')" class="w-full py-1.5 rounded-full bg-[#004b87] hover:bg-[#003663] text-white text-[10px] font-black tracking-wide cursor-pointer transition">COMPRAR</button>`;
        } else {
          // Melhoria 4 (Prob. 3): Etiqueta "Faltam R$ X,XX" clara e legível no card bloqueado
          buttonHtml = `<button onclick="openLockedItemFeedback('${item.id}')" class="w-full py-1.5 px-1 rounded-full bg-amber-100 border border-amber-500 text-amber-950 text-[9.5px] font-black leading-none cursor-pointer">🔒 Faltam ${formatBRL(missing)}</button>`;
        }

        return `
        <div class="bg-white rounded-2xl p-2 flex flex-col items-center justify-between shadow-sm border-2 ${owned ? 'border-emerald-400' : (!canAfford ? 'border-amber-300 bg-slate-50/95' : 'border-white')} relative">
          ${equipped ? `<span class="absolute top-1.5 right-1.5 text-[10px] bg-emerald-500 text-white rounded-full w-5 h-5 flex items-center justify-center font-black z-10">✓</span>` : ''}

          <div class="w-full aspect-square rounded-xl bg-[#6ec4d2]/75 flex items-center justify-center mb-1.5 relative overflow-hidden ${!owned && !canAfford ? 'opacity-80' : ''}">
            <div class="${!owned && !canAfford ? 'grayscale-[45%]' : ''}">
              ${svgShopItem(item.id)}
            </div>
            ${!owned && !canAfford ? `
              <span class="absolute bottom-1 left-1 right-1 bg-slate-900/85 text-[#fbd043] text-[8.5px] font-black text-center py-0.5 rounded-md leading-tight">
                Faltam ${formatBRL(missing)}
              </span>
            ` : ''}
          </div>

          <div class="text-[10px] font-extrabold text-slate-800 text-center leading-tight line-clamp-1 mb-0.5">
            ${item.name}
          </div>

          <div class="flex items-center justify-center gap-1 mb-1.5">
            ${svgCoin('w-4 h-4')}
            <span class="text-[11px] font-black underline text-slate-900">${item.price.toFixed(2).replace('.', ',')}</span>
          </div>

          ${buttonHtml}
        </div>`;
      }).join('');

      return `
      <div class="flex-1 flex flex-col px-3.5 pt-1.5 pb-4 overflow-hidden">
        <!-- Topo padronizado (H05) -->
        <div class="v2-header mb-1 shrink-0">
          ${renderBackButton()}
          <span class="text-[11px] font-extrabold text-slate-800 bg-white/85 px-2.5 py-1 rounded-full border border-slate-900/15 truncate">
            🛡️ Compra Segura
          </span>
          <button
            onclick="speakText('Loja Personalize seu Panda! Seu saldo livre é de ${formatBRL(child.balance)}. Nos itens com cadeado, você já vê quantos reais ainda faltam. Antes de comprar, sempre perguntamos se você quer confirmar!')"
            class="v2-audio-btn"
            aria-label="Ouvir loja do panda"
          >
            <span class="text-base">🔊</span><span>Ouvir</span>
          </button>
        </div>

        <!-- Título verde sublinhado em 2 linhas -->
        <div class="text-center mb-2 shrink-0">
          <div class="font-display text-[22px] font-bold tracking-wide title-green-underline">PERSONALIZE</div><br/>
          <div class="font-display text-[22px] font-bold tracking-wide title-green-underline mt-0.5">SEU PANDA</div>
        </div>

        <!-- Painel Turquesa da Loja com Cabeçalho Azul Vivo -->
        <div class="flex-1 bg-[#18b3cf] rounded-[26px] shadow-xl overflow-hidden flex flex-col border-2 border-[#004b87]/30">
          <div class="bg-[#007cc3] py-2.5 px-4 flex items-center justify-center shadow-md shrink-0">
            <div class="relative flex items-center bg-[#004b87] rounded-full pl-10 pr-5 py-1">
              <div class="absolute -left-2.5">
                ${svgCoin('w-11 h-11')}
              </div>
              <span class="font-display text-lg font-bold italic text-white tracking-wide">
                ${formatBRL(child.balance)}
              </span>
            </div>
          </div>

          <div class="flex-1 p-2.5 grid grid-cols-3 gap-2 app-scroll content-start">
            ${gridItems}
          </div>
        </div>
      </div>`;
    }
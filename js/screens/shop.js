    // ---------- TELA 5: LOJA / PERSONALIZE SEU PANDA (RU05) ----------
    function renderShopScreen() {
      const child = getActiveChild();

      const gridItems = SHOP_ITEMS.map(item => {
        const owned = child.ownedItems.includes(item.id);
        const equipped = child.equippedItems[item.slot] === item.id;
        const canAfford = child.balance >= item.price;
        const missing = item.price - child.balance;

        let buttonHtml = '';
        if (owned) {
          buttonHtml = equipped
            ? `<button onclick="toggleEquipItem('${item.id}')" class="w-full py-1 rounded-full bg-[#4c7c15] text-white text-[10px] font-black tracking-wide cursor-pointer">USANDO ✓</button>`
            : `<button onclick="toggleEquipItem('${item.id}')" class="w-full py-1 rounded-full bg-[#84be3c] text-slate-950 text-[10px] font-black tracking-wide border border-[#1a1a1a] cursor-pointer">EQUIPAR</button>`;
        } else if (canAfford) {
          buttonHtml = `<button onclick="openPurchaseConfirmModal('${item.id}')" class="w-full py-1 rounded-full bg-[#004b87] hover:bg-[#003663] text-white text-[10px] font-black tracking-wide cursor-pointer transition">COMPRAR</button>`;
        } else {
          // Restrição visual (RU05): bloqueado com cadeado informando quanto falta
          buttonHtml = `<button onclick="openLockedItemFeedback('${item.id}')" class="w-full py-1 rounded-full bg-slate-300 text-slate-700 text-[9px] font-black tracking-tight cursor-pointer">🔒 Falta ${formatBRL(missing)}</button>`;
        }

        return `
        <div class="bg-white rounded-2xl p-2 flex flex-col items-center justify-between shadow-sm border ${owned ? 'border-emerald-400' : (!canAfford ? 'border-slate-300 opacity-90' : 'border-white')} relative">
          ${!owned && !canAfford ? `<span class="absolute top-1.5 right-1.5 text-xs bg-slate-900/80 text-white rounded-full w-5 h-5 flex items-center justify-center" title="Saldo insuficiente">🔒</span>` : ''}
          ${equipped ? `<span class="absolute top-1.5 right-1.5 text-[10px] bg-emerald-500 text-white rounded-full w-5 h-5 flex items-center justify-center font-black">✓</span>` : ''}

          <div class="w-full aspect-square rounded-xl bg-[#6ec4d2]/75 flex items-center justify-center mb-1.5 ${!owned && !canAfford ? 'grayscale-[45%]' : ''}">
            ${svgShopItem(item.id)}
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
        <!-- Topo com Voltar e Áudio -->
        <div class="flex items-center justify-between mb-1 shrink-0">
          ${renderBackButton()}
          <span class="text-[11px] font-extrabold text-slate-800 bg-white/80 px-2.5 py-1 rounded-full">
            🛡️ Compra Segura Ativa
          </span>
          <button
            onclick="speakText('Loja Personalize seu Panda! Seu saldo é de ${formatBRL(child.balance)}. Itens com cadeado precisam de mais moedas. Antes de comprar, sempre mostramos se o gasto atrasa sua meta!')"
            class="w-9 h-9 rounded-full bg-white cartoon-btn flex items-center justify-center text-base"
            aria-label="Ouvir loja do panda"
          >🔊</button>
        </div>

        <!-- Título verde sublinhado em 2 linhas (fiel à Tela 5 do Canva) -->
        <div class="text-center mb-2.5 shrink-0">
          <div class="font-display text-[23px] font-bold tracking-wide title-green-underline">PERSONALIZE</div><br/>
          <div class="font-display text-[23px] font-bold tracking-wide title-green-underline mt-0.5">SEU PANDA</div>
        </div>

        <!-- Painel Turquesa da Loja com Cabeçalho Azul Vivo -->
        <div class="flex-1 bg-[#18b3cf] rounded-[26px] shadow-xl overflow-hidden flex flex-col border-2 border-[#004b87]/30">
          <!-- Topo Azul Vivo com Moeda Grande + Saldo -->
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

          <!-- Grade 3x3 de itens -->
          <div class="flex-1 p-2.5 grid grid-cols-3 gap-2 app-scroll content-start">
            ${gridItems}
          </div>
        </div>
      </div>`;
    }


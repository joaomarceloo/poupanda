/* =========================================================================
       4. ESTADO GLOBAL COMPARTILHADO (CRIANÇA <-> PAIS EM TEMPO REAL)
       ========================================================================= */
    function createInitialState() {
      return {
        currentScreen: 'welcome', // welcome | home | piggy | missions | shop | minigame | parent
        parentTab: 'missions',    // missions | allowance | report
        activeProfileId: 'sofia',
        pandaMessage: 'Oi! Vamos cuidar das nossas moedinhas hoje?',
        celebrateTick: 0,
        // Configurações V2 (Etapa 6: RU02, H02, H03, H04)
        autoNarration: true,
        minigameTutorialSeen: false,
        visitedVoiceScreens: {},
        parentPin: '1234',
        parentPinHint: 'Sequência simples de 1 até 4',
        lastDepositUndo: null,
        minigame: {
          roundIndex: 0,
          score: 0,
          answered: false,
          selectedIdx: null,
          finished: false
        },
        profiles: {
          sofia: {
            id: 'sofia',
            name: 'Sofia',
            fullName: 'Sofia Mendes',
            age: 10,
            grade: '5º ano EF',
            level: 5,
            balance: 35,
            piggyBank: 45,
            energy: 78,
            yieldStat: 56,
            totalSpent: 15,
            totalSaved: 45,
            goal: {
              title: 'Patins Azul',
              icon: '🛼',
              target: 80,
              approved: true
            },
            pendingGoal: null,
            ownedItems: ['socks'],
            equippedItems: { head: null, eyes: null, top: null, bottom: null, feet: null },
            missions: [
              { id: 'm1', title: 'Arrumar a cama', reward: 5, icon: '🛏️', status: 'ready' },
              { id: 'm2', title: 'Fazer a tarefa de casa', reward: 10, icon: '📚', status: 'pending' },
              { id: 'm3', title: 'Guardar os brinquedos', reward: 5, icon: '🧸', status: 'pending' },
              { id: 'm4', title: 'Ler 10 páginas de um livro', reward: 8, icon: '📖', status: 'pending' }
            ],
            transactions: [
              { id: 't1', type: 'in',   label: 'Mesada da semana', amount: 30, date: 'Hoje, 09:00' },
              { id: 't2', type: 'save', label: 'Depósito no Cofrinho', amount: 15, date: 'Ontem' },
              { id: 't3', type: 'in',   label: 'Missão: Escovar os dentes', amount: 10, date: 'Ontem' },
              { id: 't4', type: 'out',  label: 'Loja: Meias Rosas', amount: 10, date: 'Há 2 dias' }
            ],
            minigameStats: { played: 2, bestScore: 3, lastScore: 2 }
          },
          lucas: {
            id: 'lucas',
            name: 'Lucas',
            fullName: 'Lucas Oliveira',
            age: 7,
            grade: '2º ano EF',
            level: 2,
            balance: 20,
            piggyBank: 25,
            energy: 70,
            yieldStat: 50,
            totalSpent: 10,
            totalSaved: 25,
            goal: {
              title: 'Bola de Futebol',
              icon: '⚽',
              target: 50,
              approved: true
            },
            pendingGoal: null,
            ownedItems: [],
            equippedItems: { head: null, eyes: null, top: null, bottom: null, feet: null },
            missions: [
              { id: 'lm1', title: 'Arrumar a cama', reward: 5, icon: '🛏️', status: 'ready' },
              { id: 'lm2', title: 'Guardar os carrinhos', reward: 5, icon: '🚗', status: 'pending' },
              { id: 'lm3', title: 'Comer todas as frutas', reward: 6, icon: '🍎', status: 'pending' },
              { id: 'lm4', title: 'Ler 5 páginas com a mamãe', reward: 8, icon: '📖', status: 'pending' }
            ],
            transactions: [
              { id: 'lt1', type: 'in',   label: 'Mesada semanal', amount: 20, date: 'Hoje, 10:15' },
              { id: 'lt2', type: 'save', label: 'Guardei no Cofrinho', amount: 10, date: 'Ontem' }
            ],
            minigameStats: { played: 1, bestScore: 2, lastScore: 2 }
          }
        }
      };
    }

    let state = createInitialState();

    function getActiveChild() {
      return state.profiles[state.activeProfileId];
    }

    function formatBRL(val) {
      return 'R$ ' + Number(val).toFixed(2).replace('.', ',');
    }

    function addTransaction(child, type, label, amount) {
      const tx = {
        id: 'tx_' + Date.now() + Math.random().toString(16).slice(2, 5),
        type,
        label,
        amount,
        date: 'Agora'
      };
      child.transactions.unshift(tx);
      return tx;
    }
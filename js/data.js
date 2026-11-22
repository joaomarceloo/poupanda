    /* =========================================================================
       2. CATÁLOGO DE ITENS DA LOJA 
       ========================================================================= */
    const SHOP_ITEMS = [
      { id: 'short',   name: 'Short Esportivo',   price: 15, slot: 'bottom', badge: 'Esporte' },
      { id: 'striped', name: 'Camisa Listrada',   price: 20, slot: 'top',    badge: 'Clássica' },
      { id: 'tank',    name: 'Regata Azul',       price: 12, slot: 'top',    badge: 'Leve' },
      { id: 'cap',     name: 'Boné Vermelho',     price: 18, slot: 'head',   badge: 'Estilo' },
      { id: 'jeans',   name: 'Calça Jeans',       price: 25, slot: 'bottom', badge: 'Casual' },
      { id: 'socks',   name: 'Meias Rosas',       price: 10, slot: 'feet',   badge: 'Conforto' },
      { id: 'blouse',  name: 'Blusa Lilás',       price: 22, slot: 'top',    badge: 'Fofa' },
      { id: 'glasses', name: 'Óculos Estilosos',  price: 30, slot: 'eyes',   badge: 'Descolado' },
      { id: 'skirt',   name: 'Saia Estrela Rara', price: 45, slot: 'bottom', badge: 'Rara ⭐' }
    ];

    /* =========================================================================
       3. DESAFIOS DO MINIJOGO: MERCADINHO DO POUPANDA (RF04)
       ========================================================================= */
    const MINIGAME_ROUNDS = [
      {
        badge: 'Rodada 1 de 3 • Lanche da Escola',
        sceneEmoji: '🍎 🧃 🍬',
        title: 'Necessidade ou Desejo Impulsivo?',
        question: 'Você tem R$ 10,00 para o lanche da escola. Está com fome e quer guardar um pouco para sua meta. Qual é a escolha mais inteligente?',
        options: [
          {
            label: 'Comprar lanche nutritivo (R$ 6,00) e guardar R$ 4,00 no cofrinho.',
            correct: true,
            feedback: 'Excelente! Você matou a fome com equilíbrio e ainda aproximou sua meta no cofrinho.'
          },
          {
            label: 'Gastar todos os R$ 10,00 em figurinhas brilhantes e ficar sem lanche.',
            correct: false,
            feedback: 'Ops! Comprar só por impulso deixa a necessidade de lado e zera seu dinheiro.'
          },
          {
            label: 'Comprar 5 pacotes de bala (R$ 10,00) só porque a embalagem é colorida.',
            correct: false,
            feedback: 'Cuidado com propagandas! Isso é desejo impulsivo e não sobra nada para poupar.'
          }
        ]
      },
      {
        badge: 'Rodada 2 de 3 • Caixa do Mercadinho',
        sceneEmoji: '🍌 🥛 💵',
        title: 'Desafio do Troco Certo!',
        question: 'No Mercadinho do PouPanda, você comprou uma fruta por R$ 3,00 e um suco por R$ 4,00. Pagou com uma nota de R$ 10,00. Quanto deve receber de troco?',
        options: [
          {
            label: 'R$ 2,00 de troco',
            correct: false,
            feedback: 'Quase! R$ 3,00 + R$ 4,00 = R$ 7,00. Faltou R$ 1,00 no seu troco!'
          },
          {
            label: 'R$ 3,00 de troco',
            correct: true,
            feedback: 'Na mosca! R$ 3 + R$ 4 = R$ 7,00. Pagando com R$ 10,00, sobram R$ 3,00 certinhos!'
          },
          {
            label: 'R$ 5,00 de troco',
            correct: false,
            feedback: 'Opa, isso é troco demais! R$ 10,00 menos R$ 7,00 dá R$ 3,00.'
          }
        ]
      },
      {
        badge: 'Rodada 3 de 3 • Jogo Online Seguro',
        sceneEmoji: '🎰 🛡️',
        title: 'Cuidado com Roletas de Aposta!',
        question: 'Em um jogo online aparece uma "Roleta da Sorte": pague R$ 20,00 para girar e talvez ganhar um prêmio raro — mas você pode perder tudo. O que fazer?',
        options: [
          {
            label: 'Apostar todo o dinheiro do cofrinho esperando ter sorte.',
            correct: false,
            feedback: 'Perigo! Roletas e apostas ("bets") são feitas para fazer você perder suas economias.'
          },
          {
            label: 'Recusar a roleta e continuar poupando com segurança para sua meta real.',
            correct: true,
            feedback: 'Parabéns, guardião financeiro! Poupar com planejamento sempre vence jogos de sorte.'
          },
          {
            label: 'Girar só uma vez mesmo sem saber as chances de ganhar.',
            correct: false,
            feedback: 'Mesmo "só uma vez" pode virar hábito de aposta e atrasar muito sua meta.'
          }
        ]
      }
    ];


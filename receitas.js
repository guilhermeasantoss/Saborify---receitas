// ==================== DADOS DAS RECEITAS ====================

const receitas = {
  doces: [
    {
      titulo: 'Mousse de Morango',
      ingredientes: [
        { img: 'https://img.icons8.com/color/96/strawberry.png', texto: '400g de morangos frescos' },
        { img: 'https://img.icons8.com/color/96/milk-bottle.png', texto: '1 caixa de creme de leite (200g)' },
        { img: 'img/condensed-milk.png', texto: '1 lata de leite condensado (395g)' },
        { img: 'img/pudding.png', texto: '1 envelope de gelatina sem sabor (12g)' },
        { img: 'https://img.icons8.com/color/96/sugar.png', texto: '2 colheres de sopa de açúcar' },
        { img: 'img/glass-of-water.png', texto: '5 colheres de sopa de água quente' }
      ],
      preparo: [
        'Lave e retire os cabinhos dos morangos. Reserve alguns para decorar.',
        'Bata os morangos no liquidificador com o açúcar até virar um purê.',
        'Dissolva a gelatina na água quente e misture bem.',
        'No liquidificador, adicione o leite condensado, o creme de leite e a gelatina dissolvida ao purê de morango.',
        'Bata tudo por 2 minutos até ficar homogêneo.',
        'Despeje em taças ou em uma forma e leve à geladeira por no mínimo 3 horas.',
        'Decore com os morangos reservados e sirva gelado.'
      ],
      info: 'Tempo de preparo: 20 min + 3h de geladeira | Porções: 6'
    },
    {
      titulo: 'Bolo de Cenoura',
      ingredientes: [
        { img: 'https://img.icons8.com/color/96/carrot.png', texto: '3 cenouras médias descascadas e picadas' },
        { img: 'https://img.icons8.com/color/96/eggs.png', texto: '3 ovos inteiros' },
        { img: 'https://img.icons8.com/color/96/sugar.png', texto: '2 xícaras de açúcar' },
        { img: 'https://img.icons8.com/color/96/olive-oil.png', texto: '1 xícara de óleo de soja' },
        { img: 'img/flour.png', texto: '2 xícaras de farinha de trigo' },
        { img: 'img/yeast.png', texto: '1 colher de sopa de fermento em pó' },
        { img: 'img/chocolate-bar.png', texto: '4 colheres de sopa de chocolate em pó (cobertura)' },
        { img: 'https://img.icons8.com/color/96/butter.png', texto: '2 colheres de sopa de manteiga (cobertura)' },
        { img: 'https://img.icons8.com/color/96/milk.png', texto: '5 colheres de sopa de leite (cobertura)' }
      ],
      preparo: [
        'Preaqueça o forno a 180°C e unte uma forma com manteiga e farinha.',
        'No liquidificador, bata as cenouras, os ovos e o óleo até ficar homogêneo.',
        'Transfira para uma tigela e adicione o açúcar, misturando bem.',
        'Acrescente a farinha de trigo aos poucos, mexendo delicadamente.',
        'Por último, adicione o fermento e misture com cuidado.',
        'Despeje na forma e asse por 35 a 40 minutos. Faça o teste do palito.',
        'Para a cobertura: misture o chocolate, a manteiga e o leite em uma panela e leve ao fogo médio, mexendo até engrossar.',
        'Despeje a cobertura quente sobre o bolo ainda na forma e sirva.'
      ],
      info: 'Tempo de preparo: 1 hora | Porções: 8 a 10'
    }
  ],
  salgados: [
    {
      titulo: 'Strogonoff de Frango',
      ingredientes: [
        { img: 'https://img.icons8.com/color/96/chicken.png', texto: '500g de peito de frango cortado em cubos' },
        { img: 'https://img.icons8.com/color/96/onion.png', texto: '1 cebola média picado' },
        { img: 'https://img.icons8.com/color/96/garlic.png', texto: '2 dentes de alho picados' },
        { img: 'https://img.icons8.com/color/96/butter.png', texto: '2 colheres de sopa de manteiga' },
        { img: 'https://img.icons8.com/color/96/milk-bottle.png', texto: '1 lata de creme de leite (300g)' },
        { img: 'img/ketchup.png', texto: '2 colheres de sopa de ketchup' },
        { img: 'https://img.icons8.com/color/96/mustard.png', texto: '1 colher de sopa de mostarda' },
        { img: 'https://img.icons8.com/color/96/mushroom.png', texto: '200g de champignon fatiado' },
        { img: 'https://img.icons8.com/color/96/salt.png', texto: 'Sal e pimenta-do-reino a gosto' },
        { img: 'https://img.icons8.com/color/96/parsley.png', texto: 'Salsinha picada para finalizar' }
      ],
      preparo: [
        'Tempere o frango com sal e pimenta.',
        'Em uma panela, derreta a manteiga e refogue a cebola e o alho até dourar.',
        'Adicione o frango e cozinhe até dourar bem.',
        'Acrescente o champignon e misture.',
        'Junte o ketchup e a mostarda, mexa bem.',
        'Abaixe o fogo e adicione o creme de leite, mexendo sem parar.',
        'Cozinhe por mais 5 minutos em fogo baixo.',
        'Finalize com salsinha picada e sirva com arroz e batata palha.'
      ],
      info: 'Tempo de preparo: 30 minutos | Porções: 4'
    },
    {
      titulo: 'Frango Assado',
      ingredientes: [
        { img: 'https://img.icons8.com/color/96/chicken.png', texto: '1 frango inteiro (aprox. 1,5kg)' },
        { img: 'https://img.icons8.com/color/96/garlic.png', texto: '4 dentes de alho amassados' },
        { img: 'img/lime.png', texto: 'Suco de 1 limão' },
        { img: 'img/olive-oil.png', texto: '3 colheres de sopa de azeite' },
        { img: 'https://img.icons8.com/color/96/paprika.png', texto: '1 colher de chá de páprica defumada' },
        { img: 'img/oregano.png', texto: '1 colher de chá de orégano' },
        { img: 'https://img.icons8.com/color/96/salt.png', texto: 'Sal e pimenta-do-reino a gosto' },
        { img: 'img/rosemary.png', texto: 'Ramos de alecrim a gosto' },
        { img: 'https://img.icons8.com/color/96/onion.png', texto: '1 cebola cortada em rodelas' }
      ],
      preparo: [
        'Misture o alho, limão, azeite, páprica, orégano, sal e pimenta formando uma pasta.',
        'Esfregue bem a pasta por todo o frango, inclusive por baixo da pele.',
        'Deixe marinar por pelo menos 1 hora na geladeira (ou de um dia para o outro).',
        'Preaqueça o forno a 200°C.',
        'Coloque as rodelas de cebola no fundo de uma assadeira e disponha o frango por cima.',
        'Adicione os ramos de alecrim ao redor.',
        'Cubra com papel alumínio e asse por 40 minutos.',
        'Retire o papel alumínio e asse por mais 30 minutos até dourar bem.',
        'Sirva com arroz, farofa ou legumes assados.'
      ],
      info: 'Tempo de preparo: 1h30 | Porções: 4 a 6'
    }
  ]
};

// ==================== SISTEMA DE ABAS ====================

document.addEventListener('DOMContentLoaded', () => {
  const abas = document.querySelectorAll('.aba-receita');
  const grid = document.querySelector('.receitas-grid');
  
  // Função para renderizar uma receita
  function renderizarReceita(receita) {
    const section = document.createElement('section');
    section.className = 'container';
    
    let html = `<h2>${receita.titulo}</h2>`;
    
    // Seção de ingredientes
    html += `
      <div class="secao-ingredientes">
        <p class="secao-titulo">Ingredientes</p>
        <div class="ingredientes-grid">
          ${receita.ingredientes.map(ing => `
            <div class="ingrediente">
              <img src="${ing.img}" alt="${ing.texto}">
              <span>${ing.texto}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    
    // Seção de preparo
    html += `
      <div class="secao-preparo">
        <p class="secao-titulo">Modo de Preparo</p>
        <ol>
          ${receita.preparo.map(passo => `<li>${passo}</li>`).join('')}
        </ol>
        <p class="info-receita">${receita.info}</p>
      </div>
    `;
    
    section.innerHTML = html;
    return section;
  }
  
  // Função para carregar receitas de um tipo
  function carregarReceitas(tipo) {
    grid.innerHTML = '';
    
    const receitasDoTipo = receitas[tipo] || [];
    
    if (receitasDoTipo.length === 0) {
      grid.innerHTML = '<p class="erro">Nenhuma receita encontrada.</p>';
      return;
    }
    
    receitasDoTipo.forEach(receita => {
      const receitaElement = renderizarReceita(receita);
      grid.appendChild(receitaElement);
    });
    
    // Adicionar botões de favorito
    adicionarBotoesFavorito();
    
    // Destacar tempo de preparo
    destacarTempoPreparo();
  }
  
  // Evento das abas
  abas.forEach(aba => {
    aba.addEventListener('click', () => {
      // Remover classe ativa de todas as abas
      abas.forEach(a => a.classList.remove('ativa'));
      // Adicionar classe ativa na aba clicada
      aba.classList.add('ativa');
      
      // Carregar receitas do tipo selecionado
      const tipo = aba.dataset.tipo;
      carregarReceitas(tipo);
    });
  });
  
  // Carregar receitas doces por padrão
  carregarReceitas('doces');
});

// ==================== SISTEMA DE FAVORITOS ====================

let favoritos = JSON.parse(localStorage.getItem('receitas-favoritas')) || [];

// Função para adicionar botões de favorito
function adicionarBotoesFavorito() {
  const containers = document.querySelectorAll('.receitas-grid .container');
  
  containers.forEach((container, index) => {
    const titulo = container.querySelector('h2')?.textContent || `Receita ${index + 1}`;
    
    // Criar botão favorito se não existir
    if (!container.querySelector('.btn-favorito')) {
      const btnFavorito = document.createElement('button');
      btnFavorito.className = 'btn-favorito';
      btnFavorito.innerHTML = favoritos.includes(titulo) ? '❤️ Remover dos Favoritos' : '🤍 Adicionar aos Favoritos';
      btnFavorito.dataset.receita = titulo;
      
      container.appendChild(btnFavorito);
      
      btnFavorito.addEventListener('click', () => {
        if (favoritos.includes(titulo)) {
          favoritos = favoritos.filter(f => f !== titulo);
          btnFavorito.innerHTML = '🤍 Adicionar aos Favoritos';
          mostrarNotificacao(`${titulo} removido dos favoritos!`, 'info');
        } else {
          favoritos.push(titulo);
          btnFavorito.innerHTML = '❤️ Remover dos Favoritos';
          mostrarNotificacao(`${titulo} adicionado aos favoritos!`, 'sucesso');
        }
        localStorage.setItem('receitas-favoritas', JSON.stringify(favoritos));
      });
    }
  });
}

// ==================== NOTIFICAÇÕES ====================

function mostrarNotificacao(mensagem, tipo = 'info') {
  const notificacao = document.createElement('div');
  notificacao.className = `notificacao ${tipo}`;
  notificacao.textContent = mensagem;
  
  document.body.appendChild(notificacao);
  
  setTimeout(() => {
    notificacao.classList.add('show');
  }, 10);
  
  setTimeout(() => {
    notificacao.classList.remove('show');
    setTimeout(() => notificacao.remove(), 300);
  }, 3000);
}

// ==================== PRINT AMIGÁVEL ====================

window.addEventListener('beforeprint', () => {
  const btns = document.querySelectorAll('.btn-favorito');
  btns.forEach(btn => btn.style.display = 'none');
});

window.addEventListener('afterprint', () => {
  const btns = document.querySelectorAll('.btn-favorito');
  btns.forEach(btn => btn.style.display = 'block');
});

// ==================== TEMPO DE PREPARO ====================

function destacarTempoPreparo() {
  const infoReceitas = document.querySelectorAll('.info-receita');
  
  infoReceitas.forEach(info => {
    const texto = info.textContent;
    // Destacar a informação
    if (texto.includes('Tempo')) {
      info.style.fontWeight = '600';
      info.style.color = '#e74c3c';
      info.style.paddingTop = '15px';
      info.style.borderTop = '2px solid #e74c3c';
    }
  });
}

// ==================== INICIALIZAÇÃO ====================

document.addEventListener('DOMContentLoaded', () => {
  // Garante que o destaque de tempo seja aplicado após carregar
  setTimeout(destacarTempoPreparo, 100);
});
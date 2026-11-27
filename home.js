alert('Bem-vindo ao Maison Lumière!')

const botaoVerCardapio = document.querySelector('.btn__verCardapio')

botaoVerCardapio.addEventListener('click', () => {
    window.location.href = '/pages/cardapio.html'
})
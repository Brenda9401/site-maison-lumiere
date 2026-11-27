const imagens = document.querySelectorAll('.box img')

imagens.forEach((imagem) => {
    imagem.style.cursor = 'pointer'

    imagem.addEventListener('click', () => {
        if (imagem.src.includes('torta')) {
            imagem.src = '/images/torre-eiffel.png'
        } else {
            imagem.src = '/images/torta.png'
        }
    })
})
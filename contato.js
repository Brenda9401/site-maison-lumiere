const horaAbertura = 18 
const horaFechamento = 23
const diaFechado = 1 // dia fechamento (segunda-feira)

const statusHorario  = document.querySelector('#status-horario')
const agora = new Date()
const diaSemana = agora.getDay()
const horaAtual = agora.getHours()

if (diaSemana !== diaFechado && horaAtual >= horaAbertura && horaAtual < horaFechamento) {
    statusHorario.textContent = 'Estamos abertos agora!'
} else {
    statusHorario.textContent = 'Estamos fechado no momento.'
}

const formulario = document.querySelector('#formulario')
const inputNome = document.querySelector('#nome')
const inputEmail = document.querySelector('#email')
const inputMensagem = document.querySelector('#mensagem')

formulario.addEventListener('submit', (e) => {
    e.preventDefault() 

    const nome = inputNome.value.trim()
    const email = inputEmail.value.trim()
    const mensagem = inputMensagem.value.trim()

    if (nome === '') {
        alert('Por favor, preencha o seu nome.')
    }

    if (!email.includes('@') || !email.includes('.')) {
        alert('Digite um e-mail válido.')
    }

    if (mensagem.length < 10) {
        alert('A mensagem precisa ter pelo menos 10 caracteres.')
        return;
    }


    const confirmou = confirm(`Deseja enviar a mensagem, ${nome}?`)

    if (confirmou) {
        alert('Mensagem enviada! Obrigado pelo contato.')
        formulario.reset()
    }
})
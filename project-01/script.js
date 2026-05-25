// Efeito de digitação no nome
document.addEventListener('DOMContentLoaded', function() {
    const nameElement = document.getElementById('name');
    const fullName = 'Alexandre Bebici Couto Marcos'; // Substitua pelo seu nome completo
    let index = 0;
    let typingSpeed = 150; // Velocidade de digitação em ms

    // Função para simular digitação
    function typeWriter() {
        if (index < fullName.length) {
            nameElement.textContent += fullName.charAt(index);
            index++;
            setTimeout(typeWriter, typingSpeed);
        }
    }

    // Limpa o texto inicial e inicia a digitação
    nameElement.textContent = '';
    typeWriter();

    // Adiciona classe para animação adicional se necessário (ex.: fade-in já está no CSS)
    // Você pode expandir aqui com mais efeitos, como scroll animations
});
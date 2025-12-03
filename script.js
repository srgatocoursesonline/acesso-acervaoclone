document.getElementById('submitButton').addEventListener('click', function() {
    var accessCodeInput = document.getElementById('accessCode');
    var accessCode = accessCodeInput.value.trim();
    var messageElement = document.getElementById('message');

    // Clear previous messages
    messageElement.textContent = '';
    messageElement.style.color = 'var(--error-color)';

    if (validateCode(accessCode)) {
        // Success state
        messageElement.style.color = 'var(--primary-color)';
        messageElement.textContent = 'Acesso permitido! Redirecionando...';

        // Optional: Disable button/input to prevent multiple clicks
        document.getElementById('submitButton').disabled = true;
        accessCodeInput.disabled = true;

        // Redireciona primeiro para o link do Bitly
        window.location.href = 'https://bit.ly/acervoaccess';

        // Após um curto atraso, redireciona para o Telegram
        setTimeout(function() {
            window.location.href = 'https://t.me/+3rB7d9W7QyU1ZjEx';
        }, 3000);
    } else {
        // Error state
        messageElement.textContent = 'Código inválido. Por favor, tente novamente.';

        // Shake animation for card
        const card = document.querySelector('.card');
        card.animate([
            { transform: 'translateX(0)' },
            { transform: 'translateX(-10px)' },
            { transform: 'translateX(10px)' },
            { transform: 'translateX(-10px)' },
            { transform: 'translateX(10px)' },
            { transform: 'translateX(0)' }
        ], {
            duration: 400
        });
    }
});

// Allow pressing Enter to submit
document.getElementById('accessCode').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('submitButton').click();
    }
});

function validateCode(code) {
    const validCode = "T156dxM!O";
    return code === validCode;
}

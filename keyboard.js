const inputField = document.getElementById('inputField');
const keys = document.querySelectorAll('.key');
let capsLock = false;

function playSound() {
    const audio = new Audio('https://www.soundjay.com/buttons/sounds/button-3.mp3');
    audio.play().catch(() => {});
}

keys.forEach(key => {
    key.addEventListener('click', () => {
        const keyValue = key.getAttribute('data-key');
        handleKeyPress(keyValue);
        playSound();
        key.classList.add('active');
        setTimeout(() => key.classList.remove('active'), 100);
    });
});

document.addEventListener('keydown', (event) => {
    const keyValue = event.key === ' ' ? ' ' : event.key;
    const keyElement = document.querySelector(`.key[data-key="${keyValue}"]`) || 
                      document.querySelector(`.key[data-key="${event.code}"]`);
    if (keyElement) {
        keyElement.classList.add('active');
        setTimeout(() => keyElement.classList.remove('active'), 100);
        handleKeyPress(keyValue);
        playSound();
    }
});

function handleKeyPress(key) {
    if (key === 'Backspace') {
        inputField.value = inputField.value.slice(0, -1);
    } else if (key === 'Enter') {
        inputField.value += '\n';
    } else if (key === 'Tab') {
        inputField.value += '\t';
    } else if (key === 'CapsLock') {
        capsLock = !capsLock;
        updateKeyDisplay();
    } else if (key === ' ') {
        inputField.value += ' ';
    } else if (key.length === 1) {
        inputField.value += capsLock ? key.toUpperCase() : key.toLowerCase();
    }
    inputField.focus();
}

function updateKeyDisplay() {
    keys.forEach(key => {
        const keyValue = key.getAttribute('data-key');
        if (keyValue.length === 1 && /^[a-zA-Z]$/.test(keyValue)) {
            key.textContent = capsLock ? keyValue.toUpperCase() : keyValue.toLowerCase();
        }
    });
    const capsKey = document.querySelector('.key[data-key="CapsLock"]');
    capsKey.style.backgroundColor = capsLock ? '#aaa' : '#ddd';
}
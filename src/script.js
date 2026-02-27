document.addEventListener('DOMContentLoaded', function() {
    let secretNumber = Math.floor(Math.random() * 100) + 1;
    let attemptsLeft = 10;

    const guessInput = document.getElementById('guessInput');
    const guessBtn = document.getElementById('guessBtn');
    const restartBtn = document.getElementById('restartBtn');
    const message = document.getElementById('message');
    const history = document.getElementById('history');

    if (!guessInput || !guessBtn || !restartBtn || !message || !history) {
        console.error('Элементы не найдены!');
        return;
    }

    guessBtn.addEventListener('click', checkGuess);
    restartBtn.addEventListener('click', restartGame);

    function checkGuess() {
        const guess = parseInt(guessInput.value);
        
        if (isNaN(guess)) {
            message.textContent = 'Введите число';
            return;
        }
        
        if (guess < 1 || guess > 100) {
            message.textContent = 'Число должно быть от 1 до 100';
            return;
        }
        
        attemptsLeft--;
        
        if (guess === secretNumber) {
            message.textContent = 'Угадал!';
            gameOver();
        } else if (guess < secretNumber) {
            message.textContent = 'Больше';
        } else {
            message.textContent = 'Меньше';
        }
        
        const li = document.createElement('li');
        li.textContent = `${guess} — ${message.textContent}`;
        history.appendChild(li);
        
        if (attemptsLeft === 0 && guess !== secretNumber) {
            message.textContent = `Попытки кончились. Было загадано: ${secretNumber}`;
            gameOver();
        }
        
        guessInput.value = '';
    }

    function gameOver() {
        guessInput.disabled = true;
        guessBtn.disabled = true;
        restartBtn.style.display = 'inline-block';
    }

    function restartGame() {
        secretNumber = Math.floor(Math.random() * 100) + 1;
        attemptsLeft = 10;
        
        guessInput.disabled = false;
        guessBtn.disabled = false;
        guessInput.value = '';
        message.textContent = '';
        history.innerHTML = '';
        restartBtn.style.display = 'none';
    }
});
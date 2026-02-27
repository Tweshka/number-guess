import './style.css'
import './script.js'
document.querySelector('#app').innerHTML = `
  <div class="game">
        <h2>Угадай число от 1 до 100</h2>
        
        <input type="number" id="guessInput" min="1" max="100">
        <button id="guessBtn">Проверить</button>
        <button id="restartBtn" style="display:none;">Начать заново</button>
        
        <p id="message"></p>
        
        <h3>История попыток:</h3>
        <ul id="history"></ul>
  </div>
`

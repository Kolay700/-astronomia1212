document.addEventListener('DOMContentLoaded', () => {
    const blocker = document.createElement('div');
    blocker.id = 'midnight-blocker';
    blocker.style.display = 'none';
    blocker.innerHTML = `
        <h1>Уже ночь иди смотреть на звёзды!</h1>
        <div class="elephant-wrapper">
            <img src="ы.png" alt="нет картинки">
        </div>
    `;
    document.body.appendChild(blocker);

    function checkTime() {
        const now = new Date();
        const hours = now.getHours();

        // Блокировка с 00:00 до 06:00
        if (hours >= 0 && hours < 6) {
            blocker.style.display = 'flex';
        } else {
            blocker.style.display = 'none';
        }
    }

    // Проверяем время каждую секунду
    setInterval(checkTime, 10);
    checkTime();

    // Тест по кнопке F2
    document.addEventListener('keydown', (e) => {
        if (e.key === 'F2') {
            e.preventDefault();
            blocker.style.display = blocker.style.display === 'flex' ? 'none' : 'flex';
        }
    });
});

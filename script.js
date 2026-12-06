document.addEventListener('DOMContentLoaded', () => {
    const blocker = document.createElement('div');
    blocker.id = 'midnight-blocker';
    blocker.style.display = 'none';
    blocker.innerHTML = `
        <h1>GO TO BED</h1>
        <div class="elephant-wrapper">
            <img src="0.png" alt="Слон из мха" onerror="this.src='https://via.placeholder.com/600x400/141424/4da6ff?text=Слон+из+мха'">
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
    setInterval(checkTime, 1000);
    checkTime();

    // Тест по кнопке F2
    document.addEventListener('keydown', (e) => {
        if (e.key === 'F2') {
            e.preventDefault();
            blocker.style.display = blocker.style.display === 'flex' ? 'none' : 'flex';
        }
    });
});
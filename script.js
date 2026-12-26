const container = document.getElementById('gifts-container');
const totalElement = document.getElementById('total');
const addRowBtn = document.getElementById('add-row-btn');
const resetBtn = document.getElementById('reset-btn');

const STORAGE_KEY = 'giftCalculatorData';

// Инициализация: загрузка из localStorage или создание одной пустой строки
function init() {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
        const data = JSON.parse(savedData);
        if (data.length === 0) data.push({ qty: '', price: '' });
        data.forEach(row => createRow(row.qty, row.price));
    } else {
        createRow();
    }
    calculateTotal();
}

// Создание HTML-строки подарка
function createRow(qty = '', price = '') {
    const row = document.createElement('div');
    row.className = 'gift-row';
    row.innerHTML = 
        <button class="btn-remove" title="Удалить строку">×</button>
        <label>Сколько подарков?</label>
        <input type="number" class="quantity" placeholder="0" min="0" value="${qty}">
        <label>Стоимость одного подарка (₽):</label>
        <input type="number" class="price" placeholder="0" min="0" step="0.01" value="${price}">
    ;
    container.appendChild(row);
}

// Оптимизированный расчёт суммы (делегирование не нужно для расчёта, просто перебор)
function calculateTotal() {
    let total = 0;
    const rows = document.querySelectorAll('.gift-row');
    
    rows.forEach(row => {
        const qty = parseFloat(row.querySelector('.quantity').value) || 0;
        const price = parseFloat(row.querySelector('.price').value) || 0;
        total += qty * price;
    });

    totalElement.textContent = total.toLocaleString('ru-RU', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });
    
    saveData();
}

// Сохранение текущего состояния в localStorage
function saveData() {
    const rows = document.querySelectorAll('.gift-row');
    const data = Array.from(rows).map(row => ({
        qty: row.querySelector('.quantity').value,
        price: row.querySelector('.price').value
    }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// Делегирование событий: ОДИН слушатель на весь контейнер
container.addEventListener('input', (e) => {
    if (e.target.classList.contains('quantity') || e.target.classList.contains('price')) {
        // Защита от отрицательных чисел
        if (e.target.value < 0) e.target.value = 0;
        calculateTotal();
    }
});

container.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-remove')) {
        const rows = document.querySelectorAll('.gift-row');
        if (rows.length > 1) {
            e.target.closest('.gift-row').remove();
            calculateTotal();
        } else {
            // Если строка последняя, просто очищаем её
            const row = e.target.closest('.gift-row');
            row.querySelector('.quantity').value = '';
            row.querySelector('.price').value = '';
            calculateTotal();
        }
    }
});

// Кнопка добавления новой строки
addRowBtn.addEventListener('click', () => {
    createRow();
    // Прокрутка к новой строке на мобильных
    container.lastElementChild.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// Кнопка полного сброса
resetBtn.addEventListener('click', () => {
    if (confirm('Вы уверены, что хотите очистить все данные?')) {
        container.innerHTML = '';
        createRow();
        calculateTotal();
    }
});

// Запуск приложения
init();

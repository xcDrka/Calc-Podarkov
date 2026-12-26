
const container = document.getElementById('gifts-container');
const totalElement = document.getElementById('total');
const addRowBtn = document.getElementById('add-row-btn');
const resetBtn = document.getElementById('reset-btn');

const STORAGE_KEY = 'giftCalculatorData';

// Initialize the calculator and restore saved data
function init() {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
        try {
            const data = JSON.parse(savedData);

            if (!Array.isArray(data)) {
                throw new Error('Invalid saved data format');
            }

            if (data.length === 0) {
                createRow();
            } else {
                data.forEach(row => {
                    createRow(row.qty ?? '', row.price ?? '');
                });
            }
        } catch (error) {
            console.error('Failed to restore saved data:', error);
            localStorage.removeItem(STORAGE_KEY);
            createRow();
        }
    } else {
        createRow();
    }

    calculateTotal();
}

// Create a new gift row
function createRow(qty = '', price = '') {
    const row = document.createElement('div');
    row.className = 'gift-row';

    row.innerHTML = `
        <button class="btn-remove" type="button" title="Remove row">×</button>

        <label>Сколько подарков?</label>
        <input type="number" class="quantity" placeholder="0" min="0">

        <label>Стоимость одного подарка (₽):</label>
        <input type="number" class="price" placeholder="0" min="0" step="0.01">
    `;

    row.querySelector('.quantity').value = qty;
    row.querySelector('.price').value = price;

    container.appendChild(row);
}

// Calculate the total cost of all gifts
function calculateTotal() {
    let total = 0;

    const rows = container.querySelectorAll('.gift-row');

    rows.forEach(row => {
        const quantity = Math.max(
            0,
            Number(row.querySelector('.quantity').value) || 0
        );

        const price = Math.max(
            0,
            Number(row.querySelector('.price').value) || 0
        );

        total += quantity * price;
    });

    totalElement.textContent = total.toLocaleString('ru-RU', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });

    saveData();
}

// Save calculator data to localStorage
function saveData() {
    const rows = container.querySelectorAll('.gift-row');

    const data = Array.from(rows).map(row => ({
        qty: row.querySelector('.quantity').value,
        price: row.querySelector('.price').value
    }));

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// Handle input changes using event delegation
container.addEventListener('input', event => {
    if (
        event.target.classList.contains('quantity') ||
        event.target.classList.contains('price')
    ) {
        if (Number(event.target.value) < 0) {
            event.target.value = 0;
        }

        calculateTotal();
    }
});

// Handle gift row removal
container.addEventListener('click', event => {
    if (event.target.classList.contains('btn-remove')) {
        const rows = container.querySelectorAll('.gift-row');
        const row = event.target.closest('.gift-row');

        if (rows.length > 1) {
            row.remove();
        } else {
            row.querySelector('.quantity').value = '';
            row.querySelector('.price').value = '';
        }

        calculateTotal();
    }
});

// Add a new gift row
addRowBtn.addEventListener('click', () => {
    createRow();
    calculateTotal();

    container.lastElementChild.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });
});

// Reset the entire calculator
resetBtn.addEventListener('click', () => {
    if (confirm('Вы уверены, что хотите очистить все данные?')) {
        container.innerHTML = '';
        createRow();
        calculateTotal();
    }
});

// Start the calculator
init();

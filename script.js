
const quantities = document.querySelectorAll(".quantity");
const prices = document.querySelectorAll(".price");
const totalElement = document.getElementById("total");

function calculateTotal() {
    let total = 0;

    for (let i = 0; i < quantities.length; i++) {
        const quantity = Math.max(0, Number(quantities[i].value) || 0);
        const price = Math.max(0, Number(prices[i].value) || 0);

        total += quantity * price;
    }

    totalElement.textContent = total.toLocaleString("ru-RU", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });
}

quantities.forEach(input => {
    input.addEventListener("input", calculateTotal);
});

prices.forEach(input => {
    input.addEventListener("input", calculateTotal);
});

'use strict';

// 1. Створити список ul
// const usersList = document.createElement('ul');
// 2. Створити li
// const userItem = document.createElement('li');
// 3. Додати текст контент в li
// userItem.textContent = user;

// Дані для роботи (наш масив товарів)
let goods = [
    { title: 'milk', price: 50, amount: 1 },
    { title: 'bread', price: 100, amount: 1 },
    { title: 'cheese', price: 145, amount: 1 }
];

// Отримуємо доступ до контейнера в HTML (секція id="users")
const goodsBlock = document.getElementById('users'); 

// ПЕРЕВІРКА: чи є в масиві товари?
if (goods.length) {

    // 1. Створити список ul
    const goodsList = document.createElement('ul');

    // Налаштовуємо список, щоб він був без крапок і вирівняний вліво
    goodsList.style.listStyle = 'none';
    goodsList.style.padding = '0';
    goodsList.style.textAlign = 'left';

    // Проходимо по кожному товару в масиві
    goods.map(good => {

        // 2. Створити li
        const goodItem = document.createElement('li');

        // 3. Додати текст контент в li
        goodItem.textContent = `${good.title} — ${good.price} UAH (кількість: ${good.amount})`;

        // 4. Стилізуємо li (колір та відступ)
        goodItem.style.color = '#ffcc00'; 
        goodItem.style.marginBottom = '10px';

        // 5. Додати li всередину нашого ul
        goodsList.append(goodItem);
    });

    // 6. Вивести весь готовий список ul на сторінку
    goodsBlock.append(goodsList);

} else {
    // Якщо товарів немає — створюємо параграф з повідомленням
    const emptyMessage = document.createElement('p'); 
    emptyMessage.textContent = 'Кошик порожній!';
    emptyMessage.style.textAlign = 'left';
    goodsBlock.append(emptyMessage);
}

// --- РОБОТА З КНОПКОЮ ПІДРАХУНКУ ---

const btnAmount = document.getElementById('btn_amount');
const amountBlock = document.getElementById('amount');

btnAmount.addEventListener('click', () => {
    // Рахуємо суму через reduce
    const total = goods.reduce((acc, item) => acc + (item.price * item.amount), 0);

    // Створюємо елемент для виводу суми
    const totalDisplay = document.createElement('h3');
    totalDisplay.textContent = `Загальна сума до сплати: ${total} UAH`;
    
    // Вирівнюємо результат по лівому краю
    totalDisplay.style.textAlign = 'left';
    totalDisplay.style.marginTop = '20px';
    totalDisplay.style.color = '#fff';

    amountBlock.innerHTML = ''; // Очищуємо перед виводом
    amountBlock.append(totalDisplay);
});
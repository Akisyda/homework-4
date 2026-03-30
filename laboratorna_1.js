// Перша частина
let price = 144; // ціна одного товару
let quantity = 79; // кількість товарів
let discount = 3; // знижка у відсотках

// Обчислення
let total = price * quantity; // загальна сума без знижки
let totalWithDiscount = total - (total * discount / 100); // сума зі знижкою

// Перевірка чи сума після знижки більша за 1000
let isExpensive = totalWithDiscount > 1000;

// Вивід в консоль
console.log(`Загальна сума: ${total} грн. Зі знижкою: ${totalWithDiscount} грн.`);
console.log(`Чи дорога покупка: ${isExpensive}`);
// Друга частина
let age = 16; // вік
let name = "Алекс"; // ім'я

// Перевірка повноліття
let isAdult = age >= 18;

// Вивід в консоль
console.log(`Ім'я: ${name}. Вік: ${age}. Повнолітній: ${isAdult}`);
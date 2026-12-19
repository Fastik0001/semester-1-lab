let input = prompt("Введіть ціле число для перевірки:");
let num = Number(input);

if (!isNaN(num) && Number.isInteger(num)) {
    
    if (num <= 1) {
        alert(`Число ${num} не є простим.`);
    } else {
        let isPrime = true;
        
        for (let i = 2; i <= Math.sqrt(num); i++) {
            if (num % i === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            alert(`Число ${num} є простим!`);
        } else {
            alert(`Число ${num} не є простим (має інші дільники).`);
        }
    }
} else {
    alert("Помилка! Будь ласка, введіть коректне ціле число.");
}
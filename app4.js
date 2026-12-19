let distance = Number(prompt("Введіть відстань поїздки (в кілометрах):"));

if (distance > 0) {
    let totalCost = 40 + (10 * distance); 

    if (distance > 20) {
        totalCost = totalCost * 0.8; 
    }

    alert("Вартість вашої поїздки: " + totalCost + " грн");
} else {
    alert("Будь ласка, введіть коректну відстань (більше нуля).");
}
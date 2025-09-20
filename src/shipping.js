function calculateShipping(weightKg, isInternational = false, isExpress = false) {
if (typeof weightKg !== 'number' || weightKg <= 0) throw new Error('weightKg debe ser un número positivo');


let base;
if (weightKg <= 1) base = 5;
else if (weightKg <= 5) base = 10;
else {
const extraKg = Math.ceil(weightKg - 5);
base = 20 + 3 * extraKg;
}


let subtotal = base;
if (isInternational) subtotal += 15;
if (isExpress) subtotal = subtotal * 1.5; // +50%


// Normalizar a 2 decimales
return Math.round(subtotal * 100) / 100;
}


module.exports = { calculateShipping };
function validateAge(age) {
// Aceptamos sólo números enteros
if (typeof age !== 'number' || !Number.isInteger(age)) return false;
return age >= 18 && age <= 65;
}


function isValidPassword(password) {
if (typeof password !== 'string') return false;
const len = password.length;
if (len < 8 || len > 16) return false;
const hasLetter = /[A-Za-z]/.test(password);
const hasDigit = /[0-9]/.test(password);
return hasLetter && hasDigit;
}


module.exports = { validateAge, isValidPassword };
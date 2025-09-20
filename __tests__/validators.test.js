const { validateAge, isValidPassword } = require('../src/validators');


describe('validateAge - Clases de equivalencia y fronteras', () => {
test('Edad válida (25) => true', () => {
expect(validateAge(25)).toBe(true);
});


test('Edad menor (17) => false', () => {
expect(validateAge(17)).toBe(false);
});


test('Edad mayor (66) => false', () => {
expect(validateAge(66)).toBe(false);
});


// Fronteras
test('Frontera: 17 => false', () => expect(validateAge(17)).toBe(false));
test('Frontera: 18 => true', () => expect(validateAge(18)).toBe(true));
test('Frontera: 65 => true', () => expect(validateAge(65)).toBe(true));
test('Frontera: 66 => false', () => expect(validateAge(66)).toBe(false));


test('Tipo inválido (float) => false', () => expect(validateAge(20.5)).toBe(false));
});




describe('isValidPassword - Clases de equivalencia y fronteras', () => {
test('Contraseña válida (abc12345) => true', () => {
expect(isValidPassword('abc12345')).toBe(true);
});


test('Demasiado corta (a1b2c) => false', () => expect(isValidPassword('a1b2c')).toBe(false));
test('Sin dígitos (abcdefgh) => false', () => expect(isValidPassword('abcdefgh')).toBe(false));
test('Sin letras (12345678) => false', () => expect(isValidPassword('12345678')).toBe(false));


// Fronteras de longitud
test('Longitud 7 => false', () => expect(isValidPassword('a1b2c3d')).toBe(false));
test('Longitud 8 => true', () => expect(isValidPassword('ab12cd34')).toBe(true));
test('Longitud 16 => true', () => expect(isValidPassword('a1'.repeat(8))).toBe(true));
test('Longitud 17 => false', () => expect(isValidPassword('a1'.repeat(8) + 'a')).toBe(false));
});
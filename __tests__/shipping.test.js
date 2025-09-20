const { calculateShipping } = require('../src/shipping');


describe('calculateShipping - Tablas de decisión', () => {
test('R1: peso 0.5 kg, domestic, no exprés => 5.00', () => {
expect(calculateShipping(0.5, false, false)).toBe(5);
});


test('R2: peso 3 kg, domestic, no exprés => 10.00', () => {
expect(calculateShipping(3, false, false)).toBe(10);
});


test('R3: peso 6 kg, domestic, no exprés => 23.00', () => {
// 20 + 3*(ceil(6-5)=1) => 23
expect(calculateShipping(6, false, false)).toBe(23);
});


test('R4: peso 3 kg, international, no exprés => 25.00', () => {
expect(calculateShipping(3, true, false)).toBe(25);
});


test('R5: peso 3 kg, international, exprés => 37.5', () => {
expect(calculateShipping(3, true, true)).toBe(37.5);
});


test('Error: peso inválido (0) => lanzar excepción', () => {
expect(() => calculateShipping(0)).toThrow();
});
});
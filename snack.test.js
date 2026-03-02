const { getInitials } = require('./snack')

/*🏆 Snack 1
Creare un test che verifichi la seguente descrizione:
👉 "La funzione getInitials restituisce le iniziali di un nome completo." */

//snack 1
test('La funzione getInitials restituisce le iniziali di un nome completo', () => {
    expect(getInitials('Mario Rossi')).toBe('M.R.')
});
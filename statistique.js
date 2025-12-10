const notes = [12, 8, 15, 17, 9, 14, 19];

function moyenne(tableau) {
    return tableau.reduce(function(total, valeur) {
        return total + valeur;
    }, 0) / tableau.length;
}

const Valides = notes.filter(function(note) {
    return note >= 10; 
});

Valides.forEach(note => console.log("Note valide :", note));

console.log("Moyenne :", moyenne(Valides));

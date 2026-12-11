const notes = [12, 15, 8, 17, 10, 14, 9, 16];


//1-La moyenne , arrondie à deux décimales, des notes
function MoyenneArrondiee(notes) {
    const somme = notes.reduce((total, note) => total + note, 0);
    const moyenne = somme / notes.length; 

    return Number(moyenne.toFixed(2));
}
console.log(MoyenneArrondiee(notes));

//la note la plus haute et la note la plus basse

function HauteNote(notes) {
    return Math.max(...notes);
}
console.log(HauteNote(notes));

function BasseNote(notes) {
    return Math.min(...notes);
}
console.log(BasseNote(notes));

//3-=le nombre de notes superieures ou égales à 10



const nombreNotes = notes.filter(note => note >= 10).length;

console.log(nombreNotes);

//4-Les notes triées par ordre décroissant

const notesTriees = [...notes].sort((a, b) => b - a);

console.log(notesTriees);

//Exo-2

const contacts = [
    {nom: "Agbo", prenom: "Kossi", email: "Kossi.agbo@exemple.bg"},
    {nom: "Dossou", prenom: "Afi", email: "Afi.dossou@exemple.bg"},
    {nom: "Houngbédji", prenom: "Éric", email: "eric.houngbédji@exemple.bg"},
    {nom: "Saka", prenom: "Mariam", email: "mariam.saka@exemple.bg"},
    {nom: "Adjovi", prenom: "Rachidatou", email: "r.adjovi@exemple.bg"},
]

// 1

function trouverContactParNom(nom) {
    const contactTrouve = contacts.find(contact => contact.nom.toLowerCase() === nom.toLowerCase());
    return contactTrouve || null;
}   console.log(trouverContactParNom("agbo")); // {nom: "Agbo", prenom: "Kossi", email: "

// 2

function trouverContactParNomIgnoreEspaces(nom) {
    const nomNettoye = nom.trim();
    const contactTrouve = contacts.find(contact => contact.nom.toLowerCase() === nomNettoye.toLowerCase());
    return contactTrouve || null;
}
console.log(trouverContactParNomIgnoreEspaces(" agbo ")); // {nom: "Agbo", prenom: "Kossi", email: "Kossi.agbo@exemple.bg"}
 
//3
function trouverTousLesContacts() {
    return contacts;
}
console.log(trouverTousLesContacts());

// 4

function trouverContactParNomIgnoreAccents(nom) {
    const nomNettoye = nom.trim();
    const contactTrouve = contacts.find(contact => contact.nom.toLowerCase() === nomNettoye.toLowerCase());
    return contactTrouve || null;
}
console.log(trouverContactParNomIgnoreAccents(" eric ")); // {nom: "Houngbédji", prenom: "Éric", email: "eric.houngbédji@exemple.bg"}
 

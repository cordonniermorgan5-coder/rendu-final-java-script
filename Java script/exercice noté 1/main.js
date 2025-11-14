// console.log("Hello World !");

// Prénom et âge

// const firstname = "Heddi";
// let age = 25;

// console.log("Je m'appelle " + firstname + " et j'ai " + age + " ans");
// console.log(`Je m'appelle ${firstname} et j'ai ${age} ans`);

// // Opérations mathématiques
// let result = 0;

// const number1 = 15;
// const number2 = 30;

// result = number1 + number2;

// console.log(result);

// // Exercice 4
// const doorState = true;

// if (doorState === true) {
//   console.log("La porte est ouverte");
// } else {
//   console.log("La porte est fermée");
// }

// // Exercice 5
// let prenom = prompt("Quel est ton prénom ?")
// console.log(`Ton prénom est ${prenom}`);

// // Exercice 6
// const code = "2109"

// let userCode = prompt("Quel est le code ?")

// if (code === userCode) {
//   console.log("Le coffre est ouvert");
// } else {
//   console.log("Code incorrect, le coffre reste fermé");
// }

// Fonctions
// Exercice 1

// function helloWorld() {
//   console.log("Hello World !");
// }

// helloWorld();

// Exercice 2

// function helloPrenom(prenom) {
//   console.log(`Hello ${prenom} !`);
// }

// helloPrenom("Heddi");

// Exercice 3

// function addition(a, b) {
//   console.log(a + b);
// }

// addition(10, 20)

// Exercice 4

/**
 * Fonction qui permet d'additioner ou de soustraire deux nombres
 * @param {int} a Nombre 1
 * @param {int} b Nombre 2
 * @param {bool} c Addition ou soustraction
 */
// function operation(a, b, c) {
//   if (c) {
//     console.log(a + b);
//   } else {
//     console.log(a - b);
//   }
// }

// operation(10, 20, false)

// Boucles et itérations
// Exercice 5

// function compteur() {
//   for (let i = 1; i < 6; i++) {
//     console.log(i);
//   }
// }

// compteur()

// Exercice 6

// function promptAndPrint() {
//   let number = prompt("Choisissez un nombre")
//   number = parseInt(number)

//   if (isNaN(number) || number <= 0) {
//     console.log("Veuillez entrer un nombre entier positif");
//     return;
//   }

//   for (let i = 1; i <= number; i++) {
//     console.log(i);
//   }
// }

// promptAndPrint()

// Exercice 7 (Boutique)

// const personnage = "Neon"
// let argent = 200

// let produitQuantite = 40
// const produitPrix = 19.99

// // Logique
// let produitsAchetes = 0
// let rupture = false

// while (argent >= produitPrix && produitQuantite > 0) {
//   argent -= produitPrix
//   produitQuantite -= 1
//   produitsAchetes += 1
// }

// if (produitQuantite === 0) {
//   rupture = true
// }

// console.log(`${personnage} a pu acheter ${produitsAchetes} produits, il lui reste ${argent} euros`)
// if (rupture) {
//   console.log(`Le produit est en rupture de stock, il reste ${produitQuantite} produits`);
// } else {
//   console.log(`Le produit est toujours disponible, il reste ${produitQuantite} produits`);
// }


// Tableaux

// let fruits = ["pomme", "poire", "banane"]
// // Doit afficher "pomme"
// console.log(fruits[0]);

// fruits.forEach(function (fruit) {
//   console.log(fruit);
// })

// // Fonction fléchée (arrow function)
// fruits.forEach(fruit => console.log(fruit))


// Objets

// let student = {
//   name: "Heddi",
//   age: 25,
//   city: "MLV"
// }

// console.log(student.name, student.age, student.city);


// Exercice 1
// let couleurs = ["rouge", "bleu", "vert"]

// couleurs.forEach(function (couleur) {
//   console.log(couleur);
// })

// couleurs.forEach((couleur) => {
//   console.log(couleur);
// })

// couleurs.forEach(couleur => console.log(couleur))

// // Exercice 2
// couleurs.push("jaune")

// couleurs.splice(1, 1)

// // Supprime le dernier élément du tableau
// // couleurs.pop()

// console.log(couleurs);

// // Exercice 3
// let pommes = [
//   "Pomme Rouge",
//   "Pomme Verte",
//   "Pomme Jaune",
//   "Pomme Jaune",
//   "Pomme Jaune",
//   "Pomme Rouge",
//   "Pomme Rouge",
//   "Pomme Rouge",
//   "Pomme Verte",
//   "Pomme Verte",
// ]

// let pommesVertes = 0, pommesRouges = 0, pommesJaunes = 0

// pommes.forEach(function (pomme) {
//   if (pomme === "Pomme Rouge") {
//     pommesRouges++
//   } else if (pomme === "Pomme Verte") {
//     pommesVertes++
//   } else {
//     pommesJaunes++
//   }
// })

// console.log(pommesRouges, pommesJaunes, pommesVertes);

// // Exercice 4

// let alice = {
//   nom: "Alice",
//   age: 23,
//   sentMsg: false
// }

// // Exercice 5

// let jean = {
//   nom: "Jean",
//   age: 45,
//   sentMsg: false
// }

// let heddi = {
//   nom: "Heddi",
//   age: 25,
//   sentMsg: false
// }

// let manon = {
//   nom: "Manon",
//   age: 20,
//   sentMsg: false
// }

// let lucas = {
//   nom: "Lucas",
//   age: 17,
//   sentMsg: false
// }

// let personnes = [jean, heddi, manon, lucas]

// // Exercice 6

// function estMajeur(age) {
//   return age >= 18;
// }

// for (let i = 0; i < personnes.length; i++) {
//   const personne = personnes[i]
//   if (estMajeur(personne.age)) {
//     personne.sentMsg = true
//   }
// }

// for (const personne of personnes) {
//   if (estMajeur(personne.age)) {
//     personne.sentMsg = true
//   }
// }

// console.log(`
//   Toutes les invitations ont été envoyées, sauf aux personnes mineures : 
//   ${personnes.filter(personne => personne.age < 18).map(personne => personne.nom).join(', ')}
// `);

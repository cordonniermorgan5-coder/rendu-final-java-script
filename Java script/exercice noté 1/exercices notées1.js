// let romain = {
//   nom: "Romain",
//   vie: 100,
//   precision: 0.8,
//   attaque:20,
// }

// let lion = {
//   nom: "Lion",
//   vie: 100,
//   precision: 0.3,
//   attaque:50,
// }

// let personne = [romain, lion]

// function Precision(precision) {
//     let = Math.random (0,1)
// }

// while (vie >= attaque && precision > 0) {
//   vie -= attaque
//   attaque -= 20

// }


// // const personnage = "Romain"
// // let vie = 100

// // let attaque = 20
// // const precision = 0.8

// // // Logique
// // let precision = 0.8
// // let rupture = false

// // while (precision === 0.8) {
// //   vie -= attaque
// //   vie.adversaire -= 20
// // }

// // if (precision < 0,8) {
// //   rupture = false
// // }

// console.log(`${personnage} a toucher son adversaire ${adversaire} perd de la vie , il lui reste ${vie} vie`)
// if (rupture) {
//   console.log(`Le personnage ne touche pas son adversaire , il lui reste donc ${vie} vie`);
// } else {
//   console.log(`c'est au tours de l'adversaire`);
// }


// correction

let perso1 = {
  nom: "Perso 1",
  attaque: 20,
  vie: 100,
  precision: 0.4
}

let perso2 = {
  nom: "Perso 2",
  attaque: 10,
  vie: 100,
  precision: 0.7
}

function precision(personnage) {
  return Math.random() < personnage.precision
}

function attaquer(attaquant, defenseur) {
  if (precision(attaquant)) {
    defenseur.vie -= attaquant.attaque
    console.log(`${attaquant.nom} attaque ${defenseur.nom}`);
    console.log(`${defenseur.nom} a perdu ${attaquant.attaque} points de vie`);
  }
}

while(perso1.vie > 0 && perso2.vie > 0) {
  attaquer(perso1, perso2)

  if (perso2.vie <= 0) {
    console.log(`${perso2.nom} est KO.`);
    console.log(`${perso1.nom} gagne.`);
    break;
  }

  attaquer(perso2, perso1)

  if (perso1.vie <= 0) {
    console.log(`${perso1.nom} est KO.`);
    console.log(`${perso2.nom} gagne.`);
    break;
  }
}



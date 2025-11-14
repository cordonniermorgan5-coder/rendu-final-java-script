
let boutonCouleur = document.getElementById("changerCouleur")
let bloc = document.querySelector("body")

boutonCouleur.addEventListener('click', function(){
 bloc.classList.toggle('dark')
})

let divs = document.querySelectorAll('.div')


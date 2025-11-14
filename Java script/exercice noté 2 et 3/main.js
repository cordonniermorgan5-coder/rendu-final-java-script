let title = document.getElementById("title")
let imageTitle = document.getElementById("imageTitle")
let boutonImg = document.getElementById("boutonImg")



function changerImage() {
  imageTitle.src = "dracaufeu.webp"
}
function changerTexte() {
  title.innerHTML = "Nouveau texte"
}

let bloc = document.querySelector(".bloc")

boutonImg.addEventListener('click', function(){
 changerImage();
})


let boutonCouleur = document.getElementById("changerCouleur")
let divs = document.querySelectorAll('.div')

boutonCouleur.addEventListener('click', function(){
 bloc.classList.toggle('dark')
})


let tabs = document.querySelectorAll('.tab');
let contents = document.querySelectorAll('.content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    contents.forEach(contents => contents.style.display = 'none');
    document.getElementById(tab.dataset.target).style.display = 'block';
  });
})




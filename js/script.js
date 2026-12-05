// ========Selection des éléments===========
const bouton = document.querySelector("#bouton");
const menu = document.querySelector("#menu");
const ecrit = document.querySelector("#ecrit");
const photo2 = document.querySelector("#photo-lien");
const sub = document.querySelector("#image-video");


// pour modifer les éléments avec les Id
document.getElementById("ecrit").style.color = "black";
document.getElementById("photo-lien").style.backgroundColor = "";

// pour changer de couleur au clic
document.addEventListener("click", function (){
    document.body.style.backgroundColor = "";
});

// pour changer le  text de mon  Id
//const lire = document.querySelector("#ecrit");
//console.log(lire);
//lire.textContent = "substra réussi";





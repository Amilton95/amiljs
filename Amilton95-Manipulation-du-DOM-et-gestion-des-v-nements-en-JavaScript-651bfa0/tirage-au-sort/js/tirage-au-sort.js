
let mangas = ["Naruto", "One Piece", "DBZ", "Bleach", "HxH", "JJK", "Spy x Family", "Sakamoto Days", "JJBA", "HnK", "Boruto"];


function tirage() {

    let indexAleatoire = Math.floor(Math.random() * mangas.length);

   let mangaTire = mangas[indexAleatoire];

    document.getElementById("aleatoire").innerText = "Le manga tiré au sort est : " + mangaTire;

    document.getElementById("affichage").innerText = "Numéro tiré : " + (indexAleatoire + 1) + " / " + mangas.length;
}

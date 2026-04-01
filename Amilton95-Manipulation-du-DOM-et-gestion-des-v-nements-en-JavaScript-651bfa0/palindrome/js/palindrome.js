
function palindrome() {

    let motSaisi = document.getElementById("id-mot-saisi").value;


    let motMinuscule = motSaisi.toLowerCase();

    let motInverse = motMinuscule.split("").reverse().join("");

    let resultat = document.getElementById("resultat");

 
    if (motMinuscule === motInverse) {
        resultat.innerText = '"' + motSaisi + '" est un palindrome !';
    } else {
        resultat.innerText = '"' + motSaisi + '" n\'est pas un palindrome.';
    }
}


let citation = document.getElementById("citation").innerText;

let citationPropre = citation.replace(/[^a-zA-ZÀ-ÿ ]/g, "");


let tableauMots = citationPropre.split(" ");


let motLePlusLong = tableauMots[0];


for (let i = 1; i < tableauMots.length; i++) {

    if (tableauMots[i].length > motLePlusLong.length) {
        motLePlusLong = tableauMots[i];
    }
}

document.getElementById("motPlusLong").innerText = "Le mot le plus long est : " + motLePlusLong;


function construirePyramide() {

    let nbLignes = parseInt(document.getElementById("ligne-pyramide").value);

    let pyramide = "";


    let symboles = "*".repeat(nbLignes * 2 - 1);


    for (let i = 1; i <= nbLignes; i++) {

        let ligne = symboles.slice(0, i);

        pyramide += ligne + "\n";
    }


    document.getElementById("pyramide").innerHTML = "<pre>" + pyramide + "</pre>";
}

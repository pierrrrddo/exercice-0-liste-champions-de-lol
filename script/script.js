// =================================
// 🌱 1. Sélection des éléments DOM
// =================================
const champion = document.querySelector(".inputChampion")
const btnAjouter = document.querySelector(".btnAjouter")
const retourMessage = document.querySelector(".message")
const listFav = document.querySelector(".listeFavoris")
// =================================
// 🧠 2. Variables globales / état
// =================================
const favoris = ["Darius", "Ahri", "Thresh"];
// =================================
// 🎊 3. Fonctions (logique métier)
// =================================
function myFavChamp(params) {
    listFav.innerHTML = "";
    for (let i = 0; i < params.length; i++) {
        const li = document.createElement("li");
        li.textContent = `${params[i]}`;
        listFav.appendChild(li);
    }
}

function message(params) {
    retourMessage.textContent = "";
    for (let i = 0; i < favoris.length; i++) {
        retourMessage.textContent = params;
    }
}

// =================================
// 🧲 4. Événements (interactions)
// =================================

btnAjouter.addEventListener("click", function () {
    
    const retourInput = champion.value;
    const i = favoris.length + 1;
    if (retourInput != favoris) {
        favoris.push(retourInput);

        champion.value = "";

        myFavChamp(favoris);
        message(`ton nombres de champions favoris est de ${[i]}`);
    } else if (retourInput === "") {
        listFav.innerHTML = "";
        message(`erreur, case vide`);
    } else {
        listFav.innerHTML = "";
        message('pas deux fois le même');
    }
})

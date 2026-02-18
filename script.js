const bouton = document.getElementById("voirPlus");
const sectionCards = document.querySelector(".cards");

bouton.addEventListener("click", () => {

    const nouvellesActivites = [
        {
            titre: "Cybersécurité",
            texte: "Sensibilisation à la sécurité informatique.",
        },
        {
            titre: "Programmation mobile",
            texte: "Découverte du développement d'applications mobiles.",
        },
        {
            titre: "Orientation professionnelle",
            texte: "Aide à l’orientation dans les métiers du numérique.",
        }
    ];

    nouvellesActivites.forEach(activite => {
        const article = document.createElement("article");

        article.innerHTML = `
            <h3>${activite.titre}</h3>
            <p>${activite.texte}</p>
        `;

        sectionCards.appendChild(article);
    });

    bouton.disabled = true;
    bouton.textContent = "Activités affichées";
});

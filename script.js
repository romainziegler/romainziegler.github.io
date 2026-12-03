// Interactions du portfolio

function adjustArticleTitle() {
    const title = document.querySelector(".article-intro h1");

    if (!title) return;

    // Réinitialiser la taille définie dans le CSS
    title.style.fontSize = "";

    // Uniquement sur téléphone
    if (window.innerWidth > 600) return;

    let fontSize = parseFloat(getComputedStyle(title).fontSize);
    const minFontSize = 18;

    while (fontSize > minFontSize) {
        const lineHeight = parseFloat(
            getComputedStyle(title).lineHeight
        );

        if (title.clientHeight <= lineHeight * 2 + 1) {
            break;
        }

        fontSize = Math.max(minFontSize, fontSize - 1);
        title.style.fontSize = `${fontSize}px`;
    }
}

window.addEventListener("load", adjustArticleTitle);
window.addEventListener("resize", adjustArticleTitle);

document.fonts.ready.then(adjustArticleTitle);

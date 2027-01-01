
// Översätter Bosniska bokstäver till Svenska för sökfältet!
function normalizeText(text) {
    return text.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d");
}

function handleKeyUp() {

    const s = window.event.target.value;
    contentSearch(s);

}

function contentSearch(s) {

    s = normalizeText(s);
    const divs = document.querySelectorAll(".content");
    divs.forEach(div => div.parentElement.classList.remove("hidden"));

    divs.forEach(div => {

        const h2 = div.children[0].innerText;
        const p = div.children[1].innerText;
        const cl = div.classList[1];

        const r1 = normalizeText(h2).search(s);
        const r2 = normalizeText(p).search(s);
        const r3 = normalizeText(cl).search(s);

        if (r1 < 0 && r2 < 0 && r3 < 0) {
            div.parentElement.classList.add("hidden");
        }
    });

    // Döljer rubriker som inte visas!
    const categories = document.querySelectorAll(".categorys");

    categories.forEach(category => {

        category.classList.remove("hidden");

        const list = category.nextElementSibling;
        const visibleCard = list.querySelector(".card:not(.hidden)");

        if (!visibleCard) {
            category.classList.add("hidden");
        }
    });
}














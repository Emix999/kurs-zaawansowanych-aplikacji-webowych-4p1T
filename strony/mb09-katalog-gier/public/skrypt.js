const oknoSzczegolow = document.querySelector("#szczegoly");

oknoSzczegolow.addEventListener("show.bs.modal", (zdarzenie) => {
    const przycisk = zdarzenie.relatedTarget;

    if (!przycisk) {
        return;
    }

    oknoSzczegolow.querySelector(".modal-title").textContent = przycisk.dataset.nazwa;
    oknoSzczegolow.querySelector(".modal-body").textContent = przycisk.dataset.opis;
});

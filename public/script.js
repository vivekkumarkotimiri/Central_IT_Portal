function searchApplications() {

    let search =
        document
            .getElementById("searchInput")
            .value
            .toLowerCase();

    let cards =
        document.querySelectorAll(".app-card");

    cards.forEach(function(card) {

        let text =
            card.innerText.toLowerCase();

        if (text.includes(search)) {

            card.style.display = "flex";

        } else {

            card.style.display = "none";

        }

    });

}
/**
 * Bier & Spijs - Foodpairing App
 * Hoofdapplicatie: UI-rendering, filtering en interactie.
 */
(function () {
    "use strict";

    const grid = document.getElementById("pairings-grid");
    const noResults = document.getElementById("no-results");
    const categoryFilter = document.getElementById("category-filter");
    const beerStyleFilter = document.getElementById("beer-style-filter");
    const searchInput = document.getElementById("search-input");
    const modal = document.getElementById("modal");
    const modalBody = document.getElementById("modal-body");
    const modalClose = modal.querySelector(".modal-close");
    const modalBackdrop = modal.querySelector(".modal-backdrop");

    // Bouw een lookup-map van bieren op ID
    const beerMap = {};
    BEERS.forEach(function (beer) {
        beerMap[beer.id] = beer;
    });

    // Vul de bierstijl-filter dropdown
    function populateBeerStyleFilter() {
        const styles = [];
        BEERS.forEach(function (beer) {
            if (styles.indexOf(beer.stijl) === -1) {
                styles.push(beer.stijl);
            }
        });
        styles.sort();
        styles.forEach(function (stijl) {
            var option = document.createElement("option");
            option.value = stijl;
            option.textContent = stijl;
            beerStyleFilter.appendChild(option);
        });
    }

    // Geeft een emoji terug op basis van categorie
    function getCategorieIcon(categorie) {
        return categorie === "vis" ? "\uD83D\uDC1F" : "\uD83E\uDD66";
    }

    function getCategorieLabel(categorie) {
        return categorie === "vis" ? "Vis & Zeevruchten" : "Vegetarisch";
    }

    // Geeft een kleur-class terug op basis van bierstijl
    function getBeerColorClass(beer) {
        var kleur = beer.kleur.toLowerCase();
        if (kleur.indexOf("zwart") !== -1) return "beer-color-black";
        if (kleur.indexOf("donker") !== -1) return "beer-color-dark";
        if (kleur.indexOf("amber") !== -1 || kleur.indexOf("robijn") !== -1) return "beer-color-amber";
        if (kleur.indexOf("troebel") !== -1) return "beer-color-hazy";
        return "beer-color-gold";
    }

    // Maakt de smaakprofiel-tags HTML
    function renderSmaakTags(profiel) {
        return profiel.map(function (tag) {
            return '<span class="smaak-tag">' + escapeHtml(tag) + '</span>';
        }).join("");
    }

    // Render een enkele pairing-kaart
    function renderCard(pairing) {
        var beer = beerMap[pairing.bierId];
        if (!beer) return "";

        var colorClass = getBeerColorClass(beer);
        var icon = getCategorieIcon(pairing.categorie);
        var label = getCategorieLabel(pairing.categorie);

        return '<article class="pairing-card" data-pairing-beer="' + escapeAttr(pairing.bierId) + '" data-pairing-gerecht="' + escapeAttr(pairing.gerecht) + '">' +
            '<div class="card-beer-header ' + colorClass + '">' +
                '<div class="beer-info">' +
                    '<h3 class="beer-name">' + escapeHtml(beer.naam) + '</h3>' +
                    '<span class="beer-style">' + escapeHtml(beer.stijl) + ' &middot; ' + beer.alcohol + '%</span>' +
                '</div>' +
                '<div class="beer-glass">' + getBeerGlassIcon(beer) + '</div>' +
            '</div>' +
            '<div class="card-body">' +
                '<div class="categorie-badge badge-' + pairing.categorie + '">' +
                    icon + ' ' + label +
                '</div>' +
                '<h4 class="gerecht-name">' + escapeHtml(pairing.gerecht) + '</h4>' +
                '<p class="pairing-desc">' + escapeHtml(pairing.beschrijving) + '</p>' +
                '<div class="smaak-profiel">' + renderSmaakTags(beer.smaakprofiel) + '</div>' +
                '<button class="btn-detail" aria-label="Bekijk details">Bekijk recept &amp; details</button>' +
            '</div>' +
        '</article>';
    }

    // Simpele bierglas-iconen op basis van kleur/stijl
    function getBeerGlassIcon(beer) {
        var stijl = beer.stijl.toLowerCase();
        if (stijl.indexOf("stout") !== -1 || stijl.indexOf("porter") !== -1) {
            return '<div class="glass-icon glass-stout"></div>';
        }
        if (stijl.indexOf("weizen") !== -1 || stijl.indexOf("wit") !== -1) {
            return '<div class="glass-icon glass-weizen"></div>';
        }
        if (stijl.indexOf("geuze") !== -1 || stijl.indexOf("lambiek") !== -1) {
            return '<div class="glass-icon glass-tulp"></div>';
        }
        return '<div class="glass-icon glass-kelk"></div>';
    }

    // Render alle pairing-kaarten met huidige filters
    function renderPairings() {
        var category = categoryFilter.value;
        var style = beerStyleFilter.value;
        var search = searchInput.value.toLowerCase().trim();

        var filtered = PAIRINGS.filter(function (pairing) {
            var beer = beerMap[pairing.bierId];
            if (!beer) return false;

            // Categorie filter
            if (category !== "all" && pairing.categorie !== category) return false;

            // Bierstijl filter
            if (style !== "all" && beer.stijl !== style) return false;

            // Zoekfunctie
            if (search) {
                var searchStr = (
                    beer.naam + " " +
                    beer.stijl + " " +
                    beer.brouwerij + " " +
                    pairing.gerecht + " " +
                    pairing.beschrijving + " " +
                    pairing.ingredienten.join(" ")
                ).toLowerCase();
                if (searchStr.indexOf(search) === -1) return false;
            }

            return true;
        });

        if (filtered.length === 0) {
            grid.innerHTML = "";
            noResults.classList.remove("hidden");
        } else {
            noResults.classList.add("hidden");
            grid.innerHTML = filtered.map(renderCard).join("");
        }

        // Voeg event listeners toe aan de detail-knoppen
        var buttons = grid.querySelectorAll(".btn-detail");
        buttons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                var card = btn.closest(".pairing-card");
                var bierId = card.getAttribute("data-pairing-beer");
                var gerechtNaam = card.getAttribute("data-pairing-gerecht");
                openModal(bierId, gerechtNaam);
            });
        });
    }

    // Open de detail-modal
    function openModal(bierId, gerechtNaam) {
        var beer = beerMap[bierId];
        var pairing = PAIRINGS.find(function (p) {
            return p.bierId === bierId && p.gerecht === gerechtNaam;
        });
        if (!beer || !pairing) return;

        var icon = getCategorieIcon(pairing.categorie);
        var label = getCategorieLabel(pairing.categorie);
        var colorClass = getBeerColorClass(beer);

        modalBody.innerHTML =
            '<div class="modal-header ' + colorClass + '">' +
                '<div>' +
                    '<h2>' + escapeHtml(beer.naam) + '</h2>' +
                    '<p class="modal-beer-meta">' +
                        escapeHtml(beer.brouwerij) + ' &middot; ' +
                        escapeHtml(beer.stijl) + ' &middot; ' +
                        beer.alcohol + '% &middot; ' +
                        escapeHtml(beer.land) +
                    '</p>' +
                '</div>' +
            '</div>' +
            '<div class="modal-details">' +
                '<div class="modal-section">' +
                    '<h3>Over het bier</h3>' +
                    '<p>' + escapeHtml(beer.beschrijving) + '</p>' +
                    '<div class="smaak-profiel">' + renderSmaakTags(beer.smaakprofiel) + '</div>' +
                '</div>' +
                '<hr>' +
                '<div class="modal-section">' +
                    '<div class="categorie-badge badge-' + pairing.categorie + '">' +
                        icon + ' ' + label +
                    '</div>' +
                    '<h3>' + escapeHtml(pairing.gerecht) + '</h3>' +
                    '<p>' + escapeHtml(pairing.beschrijving) + '</p>' +
                '</div>' +
                '<div class="modal-section">' +
                    '<h4>Ingredienten</h4>' +
                    '<ul class="ingredienten-list">' +
                        pairing.ingredienten.map(function (i) {
                            return '<li>' + escapeHtml(i) + '</li>';
                        }).join("") +
                    '</ul>' +
                '</div>' +
                '<div class="modal-section tip-section">' +
                    '<h4>Bereidingstip</h4>' +
                    '<p class="tip-text">' + escapeHtml(pairing.bereidingstip) + '</p>' +
                '</div>' +
            '</div>';

        modal.classList.remove("hidden");
        document.body.style.overflow = "hidden";
    }

    function closeModal() {
        modal.classList.add("hidden");
        document.body.style.overflow = "";
    }

    // Helpers
    function escapeHtml(str) {
        var div = document.createElement("div");
        div.textContent = str;
        return div.innerHTML;
    }

    function escapeAttr(str) {
        return str.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    // Event listeners
    categoryFilter.addEventListener("change", renderPairings);
    beerStyleFilter.addEventListener("change", renderPairings);
    searchInput.addEventListener("input", renderPairings);
    modalClose.addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", closeModal);
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeModal();
    });

    // Initialisatie
    populateBeerStyleFilter();
    renderPairings();
})();

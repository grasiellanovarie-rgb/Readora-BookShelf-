document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("book-search");
    const checkboxes = document.querySelectorAll(".genre-checkbox");
    const minPriceInput = document.getElementById("min-price");
    const maxPriceInput = document.getElementById("max-price");
    const sortRadios = document.querySelectorAll('input[name="sort"]');
    const booksGrid = document.querySelector(".books-grid");
    const paginationContainer = document.getElementById("pagination");

    const STORAGE_KEY = "readora_books_state_v1";
    const BOOKS_PER_PAGE = 20;
    let currentPage = 1;
    let totalPages = 1;
    let isRestoring = false;

    const originalOrder = Array.from(document.querySelectorAll(".books-grid .box"));

    function getCardPrice(card) {
        const priceText = card.querySelector(".book-price")?.textContent || "0";
        return parseInt(priceText.replace(/[^0-9]/g, ""), 10) || 0;
    }

    function readState() {
        try {
            const raw = sessionStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch {
            return null;
        }
    }

    function saveState() {
        if (isRestoring) return;
        const state = {
            search: searchInput?.value || "",
            genres: Array.from(checkboxes)
                .filter(cb => cb.checked)
                .map(cb => cb.value),
            minPrice: minPriceInput?.value || "",
            maxPrice: maxPriceInput?.value || "",
            sort: document.querySelector('input[name="sort"]:checked')?.value || "relevance",
            page: currentPage
        };
        try {
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch {
            // Ignore storage quota or private-mode errors
        }
    }

    function restoreState() {
        const state = readState();
        if (!state) return;

        isRestoring = true;

        if (searchInput && typeof state.search === "string") {
            searchInput.value = state.search;
        }

        if (Array.isArray(state.genres)) {
            const genreSet = new Set(state.genres.map(g => g.toLowerCase()));
            checkboxes.forEach(cb => {
                cb.checked = genreSet.has(cb.value.toLowerCase());
            });
        }

        if (minPriceInput && typeof state.minPrice === "string") {
            minPriceInput.value = state.minPrice;
        }

        if (maxPriceInput && typeof state.maxPrice === "string") {
            maxPriceInput.value = state.maxPrice;
        }

        if (typeof state.sort === "string") {
            const matchingRadio = Array.from(sortRadios).find(r => r.value === state.sort);
            if (matchingRadio) matchingRadio.checked = true;
        }

        if (typeof state.page === "number" && state.page >= 1) {
            currentPage = state.page;
        }

        isRestoring = false;
    }

    function updateBooks(resetPage = false) {
        if (resetPage) {
            currentPage = 1;
        }

        const searchTerm = (searchInput?.value || "").trim().toLowerCase();
        const selectedGenres = Array.from(checkboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.value.toLowerCase());

        const minPrice = minPriceInput?.value !== "" ? parseInt(minPriceInput.value, 10) : 0;
        const maxPrice = maxPriceInput?.value !== "" ? parseInt(maxPriceInput.value, 10) : Infinity;

        const selectedSort =
            document.querySelector('input[name="sort"]:checked')?.value || "relevance";

        // 1. Sort all cards first
        let sortedCards = [...originalOrder];
        if (selectedSort === "high-to-low") {
            sortedCards.sort((a, b) => getCardPrice(b) - getCardPrice(a));
        } else if (selectedSort === "low-to-high") {
            sortedCards.sort((a, b) => getCardPrice(a) - getCardPrice(b));
        }

        sortedCards.forEach(card => booksGrid.appendChild(card));

        // 2. Filter cards
        const matchingCards = sortedCards.filter(card => {
            const title = (card.querySelector(".book-label")?.textContent || "").toLowerCase();
            const author = (card.querySelector(".book-author")?.textContent || "").toLowerCase();
            const price = getCardPrice(card);
            const cardGenres = (card.getAttribute("data-genre") || "")
                .toLowerCase()
                .split(/\s+/);

            const matchesSearch =
                !searchTerm || title.includes(searchTerm) || author.includes(searchTerm);
            const matchesGenre =
                selectedGenres.length === 0 ||
                selectedGenres.some(genre => cardGenres.includes(genre));
            const matchesPrice = price >= minPrice && price <= maxPrice;

            return matchesSearch && matchesGenre && matchesPrice;
        });

        // 3. Paginate
        totalPages = Math.max(1, Math.ceil(matchingCards.length / BOOKS_PER_PAGE));
        if (currentPage > totalPages) currentPage = totalPages;

        const startIndex = (currentPage - 1) * BOOKS_PER_PAGE;
        const endIndex = startIndex + BOOKS_PER_PAGE;
        const visibleOnPage = new Set(matchingCards.slice(startIndex, endIndex));

        sortedCards.forEach(card => {
            card.classList.toggle("is-hidden", !visibleOnPage.has(card));
        });

        // 4. Render controls & persist state
        renderPagination(matchingCards.length);
        saveState();
    }

    function goToPage(page) {
        if (page < 1 || page > totalPages || page === currentPage) return;
        currentPage = page;
        updateBooks(false);
        booksGrid.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function renderPagination(totalItems) {
        if (!paginationContainer) return;
        paginationContainer.innerHTML = "";

        if (totalItems <= BOOKS_PER_PAGE) return;

        const prevBtn = document.createElement("button");
        prevBtn.type = "button";
        prevBtn.className = "page-btn";
        prevBtn.innerHTML = "&larr;";
        prevBtn.setAttribute("aria-label", "Previous page");
        prevBtn.disabled = currentPage === 1;
        prevBtn.addEventListener("click", () => goToPage(currentPage - 1));
        paginationContainer.appendChild(prevBtn);

        for (let i = 1; i <= totalPages; i++) {
            const pageBtn = document.createElement("button");
            pageBtn.type = "button";
            pageBtn.className = "page-btn" + (i === currentPage ? " active" : "");
            pageBtn.textContent = i;
            pageBtn.setAttribute("aria-label", `Page ${i}`);
            if (i === currentPage) pageBtn.setAttribute("aria-current", "page");
            pageBtn.addEventListener("click", () => goToPage(i));
            paginationContainer.appendChild(pageBtn);
        }

        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "page-btn";
        nextBtn.innerHTML = "&rarr;";
        nextBtn.setAttribute("aria-label", "Next page");
        nextBtn.disabled = currentPage === totalPages;
        nextBtn.addEventListener("click", () => goToPage(currentPage + 1));
        paginationContainer.appendChild(nextBtn);
    }

    document.addEventListener("keydown", (e) => {
        const tag = document.activeElement?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        if (totalPages <= 1) return;

        if (e.key === "ArrowRight") {
            goToPage(currentPage + 1);
        } else if (e.key === "ArrowLeft") {
            goToPage(currentPage - 1);
        }
    });

    // Save right before navigating away (extra safety for bfcache / middle-click)
    window.addEventListener("pagehide", saveState);

    if (searchInput) searchInput.addEventListener("input", () => updateBooks(true));
    if (minPriceInput) minPriceInput.addEventListener("input", () => updateBooks(true));
    if (maxPriceInput) maxPriceInput.addEventListener("input", () => updateBooks(true));
    checkboxes.forEach(cb => cb.addEventListener("change", () => updateBooks(true)));
    sortRadios.forEach(radio => radio.addEventListener("change", () => updateBooks(true)));

    // Restore saved state FIRST, then render without resetting currentPage
    restoreState();
    updateBooks(false);
});

    function toggleFilters() {
        const panel = document.getElementById("filter-panel");
        const arrow = document.getElementById("filter-arrow");
    
        panel.classList.toggle("open");
        arrow.textContent = panel.classList.contains("open") ? "▲" : "▼";
    }

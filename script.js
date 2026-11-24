console.log("hiiiii");

const viewAllButton = document.getElementById("viewall");
const extraProducts = document.getElementById("view_all_items");

if (viewAllButton && extraProducts) {
    viewAllButton.addEventListener("click", function () {
        extraProducts.style.display = "flex";
    });
}

const favoritesKey = "carebridge-favorites";
const favoriteList = document.getElementById("favorite-list");

function readFavorites() {
    try {
        const savedFavorites = localStorage.getItem(favoritesKey);
        const favorites = savedFavorites ? JSON.parse(savedFavorites) : [];

        if (!Array.isArray(favorites)) {
            throw new TypeError("Saved favorites must be a list.");
        }

        return favorites.filter(function (favorite) {
            return favorite &&
                typeof favorite.id === "string" &&
                typeof favorite.name === "string" &&
                typeof favorite.image === "string";
        });
    } catch (error) {
        console.error("Could not read saved favorites.", error);
        return [];
    }
}

function saveFavorites(favorites) {
    try {
        localStorage.setItem(favoritesKey, JSON.stringify(favorites));
        return true;
    } catch (error) {
        console.error("Could not save favorites.", error);
        alert("Your favorite could not be saved in this browser.");
        return false;
    }
}

function favoriteFromCard(card) {
    const image = card.querySelector("img");
    const nameElement = card.querySelector("h6");
    const priceElement = card.querySelector('[id="price"]');
    const category = card.closest(".category");
    const imagePath = card.dataset.favoriteImage || image.getAttribute("src");
    const name = card.dataset.favoriteName || nameElement.textContent.trim() || image.alt;
    const categoryName = card.dataset.favoriteCategory ||
        (category ? category.querySelector("h2").textContent.trim() : "");

    return {
        id: card.dataset.favoriteId || `${category ? category.id : categoryName}:${imagePath}`,
        name: name,
        image: imagePath,
        price: card.dataset.favoritePrice || (priceElement ? priceElement.textContent.trim() : ""),
        category: categoryName
    };
}

function renderFavorites() {
    const favorites = readFavorites();
    favoriteList.textContent = "";

    if (favorites.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "favorite-empty";
        emptyMessage.textContent = "You haven't saved any favorites yet.";
        favoriteList.appendChild(emptyMessage);
        return;
    }

    favorites.forEach(function (favorite, index) {
        const card = document.createElement("div");
        card.className = "product";
        card.dataset.favoriteId = favorite.id;
        card.dataset.favoriteName = favorite.name;
        card.dataset.favoriteImage = favorite.image;
        card.dataset.favoritePrice = favorite.price || "";
        card.dataset.favoriteCategory = favorite.category || "";

        const image = document.createElement("img");
        image.src = favorite.image;
        image.alt = favorite.name;

        const name = document.createElement("h6");
        name.textContent = favorite.name;

        card.appendChild(image);
        card.appendChild(name);

        if (favorite.price) {
            const price = document.createElement("span");
            price.className = "price";
            price.textContent = favorite.price;
            card.appendChild(price);
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.id = `favorite-toggle-${index}`;
        checkbox.className = "heart-checkbox";
        checkbox.checked = true;
        checkbox.setAttribute("aria-label", `Remove ${favorite.name} from favorites`);

        const label = document.createElement("label");
        label.htmlFor = checkbox.id;
        label.className = "heart-label";
        label.textContent = "\u2665";

        card.appendChild(checkbox);
        card.appendChild(label);
        favoriteList.appendChild(card);
    });
}

const savedFavorites = readFavorites();
const favoriteIdCounts = Object.create(null);

document.querySelectorAll(".heart-checkbox").forEach(function (checkbox, index) {
    const card = checkbox.closest(".product");
    const label = checkbox.nextElementSibling;
    const category = card.closest(".category");
    const imagePath = card.querySelector("img").getAttribute("src");
    const baseId = `${category ? category.id : ""}:${imagePath}`;
    const occurrence = favoriteIdCounts[baseId] || 0;
    favoriteIdCounts[baseId] = occurrence + 1;

    card.dataset.favoriteId = `${baseId}:${occurrence}`;
    const favorite = favoriteFromCard(card);

    checkbox.id = `favorite-toggle-${index}`;
    label.htmlFor = checkbox.id;
    checkbox.checked = savedFavorites.some(function (savedFavorite) {
        return savedFavorite.id === favorite.id;
    });
    checkbox.setAttribute(
        "aria-label",
        `${checkbox.checked ? "Remove" : "Add"} ${favorite.name} ${checkbox.checked ? "from" : "to"} favorites`
    );
});

document.addEventListener("change", function (event) {
    const checkbox = event.target;
    if (!checkbox.classList.contains("heart-checkbox")) {
        return;
    }

    const card = checkbox.closest(".product");
    const favorite = favoriteFromCard(card);
    const favorites = readFavorites().filter(function (savedFavorite) {
        return savedFavorite.id !== favorite.id;
    });

    if (checkbox.checked) {
        favorites.push(favorite);
    }

    if (!saveFavorites(favorites)) {
        checkbox.checked = !checkbox.checked;
        return;
    }

    checkbox.setAttribute(
        "aria-label",
        `${checkbox.checked ? "Remove" : "Add"} ${favorite.name} ${checkbox.checked ? "from" : "to"} favorites`
    );

    if (favoriteList) {
        renderFavorites();
    }
});

if (favoriteList) {
    renderFavorites();
}

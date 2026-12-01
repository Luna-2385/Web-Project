const cartKey = "carebridge-cart";
const cartList = document.getElementById("cart-list");
const searchInput = document.querySelector(".search input");
const searchButton = document.querySelector(".search button");
const searchResults = document.querySelector(".search-results");
const searchMessage = document.getElementById("search-message");
let searchTimer;
const productSearchList = [
    { name: "Panadol", category: "Healthcare", id: "medications" },
    { name: "Histamed", category: "Healthcare", id: "medications" },
    { name: "Magnesium B6", category: "Healthcare", id: "medications" },
    { name: "Novadom", category: "Healthcare", id: "medications" },
    { name: "Muscerol", category: "Healthcare", id: "medications" },
    { name: "Cosmaline", category: "Hair care", id: "hair_care" },
    { name: "La Roche Posay", category: "Hair care", id: "hair_care" },
    { name: "Johnson", category: "Hair care", id: "hair_care" },
    { name: "Lifeboy", category: "Hair care", id: "hair_care" },
    { name: "Loreal", category: "Hair care", id: "hair_care" },
    { name: "Avene Cicalfate", category: "Skincare", id: "skincare" },
    { name: "Neutrogena", category: "Skincare", id: "skincare" },
    { name: "The Ordinary", category: "Skincare", id: "skincare" },
    { name: "Garnier", category: "Skincare", id: "skincare" },
    { name: "Bioderma", category: "Skincare", id: "skincare" }
];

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

        const addButton = document.createElement("button");
        addButton.type = "button";
        addButton.className = "addtocart";
        addButton.textContent = "ADD TO CART";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.id = `favorite-toggle-${index}`;
        checkbox.className = "heart-checkbox";
        checkbox.checked = true;
        checkbox.setAttribute("aria-label", `Remove ${favorite.name} from favorites`);

        const label = document.createElement("label");
        label.htmlFor = checkbox.id;
        label.className = "heart-label";
        label.textContent = "\u2764";

        card.appendChild(checkbox);
        card.appendChild(label);
        card.appendChild(addButton);
        favoriteList.appendChild(card);
    });
}

function readCart() {
    try {
        const savedCart = localStorage.getItem(cartKey);
        const cart = savedCart ? JSON.parse(savedCart) : [];

        if (!Array.isArray(cart)) {
            throw new TypeError("Saved cart must be a list.");
        }

        return cart.filter(function (item) {
            return item &&
                typeof item.id === "string" &&
                typeof item.name === "string" &&
                typeof item.image === "string" &&
                Number.isInteger(item.quantity) &&
                item.quantity > 0;
        });
    } catch (error) {
        console.error("Could not read the saved cart.", error);
        return [];
    }
}

function saveCart(cart) {
    try {
        localStorage.setItem(cartKey, JSON.stringify(cart));
        return true;
    } catch (error) {
        console.error("Could not save the cart.", error);
        alert("Your cart could not be saved in this browser.");
        return false;
    }
}

function updateCartLink() {
    const cartLink = document.querySelector('.header-icons a[href="cart.html"]');
    if (!cartLink) {
        return;
    }

    let itemCount = 0;
    readCart().forEach(function (item) {
        itemCount += item.quantity;
    });

    cartLink.textContent = itemCount > 0 ? `Cart (${itemCount})` : "Cart";
}

function renderCart() {
    if (!cartList) {
        return;
    }

    const cart = readCart();
    cartList.textContent = "";

    if (cart.length === 0) {
        const emptyCard = document.createElement("div");
        emptyCard.className = "cart-empty card text-center";

        const cardBody = document.createElement("div");
        cardBody.className = "card-body";

        const cartIcon = document.createElement("span");
        cartIcon.className = "cart-icon";
        cartIcon.setAttribute("aria-hidden", "true");
        cartIcon.textContent = "🛒";

        const heading = document.createElement("h1");
        heading.className = "card-title";
        heading.textContent = "Your cart";

        const message = document.createElement("p");
        message.className = "card-text";
        message.textContent = "Your cart is ready for something good. Explore our healthcare essentials and find what you need.";

        const shopLink = document.createElement("a");
        shopLink.className = "btn btn-primary";
        shopLink.href = "shop.html";
        shopLink.textContent = "Explore the shop";

        cardBody.appendChild(cartIcon);
        cardBody.appendChild(heading);
        cardBody.appendChild(message);
        cardBody.appendChild(shopLink);
        emptyCard.appendChild(cardBody);
        cartList.appendChild(emptyCard);
        return;
    }

    const cartCard = document.createElement("section");
    cartCard.className = "cart-content card";

    const cardBody = document.createElement("div");
    cardBody.className = "card-body";

    const heading = document.createElement("h1");
    heading.textContent = "Your cart";
    cardBody.appendChild(heading);

    let total = 0;

    cart.forEach(function (item) {
        const row = document.createElement("div");
        row.className = "cart-item";

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;

        const itemInfo = document.createElement("div");
        itemInfo.className = "cart-item-info";

        const name = document.createElement("h2");
        name.textContent = item.name;

        const price = parseFloat((item.price || "").replace(/[^0-9.]/g, ""));
        const itemPrice = isNaN(price) ? 0 : price;
        total += itemPrice * item.quantity;

        const details = document.createElement("p");
        details.textContent = `${item.price || "$0.00"} each`;

        const quantityControl = document.createElement("div");
        quantityControl.className = "cart-quantity";

        const decreaseButton = document.createElement("button");
        decreaseButton.type = "button";
        decreaseButton.className = "quantity-button";
        decreaseButton.dataset.cartId = item.id;
        decreaseButton.dataset.change = "-1";
        decreaseButton.setAttribute("aria-label", `Decrease ${item.name} quantity`);
        decreaseButton.textContent = "-";
        decreaseButton.disabled = item.quantity <= 1;

        const quantity = document.createElement("span");
        quantity.className = "quantity-value";
        quantity.textContent = item.quantity;
        quantity.setAttribute("aria-live", "polite");

        const increaseButton = document.createElement("button");
        increaseButton.type = "button";
        increaseButton.className = "quantity-button";
        increaseButton.dataset.cartId = item.id;
        increaseButton.dataset.change = "1";
        increaseButton.setAttribute("aria-label", `Increase ${item.name} quantity`);
        increaseButton.textContent = "+";

        quantityControl.appendChild(decreaseButton);
        quantityControl.appendChild(quantity);
        quantityControl.appendChild(increaseButton);

        const actions = document.createElement("div");
        actions.className = "cart-item-actions";

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "remove-from-cart";
        removeButton.dataset.cartId = item.id;
        removeButton.textContent = "Remove";

        const subtotal = document.createElement("p");
        subtotal.className = "cart-item-subtotal";
        subtotal.textContent = `$${(itemPrice * item.quantity).toFixed(2)}`;

        itemInfo.appendChild(name);
        itemInfo.appendChild(details);
        actions.appendChild(quantityControl);
        actions.appendChild(removeButton);
        actions.appendChild(subtotal);
        row.appendChild(image);
        row.appendChild(itemInfo);
        row.appendChild(actions);
        cardBody.appendChild(row);
    });

    const totalText = document.createElement("p");
    totalText.className = "cart-total";
    totalText.textContent = `Total: $${total.toFixed(2)}`;

    const shopLink = document.createElement("a");
    shopLink.className = "btn btn-primary";
    shopLink.href = "shop.html";
    shopLink.textContent = "Continue shopping";

    cardBody.appendChild(totalText);
    cardBody.appendChild(shopLink);
    cartCard.appendChild(cardBody);
    cartList.appendChild(cartCard);
}

function addToCart(product, button) {
    const cart = readCart();
    const savedProduct = cart.find(function (item) {
        return item.id === product.id;
    });

    if (savedProduct) {
        savedProduct.quantity += 1;
    } else {
        product.quantity = 1;
        cart.push(product);
    }

    if (!saveCart(cart)) {
        return;
    }

    updateCartLink();
    renderCart();

    const buttonText = button.textContent;
    button.textContent = "ADDED";
    window.setTimeout(function () {
        button.textContent = buttonText;
    }, 1000);
}

function searchProducts(searchTerm) {
    const categories = document.querySelectorAll(".category:not(.favorite-page)");
    const searchText = searchTerm.toLowerCase();
    let foundProducts = 0;

    categories.forEach(function (category) {
        const categoryName = category.querySelector("h2").textContent;
        let visibleProducts = 0;

        category.querySelectorAll(".product").forEach(function (product) {
            const name = product.querySelector("h6").textContent;
            const imageText = product.querySelector("img").alt;
            const productText = `${name} ${imageText} ${categoryName}`.toLowerCase();
            const matches = searchText === "" || productText.includes(searchText);

            product.hidden = !matches;
            if (matches) {
                visibleProducts += 1;
                foundProducts += 1;
            }
        });

        category.hidden = visibleProducts === 0;
    });

    if (searchMessage) {
        searchMessage.hidden = searchText === "" || foundProducts > 0;
        searchMessage.textContent = "No products found. Try another search.";
    }
}

function runSearch() {
    const searchTerm = searchInput.value.trim();
    const shopPage = document.getElementById("medications");

    hideSearchResults();

    if (shopPage) {
        searchProducts(searchTerm);
    } else {
        window.location.href = "shop.html?search=" + encodeURIComponent(searchTerm);
    }
}

function hideSearchResults() {
    if (!searchResults) {
        return;
    }

    searchResults.hidden = true;
    searchResults.textContent = "";
    searchInput.setAttribute("aria-expanded", "false");
}

function addSearchSuggestion(title, description, link) {
    const suggestion = document.createElement("a");
    suggestion.className = "search-result";
    suggestion.href = link;

    const suggestionTitle = document.createElement("strong");
    suggestionTitle.textContent = title;

    const suggestionDescription = document.createElement("span");
    suggestionDescription.textContent = description;

    suggestion.appendChild(suggestionTitle);
    suggestion.appendChild(suggestionDescription);
    searchResults.appendChild(suggestion);
}

function showSearchSuggestions(searchTerm) {
    const searchText = searchTerm.toLowerCase();
    const shopPage = document.getElementById("medications");
    const categories = document.querySelectorAll(".category:not(.favorite-page)");
    const categorySuggestions = [
        { name: "Healthcare", id: "medications" },
        { name: "Vitamins and wellness", id: "nutrition" },
        { name: "Skincare", id: "skincare" },
        { name: "Hair care", id: "hair_care" },
        { name: "Body care", id: "body_care" },
        { name: "Makeup", id: "makeup" },
        { name: "Oral care", id: "oral_care" },
        { name: "First aid", id: "first_aid" },
        { name: "Baby care", id: "baby_care" },
        { name: "Nutrition and wellness", id: "nutrition" },
        { name: "Personal hygiene", id: "personal_hygiene" }
    ];
    let suggestionCount = 0;

    searchResults.textContent = "";

    if (shopPage) {
        const shownProducts = Object.create(null);

        categories.forEach(function (category) {
            if (suggestionCount >= 5) {
                return;
            }

            const categoryName = category.querySelector("h2").textContent.trim();
            category.querySelectorAll(".product").forEach(function (product) {
                if (suggestionCount >= 5) {
                    return;
                }

                const imageText = product.querySelector("img").alt;
                const heading = product.querySelector("h6").textContent.trim();
                const name = imageText.trim() || heading;
                const productText = `${heading} ${imageText} ${categoryName}`.toLowerCase();
                const productKey = name.toLowerCase() + ":" + category.id;

                if (productText.includes(searchText) && !shownProducts[productKey]) {
                    shownProducts[productKey] = true;
                    const productLink = "shop.html?search=" +
                        encodeURIComponent(name) + "#" + category.id;
                    addSearchSuggestion(name, categoryName, productLink);
                    suggestionCount += 1;
                }
            });
        });
    } else {
        productSearchList.forEach(function (product) {
            if (suggestionCount >= 5 ||
                !product.name.toLowerCase().includes(searchText)) {
                return;
            }

            const productLink = "shop.html?search=" +
                encodeURIComponent(product.name) + "#" + product.id;
            addSearchSuggestion(product.name, product.category, productLink);
            suggestionCount += 1;
        });

        categorySuggestions.forEach(function (category) {
            if (suggestionCount >= 5 || !category.name.toLowerCase().includes(searchText)) {
                return;
            }

            addSearchSuggestion(category.name, "Browse this category", "shop.html#" + category.id);
            suggestionCount += 1;
        });
    }

    addSearchSuggestion(
        `Search for "${searchTerm}"`,
        "See matching products",
        "shop.html?search=" + encodeURIComponent(searchTerm)
    );
    searchResults.hidden = false;
    searchInput.setAttribute("aria-expanded", "true");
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

document.addEventListener("click", function (event) {
    const quantityButton = event.target.closest(".quantity-button");
    if (quantityButton) {
        const itemId = quantityButton.dataset.cartId;
        const change = Number(quantityButton.dataset.change);
        const cart = readCart();
        const item = cart.find(function (cartItem) {
            return cartItem.id === itemId;
        });

        if (item && change !== 0) {
            item.quantity = Math.max(1, item.quantity + change);

            if (saveCart(cart)) {
                updateCartLink();
                renderCart();
            }
        }
        return;
    }

    const addButton = event.target.closest(".addtocart");
    if (addButton) {
        const productCard = addButton.closest(".product");
        addToCart(favoriteFromCard(productCard), addButton);
    }

    const removeButton = event.target.closest(".remove-from-cart");
    if (removeButton) {
        const itemId = removeButton.dataset.cartId;
        const cart = readCart().filter(function (item) {
            return item.id !== itemId;
        });

        if (saveCart(cart)) {
            updateCartLink();
            renderCart();
        }
    }
});

if (searchInput && searchButton) {
    searchButton.addEventListener("click", runSearch);
    searchInput.addEventListener("input", function () {
        window.clearTimeout(searchTimer);
        hideSearchResults();

        const searchTerm = searchInput.value.trim();
        if (searchTerm === "") {
            return;
        }

        searchTimer = window.setTimeout(function () {
            showSearchSuggestions(searchTerm);
        }, 300);
    });

    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            runSearch();
        } else if (event.key === "Escape") {
            hideSearchResults();
        }
    });

    document.addEventListener("click", function (event) {
        if (!event.target.closest(".search")) {
            hideSearchResults();
        }
    });

    if (document.getElementById("medications")) {
        const savedSearch = new URLSearchParams(window.location.search).get("search") || "";
        searchInput.value = savedSearch;
        searchProducts(savedSearch);
    }
}

updateCartLink();
renderCart();

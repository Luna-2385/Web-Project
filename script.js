var cartKey = "carebridge-cart";
var favoriteKey = "carebridge-favorites";
var products = [];

function readFavorites() {
    try {
        var text = localStorage.getItem(favoriteKey);
        var favorites = JSON.parse(text || "[]");
        if (!Array.isArray(favorites)) {
            return [];
        }
        return favorites;
    } catch (error) {
        return [];
    }
}

function saveFavorites(favorites) {
    try {
        localStorage.setItem(favoriteKey, JSON.stringify(favorites));
        return true;
    } catch (error) {
        alert("Your favorites could not be saved.");
        return false;
    }
}

function readCart() {
    try {
        var text = localStorage.getItem(cartKey);
        var cart = JSON.parse(text || "[]");
        if (!Array.isArray(cart)) {
            return [];
        }
        return cart;
    } catch (error) {
        return [];
    }
}

function saveCart(cart) {
    try {
        localStorage.setItem(cartKey, JSON.stringify(cart));
        return true;
    } catch (error) {
        alert("Your cart could not be saved.");
        return false;
    }
}

function updateCartLink() {
    var cart = readCart();
    var count = 0;

    for (var i = 0; i < cart.length; i++) {
        count = count + cart[i].quantity;
    }

    var cartLink = $(".header-icons a[href='cart.html']");
    if (count > 0) {
        cartLink.text("Cart (" + count + ")");
    } else {
        cartLink.text("Cart");
    }
}

function formatPrice(price) {
    return "$" + price.toFixed(2);
}

function findFavorite(id) {
    var favorites = readFavorites();
    var match = null;

    for (var i = 0; i < favorites.length; i++) {
        if (favorites[i].id === id) {
            match = favorites[i];
            break;
        }
    }

    return match;
}

function renderFavorites() {
    var favoriteList = $("#favorite-list");
    if (favoriteList.length === 0) {
        return;
    }

    var favorites = readFavorites();
    favoriteList.empty();

    if (favorites.length === 0) {
        favoriteList.append(
            '<p class="favorite-empty">You have not saved any favorites yet.</p>'
        );
        return;
    }

    for (var i = 0; i < favorites.length; i++) {
        var favorite = favorites[i];
        var card =
            '<div class="product" data-favorite-id="' + favorite.id + '"' +
            ' data-favorite-name="' + favorite.name + '"' +
            ' data-favorite-image="' + favorite.image + '"' +
            ' data-favorite-price="' + (favorite.price || "") + '"' +
            ' data-favorite-category="' + (favorite.category || "") + '">' +
            '<img src="' + favorite.image + '" alt="' + favorite.name + '">' +
            '<h6>' + favorite.name + '</h6>';

        if (favorite.price) {
            card = card + '<span class="price">' + favorite.price + '</span>';
        }

        card = card +
            '<input type="checkbox" id="favorite-toggle-' + i + '"' +
            ' class="heart-checkbox" checked>' +
            '<label for="favorite-toggle-' + i + '" class="heart-label"></label>' +
            '<button type="button" class="addtocart">ADD TO CART</button>' +
            '</div>';

        favoriteList.append(card);
    }
}

function renderCart() {
    var cartList = $("#cart-list");
    if (cartList.length === 0) {
        return;
    }

    var cart = readCart();
    cartList.empty();

    if (cart.length === 0) {
        cartList.append(
            '<div class="cart-empty card text-center">' +
            '<div class="card-body">' +
            '<span class="cart-icon" aria-hidden="true">&#128722;</span>' +
            '<h1 class="card-title">Your cart</h1>' +
            '<p class="card-text">Your cart is ready for something good. Explore our healthcare essentials and find what you need.</p>' +
            '<a class="continue-shopping" href="shop.html"><span aria-hidden="true">←</span> Continue shopping</a>' +
            '</div>' +
            '</div>'
        );
        return;
    }

    var html = '<section class="cart-content card"><div class="card-body">';
    html = html + '<h1>Your cart</h1>';
    var total = 0;

    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        var priceText = item.price || "$0.00";
        var priceNumber = Number(priceText.replace("$", ""));
        if (isNaN(priceNumber)) {
            priceNumber = 0;
        }

        var itemTotal = priceNumber * item.quantity;
        total = total + itemTotal;

        html = html +
            '<div class="cart-item">' +
            '<img src="' + item.image + '" alt="' + item.name + '">' +
            '<div class="cart-item-info">' +
            '<h2>' + item.name + '</h2>' +
            '<p>' + priceText + ' each</p>' +
            '</div>' +
            '<div class="cart-item-actions">' +
            '<div class="cart-quantity">' +
            '<button type="button" class="quantity-button" data-cart-id="' + item.id +
            '" data-change="-1" aria-label="Decrease ' + item.name +
            ' quantity"' + (item.quantity <= 1 ? " disabled" : "") + '>-</button>' +
            '<span class="quantity-value" aria-live="polite">' + item.quantity + '</span>' +
            '<button type="button" class="quantity-button" data-cart-id="' + item.id +
            '" data-change="1" aria-label="Increase ' + item.name + ' quantity">+</button>' +
            '</div>' +
            '<button type="button" class="remove-from-cart" data-cart-id="' + item.id +
            '">Remove</button>' +
            '<p class="cart-item-subtotal">$' + itemTotal.toFixed(2) + '</p>' +
            '</div>' +
            '</div>';
    }

    html = html +
        '<p class="cart-total">Total: $' + total.toFixed(2) + '</p>' +
        '<div class="cart-actions">' +
        '<a class="continue-shopping" href="shop.html"><span aria-hidden="true">←</span> Continue shopping</a>' +
        '<button type="button" class="checkout-button">Proceed to checkout <span aria-hidden="true">→</span></button>' +
        '</div>' +
        '<form id="checkout-form" class="checkout-form" hidden>' +
        '<h2>Delivery details</h2>' +
        '<div class="checkout-fields">' +
        '<div class="checkout-field"><label for="checkout-name">Full name</label>' +
        '<input type="text" id="checkout-name" name="name" autocomplete="name" required></div>' +
        '<div class="checkout-field"><label for="checkout-email">Email address</label>' +
        '<input type="email" id="checkout-email" name="email" autocomplete="email" required></div>' +
        '<div class="checkout-field"><label for="checkout-phone">Phone number</label>' +
        '<input type="tel" id="checkout-phone" name="phone" autocomplete="tel" inputmode="numeric" pattern="[0-9]*" required></div>' +
        '<div class="checkout-field checkout-field-wide"><label for="checkout-address">Delivery address</label>' +
        '<textarea id="checkout-address" name="address" autocomplete="street-address" rows="3" required></textarea></div>' +
        '</div>' +
        '<div class="checkout-payment"><span>Payment method</span><strong>Cash on delivery</strong></div>' +
        '<p class="checkout-note">Demo checkout: no payment is processed and order details are not sent to a server.</p>' +
        '<div class="checkout-form-actions">' +
        '<button type="button" class="checkout-back">Back to cart</button>' +
        '<button type="submit" class="checkout-submit">Place order <span aria-hidden="true">→</span></button>' +
        '</div>' +
        '</form>' +
        '</div></section>';

    cartList.append(html);
}

function favoriteFromCard(card) {
    var cardElement = $(card);
    var index = Number(cardElement.attr("data-product-index"));
    var product = null;

    if (!isNaN(index) && products[index]) {
        product = products[index];
    }

    var image = cardElement.find("img").attr("src");
    var name = cardElement.attr("data-favorite-name");
    var price = cardElement.attr("data-favorite-price");
    var category = cardElement.attr("data-favorite-category");
    var id = cardElement.attr("data-favorite-id");
    var checked = cardElement.find(".heart-checkbox").prop("checked");

    if (!name) {
        name = cardElement.find("h6").text();
    }
    if (!image) {
        image = cardElement.find("img").attr("src");
    }

    return {
        id: id || category + ":" + image,
        name: name,
        image: image,
        price: price || "",
        category: category || "",
        description: product ? product.description : "",
        dosage: product ? product.dosage : "",
        side_effects: product ? product.side_effects : [],
        precautions: product ? product.precautions : [],
        favorite: checked,
        "added-to-cart": product ? product["added-to-cart"] : false
    };
}

function addToCart(product, button, quantity) {
    var cart = readCart();
    var savedProduct = null;
    var addQuantity = quantity || 1;

    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === product.id) {
            savedProduct = cart[i];
            break;
        }
    }

    if (savedProduct) {
        savedProduct.quantity = savedProduct.quantity + addQuantity;
        savedProduct["added-to-cart"] = true;
    } else {
        product.quantity = addQuantity;
        product["added-to-cart"] = true;
        cart.push(product);
    }

    if (!saveCart(cart)) {
        return;
    }

    updateCartLink();
    renderCart();

    $(button).text("ADDED");
}

function openProductDetails(card) {
    var cardElement = $(card);
    var index = Number(cardElement.attr("data-product-index"));
    var product = products[index];

    if (!product) {
        return;
    }

    var content =
        '<img class="product-details-image" src="' + product.image +
        '" alt="' + product.Name + '">' +
        '<h2 id="product-details-title">' + product.Name + '</h2>' +
        '<p class="product-details-price">' + formatPrice(product.price) + '</p>' +
        '<span class="product-details-category">' + product.category + '</span>' +
        '<div class="product-details-field"><h3>Description</h3>' +
        '<p>' + product.description + '</p></div>' +
        '<div class="product-details-field"><h3>Dosage</h3>' +
        '<p>' + product.dosage + '</p></div>' +
        '<div class="product-details-field"><h3>Side effects</h3><ul>';

    for (var i = 0; i < product.side_effects.length; i++) {
        content = content + "<li>" + product.side_effects[i] + "</li>";
    }

    content = content +
        '</ul></div><div class="product-details-field"><h3>Precautions</h3><ul>';

    for (var j = 0; j < product.precautions.length; j++) {
        content = content + "<li>" + product.precautions[j] + "</li>";
    }

    content = content + '</ul></div>';

    $(".product-details-content").html(content);
    $(".product-details-quantity-value").text("1");
    $("#product-details-modal").attr("data-card-index", index);
    $("#product-details-modal").removeAttr("hidden");
    $(".product-details-close").trigger("focus");
}

function closeProductDetails() {
    $("#product-details-modal").attr("hidden", "hidden");
}

function getSearchText() {
    var search = window.location.search;
    search = search.replace("?search=", "");
    search = search.replace(/\+/g, " ");
    return search.toLowerCase();
}

function searchProducts(searchTerm) {
    var term = searchTerm.toLowerCase();
    var found = 0;
    var productsOnPage = $("#product-list .product");

    productsOnPage.each(function () {
        var card = $(this);
        var text =
            card.text() + " " +
            card.attr("data-favorite-category") + " " +
            card.attr("data-search-text");

        if (term === "" || text.toLowerCase().indexOf(term) !== -1) {
            card.removeClass("hidden");
            card.css("display", "");
            found = found + 1;
        } else {
            card.addClass("hidden");
            card.css("display", "none");
        }
    });

    if ($("#search-message").length > 0) {
        if (term !== "" && found === 0) {
            $("#search-message").text("No products found. Try another search.");
            $("#search-message").removeAttr("hidden");
        } else {
            $("#search-message").attr("hidden", "hidden");
        }
    }
}

function runSearch() {
    var term = $(".search input").val().trim();
    hideSearchResults();

    if ($("#product-list").length > 0) {
        searchProducts(term);
    } else {
        window.location.href = "shop.html?search=" + term;
    }
}

function hideSearchResults() {
    $(".search-results").attr("hidden", "hidden");
    $(".search input").attr("aria-expanded", "false");
}

function showSearchSuggestions(searchTerm) {
    var term = searchTerm.toLowerCase();
    var results = $(".search-results");
    results.empty();

    var count = 0;
    $("#product-list .product").each(function () {
        if (count < 5) {
            var card = $(this);
            var name = card.attr("data-favorite-name");
            var category = card.attr("data-favorite-category");
            var text = (card.text() + " " + category).toLowerCase();

            if (term === "" || text.indexOf(term) !== -1) {
                results.append(
                    '<a class="search-result" href="shop.html?search=' + name + '">' +
                    '<strong>' + name + '</strong><span>' + category + '</span></a>'
                );
                count = count + 1;
            }
        }
    });

    results.append(
        '<a class="search-result" href="shop.html?search=' + searchTerm + '">' +
        '<strong>Search for "' + searchTerm + '"</strong>' +
        '<span>See matching products</span></a>'
    );
    results.removeAttr("hidden");
    $(".search input").attr("aria-expanded", "true");
}

function initializeFavorites() {
    $(".heart-checkbox").each(function (index) {
        var checkbox = $(this);
        var card = checkbox.closest(".product");
        var id = card.attr("data-favorite-id");

        if (!id) {
            id = card.attr("data-favorite-category") + ":" +
                card.attr("data-favorite-image");
            card.attr("data-favorite-id", id + ":" + index);
        }

        var favorite = findFavorite(card.attr("data-favorite-id"));
        checkbox.prop("checked", favorite !== null);

        var name = card.attr("data-favorite-name");
        checkbox.attr(
            "aria-label",
            (favorite ? "Remove " : "Add ") + name +
            (favorite ? " from favorites" : " to favorites")
        );
    });
}

async function loadProducts() {
    var productList = $("#product-list");
    var homeProductList = $("#home-product-list");
    if (productList.length === 0 && homeProductList.length === 0) {
        return;
    }

    try {
        var response = await fetch("healthcare.json");
        if (!response.ok) {
            throw new Error("Could not load healthcare products.");
        }

        products = await response.json();
        productList.empty();
        homeProductList.empty();

        for (var i = 0; i < products.length && productList.length > 0; i++) {
            var product = products[i];
            var id = product.category + ":" + product.image;

            var card =
                '<div class="product" tabindex="0" aria-haspopup="dialog"' +
                ' data-product-index="' + i + '"' +
                ' data-favorite-id="' + id + ":" + i + '"' +
                ' data-favorite-name="' + product.Name + '"' +
                ' data-favorite-image="' + product.image + '"' +
                ' data-favorite-price="' + formatPrice(product.price) + '"' +
                ' data-favorite-category="' + product.category + '"' +
                ' data-search-text="' +
                (product.description + " " + product.dosage).replace(/"/g, "") + '">' +
                '<img src="' + product.image + '" alt="' + product.Name + '">' +
                '<h6>' + product.Name + '</h6>' +
                '<span class="price">' + formatPrice(product.price) + '</span>' +
                '<input type="checkbox" id="favorite-toggle-product-' + i +
                '" class="heart-checkbox"' +
                ' aria-label="Add ' + product.Name + ' to favorites">' +
                '<label for="favorite-toggle-product-' + i + '" class="heart-label"></label>' +
                '<button type="button" class="addtocart">ADD TO CART</button>' +
                '</div>';

            productList.append(card);
        }

        for (var j = 0; j < products.length && j < 5 && homeProductList.length > 0; j++) {
            var featuredProduct = products[j];
            var featuredCard =
                '<a class="home-product-card" href="shop.html">' +
                '<img src="' + featuredProduct.image + '" alt="' + featuredProduct.Name + '">' +
                '<h3>' + featuredProduct.Name + '</h3>' +
                '<span>' + formatPrice(featuredProduct.price) + '</span>' +
                '</a>';

            homeProductList.append(featuredCard);
        }

        initializeFavorites();
        var savedSearch = getSearchText();
        $(".search input").val(savedSearch);
        searchProducts(savedSearch);
    } catch (error) {
        if (productList.length > 0) {
            productList.text("Could not load healthcare products.");
        }
        if (homeProductList.length > 0) {
            homeProductList.text("Could not load healthcare products.");
        }
    }
}

function initializeLogin() {
    $(".login-form").on("submit", function (event) {
        event.preventDefault();
        var email = $("#login-email").val();

        if (email === "" || !this.checkValidity()) {
            $(".login-message").text("Please enter your email and password.");
        } else {
            $(".login-message").text("Welcome back, " + email + ".");
        }
    });
}

$(document).ready(function () {
    updateCartLink();
    renderCart();
    renderFavorites();
    initializeFavorites();
    initializeLogin();
    loadProducts();

    $(".search button").on("click", runSearch);

    $(".search input").on("input", function () {
        hideSearchResults();
        var term = $(this).val().trim();
        if (term !== "") {
            showSearchSuggestions(term);
        }
    });

    $(".search input").on("keydown", function (event) {
        if (event.key === "Enter") {
            runSearch();
        }
        if (event.key === "Escape") {
            hideSearchResults();
        }
    });

    $(document).on("change", ".heart-checkbox", function () {
        var checkbox = $(this);
        var card = checkbox.closest(".product");
        var favorite = favoriteFromCard(card[0]);
        var favorites = readFavorites();
        var newFavorites = [];

        for (var i = 0; i < favorites.length; i++) {
            if (favorites[i].id !== favorite.id) {
                newFavorites.push(favorites[i]);
            }
        }

        if (checkbox.prop("checked")) {
            newFavorites.push(favorite);
        }

        if (!saveFavorites(newFavorites)) {
            checkbox.prop("checked", !checkbox.prop("checked"));
            return;
        }

        checkbox.attr(
            "aria-label",
            (checkbox.prop("checked") ? "Remove " : "Add ") +
            favorite.name +
            (checkbox.prop("checked") ? " from favorites" : " to favorites")
        );
        renderFavorites();
    });

    $(document).on("click", ".addtocart", function () {
        var card = $(this).closest(".product");
        addToCart(favoriteFromCard(card[0]), this, 1);
    });

    $(document).on("click", ".quantity-button", function () {
        var button = $(this);
        var id = button.attr("data-cart-id");
        var change = Number(button.attr("data-change"));
        var cart = readCart();

        for (var i = 0; i < cart.length; i++) {
            if (cart[i].id === id) {
                cart[i].quantity = cart[i].quantity + change;
                if (cart[i].quantity < 1) {
                    cart[i].quantity = 1;
                }
                break;
            }
        }

        if (saveCart(cart)) {
            updateCartLink();
            renderCart();
        }
    });

    $(document).on("click", ".remove-from-cart", function () {
        var id = $(this).attr("data-cart-id");
        var cart = readCart();
        var newCart = [];

        for (var i = 0; i < cart.length; i++) {
            if (cart[i].id !== id) {
                newCart.push(cart[i]);
            }
        }

        if (saveCart(newCart)) {
            updateCartLink();
            renderCart();
        }
    });

    $(document).on("click", ".checkout-button", function () {
        $("#checkout-form").removeAttr("hidden");
        $(this).attr("hidden", "hidden");
        $("#checkout-name").trigger("focus");
    });

    $(document).on("click", ".checkout-back", function () {
        $("#checkout-form").attr("hidden", "hidden");
        $(".checkout-button").removeAttr("hidden").trigger("focus");
    });

    $(document).on("input", "#checkout-phone", function () {
        var phone = $(this).val();
        $(this).val(phone.replace(/[^0-9]/g, ""));
    });

    $(document).on("submit", "#checkout-form", function (event) {
        event.preventDefault();
        if (!this.checkValidity()) {
            this.reportValidity();
            return;
        }

        var customerName = $("#checkout-name").val().trim();
        var cart = readCart();
        if (cart.length === 0) {
            renderCart();
            return;
        }

        var orderTotal = 0;
        for (var i = 0; i < cart.length; i++) {
            var priceText = String(cart[i].price || "$0.00");
            var price = Number(priceText.replace("$", ""));
            if (isNaN(price)) {
                price = 0;
            }
            orderTotal = orderTotal + price * cart[i].quantity;
        }

        if (!saveCart([])) {
            return;
        }

        updateCartLink();
        $("#cart-list").empty().append(
            '<section class="checkout-confirmation">' +
            '<span class="checkout-success-mark" aria-hidden="true">✓</span>' +
            '<h1>Order confirmed</h1>' +
            '<p class="checkout-confirmation-name"></p>' +
            '<p>Your order total is <strong class="checkout-confirmation-total"></strong>. Payment is due on delivery.</p>' +
            '<p class="checkout-note">This demo confirms the order in your browser only.</p>' +
            '<a class="continue-shopping" href="shop.html"><span aria-hidden="true">←</span> Continue shopping</a>' +
            '</section>'
        );
        $(".checkout-confirmation-name").text("Thank you, " + customerName + ".");
        $(".checkout-confirmation-total").text(formatPrice(orderTotal));
    });

    $(document).on("click", "#product-list .product", function (event) {
        if (!$(event.target).hasClass("heart-checkbox") &&
            !$(event.target).hasClass("heart-label") &&
            !$(event.target).hasClass("addtocart")) {
            openProductDetails(this);
        }
    });

    $(document).on("keydown", "#product-list .product", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openProductDetails(this);
        }
    });

    $(document).on("click", ".product-details-close", function () {
        closeProductDetails();
    });

    $(document).on("click", "#product-details-modal", function (event) {
        if (event.target === this) {
            closeProductDetails();
        }
    });

    $(document).on("click", ".product-details-quantity-button", function () {
        var change = Number($(this).attr("data-change"));
        var value = Number($(".product-details-quantity-value").text());
        value = value + change;
        if (value < 1) {
            value = 1;
        }
        $(".product-details-quantity-value").text(value);
    });

    $(document).on("click", ".product-details-add", function () {
        var index = Number($("#product-details-modal").attr("data-card-index"));
        var product = products[index];
        var quantity = Number($(".product-details-quantity-value").text());

        if (product) {
            var card = $("#product-list .product[data-product-index='" + index + "']");
            addToCart(favoriteFromCard(card[0]), this, quantity);
        }
        closeProductDetails();
    });

    $(document).on("keydown", function (event) {
        if (event.key === "Escape") {
            closeProductDetails();
            hideSearchResults();
        }
    });
});

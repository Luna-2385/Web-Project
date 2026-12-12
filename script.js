var cartKey = "carebridge-cart";
var favoriteKey = "carebridge-favorites";
var ordersKey = "carebridge-orders";
var reviewsKey = "carebridge-reviews";
var productsKey = "carebridge-products";
var contactMessagesKey = "carebridge-contact-messages";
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

function readOrders() {
    try {
        var text = localStorage.getItem(ordersKey);
        var orders = JSON.parse(text || "[]");
        if (!Array.isArray(orders)) {
            return [];
        }
        return orders;
    } catch (error) {
        return [];
    }
}

function saveOrders(orders) {
    try {
        localStorage.setItem(ordersKey, JSON.stringify(orders));
        return true;
    } catch (error) {
        alert("Your order could not be saved. Please try again.");
        return false;
    }
}

function readReviews() {
    try {
        var text = localStorage.getItem(reviewsKey);
        var reviews = JSON.parse(text || "[]");
        if (!Array.isArray(reviews)) {
            return [];
        }
        return reviews;
    } catch (error) {
        return [];
    }
}

function saveReviews(reviews) {
    try {
        localStorage.setItem(reviewsKey, JSON.stringify(reviews));
        return true;
    } catch (error) {
        alert("Your review could not be saved. Please try again.");
        return false;
    }
}

function readContactMessages() {
    try {
        var text = localStorage.getItem(contactMessagesKey);
        var messages = JSON.parse(text || "[]");
        if (!Array.isArray(messages)) {
            return [];
        }
        return messages;
    } catch (error) {
        return [];
    }
}

function saveContactMessages(messages) {
    try {
        localStorage.setItem(contactMessagesKey, JSON.stringify(messages));
        return true;
    } catch (error) {
        alert("Your contact message could not be saved. Please try again.");
        return false;
    }
}

function assignProductIds(productList) {
    for (var i = 0; i < productList.length; i++) {
        if (!productList[i].id) {
            productList[i].id =
                productList[i].category + ":" + productList[i].image + ":" + i;
        }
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

function escapeHtml(value) {
    return String(value === undefined || value === null ? "" : value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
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
        var favoriteId = escapeHtml(favorite.id);
        var favoriteName = escapeHtml(favorite.name);
        var favoriteImage = escapeHtml(favorite.image);
        var favoritePrice = escapeHtml(favorite.price || "");
        var favoriteCategory = escapeHtml(favorite.category || "");
        var card =
            '<div class="product" data-favorite-id="' + favoriteId + '"' +
            ' data-favorite-name="' + favoriteName + '"' +
            ' data-favorite-image="' + favoriteImage + '"' +
            ' data-favorite-price="' + favoritePrice + '"' +
            ' data-favorite-category="' + favoriteCategory + '">' +
            '<img src="' + favoriteImage + '" alt="' + favoriteName + '">' +
            '<h6>' + favoriteName + '</h6>';

        if (favorite.price) {
            card = card + '<span class="price">' + favoritePrice + '</span>';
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
        var safeItemId = escapeHtml(item.id);
        var safeItemImage = escapeHtml(item.image);
        var safeItemName = escapeHtml(item.name);
        var safePriceText = escapeHtml(priceText);
        var priceNumber = Number(priceText.replace("$", ""));
        if (isNaN(priceNumber)) {
            priceNumber = 0;
        }

        var itemTotal = priceNumber * item.quantity;
        total = total + itemTotal;

        html = html +
            '<div class="cart-item">' +
            '<img src="' + safeItemImage + '" alt="' + safeItemName + '">' +
            '<div class="cart-item-info">' +
            '<h2>' + safeItemName + '</h2>' +
            '<p>' + safePriceText + ' each</p>' +
            '</div>' +
            '<div class="cart-item-actions">' +
            '<div class="cart-quantity">' +
            '<button type="button" class="quantity-button" data-cart-id="' + safeItemId +
            '" data-change="-1" aria-label="Decrease ' + safeItemName +
            ' quantity"' + (item.quantity <= 1 ? " disabled" : "") + '>-</button>' +
            '<span class="quantity-value" aria-live="polite">' + item.quantity + '</span>' +
            '<button type="button" class="quantity-button" data-cart-id="' + safeItemId +
            '" data-change="1" aria-label="Increase ' + safeItemName + ' quantity">+</button>' +
            '</div>' +
            '<button type="button" class="remove-from-cart" data-cart-id="' + safeItemId +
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

function renderOrderHistory() {
    var orderList = $("#order-history-list");
    if (orderList.length === 0) {
        return;
    }

    var orders = readOrders();
    orderList.empty();

    if (orders.length === 0) {
        orderList.append(
            $("<p>").addClass("orders-empty").text("You have not placed any orders yet.")
        );
        return;
    }

    for (var i = 0; i < orders.length; i++) {
        var order = orders[i];
        if (!order || !Array.isArray(order.items)) {
            continue;
        }

        var card = $("<article>").addClass("order-history-card");
        var heading = $("<div>").addClass("order-history-heading");
        var orderId = $("<h3>").text("Order " + order.id);
        var placedAt = new Date(order.placedAt);
        var dateText = isNaN(placedAt.getTime()) ? "Date unavailable" : placedAt.toLocaleString();
        var dateElement = $("<time>").text(dateText);
        var itemList = $("<ul>").addClass("order-history-items");
        var total = Number(order.total);

        if (!isNaN(placedAt.getTime())) {
            dateElement.attr("datetime", order.placedAt);
        }

        if (isNaN(total)) {
            total = 0;
        }

        heading.append(orderId, dateElement);

        for (var j = 0; j < order.items.length; j++) {
            var item = order.items[j];
            if (!item) {
                continue;
            }

            var quantity = Number(item.quantity) || 0;
            var itemPrice = Number(String(item.price || "$0.00").replace("$", ""));
            if (isNaN(itemPrice)) {
                itemPrice = 0;
            }

            var itemRow = $("<li>").addClass("order-history-item");
            var image = getOrderItemImage(item);
            if (image !== "") {
                itemRow.append($("<img>").attr("src", image).attr("alt", ""));
            }

            itemRow.append(
                $("<div>").addClass("order-history-item-info")
                    .append($("<h4>").text(item.name || "Item"))
                    .append(
                        $("<p>").text(
                            quantity + " × " + formatPrice(itemPrice) + " each"
                        )
                    )
            );
            var productIndex = findProductIndexForOrderItem(item);
            if (productIndex !== -1) {
                itemRow.find(".order-history-item-info").append(
                    $("<button>").attr({
                        type: "button",
                        "data-product-index": productIndex
                    }).addClass("order-review-button").text("View product & review")
                );
            }
            itemRow.append(
                $("<strong>").addClass("order-history-item-total")
                    .text(formatPrice(itemPrice * quantity))
            );
            itemList.append(itemRow);
        }

        card.append(heading, itemList);
        card.append(
            $("<p>").addClass("order-history-total").text("Total: " + formatPrice(total))
        );
        orderList.append(card);
    }
}

function findProductIndexForOrderItem(item) {
    for (var i = 0; i < products.length; i++) {
        var product = products[i];
        var productId = String(product.id || product.category + ":" + product.image + ":" + i);

        if (item.productId && item.productId === productId) {
            return i;
        }
    }

    for (var j = 0; j < products.length; j++) {
        if ((item.image && item.image === products[j].image) ||
            item.name === products[j].Name) {
            return j;
        }
    }

    return -1;
}

function getOrderItemImage(item) {
    if (item.image) {
        return item.image;
    }

    var productId = String(item.productId || "");
    var firstSeparator = productId.indexOf(":");
    var lastSeparator = productId.lastIndexOf(":");

    if (firstSeparator !== -1 && lastSeparator > firstSeparator) {
        return productId.substring(firstSeparator + 1, lastSeparator);
    }

    for (var i = 0; i < products.length; i++) {
        if (products[i].Name === item.name) {
            return products[i].image;
        }
    }

    return "";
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
    openProductDetailsByIndex(index);
}

function openProductDetailsByIndex(index) {
    var product = products[index];
    var productId;

    if (!product) {
        return;
    }

    productId = String(product.id || product.category + ":" + product.image + ":" + index);
    var content =
        '<img class="product-details-image" src="' + escapeHtml(product.image) +
        '" alt="' + escapeHtml(product.Name) + '">' +
        '<h2 id="product-details-title">' + escapeHtml(product.Name) + '</h2>' +
        '<p class="product-details-price">' + formatPrice(product.price) + '</p>' +
        '<div class="product-review-summary">' +
        '<span class="product-review-stars" aria-hidden="true"></span>' +
        '<span class="product-review-average"></span>' +
        '<a class="product-reviews-link" href="#product-reviews"></a>' +
        '</div>' +
        '<span class="product-details-category">' + escapeHtml(product.category) + '</span>' +
        '<div class="product-details-field"><h3>Description</h3>' +
        '<p>' + escapeHtml(product.description) + '</p></div>' +
        '<div class="product-details-field"><h3>Dosage</h3>' +
        '<p>' + escapeHtml(product.dosage) + '</p></div>' +
        '<div class="product-details-field"><h3>Side effects</h3><ul>';

    for (var i = 0; i < product.side_effects.length; i++) {
        content = content + "<li>" + escapeHtml(product.side_effects[i]) + "</li>";
    }

    content = content +
        '</ul></div><div class="product-details-field"><h3>Precautions</h3><ul>';

    for (var j = 0; j < product.precautions.length; j++) {
        content = content + "<li>" + escapeHtml(product.precautions[j]) + "</li>";
    }

    content = content +
        '</ul></div>' +
        '<section class="product-details-field product-reviews-section" id="product-reviews" aria-labelledby="product-reviews-title">' +
        '<h3 id="product-reviews-title">Reviews</h3>' +
        '<div class="product-reviews-list" aria-live="polite"></div>' +
        '<div class="product-review-form-container"></div>' +
        '</section>';

    $(".product-details-content").html(content);
    $(".product-details-quantity-value").text("1");
    $("#product-details-modal").attr("data-card-index", index);
    $("#product-details-modal").attr("data-product-id", productId);
    $(".product-details-purchase").prop("hidden", $("#product-list").length === 0);
    renderProductReviews(product, productId);
    $("#product-details-modal").removeAttr("hidden");
    $(".product-details-close").trigger("focus");
}

function closeProductDetails() {
    $("#product-details-modal").attr("hidden", "hidden");
}

function getProductReviewItems(productId) {
    var reviews = readReviews();
    var productReviews = [];

    for (var i = 0; i < reviews.length; i++) {
        var review = reviews[i];
        var rating = Number(review && review.rating);
        if (review && review.productId === productId &&
            rating >= 1 && rating <= 5 && Math.floor(rating) === rating) {
            productReviews.push(review);
        }
    }

    return productReviews;
}

function hasPurchasedProduct(productId, productName) {
    var orders = readOrders();

    for (var i = 0; i < orders.length; i++) {
        var order = orders[i];
        if (!order || !Array.isArray(order.items)) {
            continue;
        }

        for (var j = 0; j < order.items.length; j++) {
            var item = order.items[j];
            if (item && (item.productId === productId ||
                (!item.productId && item.name === productName))) {
                return true;
            }
        }
    }

    return false;
}

function ratingStars(rating) {
    var filledStars = Math.round(rating);
    var stars = "";

    for (var i = 1; i <= 5; i++) {
        stars = stars + (i <= filledStars ? "\u2605" : "\u2606");
    }

    return stars;
}

function renderProductReviews(product, productId) {
    var reviews = getProductReviewItems(productId);
    var average = 0;
    var reviewsList = $(".product-reviews-list");
    var formContainer = $(".product-review-form-container");

    for (var i = 0; i < reviews.length; i++) {
        average = average + Number(reviews[i].rating);
    }
    if (reviews.length > 0) {
        average = average / reviews.length;
    }

    $(".product-review-stars")
        .text(ratingStars(average))
        .attr("aria-label", reviews.length > 0 ?
            "Average rating " + average.toFixed(1) + " out of 5" : "No ratings yet");
    $(".product-review-average").text(
        reviews.length > 0 ? average.toFixed(1) + " / 5" : "No ratings yet"
    );
    $(".product-reviews-link").text("Read reviews (" + reviews.length + ")");

    reviewsList.empty();
    formContainer.empty();

    if (reviews.length === 0) {
        reviewsList.append(
            $("<p>").addClass("product-reviews-empty").text("No reviews yet.")
        );
    }

    for (var j = 0; j < reviews.length; j++) {
        var review = reviews[j];
        var reviewDate = new Date(review.createdAt);
        var reviewDateText = isNaN(reviewDate.getTime()) ?
            "" : reviewDate.toLocaleDateString();
        var reviewHeading = $("<div>").addClass("product-review-heading");
        var verified = $("<span>").addClass("product-review-verified")
            .text("Verified purchase");
        var reviewStars = $("<span>").addClass("product-review-stars")
            .text(ratingStars(Number(review.rating)))
            .attr("aria-label", review.rating + " out of 5 stars");

        reviewHeading.append(verified, reviewStars);
        if (reviewDateText !== "") {
            reviewHeading.append($("<time>").text(reviewDateText));
        }

        reviewsList.append(
            $("<article>").addClass("product-review")
                .append(reviewHeading)
                .append($("<p>").text(review.comment))
        );
    }

    if (hasPurchasedProduct(productId, product.Name)) {
        formContainer.append(
            '<form class="product-review-form">' +
            '<label for="product-review-rating">Your rating</label>' +
            '<select id="product-review-rating" name="rating" required>' +
            '<option value="">Choose a rating</option>' +
            '<option value="5">5 stars - Excellent</option>' +
            '<option value="4">4 stars - Good</option>' +
            '<option value="3">3 stars - Average</option>' +
            '<option value="2">2 stars - Poor</option>' +
            '<option value="1">1 star - Very poor</option>' +
            '</select>' +
            '<label for="product-review-comment">Your review</label>' +
            '<textarea id="product-review-comment" name="comment" rows="3" maxlength="1000" required></textarea>' +
            '<button type="submit" class="product-review-submit">Submit review</button>' +
            '</form>'
        );
    } else {
        formContainer.append(
            $("<p>").addClass("product-review-purchase-required")
                .text("Purchase this product to leave a review.")
        );
    }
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
                '<a class="search-result" href="shop.html?search=' +
                encodeURIComponent(name) + '">' +
                '<strong>' + escapeHtml(name) + '</strong><span>' +
                escapeHtml(category) + '</span></a>'
                );
                count = count + 1;
            }
        }
    });

    results.append(
        '<a class="search-result" href="shop.html?search=' +
        encodeURIComponent(searchTerm) + '">' +
        '<strong>Search for "' + escapeHtml(searchTerm) + '"</strong>' +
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
    var orderHistoryList = $("#order-history-list");
    if (productList.length === 0 && homeProductList.length === 0 &&
        (orderHistoryList.length === 0 ||
            (readOrders().length === 0 && readCart().length === 0))) {
        return;
    }

    try {
        var savedProducts = localStorage.getItem(productsKey);
        if (savedProducts !== null) {
            products = JSON.parse(savedProducts);
            if (!Array.isArray(products)) {
                throw new Error("Saved product catalog is invalid.");
            }
        } else {
            var response = await fetch("healthcare.json");
            if (!response.ok) {
                throw new Error("Could not load healthcare products.");
            }
            products = await response.json();
            if (!Array.isArray(products)) {
                throw new Error("Product catalog is invalid.");
            }
        }

        assignProductIds(products);
        productList.empty();
        homeProductList.empty();

        for (var i = 0; i < products.length && productList.length > 0; i++) {
            var product = products[i];
            var id = product.id;
            var productName = escapeHtml(product.Name);
            var productImage = escapeHtml(product.image);
            var productCategory = escapeHtml(product.category);
            var productSearchText = escapeHtml(
                String(product.description || "") + " " + String(product.dosage || "")
            );

            var card =
                '<div class="product" tabindex="0" aria-haspopup="dialog"' +
                ' data-product-index="' + i + '"' +
                ' data-favorite-id="' + escapeHtml(id) + '"' +
                ' data-favorite-name="' + productName + '"' +
                ' data-favorite-image="' + productImage + '"' +
                ' data-favorite-price="' + formatPrice(product.price) + '"' +
                ' data-favorite-category="' + productCategory + '"' +
                ' data-search-text="' + productSearchText + '">' +
                '<img src="' + productImage + '" alt="' + productName + '">' +
                '<h6>' + productName + '</h6>' +
                '<span class="price">' + formatPrice(product.price) + '</span>' +
                '<input type="checkbox" id="favorite-toggle-product-' + i +
                '" class="heart-checkbox"' +
                ' aria-label="Add ' + productName + ' to favorites">' +
                '<label for="favorite-toggle-product-' + i + '" class="heart-label"></label>' +
                '<button type="button" class="addtocart">ADD TO CART</button>' +
                '</div>';

            productList.append(card);
        }

        for (var j = 0; j < products.length && j < 5 && homeProductList.length > 0; j++) {
            var featuredProduct = products[j];
            var featuredCard =
                '<a class="home-product-card" href="shop.html">' +
                '<img src="' + escapeHtml(featuredProduct.image) + '" alt="' +
                escapeHtml(featuredProduct.Name) + '">' +
                '<h3>' + escapeHtml(featuredProduct.Name) + '</h3>' +
                '<span>' + formatPrice(featuredProduct.price) + '</span>' +
                '</a>';

            homeProductList.append(featuredCard);
        }

        if (productList.length > 0 || homeProductList.length > 0) {
            initializeFavorites();
            var savedSearch = getSearchText();
            $(".search input").val(savedSearch);
            searchProducts(savedSearch);
        }
        renderOrderHistory();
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
    // This is a visible demo password, not a secure authentication mechanism.
    var demoAdminPassword = "CareBridgeAdmin!";
    var adminPasswordField = $("#admin-password-field");
    var adminPasswordInput = $("#login-admin-password");

    $("#login-role").on("change", function () {
        var isAdmin = $(this).val() === "admin";
        adminPasswordField.prop("hidden", !isAdmin);
        adminPasswordInput.prop("required", isAdmin).val("");
        $(".login-message").text("");
    });

    $(".login-form").on("submit", function (event) {
        event.preventDefault();
        var email = $("#login-email").val().trim();
        var role = $("#login-role").val();

        if (email === "" || !this.checkValidity()) {
            this.reportValidity();
            $(".login-message").text("Please enter your email and password.");
            return;
        }

        if (role === "admin" && adminPasswordInput.val() !== demoAdminPassword) {
            $(".login-message").text("The admin password is incorrect.");
            return;
        }

        try {
            localStorage.setItem("carebridge-role", role);
            localStorage.setItem("carebridge-user-email", email);
        } catch (error) {
            $(".login-message").text("Login could not be saved in this browser.");
            return;
        }

        window.location.href = role === "admin" ? "admin.html" : "index.html";
    });
}

function initializeContact() {
    var dialog = document.getElementById("contact-dialog");
    var form = document.getElementById("contact-form");

    if (!dialog || !form) {
        return;
    }

    $("#contact-open").on("click", function () {
        form.reset();
        form.hidden = false;
        $("#contact-success").prop("hidden", true);
        dialog.showModal();
    });

    $(".contact-close-button").on("click", function () {
        dialog.close();
    });

    $(form).on("submit", function (event) {
        event.preventDefault();
        var messages = readContactMessages();
        messages.unshift({
            id: "CM-" + Date.now(),
            createdAt: new Date().toISOString(),
            name: $("#contact-name").val().trim(),
            email: $("#contact-email").val().trim(),
            subject: $("#contact-subject").val().trim(),
            phone: $("#contact-phone").val().trim(),
            message: $("#contact-message").val().trim()
        });

        if (!saveContactMessages(messages)) {
            return;
        }

        form.hidden = true;
        $("#contact-success").prop("hidden", false);
    });
}

function initializeAboutDialog() {
    var aboutLinks = $("a[href='index.html#about']");
    if (aboutLinks.length === 0) {
        return;
    }

    var dialog = document.createElement("dialog");
    dialog.id = "about-dialog";
    dialog.className = "about-dialog";
    dialog.setAttribute("aria-labelledby", "about-title");
    dialog.innerHTML =
        '<button type="button" class="about-dialog-close" aria-label="Close About Us">&times;</button>' +
        '<div class="about-dialog-layout">' +
        '<div class="about-dialog-image">' +
        '<img src="images/CareBridge Healthcare Logo.png" alt="CareBridge logo">' +
        '</div>' +
        '<div class="about-dialog-copy">' +
        '<h2 id="about-title">Who We Are</h2>' +
        '<p>CareBridge is an online platform offering pharmacy and beauty products in one convenient place, making everyday shopping easier and more accessible.</p>' +
        '<h3>Why Choose CareBridge?</h3>' +
        '<p>We bring healthcare and beauty essentials together with easy browsing, clear product information, and a simple shopping experience.</p>' +
        '<p class="about-dialog-tagline">Your connection to everyday care.</p>' +
        '</div>' +
        '</div>';
    document.body.appendChild(dialog);

    aboutLinks.on("click", function (event) {
        event.preventDefault();
        dialog.showModal();
    });

    $(dialog).on("click", ".about-dialog-close", function () {
        dialog.close();
    });

    dialog.addEventListener("click", function (event) {
        if (event.target === dialog) {
            dialog.close();
        }
    });
}

$(document).ready(function () {
    updateCartLink();
    renderCart();
    renderOrderHistory();
    renderFavorites();
    initializeFavorites();
    initializeLogin();
    initializeContact();
    initializeAboutDialog();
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

        var orderItems = [];
        for (var j = 0; j < cart.length; j++) {
            orderItems.push({
                productId: cart[j].id,
                name: cart[j].name,
                image: cart[j].image || "",
                price: cart[j].price || "$0.00",
                quantity: cart[j].quantity
            });
        }

        var orders = readOrders();
        orders.unshift({
            id: "CB-" + Date.now(),
            placedAt: new Date().toISOString(),
            items: orderItems,
            total: orderTotal
        });

        if (!saveOrders(orders)) {
            return;
        }

        if (!saveCart([])) {
            return;
        }

        updateCartLink();
        renderOrderHistory();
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

    $(document).on("click", ".order-review-button", function () {
        openProductDetailsByIndex(Number($(this).attr("data-product-index")));
    });

    $(document).on("click", ".product-reviews-link", function (event) {
        event.preventDefault();
        var reviewsSection = document.getElementById("product-reviews");
        if (reviewsSection) {
            reviewsSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    });

    $(document).on("submit", ".product-review-form", function (event) {
        event.preventDefault();

        var modal = $("#product-details-modal");
        var index = Number(modal.attr("data-card-index"));
        var product = products[index];
        var productId = modal.attr("data-product-id");
        var rating = Number($(this).find("[name='rating']").val());
        var comment = $(this).find("[name='comment']").val().trim();

        if (!product) {
            return;
        }

        if (!hasPurchasedProduct(productId, product.Name)) {
            renderProductReviews(product, productId);
            return;
        }

        if (rating < 1 || rating > 5 || Math.floor(rating) !== rating || comment === "") {
            this.reportValidity();
            return;
        }

        var reviews = readReviews();
        reviews.unshift({
            productId: productId,
            rating: rating,
            comment: comment,
            createdAt: new Date().toISOString()
        });

        if (saveReviews(reviews)) {
            renderProductReviews(product, productId);
        }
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

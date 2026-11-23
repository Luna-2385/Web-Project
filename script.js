console.log("hiiiii");

let button = document.getElementById("viewall");
let products = document.getElementById("view_all_items");

button.addEventListener("click", function() {
    products.style.display = "flex";
});
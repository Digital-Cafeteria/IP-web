const foodItems = {
    1: {
        name: "Beyaynetu",
        image: "../images/Beyaynetu.jpg",
        description: "A traditional Ethiopian meal served with a variety of flavorful vegetable stews on injera.",
        price: "170 ETB",
        availability: "Available",
        ingredients: "Injera, lentils, cabbage, potatoes, vegetables and different stews."
    },
    2: {
        name: "Burger",
        image: "../images/burger.jpg",
        description: "A delicious sandwich made with a burger patty, fresh vegetables and sauce.",
        price: "200 ETB",
        availability: "Available",
        ingredients: "Burger bun, beef patty, lettuce, tomato, onion and sauce."
    },
    3: {
        name: "Doro",
        image: "../images/doro.jpg",
        description: "A traditional Ethiopian spicy chicken stew commonly served with injera.",
        price: "250 ETB",
        availability: "Available",
        ingredients: "Chicken, onion, berbere, butter, garlic, spices and eggs."
    },
    4: {
        name: "Ertib",
        image: "../images/ertib.jpg",
        description: "A traditional Ethiopian food prepared with local ingredients and spices.",
        price: "150 ETB",
        availability: "Available",
        ingredients: "Local grains, spices, vegetables and other traditional ingredients."
    },
    5: {
        name: "Firfir",
        image: "../images/firfir.jpg",
        description: "A popular Ethiopian dish made with pieces of injera mixed with spicy sauce.",
        price: "120 ETB",
        availability: "Available",
        ingredients: "Injera, berbere, onion, oil or butter and spices."
    },
    6: {
        name: "Kitfo",
        image: "../images/kitfo.jpg",
        description: "A traditional Ethiopian dish made from minced beef seasoned with spices and butter.",
        price: "280 ETB",
        availability: "Available",
        ingredients: "Minced beef, mitmita, spiced butter and traditional herbs."
    },
    7: {
        name: "Lasagna",
        image: "../images/lasagna.jpg",
        description: "A baked Italian dish made with layers of pasta, sauce and cheese.",
        price: "220 ETB",
        availability: "Available",
        ingredients: "Lasagna sheets, minced meat, tomato sauce, cheese and spices."
    },
    8: {
        name: "Misir",
        image: "../images/misir.jpg",
        description: "A traditional Ethiopian spicy lentil stew usually served with injera.",
        price: "130 ETB",
        availability: "Available",
        ingredients: "Red lentils, onion, berbere, garlic, oil and spices."
    },
    9: {
        name: "Pasta",
        image: "../images/pasta.jpg",
        description: "A popular meal made with pasta noodles served with a flavorful sauce.",
        price: "140 ETB",
        availability: "Available",
        ingredients: "Pasta, tomato sauce, onion, oil and spices."
    },
    10: {
        name: "Pizza",
        image: "../images/pizza.jpg",
        description: "A baked dish made with a dough base, sauce, cheese and toppings.",
        price: "230 ETB",
        availability: "Available",
        ingredients: "Pizza dough, tomato sauce, mozzarella cheese, bell peppers, onions, and mushrooms."
    },
    11: {
        name: "Tegabino",
        image: "../images/tegabino.jpg",
        description: "A traditional Ethiopian stew prepared with chickpea flour and spices.",
        price: "160 ETB",
        availability: "Available",
        ingredients: "Chickpea flour, berbere, onion, garlic, oil and spices."
    },
    12: {
        name: "Tibs",
        image: "../images/tibs.jpg",
        description: "A traditional Ethiopian dish made with sautéed pieces of meat and spices.",
        price: "240 ETB",
        availability: "Available",
        ingredients: "Beef, onion, tomato, green pepper, butter and spices."
    },
    13: {
        name: "Water",
        image: "../images/water.jpg",
        description: "Clean drinking water to keep you refreshed and hydrated.",
        price: "20 ETB",
        availability: "Available",
        ingredients: "Purified drinking water."
    },
    14: {
        name: "Coca-Cola",
        image: "../images/coca.jpg",
        description: "A popular carbonated soft drink served chilled.",
        price: "40 ETB",
        availability: "Available",
        ingredients: "Carbonated water, sugar, caramel color, flavorings and caffeine."
    },
    15: {
        name: "Pepsi",
        image: "../images/pepsi.jpg",
        description: "A refreshing carbonated soft drink with a sweet cola flavor.",
        price: "40 ETB",
        availability: "Available",
        ingredients: "Carbonated water, sugar, caramel color, flavorings and caffeine."
    },
    16: {
        name: "Sprite",
        image: "../images/sprite.jpg",
        description: "A refreshing lemon-lime flavored carbonated soft drink.",
        price: "40 ETB",
        availability: "Available",
        ingredients: "Carbonated water, sugar, lemon-lime flavorings and citric acid."
    },
    17: {
        name: "Mirinda",
        image: "../images/mirinda.jpg",
        description: "A sweet and refreshing fruit-flavored carbonated soft drink.",
        price: "40 ETB",
        availability: "Available",
        ingredients: "Carbonated water, sugar, fruit flavorings, colors and citric acid."
    },
    18: {
        name: "Ambo",
        image: "../images/ambo.jpg",
        description: "A popular Ethiopian naturally carbonated mineral water.",
        price: "35 ETB",
        availability: "Available",
        ingredients: "Natural mineral water with dissolved carbon dioxide."
    },
    19: {
        name: "Juice",
        image: "../images/juice.jpg",
        description: "A refreshing fruit drink served chilled.",
        price: "60 ETB",
        availability: "Available",
        ingredients: "Fruit, water and optional sugar depending on the juice."
    },
    20: {
        name: "Coffee",
        image: "../images/coffee.jpg",
        description: "A freshly prepared hot beverage made from roasted coffee beans.",
        price: "40 ETB",
        availability: "Available",
        ingredients: "Ground coffee beans and water."
    },
    21: {
        name: "Tea",
        image: "../images/tea.jpg",
        description: "A warm and comforting beverage made by brewing tea leaves.",
        price: "30 ETB",
        availability: "Available",
        ingredients: "Tea leaves, hot water and optional sugar or milk."
    },
    22: {
        name: "Macchiato",
        image: "../images/Macchiato.jpg",
        description: "A coffee beverage made with espresso and a small amount of milk.",
        price: "50 ETB",
        availability: "Available",
        ingredients: "Espresso coffee and steamed milk."
    }
};

const dialog = document.getElementById("food-dialog");
const dialogName = document.getElementById("dialog-name");
const dialogImage = document.getElementById("dialog-image");
const dialogDescription = document.getElementById("dialog-description");
const dialogPrice = document.getElementById("dialog-price");
const dialogAvailability = document.getElementById("dialog-availability");
const dialogIngredients = document.getElementById("dialog-ingredients");
const closeDialog = document.getElementById("close-dialog");

const favoritesList = document.getElementById("favorites-list");
const favoritesMessage = document.querySelector("#favorites > p");

const showAllButton = document.getElementById("show-all-btn");
const sortPrice = document.getElementById("sort-price");
const dietaryButtons = document.querySelectorAll(".dietary-filter");

const reviewForm = document.getElementById("review-form");
const reviewRating = document.getElementById("review-rating");
const reviewText = document.getElementById("review-text");
const averageRating = document.getElementById("average-rating");
const reviewCount = document.getElementById("review-count");
const reviewsList = document.getElementById("reviews-list");

let favorites = JSON.parse(localStorage.getItem("cafeteriaFavorites")) || [];
let reviews = JSON.parse(localStorage.getItem("cafeteriaReviews")) || {};
let currentItemId = null;
let selectedDiet = "all";

const originalOrder = new Map();

document.querySelectorAll("#foods article, #drinks article").forEach(function(card, index) {
    originalOrder.set(card, index);
});

function saveFavorites() {
    localStorage.setItem("cafeteriaFavorites", JSON.stringify(favorites));
}

function saveReviews() {
    localStorage.setItem("cafeteriaReviews", JSON.stringify(reviews));
}

function openFoodDetails(itemId) {
    const item = foodItems[itemId];

    if (!item || item.availability !== "Available") {
        return;
    }

    currentItemId = String(itemId);

    dialogName.textContent = item.name;
    dialogImage.src = item.image;
    dialogImage.alt = item.name;
    dialogDescription.textContent = item.description;
    dialogPrice.textContent = "Price: " + item.price;
    dialogAvailability.textContent = "Availability: " + item.availability;
    dialogIngredients.textContent = item.ingredients;

    displayReviews(currentItemId);
    reviewForm.reset();

    dialog.showModal();
}

function filterMenu() {
    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");
    const search = params.get("search");

    const foodSection = document.getElementById("foods");
    const drinkSection = document.getElementById("drinks");
    const allItems = document.querySelectorAll("#foods article, #drinks article");

    let visibleFoods = 0;
    let visibleDrinks = 0;
    let visibleItems = 0;

    allItems.forEach(function(card) {
        const detailsButton = card.querySelector(".view-details-btn");
        const itemId = detailsButton.dataset.itemId;
        const item = foodItems[itemId];

        const categories = card.dataset.categories.split(" ");

        const searchableText = (
            item.name + " " +
            item.description + " " +
            item.ingredients
        ).toLowerCase();

        const matchesCategory = !category || categories.includes(category);

        const matchesSearch = !search ||
            searchableText.includes(search.trim().toLowerCase());

        let matchesDiet = true;

        if (card.closest("#foods") && selectedDiet !== "all") {
            matchesDiet = card.dataset.diet === selectedDiet;
        }

        const isVisible = matchesCategory && matchesSearch && matchesDiet;

        card.style.display = isVisible ? "" : "none";

        if (isVisible) {
            visibleItems++;

            if (card.closest("#foods")) {
                visibleFoods++;
            } else {
                visibleDrinks++;
            }
        }
    });

    foodSection.style.display = visibleFoods ? "" : "none";
    drinkSection.style.display = visibleDrinks ? "" : "none";

    let message = document.getElementById("no-menu-results");

    if (!message) {
        message = document.createElement("p");
        message.id = "no-menu-results";
        foodSection.parentNode.insertBefore(message, foodSection);
    }

    message.textContent = visibleItems ? "" : "No matching food or drinks found.";
    message.style.display = visibleItems ? "none" : "block";
}

function displayAvailability() {
    const cards = document.querySelectorAll("#foods article, #drinks article");

    cards.forEach(function(card) {
        const detailsButton = card.querySelector(".view-details-btn");
        const item = foodItems[detailsButton.dataset.itemId];

        if (!item) return;

        let status = card.querySelector(".availability-badge");

        if (!status) {
            status = document.createElement("span");
            status.classList.add("availability-badge");
            card.prepend(status);
        }

        status.textContent = item.availability;
        status.className = "availability-badge";

        const isAvailable = item.availability === "Available";

        if (isAvailable) {
            status.classList.add("available");
            card.classList.remove("out-of-stock");
        } else {
            status.classList.add("out-of-stock");
            card.classList.add("out-of-stock");
        }

        detailsButton.disabled = !isAvailable;
        detailsButton.textContent = isAvailable ? "View Details" : "Unavailable";
    });
}

function displayFavorites() {
    favoritesList.innerHTML = "";

    const favoriteButtons = document.querySelectorAll(".favorite-btn");

    favoriteButtons.forEach(function(button) {
        const itemId = button.dataset.itemId;

        if (favorites.includes(itemId)) {
            button.classList.add("active");
            button.textContent = "♥";
            button.setAttribute("aria-label", "Remove " + button.dataset.itemName + " from favorites");
        } else {
            button.classList.remove("active");
            button.textContent = "♡";
            button.setAttribute("aria-label", "Add " + button.dataset.itemName + " to favorites");
        }
    });

    favorites.forEach(function(itemId) {
        const originalCard = document.querySelector(
            `.view-details-btn[data-item-id="${itemId}"]`
        )?.closest("article");

        if (originalCard) {
            const favoriteCard = originalCard.cloneNode(true);
            favoriteCard.style.display = "";
            favoriteCard.dataset.favoriteId = itemId;

            const favoriteButton = favoriteCard.querySelector(".favorite-btn");

            if (favoriteButton) {
                favoriteButton.textContent = "♥";
                favoriteButton.classList.add("active");
                favoriteButton.setAttribute(
                    "aria-label",
                    "Remove " + favoriteButton.dataset.itemName + " from favorites"
                );
            }

            favoritesList.appendChild(favoriteCard);
        }
    });

    favoritesMessage.style.display = favoritesList.children.length ? "none" : "block";
    displayCardRatings();
}

function sortMenu() {
    const sortValue = sortPrice.value;

    const sections = [
        document.getElementById("foods"),
        document.getElementById("drinks")
    ];

    sections.forEach(function(section) {
        const cards = Array.from(section.querySelectorAll("article"));

        cards.sort(function(cardA, cardB) {
            const idA = cardA.querySelector(".view-details-btn").dataset.itemId;
            const idB = cardB.querySelector(".view-details-btn").dataset.itemId;

            const priceA = parseFloat(foodItems[idA].price);
            const priceB = parseFloat(foodItems[idB].price);

            if (sortValue === "low-high") {
                return priceA - priceB;
            }

            if (sortValue === "high-low") {
                return priceB - priceA;
            }

            return originalOrder.get(cardA) - originalOrder.get(cardB);
        });

        cards.forEach(function(card) {
            section.appendChild(card);
        });
    });
}

function displayReviews(itemId) {
    const itemReviews = reviews[itemId] || [];

    reviewsList.innerHTML = "";

    if (itemReviews.length === 0) {
        averageRating.textContent = "No ratings yet";
        reviewCount.textContent = "0 Reviews";
        reviewsList.innerHTML = "<p>No reviews yet. Be the first to review!</p>";
        return;
    }

    const totalRating = itemReviews.reduce(function(total, review) {
        return total + Number(review.rating);
    }, 0);

    const average = totalRating / itemReviews.length;

    averageRating.textContent = "★ " + average.toFixed(1) + " / 5";

    reviewCount.textContent =
        itemReviews.length + (itemReviews.length === 1 ? " Review" : " Reviews");

    itemReviews.forEach(function(review) {
        const reviewCard = document.createElement("div");
        reviewCard.classList.add("review-card");

        const rating = document.createElement("p");
        rating.textContent =
            "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

        const comment = document.createElement("p");
        comment.textContent = review.comment;

        const date = document.createElement("small");
        date.textContent = review.date;

        reviewCard.appendChild(rating);
        reviewCard.appendChild(comment);
        reviewCard.appendChild(date);

        reviewsList.appendChild(reviewCard);
    });
}

function displayCardRatings() {
    const cards = document.querySelectorAll("#foods article, #drinks article, #favorites-list article");

    cards.forEach(function(card) {
        const detailsButton = card.querySelector(".view-details-btn");

        if (!detailsButton) return;

        const itemId = detailsButton.dataset.itemId;
        const itemReviews = reviews[itemId] || [];

        let ratingDisplay = card.querySelector(".card-rating");

        if (!ratingDisplay) {
            ratingDisplay = document.createElement("p");
            ratingDisplay.classList.add("card-rating");

            const price = Array.from(card.querySelectorAll("p")).find(function(paragraph) {
                return paragraph.textContent.includes("ETB");
            });

            if (price) {
                price.insertAdjacentElement("afterend", ratingDisplay);
            } else {
                card.appendChild(ratingDisplay);
            }
        }

        if (itemReviews.length === 0) {
            ratingDisplay.textContent = "☆ No ratings yet";
        } else {
            const totalRating = itemReviews.reduce(function(total, review) {
                return total + Number(review.rating);
            }, 0);

            const average = totalRating / itemReviews.length;

            ratingDisplay.textContent =
                "★ " + average.toFixed(1) + " (" + itemReviews.length +
                (itemReviews.length === 1 ? " review)" : " reviews)");
        }
    });
}

document.addEventListener("click", function(event) {
    const detailsButton = event.target.closest(".view-details-btn");

    if (detailsButton) {
        openFoodDetails(detailsButton.dataset.itemId);
    }

    const favoriteButton = event.target.closest(".favorite-btn");

    if (favoriteButton) {
        const itemId = favoriteButton.dataset.itemId;

        if (favorites.includes(itemId)) {
            favorites = favorites.filter(function(id) {
                return id !== itemId;
            });
        } else {
            favorites.push(itemId);
        }

        saveFavorites();
        displayFavorites();
    }

    const dietaryButton = event.target.closest(".dietary-filter");

    if (dietaryButton) {
        selectedDiet = dietaryButton.dataset.diet;

        dietaryButtons.forEach(function(button) {
            button.classList.remove("active");
        });

        dietaryButton.classList.add("active");

        filterMenu();
    }
});

reviewForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!currentItemId) return;

    const rating = Number(reviewRating.value);
    const comment = reviewText.value.trim();

    if (rating < 1 || rating > 5 || !comment) {
        return;
    }

    if (!reviews[currentItemId]) {
        reviews[currentItemId] = [];
    }

    reviews[currentItemId].push({
        rating: rating,
        comment: comment,
        date: new Date().toLocaleDateString()
    });

    saveReviews();
    displayReviews(currentItemId);
    displayCardRatings();
    reviewForm.reset();
});

showAllButton.addEventListener("click", function() {
    window.location.href = "menu.html";
});

sortPrice.addEventListener("change", function() {
    sortMenu();
});

closeDialog.addEventListener("click", function() {
    dialog.close();
});

dialog.addEventListener("click", function(event) {
    if (event.target === dialog) {
        dialog.close();
    }
});

displayAvailability();
filterMenu();
displayFavorites();
displayCardRatings();

dietaryButtons.forEach(function(button) {
    button.classList.toggle("active", button.dataset.diet === selectedDiet);
});

const requestedItem = new URLSearchParams(window.location.search).get("item");

if (requestedItem && foodItems[requestedItem]) {
    openFoodDetails(requestedItem);
}

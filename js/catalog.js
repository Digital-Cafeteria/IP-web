(function () {
    "use strict";

    const items = {
        1: {
            name: "Beyaynetu",
            image: "../images/Beyaynetu.jpg",
            description: "A traditional Ethiopian meal served with a variety of flavorful vegetable stews on injera.",
            price: "170 ETB",
            priceValue: 170,
            availability: "Available",
            ingredients: "Injera, lentils, cabbage, potatoes, vegetables and different stews.",
            station: "grill"
        },
        2: {
            name: "Burger",
            image: "../images/burger.jpg",
            description: "A delicious sandwich made with a burger patty, fresh vegetables and sauce.",
            price: "200 ETB",
            priceValue: 200,
            availability: "Available",
            ingredients: "Burger bun, beef patty, lettuce, tomato, onion and sauce.",
            station: "grill"
        },
        3: {
            name: "Doro",
            image: "../images/doro.jpg",
            description: "A traditional Ethiopian spicy chicken stew commonly served with injera.",
            price: "250 ETB",
            priceValue: 250,
            availability: "Available",
            ingredients: "Chicken, onion, berbere, butter, garlic, spices and eggs.",
            station: "grill"
        },
        4: {
            name: "Ertib",
            image: "../images/ertib.jpg",
            description: "A traditional Ethiopian food prepared with local ingredients and spices.",
            price: "150 ETB",
            priceValue: 150,
            availability: "Available",
            ingredients: "Local grains, spices, vegetables and other traditional ingredients.",
            station: "grill"
        },
        5: {
            name: "Firfir",
            image: "../images/firfir.jpg",
            description: "A popular Ethiopian dish made with pieces of injera mixed with spicy sauce.",
            price: "120 ETB",
            priceValue: 120,
            availability: "Available",
            ingredients: "Injera, berbere, onion, oil or butter and spices.",
            station: "grill"
        },
        6: {
            name: "Kitfo",
            image: "../images/kitfo.jpg",
            description: "A traditional Ethiopian dish made from minced beef seasoned with spices and butter.",
            price: "280 ETB",
            priceValue: 280,
            availability: "Available",
            ingredients: "Minced beef, mitmita, spiced butter and traditional herbs.",
            station: "grill"
        },
        7: {
            name: "Lasagna",
            image: "../images/lasagna.jpg",
            description: "A baked Italian dish made with layers of pasta, sauce and cheese.",
            price: "220 ETB",
            priceValue: 220,
            availability: "Available",
            ingredients: "Lasagna sheets, minced meat, tomato sauce, cheese and spices.",
            station: "grill"
        },
        8: {
            name: "Misir",
            image: "../images/misir.jpg",
            description: "A traditional Ethiopian spicy lentil stew usually served with injera.",
            price: "130 ETB",
            priceValue: 130,
            availability: "Available",
            ingredients: "Red lentils, onion, berbere, garlic, oil and spices.",
            station: "grill"
        },
        9: {
            name: "Pasta",
            image: "../images/pasta.jpg",
            description: "A popular meal made with pasta noodles served with a flavorful sauce.",
            price: "140 ETB",
            priceValue: 140,
            availability: "Available",
            ingredients: "Pasta, tomato sauce, onion, oil and spices.",
            station: "grill"
        },
        10: {
            name: "Pizza",
            image: "../images/pizza.jpg",
            description: "A baked dish made with a dough base, sauce, cheese and toppings.",
            price: "230 ETB",
            priceValue: 230,
            availability: "Available",
            ingredients: "Pizza dough, tomato sauce, mozzarella cheese, bell peppers, onions, and mushrooms.",
            station: "grill"
        },
        11: {
            name: "Tegabino",
            image: "../images/tegabino.jpg",
            description: "A traditional Ethiopian stew prepared with chickpea flour and spices.",
            price: "160 ETB",
            priceValue: 160,
            availability: "Available",
            ingredients: "Chickpea flour, berbere, onion, garlic, oil and spices.",
            station: "grill"
        },
        12: {
            name: "Tibs",
            image: "../images/tibs.jpg",
            description: "A traditional Ethiopian dish made with sautéed pieces of meat and spices.",
            price: "240 ETB",
            priceValue: 240,
            availability: "Available",
            ingredients: "Beef, onion, tomato, green pepper, butter and spices.",
            station: "grill"
        },
        13: {
            name: "Water",
            image: "../images/water.jpg",
            description: "Clean drinking water to keep you refreshed and hydrated.",
            price: "20 ETB",
            priceValue: 20,
            availability: "Available",
            ingredients: "Purified drinking water.",
            station: "cold"
        },
        14: {
            name: "Coca-Cola",
            image: "../images/coca.jpg",
            description: "A popular carbonated soft drink served chilled.",
            price: "40 ETB",
            priceValue: 40,
            availability: "Available",
            ingredients: "Carbonated water, sugar, caramel color, flavorings and caffeine.",
            station: "cold"
        },
        15: {
            name: "Pepsi",
            image: "../images/pepsi.jpg",
            description: "A refreshing carbonated soft drink with a sweet cola flavor.",
            price: "40 ETB",
            priceValue: 40,
            availability: "Available",
            ingredients: "Carbonated water, sugar, caramel color, flavorings and caffeine.",
            station: "cold"
        },
        16: {
            name: "Sprite",
            image: "../images/sprite.jpg",
            description: "A refreshing lemon-lime flavored carbonated soft drink.",
            price: "40 ETB",
            priceValue: 40,
            availability: "Available",
            ingredients: "Carbonated water, sugar, lemon-lime flavorings and citric acid.",
            station: "cold"
        },
        17: {
            name: "Mirinda",
            image: "../images/mirinda.jpg",
            description: "A sweet and refreshing fruit-flavored carbonated soft drink.",
            price: "40 ETB",
            priceValue: 40,
            availability: "Available",
            ingredients: "Carbonated water, sugar, fruit flavorings, colors and citric acid.",
            station: "cold"
        },
        18: {
            name: "Ambo",
            image: "../images/ambo.jpg",
            description: "A popular Ethiopian naturally carbonated mineral water.",
            price: "35 ETB",
            priceValue: 35,
            availability: "Available",
            ingredients: "Natural mineral water with dissolved carbon dioxide.",
            station: "cold"
        },
        19: {
            name: "Juice",
            image: "../images/juice.jpg",
            description: "A refreshing fruit drink served chilled.",
            price: "60 ETB",
            priceValue: 60,
            availability: "Available",
            ingredients: "Fruit, water and optional sugar depending on the juice.",
            station: "beverage"
        },
        20: {
            name: "Coffee",
            image: "../images/coffee.jpg",
            description: "A freshly prepared hot beverage made from roasted coffee beans.",
            price: "40 ETB",
            priceValue: 40,
            availability: "Available",
            ingredients: "Ground coffee beans and water.",
            station: "beverage"
        },
        21: {
            name: "Tea",
            image: "../images/tea.jpg",
            description: "A warm and comforting beverage made by brewing tea leaves.",
            price: "30 ETB",
            priceValue: 30,
            availability: "Available",
            ingredients: "Tea leaves, hot water and optional sugar or milk.",
            station: "beverage"
        },
        22: {
            name: "Macchiato",
            image: "../images/Macchiato.jpg",
            description: "A coffee beverage made with espresso and a small amount of milk.",
            price: "50 ETB",
            priceValue: 50,
            availability: "Available",
            ingredients: "Espresso coffee and steamed milk.",
            station: "beverage"
        }
    };

    const stations = {
        grill: { label: "Grill", title: "Grill Station" },
        beverage: { label: "Beverage", title: "Beverage Station" },
        cold: { label: "Cold Prep", title: "Cold Prep Station" }
    };

    window.CAFETERIA_MENU = items;
    window.CAFETERIA_STATIONS = stations;
})();

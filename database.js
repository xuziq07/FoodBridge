/* ========================================
   FoodBridge 3.1
   Shared Data Management System
   Final Presentation Edition
======================================== */

const FoodBridgeDB = (() => {

    const DB_KEY = "foodbridge_v2_database";
    const DB_VERSION = 4;

    // Default merchants

    const defaultMerchants = [
        {
            id: 1,
            name: "Green Leaf Bakery",
            region: "Taipei"
        },
        {
            id: 2,
            name: "Sweetbread Bakery",
            region: "New Taipei"
        },
        {
            id: 3,
            name: "Sunny Bento Shop",
            region: "Tainan"
        },
        {
            id: 4,
            name: "Harvest Kitchen",
            region: "Taipei"
        },
        {
            id: 5,
            name: "Daily Fresh Cafe",
            region: "New Taipei"
        },
        {
            id: 6,
            name: "Sunrise Bakery",
            region: "Taichung"
        }
    ].map(merchant => ({
        email: "",
        address: "",
        phone: "",
        openingHours: "",
        ...merchant
    }));

    // Default food listings

    const foodTemplates = [
        [1, 1, "Freshly Baked Bread", "Bakery", 65, 5, 0.25, "bread.jpg"],
        [2, 2, "Assorted Pastries", "Bakery", 90, 4, 0.30, "pastries.jpg"],
        [3, 3, "Traditional Bento", "Meals", 110, 5, 0.45, "bento.jpg"],
        [4, 1, "Butter Croissant", "Bakery", 80, 6, 0.10, "croissant.jpg"],
        [5, 2, "Fruit Tart", "Desserts", 100, 4, 0.15, "fruit-tart.jpg"],
        [6, 3, "Chicken Rice Box", "Meals", 120, 8, 0.45, "chicken-rice.jpg"],
        [7, 4, "Vegetable Rice Box", "Meals", 100, 6, 0.40, "vegetable-rice.jpg"],
        [8, 4, "Mixed Vegetable Salad", "Vegetables", 90, 5, 0.25, "salad.jpg"],
        [9, 5, "Egg Sandwich", "Meals", 70, 5, 0.20, "egg-sandwich.jpg"],
        [10, 5, "Fruit Cup", "Fruits", 60, 4, 0.20, "fruit-cup.jpg"],
        [11, 6, "Whole Wheat Bread", "Bakery", 85, 6, 0.30, "wheat-bread.jpg"],
        [12, 6, "Chocolate Muffin", "Desserts", 75, 5, 0.12, "muffin.jpg"]
    ];

    // Simulated food safety information

    const foodSafetyData = {

        1: {
            expirationDate: "2026-12-18T20:00:00+08:00",
            allergens: ["Wheat", "Milk", "Eggs"],
            allergenInfo: "Contains wheat, milk and eggs.",
            storage: "Store in a cool, dry place."
        },

        2: {
            expirationDate: "2026-12-19T12:00:00+08:00",
            allergens: ["Wheat", "Milk", "Eggs", "Nuts"],
            allergenInfo: "Contains wheat, milk, eggs and nuts.",
            storage: "Keep refrigerated."
        },

        3: {
            expirationDate: "2026-12-18T19:00:00+08:00",
            allergens: ["Soy", "Wheat", "Eggs"],
            allergenInfo: "Contains soy, wheat and eggs.",
            storage: "Keep refrigerated. Reheat thoroughly before serving."
        },

        4: {
            expirationDate: "2026-12-19T18:00:00+08:00",
            allergens: ["Wheat", "Milk", "Eggs"],
            allergenInfo: "Contains wheat, milk and eggs.",
            storage: "Store in a cool, dry place."
        },

        5: {
            expirationDate: "2026-12-18T21:00:00+08:00",
            allergens: ["Wheat", "Milk", "Eggs"],
            allergenInfo: "Contains wheat, milk and eggs.",
            storage: "Keep refrigerated. Serve chilled."
        },

        6: {
            expirationDate: "2026-12-18T20:00:00+08:00",
            allergens: ["Soy", "Wheat"],
            allergenInfo: "Contains soy and wheat.",
            storage: "Keep refrigerated. Reheat thoroughly before serving."
        },

        7: {
            expirationDate: "2026-12-18T19:30:00+08:00",
            allergens: ["Soy", "Sesame"],
            allergenInfo: "Contains soy and sesame.",
            storage: "Keep refrigerated. Reheat thoroughly before serving."
        },

        8: {
            expirationDate: "2026-12-18T21:00:00+08:00",
            allergens: ["Soy", "Sesame"],
            allergenInfo: "Contains soy and sesame.",
            storage: "Keep refrigerated. Serve chilled."
        },

        9: {
            expirationDate: "2026-12-18T20:30:00+08:00",
            allergens: ["Wheat", "Eggs", "Milk"],
            allergenInfo: "Contains wheat, eggs and milk.",
            storage: "Keep refrigerated."
        },

        10: {
            expirationDate: "2026-12-18T22:00:00+08:00",
            allergens: [],
            allergenInfo: "No listed allergens in the sample recipe. Cross-contact is not verified.",
            storage: "Keep refrigerated. Serve chilled."
        },

        11: {
            expirationDate: "2026-12-20T18:00:00+08:00",
            allergens: ["Wheat"],
            allergenInfo: "Contains wheat.",
            storage: "Store in a cool, dry place."
        },

        12: {
            expirationDate: "2026-12-21T18:00:00+08:00",
            allergens: ["Wheat", "Milk", "Eggs", "Soy"],
            allergenInfo: "Contains wheat, milk, eggs and soy.",
            storage: "Store in a cool, dry place."
        }
    };

    const defaultFoods = foodTemplates.map(
        ([id, merchantId, name, category,
          originalPrice, stock, weight, image]) => {

            const merchant = defaultMerchants.find(
                item => item.id === merchantId
            );

            return {
                id,
                merchantId,
                name,
                store: merchant.name,
                region: merchant.region,
                category,
                originalPrice,
                discount: 70,
                stock,
                weight,
                pickup: id === 2
                    ? "6:00 PM - 8:00 PM"
                    : "5:00 PM - 7:00 PM",
                image,
                active: true
            };
        }
    );

    // Food safety metadata

    function demoMetadata(food) {

        const information = foodSafetyData[food.id];

        if (!information) {
            return {
                expirationDate: "",
                allergens: [],
                allergenInfo: "Not verified - ask the merchant",
                storage: "Ask the merchant",
                source: food.store,
                demo: true
            };
        }

        return {
            expirationDate: new Date(
                information.expirationDate
            ).toISOString(),

            allergens: [...information.allergens],

            allergenInfo: information.allergenInfo,

            storage: information.storage,

            source: food.store,

            demo: true,

            presentationUpdated: true
        };
    }

    // Expiration check

    function isExpired(food) {

        if (!food || !food.expirationDate) {
            return false;
        }

        const time = Date.parse(food.expirationDate);

        return !Number.isFinite(time) ||
            time <= Date.now();
    }

    // Availability check

    function isAvailable(food) {

        return !!food &&
            food.active &&
            !food.deleted &&
            food.stock > 0 &&
            !isExpired(food);
    }

    // Database migration

    function migrate(data) {

        if (Number(data.version || 1) >= DB_VERSION) {
            return data;
        }

        defaultMerchants.forEach(merchant => {

            if (!data.merchants.some(
                item => item.id === merchant.id
            )) {

                data.merchants.push({
                    ...merchant
                });

            }
        });

        data.foods = data.foods.map(food => ({
            expirationDate: "",
            allergens: [],
            allergenInfo: "Not verified - ask the merchant",
            storage: "Ask the merchant",
            source: food.store,
            ...food
        }));

        defaultFoods.forEach(food => {

            const existing = data.foods.find(
                item => item.id === food.id
            );

            if (!existing) {

                data.foods.push({
                    ...food,
                    ...demoMetadata(food),

                    price: calculatePrice(
                        food.originalPrice,
                        food.discount
                    ),

                    imageUpdated: true
                });

                return;
            }

            const matchingDemoFood =

                !existing.deleted &&

                existing.name === food.name &&

                Number(existing.merchantId) === food.merchantId &&

                (
                    existing.demo === true ||

                    (
                        Number(data.version || 1) < 2 &&
                        food.id <= 3 &&
                        !existing.expirationDate
                    )
                );

            if (!matchingDemoFood) {
                return;
            }

            // Update presentation information once

            if (!existing.presentationUpdated) {

                Object.assign(
                    existing,
                    demoMetadata(existing)
                );

            }

            // Update product photos

            existing.image = food.image;
            existing.imageUpdated = true;

        });

        data.version = DB_VERSION;

        save(data);

        return data;
    }

    // Create default database

    function createDefaultData() {

        return {

            version: DB_VERSION,

            foods: defaultFoods.map(food => ({
                ...food,
                ...demoMetadata(food),

                price: calculatePrice(
                    food.originalPrice,
                    food.discount
                ),

                imageUpdated: true
            })),

            merchants: defaultMerchants.map(
                merchant => ({ ...merchant })
            ),

            cart: [],
            favorites: [],
            orders: [],
            currentMerchantId: 1
        };
    }

    // Initialize database

    function init() {

        const storedData = localStorage.getItem(DB_KEY);

        if (!storedData) {

            const data = createDefaultData();

            save(data);

            return data;
        }

        let data;

        try {

            data = JSON.parse(storedData);

            if (
                !Array.isArray(data.foods) ||
                !Array.isArray(data.orders) ||
                !Array.isArray(data.cart) ||
                !Array.isArray(data.favorites) ||
                !Array.isArray(data.merchants)
            ) {
                throw new Error("Invalid database");
            }

        } catch (error) {

            console.error(error);

            const defaultData = createDefaultData();

            save(defaultData);

            return defaultData;
        }

        return migrate(data);
    }

    function save(data) {

        localStorage.setItem(
            DB_KEY,
            JSON.stringify(data)
        );
    }

    function getData() {

        return init();
    }

    // Price calculation

    function calculatePrice(originalPrice, discount = 70) {

        const price = Number(originalPrice);
        const rate = Number(discount);

        if (
            !Number.isFinite(price) ||
            price < 0 ||
            !Number.isFinite(rate) ||
            rate < 0 ||
            rate > 100
        ) {
            throw new Error("Invalid price or discount.");
        }

        return Math.round(
            price * (100 - rate) / 100
        );
    }

    // Food management

    function getFoods() {

        return getData().foods;
    }

    function getAvailableFoods() {

        return getFoods().filter(
            food => isAvailable(food)
        );
    }

    function getFood(id) {

        return getFoods().find(
            food => food.id === Number(id)
        );
    }

    function getMerchantFoods(merchantId) {

        return getFoods().filter(
            food => food.merchantId === Number(merchantId)
        );
    }

    // Validate food information

    function validateFood(food) {

        if (!String(food.name || "").trim()) {
            throw new Error(
                "Food name is required."
            );
        }

        if (
            !Number.isFinite(Number(food.originalPrice)) ||
            Number(food.originalPrice) <= 0
        ) {
            throw new Error(
                "Enter a valid original price."
            );
        }

        if (
            !Number.isInteger(Number(food.stock)) ||
            Number(food.stock) < 0
        ) {
            throw new Error(
                "Enter a valid stock quantity."
            );
        }

        if (
            !Number.isFinite(Number(food.weight)) ||
            Number(food.weight) < 0
        ) {
            throw new Error(
                "Enter a valid food weight."
            );
        }

        if (
            food.expirationDate &&
            !Number.isFinite(
                Date.parse(food.expirationDate)
            )
        ) {
            throw new Error(
                "Enter a valid expiration date."
            );
        }
    }

    // Add food

    function addFood(food) {

        const data = getData();

        const merchant = data.merchants.find(
            item => item.id === Number(
                food.merchantId || data.currentMerchantId
            )
        );

        if (!merchant) {
            throw new Error("Merchant not found.");
        }

        validateFood(food);

        if (isExpired(food)) {
            throw new Error(
                "Expired food cannot be listed."
            );
        }

        const discount = Number(food.discount ?? 70);

        const newFood = {

            id: Math.max(
                Date.now(),
                ...data.foods.map(item => item.id + 1)
            ),

            merchantId: merchant.id,

            name: String(food.name).trim(),

            store: merchant.name,

            region: merchant.region,

            category: food.category || "Other",

            originalPrice: Number(food.originalPrice),

            discount: discount,

            price: calculatePrice(
                food.originalPrice,
                discount
            ),

            stock: Number(food.stock),

            weight: Number(food.weight),

            pickup: food.pickup || "Contact the store",

            image: food.image || "bakery.jpg",

            active: true,

            expirationDate: String(
                food.expirationDate || ""
            ),

            allergens: Array.isArray(food.allergens)
                ? food.allergens.map(String)
                : [],

            allergenInfo: String(
                food.allergenInfo ||
                "Not verified - ask the merchant"
            ),

            storage: String(
                food.storage || "Ask the merchant"
            ),

            source: String(
                food.source || merchant.name
            )
        };

        data.foods.push(newFood);

        save(data);

        return newFood;
    }

    // Update food

    function updateFood(id, updates) {

        const data = getData();

        const index = data.foods.findIndex(
            food => food.id === Number(id)
        );

        if (index === -1) {
            return false;
        }

        const oldFood = data.foods[index];

        const updatedFood = {

            ...oldFood,
            ...updates,

            id: oldFood.id,

            merchantId: oldFood.merchantId
        };

        validateFood(updatedFood);

        updatedFood.originalPrice =
            Number(updatedFood.originalPrice);

        updatedFood.discount =
            Number(updatedFood.discount);

        updatedFood.stock =
            Number(updatedFood.stock);

        updatedFood.weight =
            Number(updatedFood.weight);

        updatedFood.price = calculatePrice(
            updatedFood.originalPrice,
            updatedFood.discount
        );

        updatedFood.allergens =
            Array.isArray(updatedFood.allergens)
                ? updatedFood.allergens.map(String)
                : [];

        data.foods[index] = updatedFood;

        save(data);

        return true;
    }

    // Delete food

    function deleteFood(id) {

        const data = getData();

        id = Number(id);

        const food = data.foods.find(
            item => item.id === id
        );

        if (!food) {
            return false;
        }

        food.active = false;
        food.deleted = true;

        data.cart = data.cart.filter(
            item => item.foodId !== id
        );

        data.favorites = data.favorites.filter(
            foodId => foodId !== id
        );

        save(data);

        return true;
    }

    // Favorites

    function getFavorites() {

        return getData().favorites;
    }

    function toggleFavorite(id) {

        const data = getData();

        id = Number(id);

        if (!data.foods.some(
            food => food.id === id && !food.deleted
        )) {
            return false;
        }

        if (data.favorites.includes(id)) {

            data.favorites = data.favorites.filter(
                foodId => foodId !== id
            );

        } else {

            data.favorites.push(id);
        }

        save(data);

        return data.favorites.includes(id);
    }

    function isFavorite(id) {

        return getFavorites().includes(Number(id));
    }

    // Shopping cart

    function getCart() {

        const data = getData();

        return data.cart.map(item => ({

            ...item,

            food: data.foods.find(
                food => food.id === item.foodId
            )

        })).filter(item => item.food);
    }

    function addToCart(id, quantity = 1) {

        const data = getData();

        id = Number(id);
        quantity = Number(quantity);

        if (
            !Number.isInteger(quantity) ||
            quantity < 1
        ) {
            return {
                success: false,
                message: "Invalid quantity."
            };
        }

        const food = data.foods.find(
            item => item.id === id
        );

        if (food && isExpired(food)) {

            return {
                success: false,
                message: "This food has expired."
            };
        }

        if (!isAvailable(food)) {

            return {
                success: false,
                message: "This item is unavailable."
            };
        }

        const existing = data.cart.find(
            item => item.foodId === id
        );

        const totalQuantity =
            (existing ? existing.quantity : 0)
            + quantity;

        if (totalQuantity > food.stock) {

            return {
                success: false,
                message: "Not enough stock available."
            };
        }

        if (existing) {

            existing.quantity = totalQuantity;

        } else {

            data.cart.push({
                foodId: id,
                quantity: quantity
            });
        }

        save(data);

        return {
            success: true,
            message: "Added to your cart!"
        };
    }

    function updateCartQuantity(id, quantity) {

        const data = getData();

        id = Number(id);
        quantity = Number(quantity);

        const item = data.cart.find(
            entry => entry.foodId === id
        );

        const food = data.foods.find(
            entry => entry.id === id
        );

        if (
            !item ||
            !food ||
            !Number.isInteger(quantity)
        ) {
            return false;
        }

        if (quantity <= 0) {

            removeFromCart(id);

            return true;
        }

        if (
            !isAvailable(food) ||
            quantity > food.stock
        ) {
            return false;
        }

        item.quantity = quantity;

        save(data);

        return true;
    }

    function removeFromCart(id) {

        const data = getData();

        data.cart = data.cart.filter(
            item => item.foodId !== Number(id)
        );

        save(data);
    }

    function clearCart() {

        const data = getData();

        data.cart = [];

        save(data);
    }

    function getCartTotals() {

        const cart = getCart();

        let total = 0;
        let originalTotal = 0;
        let quantity = 0;
        let waste = 0;

        cart.forEach(item => {

            total +=
                item.food.price * item.quantity;

            originalTotal +=
                item.food.originalPrice * item.quantity;

            quantity += item.quantity;

            waste +=
                item.food.weight * item.quantity;
        });

        return {
            total,
            originalTotal,
            savings: originalTotal - total,
            quantity,
            waste
        };
    }

    // Create order

    function createOrder(
        customerName = "Guest Customer"
    ) {

        const data = getData();

        if (data.cart.length === 0) {

            return {
                success: false,
                message: "Your cart is empty."
            };
        }

        const orderItems = [];

        for (const item of data.cart) {

            const food = data.foods.find(
                entry => entry.id === item.foodId
            );

            if (food && isExpired(food)) {

                return {
                    success: false,
                    message:
                        food.name + " has expired."
                };
            }

            if (
                !isAvailable(food) ||
                food.stock < item.quantity
            ) {

                return {
                    success: false,
                    message:
                        "Some items are unavailable."
                };
            }

            orderItems.push({

                foodId: food.id,

                merchantId: food.merchantId,

                name: food.name,

                store: food.store,

                image: food.image,

                price: food.price,

                originalPrice: food.originalPrice,

                quantity: item.quantity,

                weight: food.weight,

                pickup: food.pickup,

                expirationDate:
                    food.expirationDate || "",

                allergens:
                    food.allergens || [],

                allergenInfo:
                    food.allergenInfo || "Not verified",

                storage:
                    food.storage || "Ask the merchant",

                source:
                    food.source || food.store,

                status: "Pending"
            });
        }

        const order = {

            id: "FB-" + Date.now(),

            customerName:
                String(customerName).trim()
                || "Guest Customer",

            date: new Date().toISOString(),

            items: orderItems,

            total: orderItems.reduce(
                (sum, item) =>
                    sum + item.price * item.quantity,
                0
            ),

            savings: orderItems.reduce(
                (sum, item) =>
                    sum +
                    (item.originalPrice - item.price)
                    * item.quantity,
                0
            )
        };

        // Deduct inventory

        orderItems.forEach(item => {

            const food = data.foods.find(
                entry => entry.id === item.foodId
            );

            food.stock -= item.quantity;
        });

        data.orders.unshift(order);

        data.cart = [];

        save(data);

        return {
            success: true,
            order: order
        };
    }

    // Get customer orders

    function getOrders() {

        return getData().orders;
    }

    // Get merchant orders

    function getMerchantOrders(merchantId) {

        merchantId = Number(merchantId);

        return getOrders()

            .map(order => ({

                ...order,

                items: order.items.filter(
                    item =>
                        item.merchantId === merchantId
                )
            }))

            .filter(order => order.items.length > 0)

            .map(order => ({

                ...order,

                total: order.items.reduce(
                    (sum, item) =>
                        sum + item.price * item.quantity,
                    0
                ),

                savings: order.items.reduce(
                    (sum, item) =>
                        sum +
                        (item.originalPrice - item.price)
                        * item.quantity,
                    0
                )
            }));
    }

    // Update order status

    function updateOrderStatus(
        orderId,
        merchantId,
        status
    ) {

        const data = getData();

        const order = data.orders.find(
            item => item.id === orderId
        );

        if (!order) {
            return false;
        }

        const transitions = {

            "Pending": [
                "Confirmed",
                "Cancelled"
            ],

            "Confirmed": [
                "Ready for Pickup",
                "Cancelled"
            ],

            "Ready for Pickup": [
                "Completed",
                "Cancelled"
            ],

            "Completed": [],

            "Cancelled": []
        };

        const items = order.items.filter(
            item =>
                item.merchantId === Number(merchantId)
        );

        if (
            items.length === 0 ||
            items.some(item =>
                !transitions[item.status]?.includes(status)
            )
        ) {
            return false;
        }

        items.forEach(item => {

            if (status === "Cancelled") {

                const food = data.foods.find(
                    entry => entry.id === item.foodId
                );

                if (food) {

                    food.stock += item.quantity;
                }
            }

            item.status = status;
        });

        save(data);

        return true;
    }

    // Customer sustainability impact

    function getCustomerImpact() {

        const orders = getOrders();

        let meals = 0;
        let savings = 0;
        let waste = 0;
        let spending = 0;

        orders.forEach(order => {

            order.items.forEach(item => {

                if (item.status !== "Completed") {
                    return;
                }

                meals += item.quantity;

                savings +=
                    (item.originalPrice - item.price)
                    * item.quantity;

                waste +=
                    item.weight * item.quantity;

                spending +=
                    item.price * item.quantity;
            });
        });

        return {
            meals,
            savings,
            waste,
            spending
        };
    }

    // Merchant statistics

    function getMerchantStats(merchantId) {

        const foods = getMerchantFoods(merchantId);

        const orders = getMerchantOrders(merchantId);

        let revenue = 0;
        let mealsSold = 0;
        let waste = 0;
        let pendingOrders = 0;

        orders.forEach(order => {

            if (
                order.items.some(
                    item => item.status === "Pending"
                )
            ) {
                pendingOrders++;
            }

            order.items.forEach(item => {

                if (item.status !== "Completed") {
                    return;
                }

                revenue +=
                    item.price * item.quantity;

                mealsSold +=
                    item.quantity;

                waste +=
                    item.weight * item.quantity;
            });
        });

        return {

            revenue,

            mealsSold,

            waste,

            pendingOrders,

            totalOrders: orders.length,

            availableStock: foods

                .filter(food => isAvailable(food))

                .reduce(
                    (sum, food) =>
                        sum + food.stock,
                    0
                )
        };
    }

    // Merchant profiles

    function getMerchants() {

        return getData().merchants;
    }

    function getCurrentMerchant() {

        const data = getData();

        return data.merchants.find(
            merchant =>
                merchant.id === data.currentMerchantId
        );
    }

    function setCurrentMerchant(id) {

        const data = getData();

        id = Number(id);

        if (!data.merchants.some(
            item => item.id === id
        )) {
            return false;
        }

        data.currentMerchantId = id;

        save(data);

        return true;
    }

    function updateMerchant(id, updates) {

        const data = getData();

        const merchant = data.merchants.find(
            item => item.id === Number(id)
        );

        if (!merchant) {
            return false;
        }

        const allowedFields = [

            "name",

            "region",

            "email",

            "address",

            "phone",

            "openingHours"
        ];

        allowedFields.forEach(field => {

            if (updates[field] !== undefined) {

                merchant[field] =
                    String(updates[field]);
            }
        });

        data.foods.forEach(food => {

            if (food.merchantId === merchant.id) {

                food.store = merchant.name;

                food.region = merchant.region;
            }
        });

        save(data);

        return true;
    }

    // Reset database

    function resetDatabase() {

        const data = createDefaultData();

        save(data);

        return data;
    }

    // Initialize on page load

    init();

    return {

        getData,

        calculatePrice,

        getFoods,

        getAvailableFoods,

        isExpired,

        isAvailable,

        getFood,

        getMerchantFoods,

        addFood,

        updateFood,

        deleteFood,

        getFavorites,

        toggleFavorite,

        isFavorite,

        getCart,

        addToCart,

        updateCartQuantity,

        removeFromCart,

        clearCart,

        getCartTotals,

        createOrder,

        getOrders,

        getMerchantOrders,

        updateOrderStatus,

        getCustomerImpact,

        getMerchantStats,

        getMerchants,

        getCurrentMerchant,

        setCurrentMerchant,

        updateMerchant,

        resetDatabase
    };

})();

window.FoodBridgeDB = FoodBridgeDB;

console.log("FoodBridge 3.1 Database Ready!");


const translations = {
    en: {
        home: "Home",
        men: "Men",
        women: "Women",
        kids: "Children",
        bag: "Bag",
        heroEyebrow: "THE NEW COLLECTION",
        heroTitle: "Elegance is Timeless.",
        heroText: "Discover fashion that defines your personality.",
        shopNow: "SHOP NOW",
        introEyebrow: "DISCOVER VASTRA",
        introTitle: "Style for Every Moment",
        introText: "Explore our exclusive collections made for everyone.",
        menCategory: "Men's Collection",
        womenCategory: "Women's Collection",
        kidsCategory: "Children's Collection",
        explore: "EXPLORE",
        mensEdit: "THE MENSWEAR EDIT",
        womensEdit: "THE WOMENSWEAR EDIT",
        kidsEdit: "THE LITTLE STYLE EDIT",
        menTitle: "Men's Collection",
        womenTitle: "Women's Collection",
        kidsTitle: "Children's Collection",
        newsletterEyebrow: "STAY IN STYLE",
        newsletterTitle: "Join Our World",
        newsletterText: "Subscribe to receive updates on new collections and exclusive offers.",
        emailPlaceholder: "Enter your email",
        subscribe: "SUBSCRIBE",
        footerText: "Fashion is an expression of who you are.",
        rights: "All rights reserved.",
        yourBag: "Your Bag",
        total: "Total",
        checkout: "PROCEED TO CHECKOUT",
        addToBag: "ADD TO BAG",
        remove: "Remove",
        emptyCart: "Your bag is currently empty.",
        size: "Size",
        added: "Product added to your bag!",
        checkoutMessage: "This is a demo checkout. Online payments are not connected yet.",
        emailMessage: "Thank you for subscribing!",
        selectSize: "Select size",
        adminLogin: "Admin Dashboard",
        quantity: "Quantity"
    },

    mr: {
        home: "मुख्यपृष्ठ",
        men: "पुरुष",
        women: "महिला",
        kids: "मुले",
        bag: "बॅग",
        heroEyebrow: "नवीन कलेक्शन",
        heroTitle: "सौंदर्य कधीही जुने होत नाही.",
        heroText: "तुमचे व्यक्तिमत्त्व खुलवणारे फॅशन शोधा.",
        shopNow: "आता खरेदी करा",
        introEyebrow: "VASTRA शोधा",
        introTitle: "प्रत्येक क्षणासाठी खास शैली",
        introText: "प्रत्येकासाठी तयार केलेले आमचे खास कलेक्शन पाहा.",
        menCategory: "पुरुषांचे कलेक्शन",
        womenCategory: "महिलांचे कलेक्शन",
        kidsCategory: "मुलांचे कलेक्शन",
        explore: "पाहा",
        mensEdit: "पुरुषांसाठी खास",
        womensEdit: "महिलांसाठी खास",
        kidsEdit: "लहान मुलांसाठी खास",
        menTitle: "पुरुषांचे कलेक्शन",
        womenTitle: "महिलांचे कलेक्शन",
        kidsTitle: "मुलांचे कलेक्शन",
        newsletterEyebrow: "फॅशनसोबत राहा",
        newsletterTitle: "आमच्याशी जोडले जा",
        newsletterText: "नवीन कलेक्शन आणि खास ऑफर्सची माहिती मिळवण्यासाठी सदस्य व्हा.",
        emailPlaceholder: "तुमचा ईमेल टाका",
        subscribe: "सदस्य व्हा",
        footerText: "फॅशन म्हणजे तुमच्या व्यक्तिमत्त्वाची ओळख.",
        rights: "सर्व हक्क राखीव.",
        yourBag: "तुमची बॅग",
        total: "एकूण",
        checkout: "खरेदी पूर्ण करा",
        addToBag: "बॅगमध्ये जोडा",
        remove: "काढून टाका",
        emptyCart: "तुमची बॅग सध्या रिकामी आहे.",
        size: "साइज",
        added: "उत्पादन तुमच्या बॅगमध्ये जोडले आहे!",
        checkoutMessage: "ही डेमो चेकआउट प्रक्रिया आहे. ऑनलाइन पेमेंट अद्याप जोडलेले नाही.",
        emailMessage: "सदस्य झाल्याबद्दल धन्यवाद!",
        selectSize: "साइज निवडा",
        adminLogin: "अ‍ॅडमिन डॅशबोर्ड",
        quantity: "संख्या"
    }
};

const products = [
    {
        id: 1,
        category: "men",
        name: "Classic White Shirt",
        mrName: "क्लासिक पांढरा शर्ट",
        price: 1499,
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800"
    },
    {
        id: 2,
        category: "men",
        name: "Premium Casual Jacket",
        mrName: "प्रीमियम कॅज्युअल जॅकेट",
        price: 2499,
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800"
    },
    {
        id: 3,
        category: "women",
        name: "Elegant Summer Dress",
        mrName: "सुंदर समर ड्रेस",
        price: 1999,
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800"
    },
    {
        id: 4,
        category: "women",
        name: "Classic Beige Outfit",
        mrName: "क्लासिक बेज आउटफिट",
        price: 2299,
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800"
    },
    {
        id: 5,
        category: "kids",
        name: "Kids Casual Outfit",
        mrName: "मुलांचे कॅज्युअल कपडे",
        price: 999,
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800"
    },
    {
        id: 6,
        category: "kids",
        name: "Kids Summer Wear",
        mrName: "मुलांचे उन्हाळी कपडे",
        price: 1199,
        image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=800"
    }
];

let cart = [];
let currentLanguage = localStorage.getItem("vastraLanguage") || "en";

function t(key) {
    return translations[currentLanguage][key] || key;
}

function changeLanguage(language) {
    currentLanguage = language;
    localStorage.setItem("vastraLanguage", language);

    document.documentElement.lang = language;
    document.title = language === "mr"
        ? "VASTRA | खास फॅशन"
        : "VASTRA | Timeless Fashion";

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");
        element.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.getAttribute("data-i18n-placeholder");
        element.placeholder = t(key);
    });

    displayProducts();
    updateCart();
}

function displayProducts() {
    const categories = {
        men: document.getElementById("menProducts"),
        women: document.getElementById("womenProducts"),
        kids: document.getElementById("kidsProducts")
    };

    Object.values(categories).forEach(container => {
        container.innerHTML = "";
    });

    products.forEach(product => {
        const container = categories[product.category];

        const productName = currentLanguage === "mr"
            ? product.mrName
            : product.name;

        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${productName}" loading="lazy">
            </div>
            <div class="product-info">
                <h3>${productName}</h3>
                <p class="product-price">₹${product.price.toLocaleString("en-IN")}</p>
                <div class="product-controls">
                    <select id="size-${product.id}" aria-label="${t("selectSize")}">
                        <option value="">${t("selectSize")}</option>
                        <option value="S">S</option>
                        <option value="M">M</option>
                        <option value="L">L</option>
                        <option value="XL">XL</option>
                    </select>
                    <button class="add-btn" onclick="addToCart(${product.id})">${t("addToBag")}</button>
                </div>
            </div>
        `;

        container.appendChild(card);
    });
}

function addToCart(productId) {
    const product = products.find(item => item.id === productId);
    const size = document.getElementById(`size-${productId}`).value;

    if (!size) {
        alert(t("selectSize"));
        return;
    }

    const existingItem = cart.find(item =>
        item.id === productId && item.size === size
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            mrName: product.mrName,
            price: product.price,
            size: size,
            quantity: 1
        });
    }

    updateCart();
    alert(t("added"));
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = totalPrice.toLocaleString("en-IN");

    if (cart.length === 0) {
        cartItems.innerHTML = `<p class="empty-cart">${t("emptyCart")}</p>`;
        return;
    }

    cartItems.innerHTML = cart.map((item, index) => {
        const name = currentLanguage === "mr" ? item.mrName : item.name;

        return `
            <div class="cart-item">
                <div>
                    <h4>${name}</h4>
                    <p>${t("size")}: ${item.size}</p>
                    <p>${t("quantity")}: ${item.quantity}</p>
                    <p>${t("total")}: ₹${(item.price * item.quantity).toLocaleString("en-IN")}</p>
                    <button class="remove-btn" onclick="removeFromCart(${index})">${t("remove")}</button>
                </div>
            </div>
        `;
    }).join("");
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function openCart() {
    document.getElementById("cartPanel").classList.add("active");
    document.getElementById("cartOverlay").classList.add("active");
}

function closeCart() {
    document.getElementById("cartPanel").classList.remove("active");
    document.getElementById("cartOverlay").classList.remove("active");
}

function checkout() {
    if (cart.length === 0) {
        alert(t("emptyCart"));
        return;
    }

    alert(t("checkoutMessage"));
}

document.getElementById("languageSelect").addEventListener("change", function() {
    changeLanguage(this.value);
});

document.getElementById("newsletterForm").addEventListener("submit", function(event) {
    event.preventDefault();
    alert(t("emailMessage"));
    this.reset();
});

document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("languageSelect").value = currentLanguage;
    changeLanguage(currentLanguage);
});

displayProducts();
updateCart();

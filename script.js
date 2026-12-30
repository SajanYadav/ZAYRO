// ==========================================
// DRESSCODE - COMPLETE JAVASCRIPT
// OUTFIT PLANNER + CLOTHING PHOTOS + PINTEREST
// ==========================================

const $ = id => document.getElementById(id);

// ==========================================
// 1. WARDROBE
// ==========================================

const wardrobe = {
    tops: [
        { name: "Navy Blue T-Shirt", type: "T-Shirt", emoji: "👕" },
        { name: "White Cotton Tee", type: "T-Shirt", emoji: "👕" },
        { name: "Blue Formal Shirt", type: "Shirt", emoji: "👔" },
        { name: "Black Party Shirt", type: "Shirt", emoji: "👔" },
        { name: "Floral Summer Shirt", type: "Shirt", emoji: "🌺" },
        { name: "Soft Knit Sweater", type: "Sweater", emoji: "🧶" },
        { name: "Sports Hoodie", type: "Hoodie", emoji: "🧥" }
    ],

    bottoms: [
        { name: "Blue Jeans", type: "Jeans", emoji: "👖" },
        { name: "Black Formal Trousers", type: "Trousers", emoji: "👖" },
        { name: "Beige Chinos", type: "Chinos", emoji: "👖" },
        { name: "Olive Cargo Pants", type: "Cargo", emoji: "👖" },
        { name: "Black Joggers", type: "Joggers", emoji: "🏃" }
    ],

    shoes: [
        { name: "White Sneakers", type: "Sneakers", emoji: "👟" },
        { name: "Black Formal Shoes", type: "Formal Shoes", emoji: "👞" },
        { name: "Tan Loafers", type: "Loafers", emoji: "🥿" },
        { name: "Running Shoes", type: "Sports Shoes", emoji: "👟" }
    ],

    accessories: [
        { name: "Wrist Watch", type: "Watch", emoji: "⌚" },
        { name: "Canvas Bag", type: "Bag", emoji: "👜" },
        { name: "Sunglasses", type: "Sunglasses", emoji: "🕶️" },
        { name: "Sporty Cap", type: "Cap", emoji: "🧢" }
    ]
};

// ==========================================
// 2. OUTFIT COLLECTION
// ==========================================

const aestheticLooks = {
    "College": [
        { style: "Korean Soft Girl", top: "White Oversized Shirt", bottom: "Blue Wide Leg Jeans", shoes: "White Sneakers", accessory: "Mini Shoulder Bag" },
        { style: "Pinterest Casual", top: "Baby Pink Top", bottom: "Beige Trousers", shoes: "White Sneakers", accessory: "Silver Necklace" },
        { style: "Clean Girl", top: "White Crop Top", bottom: "Black Straight Jeans", shoes: "Loafers", accessory: "Gold Watch" },
        { style: "Vintage Academia", top: "Brown Sweater", bottom: "Cream Pleated Skirt", shoes: "Brown Boots", accessory: "Tote Bag" },
        { style: "Minimal Korean", top: "Striped Shirt", bottom: "Black Wide Leg Pants", shoes: "Canvas Sneakers", accessory: "Mini Handbag" }
    ],

    "Office": [
        { style: "Old Money", top: "White Formal Shirt", bottom: "Beige Tailored Pants", shoes: "Black Loafers", accessory: "Gold Watch" },
        { style: "Minimal Chic", top: "Black Blazer", bottom: "White Trousers", shoes: "Heels", accessory: "Structured Handbag" },
        { style: "Classic Elegance", top: "Cream Blouse", bottom: "Black Formal Pants", shoes: "Black Pumps", accessory: "Pearl Earrings" },
        { style: "Quiet Luxury", top: "Beige Knit Top", bottom: "Brown Trousers", shoes: "Brown Loafers", accessory: "Leather Bag" },
        { style: "Smart Casual", top: "Blue Shirt", bottom: "Grey Trousers", shoes: "White Sneakers", accessory: "Minimal Watch" }
    ],

    "Casual Outing": [
        { style: "Pinterest Street Style", top: "Oversized Graphic Tee", bottom: "Baggy Blue Jeans", shoes: "Chunky Sneakers", accessory: "Sling Bag" },
        { style: "Korean Aesthetic", top: "Pastel Pink Cardigan", bottom: "White Mini Skirt", shoes: "Mary Janes", accessory: "Hair Bow" },
        { style: "Summer Vibes", top: "Floral Top", bottom: "Denim Shorts", shoes: "White Sandals", accessory: "Sunglasses" },
        { style: "Soft Minimal", top: "White Linen Shirt", bottom: "Beige Pants", shoes: "Flat Sandals", accessory: "Canvas Tote" },
        { style: "Streetwear", top: "Black Oversized Tee", bottom: "Cargo Pants", shoes: "High Top Sneakers", accessory: "Crossbody Bag" }
    ],

    "Party": [
        { style: "Glam Night", top: "Black Satin Top", bottom: "Black Mini Skirt", shoes: "Black Heels", accessory: "Statement Earrings" },
        { style: "Pinterest Glam", top: "Silver Sequin Top", bottom: "Black Pants", shoes: "Silver Heels", accessory: "Silver Clutch" },
        { style: "Elegant Night", top: "Red Off Shoulder Top", bottom: "Black Skirt", shoes: "Strappy Heels", accessory: "Gold Necklace" },
        { style: "Chic Party", top: "White Corset Top", bottom: "Leather Pants", shoes: "Platform Heels", accessory: "Mini Bag" },
        { style: "Soft Glam", top: "Satin Pink Blouse", bottom: "White Trousers", shoes: "Nude Heels", accessory: "Pearl Bracelet" }
    ],

    "Wedding": [
        { style: "Traditional Royal", top: "Embroidered Kurta", bottom: "Cream Palazzo", shoes: "Golden Juttis", accessory: "Jhumka Earrings" },
        { style: "Pastel Princess", top: "Pastel Pink Lehenga", bottom: "Matching Skirt", shoes: "Embellished Sandals", accessory: "Choker Necklace" },
        { style: "Indo Western", top: "Mirror Work Blouse", bottom: "Sharara Pants", shoes: "Golden Heels", accessory: "Statement Bangles" },
        { style: "Elegant Ethnic", top: "Silk Kurti", bottom: "Palazzo Pants", shoes: "Embroidered Juttis", accessory: "Pearl Earrings" },
        { style: "Festive Glam", top: "Royal Blue Anarkali", bottom: "Matching Palazzo", shoes: "Gold Sandals", accessory: "Maang Tikka" }
    ],

    "Travel": [
        { style: "Airport Look", top: "Oversized Hoodie", bottom: "Jogger Pants", shoes: "White Sneakers", accessory: "Backpack" },
        { style: "Vacation Aesthetic", top: "White Linen Top", bottom: "Beige Shorts", shoes: "Flat Sandals", accessory: "Sunglasses" },
        { style: "Comfy Chic", top: "Basic White Tee", bottom: "Blue Mom Jeans", shoes: "Comfort Sneakers", accessory: "Crossbody Bag" },
        { style: "Pinterest Traveller", top: "Striped Oversized Shirt", bottom: "Wide Leg Pants", shoes: "Canvas Shoes", accessory: "Tote Bag" },
        { style: "Summer Holiday", top: "Floral Dress", bottom: "Flowy Skirt", shoes: "White Sandals", accessory: "Straw Hat" }
    ],

    "Sports/Gym": [
        { style: "Gym Girl", top: "Black Sports Bra", bottom: "Black Leggings", shoes: "Running Shoes", accessory: "Gym Bag" },
        { style: "Active Aesthetic", top: "White Athletic Tee", bottom: "Grey Joggers", shoes: "Training Shoes", accessory: "Sports Watch" },
        { style: "Pilates Look", top: "Pastel Sports Top", bottom: "Matching Leggings", shoes: "White Trainers", accessory: "Water Bottle" },
        { style: "Street Sport", top: "Oversized Sports Tee", bottom: "Black Shorts", shoes: "Running Sneakers", accessory: "Cap" },
        { style: "Minimal Activewear", top: "Grey Tank Top", bottom: "Navy Track Pants", shoes: "Sports Shoes", accessory: "Gym Bag" }
    ]
};

// ==========================================
// 3. VARIABLES
// ==========================================

let selectedOccasion = "College";
let currentOutfit = null;
let lookCount = 0;
let favourites = [];

try {
    favourites = JSON.parse(localStorage.getItem("dresscode-favourites") || "[]");
    if (!Array.isArray(favourites)) favourites = [];
} catch (error) {
    favourites = [];
}

// ==========================================
// 4. CLOTHING PHOTOS
// ==========================================

const dresscodePhotoSets = {
    tops: [
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=700&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1564257577-6a2b6c7e9d4a?w=700&auto=format&fit=crop"
    ],

    bottoms: [
        "https://images.unsplash.com/photo-1542272604-787c3835535d?w=700&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1506629905607-d9f4d6e5d7d5?w=700&auto=format&fit=crop"
    ],

    shoes: [
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=700&auto=format&fit=crop"
    ],

    accessories: [
        "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=700&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700&auto=format&fit=crop"
    ]
};

function dresscodePhotoFor(category, itemName) {
    const photos = dresscodePhotoSets[category] || dresscodePhotoSets.tops;
    const index = [...String(itemName)].reduce((sum, char) => sum + char.charCodeAt(0), 0) % photos.length;
    return photos[index];
}

function dresscodePinterestUrl(itemName, category) {
    return "https://www.pinterest.com/search/pins/?q=" +
        encodeURIComponent(itemName + " " + category + " aesthetic outfit");
}

// ==========================================
// 5. GALLERY DESIGN
// ==========================================

function addDresscodeGalleryStyles() {
    if ($("dresscode-gallery-styles")) return;

    const style = document.createElement("style");
    style.id = "dresscode-gallery-styles";

    style.textContent = `
        .dresscode-photo-gallery {
            display: grid;
            grid-template-columns: repeat(auto-fit,minmax(190px,1fr));
            gap: 18px;
            width: 100%;
            margin: 24px 0;
        }

        .dresscode-photo-card {
            overflow: hidden;
            border: 1px solid #e7e2dc;
            border-radius: 16px;
            background: white;
            color: #222;
            box-shadow: 0 5px 18px rgba(0,0,0,.06);
        }

        .dresscode-photo-card img {
            width: 100%;
            height: 230px;
            object-fit: cover;
            display: block;
        }

        .dresscode-photo-info {
            padding: 12px 14px;
        }

        .dresscode-photo-info h4 {
            margin: 8px 0;
        }

        .dresscode-photo-info a {
            color: inherit;
            font-weight: 600;
        }

        .dresscode-photo-detail {
            display: none;
            padding: 16px;
            margin: 18px 0;
            border: 1px solid #ddd;
            border-radius: 16px;
            background: white;
            color: #222;
        }

        .dresscode-photo-detail img {
            width: 100%;
            max-width: 320px;
            max-height: 360px;
            object-fit: cover;
            border-radius: 12px;
        }

        body.dark-theme .dresscode-photo-card,
        body.dark-theme .dresscode-photo-detail {
            background: #202020;
            color: white;
            border-color: #444;
        }
    `;

    document.head.appendChild(style);
}

function ensureDresscodeGallery() {
    let gallery = $("dresscode-photo-gallery");

    if (!gallery && $("outfit-preview")) {
        gallery = document.createElement("div");
        gallery.id = "dresscode-photo-gallery";
        gallery.className = "dresscode-photo-gallery";

        $("outfit-preview").insertAdjacentElement("afterend", gallery);
    }

    let detail = $("dresscode-photo-detail");

    if (!detail && gallery) {
        detail = document.createElement("div");
        detail.id = "dresscode-photo-detail";
        detail.className = "dresscode-photo-detail";

        gallery.insertAdjacentElement("afterend", detail);
    }

    return { gallery, detail };
}

// ==========================================
// 6. SHOW CLOTHING PHOTO
// ==========================================

function showDresscodeItemPhoto(category, item) {
    if (!item) return;

    addDresscodeGalleryStyles();

    const { detail } = ensureDresscodeGallery();
    if (!detail) return;

    const photo = dresscodePhotoFor(category, item.name);
    const pinterest = dresscodePinterestUrl(item.name, category);

    detail.innerHTML = `
        <h3>${item.name}</h3>
        <img src="${photo}" alt="${item.name}" loading="lazy"
             onerror="this.style.display='none'">
        <p>Pinterest-inspired clothing idea</p>
        <a href="${pinterest}" target="_blank" rel="noopener noreferrer">
            View more like this on Pinterest ↗️
        </a>
    `;

    detail.style.display = "block";
}

// ==========================================
// 7. RENDER CLOTHING GALLERY
// ==========================================

function renderDresscodePhotoGallery(outfit) {
    if (!outfit || !outfit.items) return;

    addDresscodeGalleryStyles();

    const { gallery } = ensureDresscodeGallery();
    if (!gallery) return;

    const labels = {
        tops: "TOP",
        bottoms: "BOTTOM",
        shoes: "SHOES",
        accessories: "ACCESSORIES"
    };

    gallery.innerHTML = Object.entries(outfit.items).map(([category, item]) => {
        const photo = dresscodePhotoFor(category, item.name);
        const pinterest = dresscodePinterestUrl(item.name, category);

        return `
            <article class="dresscode-photo-card">
                <img src="${photo}" alt="${item.name}" loading="lazy"
                     onerror="this.style.display='none'">

                <div class="dresscode-photo-info">
                    <small>${labels[category]}</small>
                    <h4>${item.name}</h4>

                    <a href="${pinterest}" target="_blank"
                       rel="noopener noreferrer">
                        View on Pinterest ↗️
                    </a>
                </div>
            </article>
        `;
    }).join("");

    const detail = $("dresscode-photo-detail");
    if (detail) detail.style.display = "none";
}

// ==========================================
// 8. THEME TOGGLE
// ==========================================

const themeToggle = $("theme-toggle");

if (localStorage.getItem("dresscode-theme") === "dark") {
    document.body.classList.add("dark-theme");
    if (themeToggle) themeToggle.textContent = "☀️";
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");

        const dark = document.body.classList.contains("dark-theme");

        themeToggle.textContent = dark ? "☀️" : "🌙";

        localStorage.setItem("dresscode-theme", dark ? "dark" : "light");
    });
}

// ==========================================
// 9. NAVIGATION
// ==========================================

function navigate(page) {
    document.querySelectorAll(".page").forEach(section => {
        section.classList.remove("active");
    });

    const target = $("page-" + page);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle("active", link.dataset.page === page);
    });

    if (page === "favourites") renderFavourites();

    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-page]").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        navigate(link.dataset.page);
    });
});

if ($("start-planning")) {
    $("start-planning").addEventListener("click", () => navigate("planner"));
}

// ==========================================
// 10. OCCASION SELECTION
// ==========================================

function setOccasion(occasion) {
    if (!aestheticLooks[occasion]) return;

    selectedOccasion = occasion;

    document.querySelectorAll(".occasion-card").forEach(button => {
        button.classList.toggle(
            "selected",
            button.dataset.occasion === occasion
        );
    });

    if ($("outfit-title")) {
        $("outfit-title").textContent = occasion + " Look";
    }
}

document.querySelectorAll(".occasion-card").forEach(button => {
    button.addEventListener("click", () => {
        setOccasion(button.dataset.occasion);
        displayOutfit(generateOutfit());
        showToast("Showing " + button.dataset.occasion + " outfits!");
    });
});

// ==========================================
// 11. OUTFIT HELPERS
// ==========================================

function pickRandom(items) {
    return items[Math.floor(Math.random() * items.length)];
}

function getAllWardrobeItems(category) {
    const keys = {
        tops: "top",
        bottoms: "bottom",
        shoes: "shoes",
        accessories: "accessory"
    };

    const emoji = {
        tops: "👕",
        bottoms: "👖",
        shoes: "👟",
        accessories: "👜"
    };

    const names = Object.values(aestheticLooks)
        .flat()
        .map(look => look[keys[category]]);

    const extraItems = [...new Set(names)].map(name => ({
        name,
        type: category,
        emoji: emoji[category],
        occasions: Object.keys(aestheticLooks).filter(occasion =>
            aestheticLooks[occasion].some(look =>
                look[keys[category]] === name
            )
        )
    }));

    const combined = [...wardrobe[category], ...extraItems];

    return combined.filter((item, index, arr) =>
        arr.findIndex(other => other.name === item.name) === index
    );
}

function getItem(category, name) {
    return getAllWardrobeItems(category).find(item =>
        item.name === name
    ) || {
        name,
        type: category,
        emoji: "✨",
        occasions: [selectedOccasion]
    };
}

// ==========================================
// 12. GENERATE OUTFIT
// ==========================================

function generateOutfit() {
    const looks = aestheticLooks[selectedOccasion] || aestheticLooks.College;

    const styleChoice = $("style-select")
        ? $("style-select").value
        : "Any";

    const weather = $("weather-select")
        ? $("weather-select").value
        : "Any";

    let available = looks;

    if (styleChoice && !["Any", "All", "Random"].includes(styleChoice)) {
        const matching = looks.filter(look =>
            look.style.toLowerCase().includes(styleChoice.toLowerCase()) ||
            (styleChoice === "Casual" && /casual|soft|street|korean|summer|comfy/i.test(look.style)) ||
            (styleChoice === "Formal" && /old money|minimal chic|classic|quiet luxury|elegant/i.test(look.style)) ||
            (styleChoice === "Party" && /glam|night|party/i.test(look.style)) ||
            (styleChoice === "Sporty" && /gym|active|sport/i.test(look.style))
        );

        if (matching.length) available = matching;
    }

    if (currentOutfit && available.length > 1) {
        const different = available.filter(look =>
            look.style !== currentOutfit.style
        );

        if (different.length) available = different;
    }

    const look = pickRandom(available);

    return {
        occasion: selectedOccasion,
        style: look.style,
        weather,
        items: {
            tops: getItem("tops", look.top),
            bottoms: getItem("bottoms", look.bottom),
            shoes: getItem("shoes", look.shoes),
            accessories: getItem("accessories", look.accessory)
        }
    };
}

// ==========================================
// 13. DISPLAY OUTFIT
// ==========================================

function displayOutfit(outfit) {
    if (!outfit) return;

    currentOutfit = outfit;
    lookCount++;

    if ($("look-number")) {
        $("look-number").textContent =
            "LOOK Nº " + String(lookCount).padStart(2, "0");
    }

    if ($("outfit-title")) {
        $("outfit-title").textContent =
            outfit.style + " - " + outfit.occasion;
    }

    const labels = {
        tops: "TOP",
        bottoms: "BOTTOM",
        shoes: "FOOTWEAR",
        accessories: "ACCESSORY"
    };

    if ($("outfit-preview")) {
        $("outfit-preview").innerHTML =
            Object.entries(outfit.items).map(([category, item]) => `
                <article class="clothing-card">
                    <small>${labels[category]}</small>
                    <span class="clothing-emoji">${item.emoji}</span>
                    <h3>${item.name}</h3>
                    <p>${item.type}</p>
                </article>
            `).join("");
    }

    const manualFields = {
        tops: "manual-top",
        bottoms: "manual-bottom",
        shoes: "manual-shoes",
        accessories: "manual-accessory"
    };

    Object.entries(manualFields).forEach(([category, id]) => {
        if ($(id)) $(id).value = outfit.items[category].name;
    });

    if ($("save-btn")) $("save-btn").disabled = false;

    renderDresscodePhotoGallery(outfit);
}

// ==========================================
// 14. CLICK ON CLOTHING CARD
// ==========================================

if ($("outfit-preview")) {
    $("outfit-preview").addEventListener("click", event => {
        const card = event.target.closest(".clothing-card");
        if (!card || !currentOutfit) return;

        const itemName = card.querySelector("h3")?.textContent;

        const category = Object.keys(currentOutfit.items).find(key =>
            currentOutfit.items[key]?.name === itemName
        );

        if (category) {
            showDresscodeItemPhoto(category, currentOutfit.items[category]);
        }
    });
}

// ==========================================
// 15. GENERATE BUTTONS
// ==========================================

if ($("generate-btn")) {
    $("generate-btn").addEventListener("click", () => {
        displayOutfit(generateOutfit());
        showToast("New aesthetic outfit generated!");
    });
}

if ($("another-btn")) {
    $("another-btn").addEventListener("click", () => {
        displayOutfit(generateOutfit());
        showToast("Another look generated!");
    });
}

if ($("weather-select")) {
    $("weather-select").addEventListener("change", () => {
        displayOutfit(generateOutfit());
    });
}

if ($("style-select")) {
    $("style-select").addEventListener("change", () => {
        displayOutfit(generateOutfit());
    });
}

// ==========================================
// 16. MANUAL OUTFIT OPTIONS
// ==========================================

function fillManualOptions() {
    const categories = {
        tops: "manual-top",
        bottoms: "manual-bottom",
        shoes: "manual-shoes",
        accessories: "manual-accessory"
    };

    Object.entries(categories).forEach(([category, id]) => {
        const select = $(id);
        if (!select) return;

        select.querySelectorAll("option[data-dresscode-option]")
            .forEach(option => option.remove());

        getAllWardrobeItems(category).forEach(item => {
            const option = document.createElement("option");

            option.value = item.name;
            option.textContent = item.name;
            option.dataset.dresscodeOption = "true";

            select.appendChild(option);
        });
    });
}

[
    ["manual-top", "tops"],
    ["manual-bottom", "bottoms"],
    ["manual-shoes", "shoes"],
    ["manual-accessory", "accessories"]
].forEach(([selectId, category]) => {
    const select = $(selectId);
    if (!select) return;

    select.addEventListener("change", () => {
        if (select.value) {
            showDresscodeItemPhoto(category, getItem(category, select.value));
        }
    });
});

if ($("apply-manual")) {
    $("apply-manual").addEventListener("click", () => {
        const categories = {
            tops: "manual-top",
            bottoms: "manual-bottom",
            shoes: "manual-shoes",
            accessories: "manual-accessory"
        };

        const items = {};

        for (const [category, id] of Object.entries(categories)) {
            const select = $(id);

            if (!select || !select.value) {
                showToast("Please select all clothing items!");
                return;
            }

            items[category] = getItem(category, select.value);
        }

        displayOutfit({
            occasion: selectedOccasion,
            style: "Personal Mix",
            weather: "Any",
            items
        });

        showToast("Your personal outfit is ready!");
    });
}

// ==========================================
// 17. FAVOURITES
// ==========================================

function saveFavourites() {
    localStorage.setItem(
        "dresscode-favourites",
        JSON.stringify(favourites)
    );
}

if ($("save-btn")) {
    $("save-btn").addEventListener("click", () => {
        if (!currentOutfit) return;

        const signature = JSON.stringify(currentOutfit.items);

        const alreadySaved = favourites.some(item =>
            JSON.stringify(item.items) === signature
        );

        if (alreadySaved) {
            showToast("Already in your favourites!");
            return;
        }

        favourites.unshift({
            ...currentOutfit,
            id: Date.now()
        });

        saveFavourites();
        showToast("Outfit saved successfully!");
    });
}

function renderFavourites() {
    const grid = $("favourites-grid");
    if (!grid) return;

    if ($("favourite-summary")) {
        $("favourite-summary").textContent =
            favourites.length + " saved looks";
    }

    if (favourites.length === 0) {
        grid.innerHTML = "<p>No favourite outfits saved yet.</p>";
        return;
    }

    grid.innerHTML = favourites.map((outfit, index) => {
        const items = outfit.items || {};

        return `
            <article class="favourite-card">
                <h3>${outfit.style || "Saved"} Look</h3>
                <p>${outfit.occasion || ""}</p>

                ${Object.values(items).map(item => `
                    <div class="fav-item">
                        <span>${item.emoji || "✨"}</span>
                        <small>${item.name || ""}</small>
                    </div>
                `).join("")}

                <button data-remove="${outfit.id ?? index}">
                    Remove Favourite
                </button>
            </article>
        `;
    }).join("");

    grid.querySelectorAll("[data-remove]").forEach(button => {
        button.addEventListener("click", () => {
            const id = Number(button.dataset.remove);

            const index = favourites.findIndex((item, i) =>
                item.id !== undefined ? item.id === id : i === id
            );

            if (index !== -1) favourites.splice(index, 1);

            saveFavourites();
            renderFavourites();
            showToast("Favourite removed!");
        });
    });
}

if ($("clear-favourites")) {
    $("clear-favourites").addEventListener("click", () => {
        if (favourites.length === 0) {
            showToast("No favourites to clear!");
            return;
        }

        if (confirm("Delete all favourite outfits?")) {
            favourites = [];
            saveFavourites();
            renderFavourites();
            showToast("All favourites cleared!");
        }
    });
}

// ==========================================
// 18. RESET OUTFIT
// ==========================================

if ($("reset-btn")) {
    $("reset-btn").addEventListener("click", () => {
        currentOutfit = null;

        if ($("outfit-preview")) {
            $("outfit-preview").innerHTML =
                "<p>Your next look awaits. Generate an outfit!</p>";
        }

        const gallery = $("dresscode-photo-gallery");
        if (gallery) gallery.innerHTML = "";

        const detail = $("dresscode-photo-detail");
        if (detail) detail.style.display = "none";

        if ($("outfit-title")) {
            $("outfit-title").textContent = "Your Outfit";
        }

        if ($("look-number")) {
            $("look-number").textContent = "Look #0";
        }

        if ($("save-btn")) $("save-btn").disabled = true;

        [
            "manual-top",
            "manual-bottom",
            "manual-shoes",
            "manual-accessory"
        ].forEach(id => {
            if ($(id)) $(id).selectedIndex = 0;
        });

        showToast("Outfit reset successfully!");
    });
}

// ==========================================
// 19. TOAST NOTIFICATION
// ==========================================

function showToast(message) {
    const toast = $("toast");

    if (!toast) {
        console.log(message);
        return;
    }

    toast.textContent = message;
    toast.style.display = "block";
    toast.classList.add("show");

    clearTimeout(window.dresscodeToastTimer);

    window.dresscodeToastTimer = setTimeout(() => {
        toast.classList.remove("show");
        toast.style.display = "none";
    }, 2300);
}

// ==========================================
// 20. INITIALIZE WEBSITE
// ==========================================

function initializeWebsite() {
    fillManualOptions();

    if ($("save-btn")) {
        $("save-btn").disabled = true;
    }

    setOccasion("College");

    const page = window.location.hash.substring(1);

    if (["home", "planner", "favourites", "about"].includes(page)) {
        navigate(page);
    } else {
        navigate("home");
    }

    displayOutfit(generateOutfit());
    renderFavourites();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeWebsite);
} else {
    initializeWebsite();
}
m
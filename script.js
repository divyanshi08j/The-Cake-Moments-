// 1. Mobile menu
const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");

menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("open");
});

// Highlight the clicked link and close the menu (event delegation)
navLinks.addEventListener("click", function (e) {
    if (e.target !== navLinks) {
        for (const link of navLinks.children) {
            link.classList.remove("active");
        }
        e.target.classList.add("active");
        navLinks.classList.remove("open");
    }
});

// 2. Sprinkle burst
const sprinkleBox = document.getElementById("sprinkle-box");

function showSprinkles() {
    for (let i = 0; i < 20; i++) {
        const piece = document.createElement("span");
        const colorNumber = Math.floor(Math.random() * 4);
        piece.classList.add("sprinkle", "color" + colorNumber);
        sprinkleBox.appendChild(piece);

        setTimeout(function () {
            piece.remove();
        }, 1200);
    }
}

const orderButtons = document.querySelectorAll(".order-now");
for (const button of orderButtons) {
    button.addEventListener("click", showSprinkles);
}

// 3. Candles: light up, blow out, then light again by themselves
const candleButton = document.getElementById("candle-button");
const flames = document.querySelectorAll(".flame");
const wishText = document.getElementById("wish-text");
let canBlow = false;

// Lights one flame, then calls itself for the next one
function lightFlame(number) {
    if (number < flames.length) {
        flames[number].classList.add("lit");
        setTimeout(function () {
            lightFlame(number + 1);
        }, 180);
    } else {
        canBlow = true;
        wishText.textContent = "Make a wish, then tap the candles to blow";
    }
}

// One soft puff of smoke that drifts up and fades
function makePuff(box, side) {
    const puff = document.createElement("span");
    puff.classList.add("puff");
    box.appendChild(puff);

    setTimeout(function () {
        puff.classList.add(side);
    }, 50);
    setTimeout(function () {
        puff.remove();
    }, 2100);
}

// Waves of smoke that drift left, then right
function makeSmoke(wavesLeft) {
    if (wavesLeft > 0) {
        let side = "rise-left";
        if (wavesLeft % 2 === 0) {
            side = "rise-right";
        }
        for (const box of document.querySelectorAll(".smoke")) {
            makePuff(box, side);
        }
        setTimeout(function () {
            makeSmoke(wavesLeft - 1);
        }, 220);
    }
}

// Curved lines of air, one after another
const wind = document.getElementById("wind");

function makeWind(number) {
    if (number < 9) {
        const wisp = document.createElement("span");
        wisp.classList.add("wisp", `line${number % 3}`);
        wind.appendChild(wisp);

        setTimeout(function () {
            wisp.classList.add("sweep");
        }, 40);
        setTimeout(function () {
            wisp.remove();
        }, 1000);
        setTimeout(function () {
            makeWind(number + 1);
        }, 80);
    }
}

candleButton.addEventListener("click", function () {
    if (canBlow) {
        canBlow = false;
        // First the air blows and the flames bend
        candleButton.classList.add("blowing");
        makeWind(0);
        wishText.textContent = "Whoosh!";

        setTimeout(function () {
            for (const flame of flames) {
                flame.classList.remove("lit");
            }
            candleButton.classList.remove("blowing");
            wishText.textContent = "Your wish is on its way";
            makeSmoke(7);
            showSprinkles();
        }, 650);

        // Light them again 2 seconds after they go out
        setTimeout(function () {
            lightFlame(0);
        }, 2650);
    }
});

// A small flicker
setInterval(function () {
    for (const flame of flames) {
        flame.classList.toggle("flicker");
    }
}, 350);

setTimeout(function () {
    lightFlame(0);
}, 600);

// 4. Frosting drip: add 16 drops to every drip strip
const drips = document.querySelectorAll(".drip");
for (const drip of drips) {
    for (let i = 0; i < 16; i++) {
        drip.appendChild(document.createElement("span"));
    }
}

// 5. Photo slider
const slides = [
    { file: "fairy-one", caption: "Butterfly fairy first birthday cake" },
    { file: "truck-cake", caption: "Construction site chocolate cake" },
    { file: "train-cake", caption: "Candy train cake" },
    { file: "krishna-flute", caption: "Murli Krishna cake" },
    { file: "pink-flower", caption: "Pink blossom cake" },
    { file: "doll-tower", caption: "Doll dream tower cake" },
    { file: "mom-cake", caption: "Mom butterfly cake" },
    { file: "anniversary-silver", caption: "Silver jubilee anniversary cake" }
];
const slideImage = document.getElementById("slide-image");
const slideCaption = document.getElementById("slide-caption");
let slideIndex = 0;

function showSlide() {
    slideImage.setAttribute("src", `./images/${slides[slideIndex].file}.jpg`);
    slideImage.setAttribute("alt", slides[slideIndex].caption);
    slideCaption.textContent = slides[slideIndex].caption;
}

function nextSlide() {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide();
}

document.getElementById("next-button").addEventListener("click", nextSlide);

document.getElementById("previous-button").addEventListener("click", function () {
    // Adding the length stops the number from going below zero
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    showSlide();
});

setInterval(nextSlide, 4000);

// 6. Build Your Moment
const moments = {
    birthday: { file: "purple-birthday", title: "Two-tier butterfly cake", text: "Gold edges, butterflies and a birthday topper.", word: "birthday" },
    kids: { file: "train-cake", title: "Candy train cake", text: "Wagons full of sweets for little ones.", word: "kids%20party" },
    love: { file: "bento-love", title: "Love bears bento", text: "A small cake with a big message.", word: "love" },
    festival: { file: "krishna-flute", title: "Krishna theme cake", text: "A peacock feather and Krishna topper.", word: "festival" }
};
const momentButtons = document.getElementById("moment-buttons");

function showMoment(name) {
    const idea = moments[name];

    for (const button of momentButtons.children) {
        button.classList.remove("active");
    }
    document.getElementById(`moment-${name}`).classList.add("active");

    document.getElementById("moment-image").setAttribute("src", `./images/${idea.file}.jpg`);
    document.getElementById("moment-title").textContent = idea.title;
    document.getElementById("moment-text").textContent = idea.text;
    document.getElementById("moment-link").setAttribute("href", `https://wa.me/919171769458?text=Hi%2C%20I%20want%20a%20${idea.word}%20cake`);
}

// Switch to the next celebration every 3 seconds
const momentNames = Object.keys(moments);
let momentIndex = 0;
let momentPause = 0;

setInterval(function () {
    // After a click, wait a little before switching again
    if (momentPause > 0) {
        momentPause--;
    } else {
        momentIndex = (momentIndex + 1) % momentNames.length;
        showMoment(momentNames[momentIndex]);
    }
}, 3000);

momentButtons.addEventListener("click", function (e) {
    if (e.target.classList.contains("choice")) {
        // "moment-kids" becomes "kids"
        const name = e.target.getAttribute("id").slice(7);
        momentIndex = momentNames.indexOf(name);
        momentPause = 2;
        showMoment(name);
    }
});

// 7. Gallery filter
const filterButtons = document.getElementById("filter-buttons");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.addEventListener("click", function (e) {
    if (e.target.classList.contains("filter")) {
        // "filter-bento" becomes "bento"
        const category = e.target.getAttribute("id").slice(7);

        for (const button of filterButtons.children) {
            button.classList.remove("active");
        }
        e.target.classList.add("active");

        for (const item of galleryItems) {
            if (category === "all" || item.classList.contains(category)) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }
        }
    }
});

// 8. Smash the choco ball: three taps crack it open
const ballButton = document.getElementById("ball-button");
const ballImage = document.getElementById("ball-image");
const smashText = document.getElementById("smash-text");
let taps = 0;

ballButton.addEventListener("click", function () {
    if (taps < 3) {
        taps++;
        ballButton.classList.add("shake");
        setTimeout(function () {
            ballButton.classList.remove("shake");
        }, 200);

        if (taps === 3) {
            ballButton.classList.add("cracked");
            ballImage.setAttribute("src", "./images/doll-tower.jpg");
            ballImage.setAttribute("alt", "Surprise doll cake");
            smashText.textContent = "Surprise! What will your next celebration be?";
            showSprinkles();
        } else {
            smashText.textContent = `Crack! ${3 - taps} more to go`;
        }
    }
});

document.getElementById("reset-ball").addEventListener("click", function () {
    taps = 0;
    ballButton.classList.remove("cracked");
    ballImage.setAttribute("src", "./images/choco-ball.jpg");
    ballImage.setAttribute("alt", "Chocolate ball cake with a pink ribbon");
    smashText.textContent = "Tap the ball 3 times to crack it open.";
});

// 9. Tap a gallery photo to see it big
const viewer = document.getElementById("viewer");
const viewerImage = document.getElementById("viewer-image");
const cakePhotos = document.querySelectorAll(".cake-card img");

for (const photo of cakePhotos) {
    photo.addEventListener("click", function (e) {
        viewerImage.setAttribute("src", e.target.getAttribute("src"));
        viewerImage.setAttribute("alt", e.target.getAttribute("alt"));
        viewer.classList.remove("hidden");
    });
}

document.getElementById("close-viewer").addEventListener("click", function () {
    viewer.classList.add("hidden");
});

// 10. Treats float up and down every 1.5 seconds
const treats = document.querySelectorAll(".treat");

setInterval(function () {
    for (const treat of treats) {
        treat.classList.toggle("float");
    }
}, 1500);

// 11. Colourful sprinkles under the bakery name
const sprinkleLine = document.getElementById("sprinkle-line");

for (let i = 0; i < 18; i++) {
    const piece = document.createElement("span");
    piece.classList.add("sprinkle", `color${i % 4}`);
    sprinkleLine.appendChild(piece);
}

// 12. A small row of treats above each section
const bandBoxes = document.querySelectorAll(".band > .container");

for (const box of bandBoxes) {
    const row = document.createElement("div");
    row.classList.add("treat-row");
    row.textContent = "🧁 🍪 🍩 🍰 🍓";
    box.insertBefore(row, box.firstElementChild);
}

// 13. A few sprinkles on every section and the footer
const areas = document.querySelectorAll(".hero, .band, .footer");

for (const area of areas) {
    for (let i = 1; i <= 22; i++) {
        const piece = document.createElement("span");
        piece.classList.add("sprinkle", "scatter", `color${i % 4}`, `place${i}`);
        // Put it first, so the text is drawn above it
        area.insertBefore(piece, area.firstElementChild);
    }
}

// 14. The three words of the name are written together, letter by letter
const nameWords = [
    document.getElementById("word-the"),
    document.getElementById("word-cake"),
    document.getElementById("word-moments")
];

// Put every letter in its own span
for (const word of nameWords) {
    const text = word.textContent;
    word.textContent = "";

    for (const character of text) {
        const span = document.createElement("span");
        span.classList.add("letter", "unwritten");
        span.textContent = character;
        word.appendChild(span);
    }
}

let writing = false;

// Shows one more letter in all three words. "Moments" has 7 letters.
function writeName(number) {
    if (number < 7) {
        for (const word of nameWords) {
            if (number < word.childElementCount) {
                word.children[number].classList.remove("unwritten");
            }
        }
        setTimeout(function () {
            writeName(number + 1);
        }, 350);
    } else {
        writing = false;
    }
}

function startWriting() {
    if (!writing) {
        writing = true;
        for (const letter of document.querySelectorAll(".letter")) {
            letter.classList.add("unwritten");
        }
        setTimeout(function () {
            writeName(0);
        }, 800);
    }
}

startWriting();

// Click Home or the name to watch it write again
navLinks.firstElementChild.addEventListener("click", startWriting);
document.getElementById("bakery-name").addEventListener("click", startWriting);

// 15. Pick a colour for the whole website
const themePanel = document.getElementById("theme-panel");
const themeNames = ["strawberry", "grape", "peach", "blueberry", "choco"];

document.getElementById("theme-button").addEventListener("click", function () {
    themePanel.classList.toggle("hidden");
});

themePanel.addEventListener("click", function (e) {
    if (e.target.classList.contains("theme-option")) {
        // "theme-grape" becomes "grape"
        const name = e.target.getAttribute("id").slice(6);

        for (const themeName of themeNames) {
            document.body.classList.remove(`theme-${themeName}`);
        }
        for (const option of themePanel.children) {
            option.classList.remove("active");
        }

        // Strawberry is the original look, so it needs no extra class
        if (name !== "strawberry") {
            document.body.classList.add(`theme-${name}`);
        }
        e.target.classList.add("active");
        showSprinkles();
    }
});

// 16. Be our baker: remember the order and stack the cake
const flavours = ["choco", "berry", "vanilla", "blue"];
const tower = document.getElementById("tower");
const gameText = document.getElementById("game-text");
const voucher = document.getElementById("voucher");
let order = [];
let step = 0;
let round = 1;
let playing = false;
let canStack = false;

function addLayer(flavour) {
    const layer = document.createElement("div");
    layer.classList.add("layer", flavour);
    tower.appendChild(layer);
}

function clearTower() {
    while (tower.childElementCount > 0) {
        tower.lastElementChild.remove();
    }
}

// Round 1 has 3 layers, round 2 has 4, round 3 has 5
function newOrder() {
    order = [];
    step = 0;
    canStack = false;
    clearTower();

    for (let i = 0; i < round + 2; i++) {
        const flavour = flavours[Math.floor(Math.random() * flavours.length)];
        order.push(flavour);
        addLayer(flavour);
    }
    gameText.textContent = `Order ${round} of 3: remember this cake!`;

    setTimeout(function () {
        clearTower();
        canStack = true;
        gameText.textContent = "Now build it, bottom layer first.";
    }, 3500);
}

document.getElementById("start-game").addEventListener("click", function () {
    if (!playing) {
        playing = true;
        round = 1;
        voucher.classList.add("hidden");
        newOrder();
    }
});

document.getElementById("flavour-row").addEventListener("click", function (e) {
    if (canStack && e.target.classList.contains("flavour")) {
        const picked = e.target.getAttribute("value");
        addLayer(picked);

        if (picked !== order[step]) {
            canStack = false;
            playing = false;
            gameText.textContent = "Oops, wrong layer! Press start to try again.";
        } else {
            step++;

            if (step === order.length) {
                canStack = false;

                if (round === 3) {
                    playing = false;
                    gameText.textContent = "Master baker! All orders are ready.";
                    voucher.classList.remove("hidden");
                    showSprinkles();
                } else {
                    round++;
                    gameText.textContent = "Perfect! Next order is coming.";
                    setTimeout(newOrder, 1500);
                }
            }
        }
    }
});

const calendar = document.getElementById("calendar");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");

const today = new Date();
const currentDay = today.getDate();
const currentMonth = today.getMonth();

const dateElement = document.getElementById("date");

dateElement.textContent = today.toLocaleDateString("hu-HU", {
    year: "numeric",
    month: "long",
    day: "numeric"
});

// Meglepetések
const surprises = [
    "Te vagy az a véletlen, amiért minden nap hálás vagyok. ❤️",
    "Nem kell tökéletes nap, csak te legyél benne!",
    "Minden szerelmes történet szép, de nekem a miénk a kedvencem. (Főleg amikor levállalsz)",
    "Nem ígérem, hogy minden nap könnyű lesz, de azt igen, hogy melletted leszek.❤️",
    "Készülődsz már a karácsonyra szerelmem?",
    "Veled az idő túl gyorsan telik sajnos.🥺 ",
    "Örökké szeretni foglak🥺❤️",
    "Hmm kinézek az ablakon a hegyek felé, és valahogy olyan TUNDRAKÉK☃️",
    "Jóreggelt kis szakácsom! Mikor sütünk valamit együtt?❤️",
    "Legyen olyan szép napod kicsim, amilyen szép szemeid vannak",
    "Mindennél boldogabbá teszel❤️",
    "Nemsokára karácsony!!!!☃️❤️",
    "Minden veled töltött nap egy vagyon.❤️",
    "Hallgassunk együtt egy karácsonyi zenét manoooo❤️",
    "Vigyázz magadra ilyen csúszós utakon!🥺",
    "Mindennél szebb vagy ebben az univerzumban🥺❤️",
    "Jól öltözz ma fel, meg ne fázz nekem!❤️",
    "Szeretlek manó. Ezt soha ne feledd!❤️",
    "A világon mindennél jobban szeretlek szerelmem!🥺",
    "Minden nap amikor láthatlak, megnyugszik a szívem❤️",
    "Nagyon várom veled ezt a karácsonyt!🥺",
    "Kicsimmm! Hamarosan itt a karácsony!🎅🎅",
    "Boldog 2 hónapot Szerelmem!❤️",
    "❤️ Boldog karácsonyt életem szerelme❤️!"
];

// Megnyitott ablakok betöltése
let openedDays = JSON.parse(
    localStorage.getItem("openedDays") || "[]"
);

// Naptár létrehozása
for (let i = 1; i <= 24; i++) {

    const day = document.createElement("button");
    day.classList.add("day");
    day.textContent = i;

    const isOpened = openedDays.includes(i);

    // Csak decemberben lehessen nyitni
    const canOpen = currentMonth === 11 && i <= currentDay;

    if (isOpened) {
        day.classList.add("opened");
    }

    if (!canOpen && !isOpened) {
        day.classList.add("locked");
        day.textContent = "🔒";
    }

    day.addEventListener("click", () => {

        if (!canOpen && !isOpened) {
            return;
        }

        // Ha már ki van nyitva, újra megtekinthető
        if (!isOpened) {
            openedDays.push(i);

            localStorage.setItem(
                "openedDays",
                JSON.stringify(openedDays)
            );

            day.classList.add("opened");
        }

        modalTitle.textContent = `December ${i}. 🎄`;
        modalText.textContent = surprises[i - 1];

        modal.classList.add("active");

    });

    calendar.appendChild(day);
}

// Modal bezárása
document.getElementById("closeModal").addEventListener("click", () => {
    modal.classList.remove("active");
});

// Háttérre kattintva bezárás
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});
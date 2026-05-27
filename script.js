let caloriesTarget = 0;
let proteinTarget = 0;
let carbsTarget = 0;
let caloriesFilled = 0;
let proteinFilled = 0;
let carbsFilled = 0;
let trayList = []; 

const foodDatabase = [
    { id: 1, nama: "Bubur Ayam", emoji: "🥣", calories: 250, carbs: 35, protein: 15},
    { id: 2, nama: "Nasi Uduk", emoji: "🍙", calories: 400, carbs: 50, protein: 10},
    { id: 3, nama: "Lontong Sayur", emoji: "🍲", calories: 320, carbs: 40, protein: 10},
    { id: 4, nama: "Telur Asin", emoji: "🥚", calories: 130, carbs: 1, protein: 13},
    { id: 5, nama: "Roti Bakar", emoji: "🍞", calories: 200, carbs: 30, protein: 5},
    { id: 6, nama: "Pisang Goreng", emoji: "🍌", calories: 140, carbs: 20, protein: 1},
    { id: 7, nama: "Teh Manis Hangat", emoji: "🍵", calories: 50, carbs: 12, protein: 0},
    { id: 8, nama: "Kopi Hitam", emoji: "☕", calories: 5, carbs: 1, protein: 0}
]

function startCount() {
    const gender = document.getElementById("gender-input").value;
    const activity = document.getElementById("activity-input").value;
    const age = parseInt(document.getElementById("age-input").value);
    const height = parseFloat(document.getElementById("height-input").value);
    const weight = parseFloat(document.getElementById("weight-input").value);

    if (!age || !height || !weight) {
        alert("Please fill up your information!");
        return; 
    }

let bmr = 0;
    if (gender == "man") {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }

    // 1. Tampung dulu target harian ke variabel sementara
    let dailyCalories = 0;
    let dailyProtein = 0;
    let dailyCarbs = 0;

    if (activity == "light") {
        dailyCalories = bmr * 1.3;
        dailyProtein = weight * 1.2;
        dailyCarbs = weight * 3;
    } else if (activity == "moderate") {
        dailyCalories = bmr * 1.5;
        dailyProtein = weight * 1.5;
        dailyCarbs = weight * 5;
    } else if (activity == "heavy") {
        dailyCalories = bmr * 1.7;
        dailyProtein = weight * 2;
        dailyCarbs = weight * 7;
    }

    // 2. Tentukan persentase sarapan (misal 30% dari total harian)
    const breakfastRatio = 0.30; 

    // 3. Kalikan target harian dengan rasio sarapan dan bulatkan hasilnya
    caloriesTarget = Math.round(dailyCalories);
    proteinTarget = Math.round(dailyProtein);
    carbsTarget = Math.round(dailyCarbs);

    document.getElementById("input-screen").classList.add("hidden");
    document.getElementById("game-screen").classList.remove("hidden");
    document.getElementById("game-screen").classList.add("flex");

    updateTracker();
    renderMenu();
}

function renderMenu() {
    const areaMenu = document.getElementById("area-menu");
    areaMenu.innerHTML = "";

    const menuTersedia = foodDatabase;

    menuTersedia.forEach((makanan) => {
        const tombolHTML = `
        <button onclick="pilihMakanan(${makanan.id})" class=" bg-slate-50 hover:bg-green-50 p-3 rounded-xl border-2 border-slate-200 hover:border-green-400 transition-all flex flex-col items-center">
            <span class="text-sm font-semibold">${makanan.nama}</span>
            <span class="text-xs text-slate-500 mt-1">${makanan.calories} kcal</span>
            <span class="text-xs text-slate-500 mt-1">Protein: ${makanan.protein} g</span>
            <span class="text-xs text-slate-500 mt-1">Carbs: ${makanan.carbs} g</span>
        </button>
        `;
        areaMenu.innerHTML += tombolHTML;
    });
}

function renderTray() {
    const tray = document.getElementById("isi-tray");
    tray.innerHTML = ""; 

    if (trayList.length === 0) {
        tray.innerHTML = '<p class="text-slate-400 text-sm font-medium text-center">Food</p>';
        return;
    }

    trayList.forEach((makanan, index) => {
        const itemHTML = `
        <div onclick="batalMakanan(${index})" class="cursor-pointer hover:scale-110 hover:opacity-50 transition-all text-4xl" title="Batal pilih ${makanan.nama}">
            ${makanan.emoji}
        </div>
        `;
        tray.innerHTML += itemHTML;
    });
}

function pilihMakanan(idMakanan) {
    // PERBAIKAN: Menggunakan foodDatabase bukan databaseMakanan
    const makananPilihan = foodDatabase.find((m) => m.id === idMakanan);

    if (makananPilihan) {
        trayList.push(makananPilihan);
        caloriesFilled += makananPilihan.calories;
        proteinFilled += makananPilihan.protein;
        carbsFilled += makananPilihan.carbs; 

        renderTray();
        updateTracker();
    }
}

function batalMakanan(indexArray) {
    const makananYangDihapus = trayList[indexArray];

    caloriesFilled -= makananYangDihapus.calories;
    proteinFilled -= makananYangDihapus.protein;
    carbsFilled -= makananYangDihapus.carbs; 

    trayList.splice(indexArray, 1);

    renderTray();
    updateTracker();
    // PERBAIKAN: simpanData() dihapus karena belum didefinisikan
}

function updateTracker() {
    document.getElementById("text-calories-target").innerText = `${caloriesFilled} / ${caloriesTarget} kcal`;
    document.getElementById("text-protein-target").innerText = `${proteinFilled} / ${proteinTarget} g`;
    document.getElementById("text-carbs-target").innerText = `${carbsFilled} / ${carbsTarget} g`;
}

// FUNGSI BARU: Langsung ke feedback screen untuk presentasi (hanya 1 fase)
function lanjutFase() {
    // 1. Sembunyikan layar game
    document.getElementById("game-screen").classList.add("hidden");
    document.getElementById("game-screen").classList.remove("flex");

    // 2. Tampilkan layar feedback
    const screenFb = document.getElementById("feedback-screen");
    screenFb.classList.remove("hidden");
    screenFb.classList.add("flex");

    // 3. Logika Toleransi (10%)
    const batasToleransi = caloriesTarget * 0.1;
    const selisihKalori = caloriesFilled - caloriesTarget;

    let judul = "";
    let pesan = "";
    let warnaTeks = "";
    let warnaBorder = "";

    // Pengecekan Kondisi
    if (selisihKalori > batasToleransi) {
        judul = "Kalori Berlebih! ⚠️";

        warnaTeks = "text-red-600";
        warnaBorder = "border-red-500";
    } else if (selisihKalori < -batasToleransi) {
        judul = "Kurang Makan! 📉";

        warnaTeks = "text-orange-500";
        warnaBorder = "border-orange-400";
    } else {
        judul = "Sempurna! 🎯";

        warnaTeks = "text-green-600";
        warnaBorder = "border-green-500";
    }

    // 4. Update Judul, Pesan, dan Warna
    const titleFb = document.getElementById("feedback-title");
    titleFb.innerText = judul;
    titleFb.className = `text-[30px] font-bold mb-2 ${warnaTeks}`; // Assign kelas warna teks
    
    document.getElementById("feedback-message").innerText = pesan;
    
    // Setel ulang class layar feedback agar border atasnya menyesuaikan warna
    screenFb.className = `bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border-t-8 m-5 text-center flex-col items-center flex ${warnaBorder}`;

    // 5. Masukkan data angka nutrisi
    document.getElementById("hasil-kalori").innerText = `${caloriesFilled} / ${caloriesTarget} kcal`;
    document.getElementById("hasil-protein").innerText = `${proteinFilled} / ${proteinTarget} g`;
    document.getElementById("hasil-karbo").innerText = `${carbsFilled} / ${carbsTarget} g`;
}
let targetKalori = 0;
let targetProtein = 0;
let targetCarbs = 0;
let kaloriTerkumpul = 0;
let proteinTerkumpul = 0;
let carbsTerkumpul = 0;
let daftarTray = []; 
let faseSaatIni = "sarapan"; 

const databaseMakanan = [
  { id: 1, nama: "Bubur Ayam", emoji: "🥣", kalori: 250, carbs: 35, protein: 15, waktu: "sarapan", foto:"img/bubur.jpg" },
  { id: 2, nama: "Nasi Uduk", emoji: "🍙", kalori: 400, carbs: 50, protein: 10, waktu: "sarapan", foto:"img/nasiuduk.jpg" },
  { id: 3, nama: "Lontong Sayur", emoji: "🍲", kalori: 320, carbs: 40, protein: 10, waktu: "sarapan", foto:"img/lontongsayur.jpg" },
  { id: 4, nama: "Telur Asin", emoji: "🥚", kalori: 130, carbs: 1, protein: 13, waktu: "sarapan", foto:"img/telurasin.jpg" },
  { id: 5, nama: "Roti Bakar", emoji: "🍞", kalori: 200, carbs: 30, protein: 5, waktu: "sarapan", foto:"img/rotibakar.jpg" },
  { id: 6, nama: "Pisang Goreng", emoji: "🍌", kalori: 140, carbs: 20, protein: 1, waktu: "sarapan", foto:"img/pisanggoreng.jpg" },
  { id: 7, nama: "Teh Manis Hangat", emoji: "🍵", kalori: 50, carbs: 12, protein: 0, waktu: "sarapan", foto:"img/tehmanis.jpg" },
  { id: 8, nama: "Kopi Hitam", emoji: "☕", kalori: 5, carbs: 1, protein: 0, waktu: "sarapan", foto:"img/kopihitam.jpg" },

  { id: 9, nama: "Nasi Padang (Rendang)", emoji: "🍛", kalori: 550, carbs: 50, protein: 25, waktu: "siang", foto:"img/nasipadang.jpg"  },
  { id: 10, nama: "Ayam Geprek", emoji: "🍗", kalori: 450, carbs: 25, protein: 30, waktu: "siang", foto:"img/ayamgeprek.jpg"  },
  { id: 11, nama: "Gado-Gado", emoji: "🥗", kalori: 250, carbs: 30, protein: 12, waktu: "siang", foto:"img/gadogado.jpg"  },
  { id: 12, nama: "Soto Ayam", emoji: "🥣", kalori: 200, carbs: 20, protein: 15, waktu: "siang", foto:"img/sotoayam.jpg"  },
  { id: 13, nama: "Sate Ayam", emoji: "🍢", kalori: 300, carbs: 15, protein: 25, waktu: "siang", foto:"img/sateayam.jpg"  },
  { id: 14, nama: "Nasi Putih", emoji: "🍚", kalori: 204, carbs: 45, protein: 4, waktu: "siang", foto:"img/nasiputih.jpg"  },
  { id: 15, nama: "Es Jeruk", emoji: "🥤", kalori: 80, carbs: 20, protein: 1, waktu: "siang", foto:"img/esjeruk.jpg"  },
  { id: 16, nama: "Es Teh Manis", emoji: "🍹", kalori: 60, carbs: 15, protein: 0, waktu: "siang", foto:"img/esteh.jpg"  },

  { id: 17, nama: "Pecel Lele", emoji: "🐟", kalori: 350, carbs: 10, protein: 20, waktu: "malam", foto:"img/pecellele.jpg"  },
  { id: 18, nama: "Nasi Goreng Gila", emoji: "🥘", kalori: 450, carbs: 45, protein: 18, waktu: "malam", foto:"img/nasgor.jpg"  },
  { id: 19, nama: "Sate Kambing", emoji: "🍢", kalori: 350, carbs: 10, protein: 28, waktu: "malam", foto:"img/satekambing.jpg"  },
  { id: 20, nama: "Bakso", emoji: "🍲", kalori: 280, carbs: 25, protein: 18, waktu: "malam", foto:"img/bakso.jpg"  },
  { id: 21, nama: "Capcay Seafood", emoji: "🥗", kalori: 180, carbs: 15, protein: 10, waktu: "malam", foto:"img/capcay.jpg"  },
  { id: 22, nama: "Martabak Telur", emoji: "🥞", kalori: 350, carbs: 30, protein: 12, waktu: "malam", foto:"img/martabak.jpg"  },
  { id: 23, nama: "Susu Jahe", emoji: "🥛", kalori: 120, carbs: 18, protein: 4, waktu: "malam", foto:"img/susujahe.jpg"  },
  { id: 24, nama: "Air Mineral", emoji: "💧", kalori: 0, carbs: 0, protein: 0, waktu: "malam", foto:"img/airputih.jpg"  }
];


function mulaiHitung() {
  const gender = document.getElementById("input-gender").value;
  const activity = document.getElementById("input_activity").value;
  const umur = parseInt(document.getElementById("input-umur").value);
  const tinggi = parseFloat(document.getElementById("input-tinggi").value);
  const berat = parseFloat(document.getElementById("input-berat").value);

  if (!umur || !tinggi || !berat) {
    alert("Tolong isi semua data umur, tinggi, dan berat badan ya!");
    return; 
  }

  let bmr = 0;
  if (gender == "pria") {
    bmr = (10 * berat) + (6.25 * tinggi) - (5 * umur) + 5;
  } else {
    bmr = (10 * berat) + (6.25 * tinggi) - (5 * umur) - 161;
  }

  if (activity == "light") {
    targetKalori = Math.round(bmr * 1.3);
    targetProtein = Math.round(berat * 1.2);
    targetCarbs = Math.round(berat * 3);
  } else if (activity == "moderate") {
    targetKalori = Math.round(bmr * 1.5);
    targetProtein = Math.round(berat * 1.5);
    targetCarbs = Math.round(berat * 5);
  } else if (activity == "heavy") {
    targetKalori = Math.round(bmr * 1.7);
    targetProtein = Math.round(berat * 2);
    targetCarbs = Math.round(berat * 7);
  }

  document.getElementById("screen-input").classList.add("hidden");
  document.getElementById("screen-game").classList.remove("hidden");
  document.getElementById("screen-game").classList.add("flex");

  updateTracker();
  renderMenu();
  simpanData();
}

function lanjutFase() {
  simpanData();
  if (faseSaatIni === "sarapan") {
    faseSaatIni = "siang";
    document.getElementById("label-waktu").innerText = "Makan Siang";
    
    daftarTray = [];
    renderTray();
    renderMenu();
    
  } else if (faseSaatIni === "siang") {
    faseSaatIni = "malam";
    document.getElementById("label-waktu").innerText = "Makan Malam";
    document.getElementById("btn-lanjut").innerText = "Selesai Hari Ini ✓";
    
    daftarTray = [];
    renderTray();
    renderMenu();
    
  } else if (faseSaatIni === "malam") {
    tampilkanFeedback();
  }
}

function resetGame() {
  localStorage.removeItem('saveDataNutriQuest');
  kaloriTerkumpul = 0;
  proteinTerkumpul = 0;
  carbsTerkumpul = 0;
  daftarTray = [];
  faseSaatIni = "sarapan";

  document.getElementById("label-waktu").innerText = "Sarapan";
  document.getElementById("btn-lanjut").innerText = "Selesai Makan ➔";

  const barKaloriEl = document.getElementById("bar-kalori");
  barKaloriEl.style.width = "0%";
  barKaloriEl.classList.remove("bg-red-700");
  barKaloriEl.classList.add("bg-orange-500");
  document.getElementById("bar-protein").style.width = "0%";
  document.getElementById("bar-carbs").style.width = "0%";

  document.getElementById("screen-feedback").classList.add("hidden");
  document.getElementById("screen-feedback").classList.remove("flex");
  document.getElementById("screen-input").classList.remove("hidden");
}


function pilihMakanan(idMakanan) {
  const makananPilihan = databaseMakanan.find((m) => m.id === idMakanan);

  if (makananPilihan) {
    daftarTray.push(makananPilihan);
    kaloriTerkumpul += makananPilihan.kalori;
    proteinTerkumpul += makananPilihan.protein;
    carbsTerkumpul += makananPilihan.carbs;

    renderTray();
    updateTracker();
    simpanData();
  }
}

function batalMakanan(indexArray) {
  const makananYangDihapus = daftarTray[indexArray];

  kaloriTerkumpul -= makananYangDihapus.kalori;
  proteinTerkumpul -= makananYangDihapus.protein;
  carbsTerkumpul -= makananYangDihapus.carbs;

  daftarTray.splice(indexArray, 1);

  renderTray();
  updateTracker();
  simpanData();
}


function renderMenu() {
  const areaMenu = document.getElementById("area-menu");
  areaMenu.innerHTML = "";

  const menuTersedia = databaseMakanan.filter((makanan) => makanan.waktu === faseSaatIni);

  menuTersedia.forEach((makanan) => {
    const tombolHTML = `
      <button onclick="pilihMakanan(${makanan.id})" class="bg-slate-50 hover:bg-orange-50 p-3 rounded-xl border-2 border-slate-200 hover:border-orange-400 transition-all flex flex-col items-center">
        <img src="${makanan.foto}" alt="${makanan.nama}" class="w-16 h-16 object-cover rounded-2xl mb-2 shadow-sm border-2 border-white">
        <span class="text-sm font-semibold">${makanan.nama}</span>
        <span class="text-xs text-slate-500 mt-1">${makanan.kalori} kcal</span>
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

  if (daftarTray.length === 0) {
    tray.innerHTML = '<p class="text-slate-400 text-sm font-medium text-center">Belum ada makanan</p>';
    return;
  }

  daftarTray.forEach((makanan, index) => {
    const itemHTML = `
      <div onclick="batalMakanan(${index})" class="cursor-pointer hover:scale-110 hover:opacity-50 transition-all" title="Batal pilih ${makanan.nama}">
        <img src="${makanan.foto}" alt="${makanan.nama}" class="w-12 h-12 object-cover rounded-2xl shadow-md border-2 border-white">
      </div>
    `;
    tray.innerHTML += itemHTML;
  });
}

function updateTracker() {
  document.getElementById("text-target-kalori").innerText = `${kaloriTerkumpul} / ${targetKalori} kcal`;
  document.getElementById("text-target-protein").innerText = `${proteinTerkumpul} / ${targetProtein} g`;
  document.getElementById("text-target-carbs").innerText = `${carbsTerkumpul} / ${targetCarbs} g`;

  let persenKalori = (kaloriTerkumpul / targetKalori) * 100;
  let persenProtein = (proteinTerkumpul / targetProtein) * 100;
  let persenCarbs = (carbsTerkumpul / targetCarbs) * 100;

  if (persenKalori > 100) persenKalori = 100;
  if (persenProtein > 100) persenProtein = 100;
  if (persenCarbs > 100) persenCarbs = 100;

  const barKaloriEl = document.getElementById("bar-kalori");
  barKaloriEl.style.width = persenKalori + "%";
  document.getElementById("bar-protein").style.width = persenProtein + "%";
  document.getElementById("bar-carbs").style.width = persenCarbs + "%";

  if (kaloriTerkumpul > targetKalori) {
    barKaloriEl.classList.remove("bg-orange-500");
    barKaloriEl.classList.add("bg-red-700"); 
  } else {
    barKaloriEl.classList.remove("bg-red-700");
    barKaloriEl.classList.add("bg-orange-500"); 
  }
}


function tampilkanFeedback() {
  document.getElementById("screen-game").classList.add("hidden");
  document.getElementById("screen-game").classList.remove("flex");

  const screenFb = document.getElementById("screen-feedback");
  screenFb.classList.remove("hidden");
  screenFb.classList.add("flex");

  const batasToleransi = targetKalori * 0.1;
  const selisihKalori = kaloriTerkumpul - targetKalori;

  let judul = "";
  let pesan = "";
  let warnaTema = "";

  if (selisihKalori > batasToleransi) {
    judul = "Kalori Berlebih! ⚠️";
    pesan = "Kamu mengonsumsi terlalu banyak kalori hari ini. Jika dibiarkan berhari-hari, ini bisa memicu penumpukan lemak berlebih.";
    warnaTema = "red";
  } else if (selisihKalori < -batasToleransi) {
    judul = "Kurang Makan! 📉";
    pesan = "Asupan kalorimu di bawah target BMR. Tubuhmu kekurangan energi, ini bisa membuatmu lemas dan kehilangan massa otot.";
    warnaTema = "orange";
  } else {
    judul = "Sempurna! 🎯";
    pesan = "Luar biasa! Asupan nutrisimu hari ini sangat seimbang. Pertahankan pola makan seperti ini untuk kesehatan optimal.";
    warnaTema = "green";
  }

  const titleFb = document.getElementById("feedback-title");
  titleFb.innerText = judul;
  titleFb.className = `text-3xl font-bold text-${warnaTema}-600`;

  screenFb.className = `bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg border-t-8 border-${warnaTema}-500 flex-col gap-4 text-center mx-auto flex`;
  document.getElementById("feedback-message").innerText = pesan;

  document.getElementById("summary-target-kalori").innerText = `${targetKalori} kcal`;
  document.getElementById("summary-actual-kalori").innerText = `${kaloriTerkumpul} kcal`;
  
  document.getElementById("summary-target-protein").innerText = `${targetProtein} g`;
  document.getElementById("summary-actual-protein").innerText = `${proteinTerkumpul} g`;
  
  document.getElementById("summary-target-carbs").innerText = `${targetCarbs} g`;
  document.getElementById("summary-actual-carbs").innerText = `${carbsTerkumpul} g`;
}


function simpanData() {
  const dataGame = {
    targetKalori: targetKalori,
    targetProtein: targetProtein,
    targetCarbs: targetCarbs,
    kaloriTerkumpul: kaloriTerkumpul,
    proteinTerkumpul: proteinTerkumpul,
    carbsTerkumpul: carbsTerkumpul,
    daftarTray: daftarTray,
    faseSaatIni: faseSaatIni
  };
  localStorage.setItem('saveDataNutriQuest', JSON.stringify(dataGame));
}

function muatData() {
  const dataTersimpan = localStorage.getItem('saveDataNutriQuest');
  
  if (dataTersimpan) {
    const dataGame = JSON.parse(dataTersimpan);
    
    targetKalori = dataGame.targetKalori;
    targetCarbs = dataGame.targetCarbs;
    targetProtein = dataGame.targetProtein;
    kaloriTerkumpul = dataGame.kaloriTerkumpul;
    carbsTerkumpul = dataGame.carbsTerkumpul;
    proteinTerkumpul = dataGame.proteinTerkumpul;
    daftarTray = dataGame.daftarTray;
    faseSaatIni = dataGame.faseSaatIni;

    document.getElementById("screen-input").classList.add("hidden");
    document.getElementById("screen-game").classList.remove("hidden");
    document.getElementById("screen-game").classList.add("flex");

    if (faseSaatIni === "sarapan") document.getElementById("label-waktu").innerText = "Sarapan";
    if (faseSaatIni === "siang") document.getElementById("label-waktu").innerText = "Makan Siang";
    if (faseSaatIni === "malam") {
      document.getElementById("label-waktu").innerText = "Makan Malam";
      document.getElementById("btn-lanjut").innerText = "Selesai Hari Ini ✓";
    }

    renderMenu();
    renderTray();
    updateTracker();
  }
}

// Inisialisasi Game
muatData();
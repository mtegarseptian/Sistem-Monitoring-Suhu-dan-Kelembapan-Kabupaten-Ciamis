// --- 1. Inisialisasi Sidebar & Statistik ---
const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggle-btn");

// Jalankan saat load (sesuai kode awalmu)
sidebar.classList.toggle("collapsed");
document.querySelector("main").classList.toggle("collapsed");

toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
  document.querySelector("main").classList.toggle("collapsed");
});

document.getElementById("toggle-statistics").addEventListener("click", () => {
  const statisticsSection = document.getElementById("statistics-section");
  const mapsSection = document.querySelector(".webgis-content");
  statisticsSection.classList.toggle("collapsed");

  if (statisticsSection.classList.contains("collapsed")) {
    mapsSection.style.flex = "1";
  } else {
    mapsSection.style.flex = "0.25";
  }
});

// --- 2. Referensi Elemen DOM (Tampilan Teks di Statistik) ---
var suhuElements = {
  1: document.getElementById("suhu-titik1"),
  2: document.getElementById("suhu-titik2"),
  3: document.getElementById("suhu-titik3"),
  4: document.getElementById("suhu-titik4") // Tambahan Titik 4
};

var kelembabanElements = {
  1: document.getElementById("kelembaban-titik1"),
  2: document.getElementById("kelembaban-titik2"),
  3: document.getElementById("kelembaban-titik3"),
  4: document.getElementById("kelembaban-titik4") // Tambahan Titik 4
};

// --- 3. Fungsi Fetch Data dari ThingSpeak ---
function fetchData() {
  // Daftar URL API untuk 4 Titik (Gunakan API Key kamu yang benar)
  const apiUrls = [
    { id: 1, url: "https://api.thingspeak.com/channels/3223122/feeds/last.json?timezone=Asia%2FJakarta&api_key=NA1SIQL3QD3X4R01" },
    { id: 2, url: "https://api.thingspeak.com/channels/3223124/feeds/last.json?timezone=Asia%2FJakarta&api_key=3LPBUSBYXXXWUUHH" },
    { id: 3, url: "https://api.thingspeak.com/channels/3223125/feeds/last.json?timezone=Asia%2FJakarta&api_key=HNTK5GOUF40DH4PK" },
    { id: 4, url: "https://api.thingspeak.com/channels/3223127/feeds/last.json?timezone=Asia%2FJakarta&api_key=LQWNT772ODADJQFY" }
  ];

  apiUrls.forEach((point) => {
    fetch(point.url)
      .then((response) => response.json())
      .then((data) => {
        console.log(`Data Titik ${point.id}:`, data);

        const s = parseFloat(data.field4).toFixed(2);
        const k = parseFloat(data.field3).toFixed(2);

        // A. Update Tampilan di Panel Statistik
        if (suhuElements[point.id]) suhuElements[point.id].innerText = s;
        if (kelembabanElements[point.id]) kelembabanElements[point.id].innerText = k;

        let coordElem = document.getElementById(`coordinate${point.id}`);
        if (coordElem) coordElem.innerText = data.field1 + " | " + data.field2;

        // B. Update Variabel Global untuk Peta (GeoJSON)
        window[`suhu_dht22_titik${point.id}`] = s;
        window[`kelembaban_dht22_titik${point.id}`] = k;

        // C. Fetch Alamat dari Nominatim (Reverse Geocoding)
        fetch(`https://nominatim.openstreetmap.org/reverse?lat=${data.field1}&lon=${data.field2}&format=json`)
          .then((res) => res.json())
          .then((dataLoc) => {
            let typeElem = document.getElementById(`type${point.id}`);
            let addrElem = document.getElementById(`address${point.id}`);
            if (typeElem) typeElem.innerText = dataLoc.type || "-";
            if (addrElem) addrElem.innerText = dataLoc.display_name || "-";
          });
      })
      .catch((error) => console.error(`Error Fetch Titik ${point.id}:`, error));
  });
}

// Jalankan pertama kali
fetchData();

// Interval update data setiap 15 detik (ThingSpeak free memiliki limit update)
setInterval(fetchData, 15000);
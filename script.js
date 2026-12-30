function modSec(mod){
    let baslik = document.getElementById("oneri-baslik");
    let aciklama = document.getElementById("oneri-aciklama");

    if (mod === "resimler/gece") {
        baslik.textContent = "Dark (Dizi - Netflix)";
        aciklama.textContent = "Her şeyin birbirine bağlı olduğu karanlık bir kasaba.";
    } else if (mod === "resimler/gul") {
        baslik.textContent = "Başlangıç / Inception (Film - Netflix)";
        aciklama.textContent = "Rüyaların içine sızıp fikir çalabilir misin?";
    } else if (mod === "resimler/salon") {
        baslik.textContent = "The Boys (Dizi - Prime Video)";
        aciklama.textContent = "Süper kahramanlara ters köşe ve eğlenceli bir bakış.";
    }
}

const temaBtn = document.getElementById("tema-btn");

if (localStorage.getItem("cinemood-tema") === "acik") {
    document.body.classList.add("acik-tema");
    if (temaBtn) { temaBtn.textContent = "Koyu Tema"; }
}

if (temaBtn) {
    temaBtn.addEventListener("click", function () {
        document.body.classList.toggle("acik-tema");
        if (document.body.classList.contains("acik-tema")) {
            localStorage.setItem("cinemood-tema", "acik");
            temaBtn.textContent = "Koyu Tema";
        } else {
            localStorage.setItem("cinemood-tema", "koyu");
            temaBtn.textContent = "Açık Tema";
        }
    });
}

const filmArsivi = [
    "The mentalist - içine çeken (dizi)",
    "Inception - Beyin Yakan (Film)",
    "Dark - Gece 02:00 (Dizi)",
    "The Boys - Kafa Yormasın (Dizi)",
    "Interstellar - Beyin Yakan (Film)",
    "Prison Break - Hafta Sonu Maratonu (Dizi)"
];

const listeKutusu = document.getElementById("js-film-listesi");

if (listeKutusu) {
    listeKutusu.innerHTML = "";
    for (let i = 0; i < filmArsivi.length; i++) {
        listeKutusu.innerHTML += "<li>" + filmArsivi[i] + "</li>";
    }
}

const aramaKutusu = document.getElementById("film-arama");

if (aramaKutusu) {
    aramaKutusu.addEventListener("input", function () {
        const aranan = aramaKutusu.value.toLowerCase();
        listeKutusu.innerHTML = "";

        for (let i = 0; i < filmArsivi.length; i++) {
            if (filmArsivi[i].toLowerCase().includes(aranan)) {
                listeKutusu.innerHTML += "<li>" + filmArsivi[i] + "</li>";
            }
        }
    });
}

function rastgeleOner() {
    const sonuc = document.getElementById("rastgele-sonuc");
    if (sonuc) {
        const rastgeleIndex = Math.floor(Math.random() * filmArsivi.length);
        sonuc.textContent = "Ek Öneri: " + filmArsivi[rastgeleIndex];
    }
}

const oneriFormu = document.querySelector("#oneri form");
const formMesaj = document.getElementById("form-mesaj");

if (oneriFormu) {
    oneriFormu.addEventListener("submit", function (e) {
        e.preventDefault();

        const ad = document.getElementById("ad").value;
        const detay = document.getElementById("mesaj").value;

        formMesaj.textContent = "Teşekkürler " + ad + "! Önerin listeye eklendi.";

        if (detay.trim() !== "") {
            filmArsivi.push(detay);
            if (listeKutusu) {
                listeKutusu.innerHTML += "<li>" + detay + "</li>";
            }
        }

        oneriFormu.reset();
    });
}

$(document).ready(function () {
    $("#arsiv-toggle-btn").click(function () {
        $("#js-film-listesi").toggle();
    });
});
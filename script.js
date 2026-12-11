/* =========================================
   1. PENGATURAN UNDANGAN
========================================= */

// Nomor WhatsApp penerima RSVP
// Gunakan kode negara 62 tanpa tanda +
const whatsappNumber = "6282119224205";

// Tanggal pernikahan
// 20 Desember 2026, pukul 10.00 WITA
const weddingDate = new Date("2026-12-20T10:00:00+08:00").getTime();


/* =========================================
   2. MENGAMBIL ELEMEN HTML
========================================= */

const coverPage = document.getElementById("coverPage");

const saveDatePage = document.getElementById("saveDatePage");

const detailsPage = document.getElementById("detailsPage");

const openInvitation = document.getElementById("openInvitation");

const continueInvitation = document.getElementById("continueInvitation");

const backgroundMusic = document.getElementById("backgroundMusic");

const musicButton = document.getElementById("musicButton");

const musicIcon = document.getElementById("musicIcon");

const guestName = document.getElementById("guestName");


/* =========================================
   3. NAMA TAMU UNDANGAN OTOMATIS
========================================= */

// Mengambil nama tamu dari URL
// Contoh: ?to=Keluarga+Bapak+Ahmad

const urlParams = new URLSearchParams(window.location.search);

const guest = urlParams.get("to");

if (guest && guest.trim() !== "") {

    guestName.textContent = guest.trim();

} else {

    guestName.textContent = "Tamu Undangan";

}


/* =========================================
   4. TOMBOL BUKA UNDANGAN
========================================= */

openInvitation.addEventListener("click", async function () {

    // Memutar musik ketika undangan dibuka
    try {

        await backgroundMusic.play();

        musicButton.classList.remove("paused");

        musicIcon.textContent = "♫";

    } catch (error) {

        console.log("Musik belum dapat diputar:", error);

    }

    // Menuju halaman Save the Date
    saveDatePage.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

});


/* =========================================
   5. TOMBOL SAVE THE DATE
========================================= */

continueInvitation.addEventListener("click", function () {

    // Menuju halaman utama undangan
    detailsPage.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

});


/* =========================================
   6. COUNTDOWN PERNIKAHAN
========================================= */

function updateCountdown() {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    const days = document.getElementById("days");

    const hours = document.getElementById("hours");

    const minutes = document.getElementById("minutes");

    const seconds = document.getElementById("seconds");


    // Jika tanggal pernikahan sudah tiba
    if (distance <= 0) {

        days.textContent = "00";

        hours.textContent = "00";

        minutes.textContent = "00";

        seconds.textContent = "00";

        return;

    }


    // Menghitung waktu tersisa

    const totalDays = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const totalHours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const totalMinutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const totalSeconds = Math.floor(
        (distance % (1000 * 60)) /
        1000
    );


    // Menampilkan hasil countdown

    days.textContent = String(totalDays).padStart(2, "0");

    hours.textContent = String(totalHours).padStart(2, "0");

    minutes.textContent = String(totalMinutes).padStart(2, "0");

    seconds.textContent = String(totalSeconds).padStart(2, "0");

}


// Menjalankan countdown setiap detik

updateCountdown();

setInterval(updateCountdown, 1000);


/* =========================================
   7. TOMBOL MUSIK
========================================= */

musicButton.addEventListener("click", async function () {

    if (backgroundMusic.paused) {

        try {

            await backgroundMusic.play();

            musicButton.classList.remove("paused");

            musicIcon.textContent = "♫";

        } catch (error) {

            console.log("Musik gagal diputar:", error);

        }

    } else {

        backgroundMusic.pause();

        musicButton.classList.add("paused");

        musicIcon.textContent = "♪";

    }

});


/* =========================================
   8. STATUS MUSIK
========================================= */

// Ketika musik berhenti

backgroundMusic.addEventListener("pause", function () {

    musicButton.classList.add("paused");

    musicIcon.textContent = "♪";

});


// Ketika musik diputar

backgroundMusic.addEventListener("play", function () {

    musicButton.classList.remove("paused");

    musicIcon.textContent = "♫";

});


/* =========================================
   9. FORMULIR RSVP WHATSAPP
========================================= */

const rsvpForm = document.getElementById("rsvpForm");

rsvpForm.addEventListener("submit", function (event) {

    // Mencegah halaman melakukan refresh
    event.preventDefault();


    // Mengambil data formulir

    const name = document.getElementById("rsvpName").value.trim();

    const attendance = document.getElementById("attendance").value;


    // Memastikan data terisi

    if (!name || !attendance) {

        alert("Mohon lengkapi formulir terlebih dahulu.");

        return;

    }


    // Membuat pesan WhatsApp

    const message =

        "Assalamu'alaikum Wr. Wb.\n\n" +

        "Saya ingin mengonfirmasi kehadiran pada acara pernikahan Hafiz & Ekki.\n\n" +

        "Nama: " + name + "\n" +

        "Konfirmasi: " + attendance + "\n\n" +

        "Terima kasih.\n" +

        "Wassalamu'alaikum Wr. Wb.";


    // Mengubah pesan menjadi format URL

    const whatsappURL =

        "https://wa.me/" +

        whatsappNumber +

        "?text=" +

        encodeURIComponent(message);


    // Membuka WhatsApp

    window.open(whatsappURL, "_blank");


});


/* =========================================
   10. ANIMASI SELURUH HALAMAN
========================================= */

const revealElements = document.querySelectorAll(
    ".reveal, .gallery-photo"
);

const observer = new IntersectionObserver(

    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    }

);

revealElements.forEach(function(element) {

    observer.observe(element);

});
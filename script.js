/* =========================================
   1. PENGATURAN UNDANGAN
========================================= */

// Nomor WhatsApp penerima RSVP (kode negara 62 tanpa tanda +)
const whatsappNumber = "6282119224205";

// Tanggal pernikahan: 20 Desember 2026, pukul 10.00 WITA (+08:00)
const weddingDate = new Date(2026, 11, 20, 10, 0, 0).getTime() - (8 - 7) * 60 * 60 * 1000;
// Catatan: jika zona waktu perangkat sudah WITA (+08:00), selisihnya 0 jam.
// Lebih pasti dengan ISO string standar:
const targetWeddingTime = Date.parse("2026-12-20T10:00:00+08:00");

document.addEventListener("DOMContentLoaded", function () {
    /* =========================================
       2. MENGAMBIL ELEMEN HTML
    ========================================= */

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

    if (guestName) {
        const urlParams = new URLSearchParams(window.location.search);
        const guest = urlParams.get("to");
        guestName.textContent = guest && guest.trim() !== "" ? guest.trim() : "Tamu Undangan";
    }

    /* =========================================
       4. TOMBOL BUKA UNDANGAN
    ========================================= */

    if (openInvitation) {
        openInvitation.addEventListener("click", async function (e) {
            e.preventDefault();

            if (backgroundMusic) {
                try {
                    await backgroundMusic.play();
                    if (musicButton) musicButton.classList.remove("paused");
                    if (musicIcon) musicIcon.textContent = "♫";
                } catch (error) {
                    console.log("Musik belum dapat diputar otomatis:", error);
                }
            }

            if (saveDatePage) {
                saveDatePage.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    }

    /* =========================================
       5. TOMBOL SAVE THE DATE
    ========================================= */

    if (continueInvitation) {
        continueInvitation.addEventListener("click", function (e) {
            e.preventDefault();

            if (detailsPage) {
                detailsPage.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    }

    /* =========================================
       6. COUNTDOWN PERNIKAHAN
    ========================================= */

    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");

    function updateCountdown() {
        if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

        const now = Date.now();
        const distance = targetWeddingTime - now;

        if (Number.isNaN(targetWeddingTime) || distance <= 0) {
            daysEl.textContent = "00";
            hoursEl.textContent = "00";
            minutesEl.textContent = "00";
            secondsEl.textContent = "00";
            return;
        }

        const totalDays = Math.floor(distance / (1000 * 60 * 60 * 24));
        const totalHours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const totalMinutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const totalSeconds = Math.floor((distance % (1000 * 60)) / 1000);

        daysEl.textContent = String(totalDays).padStart(2, "0");
        hoursEl.textContent = String(totalHours).padStart(2, "0");
        minutesEl.textContent = String(totalMinutes).padStart(2, "0");
        secondsEl.textContent = String(totalSeconds).padStart(2, "0");
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    /* =========================================
       7. TOMBOL & STATUS MUSIK
    ========================================= */

    if (musicButton && backgroundMusic) {
        musicButton.addEventListener("click", async function () {
            if (backgroundMusic.paused) {
                try {
                    await backgroundMusic.play();
                    musicButton.classList.remove("paused");
                    if (musicIcon) musicIcon.textContent = "♫";
                } catch (error) {
                    console.log("Musik gagal diputar:", error);
                }
            } else {
                backgroundMusic.pause();
                musicButton.classList.add("paused");
                if (musicIcon) musicIcon.textContent = "♪";
            }
        });

        backgroundMusic.addEventListener("pause", function () {
            musicButton.classList.add("paused");
            if (musicIcon) musicIcon.textContent = "♪";
        });

        backgroundMusic.addEventListener("play", function () {
            musicButton.classList.remove("paused");
            if (musicIcon) musicIcon.textContent = "♫";
        });
    }

    /* =========================================
       8. FORMULIR RSVP WHATSAPP
    ========================================= */

    const rsvpForm = document.getElementById("rsvpForm");

    if (rsvpForm) {
        rsvpForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const nameInput = document.getElementById("rsvpName");
            const attendanceSelect = document.getElementById("attendance");
            const name = nameInput ? nameInput.value.trim() : "";
            const attendance = attendanceSelect ? attendanceSelect.value : "";

            if (!name || !attendance) {
                alert("Mohon lengkapi formulir terlebih dahulu.");
                return;
            }

            const message =
                "Assalamu'alaikum Wr. Wb.\n\n" +
                "Saya ingin mengonfirmasi kehadiran pada acara pernikahan Hafis & Ekki.\n\n" +
                "Nama: " + name + "\n" +
                "Konfirmasi: " + attendance + "\n\n" +
                "Terima kasih.\n" +
                "Wassalamu'alaikum Wr. Wb.";

            const whatsappURL =
                "https://wa.me/" +
                whatsappNumber +
                "?text=" +
                encodeURIComponent(message);

            window.open(whatsappURL, "_blank");
        });
    }

    /* =========================================
       9. ANIMASI SCROLL REVEAL
    ========================================= */

    const revealElements = document.querySelectorAll(
        ".reveal, .gallery-photo, .save-date-frame"
    );

    document.querySelectorAll(".gallery-photo").forEach(function (photo, index) {
        photo.style.transitionDelay = `${(index % 2) * 0.15}s`;
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.08,
                rootMargin: "0px 0px -20px 0px"
            }
        );

        revealElements.forEach(function (element) {
            observer.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });
    }
});
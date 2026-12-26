const words = ["محترف", "بلمسة سينمائية", "في مصر والخليج", "مبدع"];
let i = 0, j = 0, currentWord = "", isDeleting = false;

function type() {
    currentWord = words[i];
    const typingEl = document.getElementById("typingText");
    if (typingEl) typingEl.textContent = currentWord.substring(0, j);
    if (!isDeleting && j < currentWord.length) {
        j++; setTimeout(type, 120);
    } else if (isDeleting && j > 0) {
        j--; setTimeout(type, 60);
    } else {
        isDeleting = !isDeleting;
        if (!isDeleting) i = (i + 1) % words.length;
        setTimeout(type, 1000);
    }
}
type();

document.addEventListener("mousemove", (e) => {
    const glow = document.getElementById("cursorGlow");
    if (glow) {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
    }
});

function filterWork(category, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.work-item').forEach(item => {
        item.style.display = (category === 'all' || item.classList.contains(category)) ? 'block' : 'none';
    });
}

function openLightbox(type, src) {
    const body = document.getElementById("lightboxBody");
    body.innerHTML = (type === 'image')
        ? `<img src="${src}" style="max-width:100%; max-height:80vh; border-radius:12px;">`
        : `<video src="${src}" controls autoplay style="max-width:100%; max-height:80vh; border-radius:12px;"></video>`;
    document.getElementById("lightboxModal").style.display = "flex";
}

function closeLightbox() {
    document.getElementById("lightboxBody").innerHTML = "";
    document.getElementById("lightboxModal").style.display = "none";
}

function openBooking(selectedPkg) {
    if (selectedPkg) document.getElementById("sessionType").value = selectedPkg;
    document.getElementById("bookingModal").style.display = "flex";
}

function closeBooking() {
    document.getElementById("bookingModal").style.display = "none";
}

function openSocial(platform) {
    let url = "";
    if (platform === 'wa_eg') {
        url = "https://" + "wa.me/" + "201002237492";
    } else if (platform === 'wa_ae') {
        url = "https://" + "wa.me/" + "971566740328";
    } else if (platform === 'ig') {
        url = "https://www." + "instagram.com" + "/" + "khdrlgndwr" + "/";
    } else if (platform === 'fb') {
        url = "https://www." + "facebook.com" + "/" + "khedre.elandour";
    }
    window.open(url, "_blank");
}

function sendToWhatsApp() {
    const name = document.getElementById("clientName").value || "عميل جديد";
    const type = document.getElementById("sessionType").value;
    const country = document.getElementById("clientCountry").value;
    const phone = document.getElementById("waNumber").value;
    const msg = `أهلاً أستاذ خضر الغندور، أنا ${name}. أرغب في الاستفسار وحجز (${type}) في (${country}).`;
    const fullUrl = "https://" + "wa.me/" + phone + "?text=" + encodeURIComponent(msg);
    window.open(fullUrl, "_blank");
    closeBooking();
}

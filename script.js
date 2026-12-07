
// 1. TAHUN OTOMATIS PADA FOOTER
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 2. ANIMASI MUNCUL SAAT HALAMAN DIBUKA
const sections = document.querySelectorAll("section");

sections.forEach((section) => {
    section.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.1
});

sections.forEach((section) => {
    observer.observe(section);
});


// 3. TOMBOL KEMBALI KE ATAS
const backToTop = document.createElement("button");

backToTop.id = "backToTop";
backToTop.textContent = "↑";
backToTop.setAttribute("aria-label", "Kembali ke atas");

document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// 4. VALIDASI FORMULIR CONTACT
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            alert("Semua kolom harus diisi!");
            return;
        }

        alert("Terima kasih, " + name + "! Pesan Anda berhasil divalidasi.");

        contactForm.reset();
    });
}

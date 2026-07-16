/*==========================================
    A Little Surprise ❤️
    Main JavaScript
==========================================*/

// ===============================
// Select Elements
// ===============================

const loader = document.getElementById("loader");
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const hero = document.querySelector(".hero-content");
const sections = document.querySelectorAll("section");

// Ambil element butang & main content
const startBtn = document.getElementById("startBtn");
const mainContent = document.getElementById("mainContent");

let playing = false;

// ===============================
// Loading Screen & Hero Animation
// ===============================

window.addEventListener("load", () => {

    setTimeout(() => {

        if (loader) {
            gsap.to(loader, {
                opacity: 0,
                duration: 0.5,
                onComplete: () => {
                    loader.style.display = "none";

                    // Jalankan animasi teks Hero selepas loader hilang
                    gsap.from(".hero-content h1", {
                        opacity: 0,
                        y: 40,
                        duration: 1
                    });

                    gsap.from(".hero-content h3", {
                        opacity: 0,
                        y: 30,
                        duration: 1,
                        delay: 0.3
                    });

                    // Naikkan opacity butang start ke 1 dengan animasi lembut
                    gsap.to("#startBtn", {
                        opacity: 1,
                        scale: 1,
                        duration: 1,
                        delay: 0.6
                    });
                }
            });
        }
    }, 2000); // 2 saat loading screen
});

// Login Pop-up (Modal) Logic
const loginModal = document.getElementById("loginModal");
const loginSubmitBtn = document.getElementById("loginSubmitBtn");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("errorMessage");

const CORRECT_USERNAME = "wongeeliee"; 
const CORRECT_PASSWORD = "24042024"; 

if (startBtn) {
    startBtn.addEventListener("click", () => {
        if (music) {
            music.play().then(() => {
                playing = true;
                musicBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            }).catch(error => {
                console.log("Autoplay block bypass:", error);
            });
        }

        if (loginModal) {
            loginModal.style.display = "flex";
            
            gsap.fromTo(".login-box", 
                { scale: 0.7, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
            );
        }
    });
}

// Logik Butang Masuk (Submit)
if (loginSubmitBtn) {
    loginSubmitBtn.addEventListener("click", () => {
        const inputUser = usernameInput.value.trim().toLowerCase();
        const inputPass = passwordInput.value.trim();

        if (inputUser === CORRECT_USERNAME && inputPass === CORRECT_PASSWORD) {
            errorMessage.style.display = "none";

            // 1. Animasi hilangkan kotak login dahulu
            gsap.to(".login-box", {
                scale: 0.5,
                opacity: 0,
                duration: 0.3,
                onComplete: () => {
                    
                    // 2. Padam terus modal overlay dan hilangkan kesan kabur
                    loginModal.style.display = "none"; 
                    loginModal.style.opacity = "0";

                    // 3. Tunjukkan mainContent yang mengandungi semua memori
                    if (mainContent) {
                        mainContent.style.display = "block";
                        
                        // Animasi kandungan utama masuk secara lembut
                        gsap.fromTo(mainContent, 
                            { opacity: 0, y: 50 },
                            { opacity: 1, y: 0, duration: 0.8 }
                        );
                    }

                    // 4. Scroll secara lancar ke bahagian galeri memori
                    setTimeout(() => {
                        const gallerySection = document.getElementById("gallery");
                        if (gallerySection) {
                            gallerySection.scrollIntoView({
                                behavior: "smooth"
                            });
                        }
                    }, 150);
                }
            });

        } else {
            errorMessage.innerText = "Alamak, salah laa sayang! Cuba lagi 🥺";
            errorMessage.style.display = "block";
            
            gsap.fromTo(".login-box", 
                { x: -10 }, 
                { x: 10, duration: 0.1, repeat: 5, yoyo: true, onComplete: () => {
                    gsap.set(".login-box", { x: 0 });
                }}
            );
        }
    });
}

// Logik Butang Login
if (loginSubmitBtn) {
    loginSubmitBtn.addEventListener("click", () => {
        const inputUser = usernameInput.value.trim().toLowerCase();
        const inputPass = passwordInput.value.trim();

        if (inputUser === CORRECT_USERNAME && inputPass === CORRECT_PASSWORD) {
            // Sembunyikan mesej ralat jika ada
            errorMessage.style.display = "none";

            // Tunjukkan mainContent yang disembunyikan
            if (mainContent) {
                mainContent.style.display = "block";
                
                // Animasi kemasukan kandungan utama
                gsap.from(mainContent, {
                    opacity: 0,
                    y: 50,
                    duration: 1.2
                });
            }

            // Scroll ke bahagian galeri
            setTimeout(() => {
                const gallerySection = document.getElementById("gallery");
                if (gallerySection) {
                    gallerySection.scrollIntoView({
                        behavior: "smooth"
                    });
                }
            }, 150);

        } else {
            // Jika login salah, tunjukkan mesej error dengan animasi bergegar (shake effect)
            errorMessage.innerText = "Alamak, salah laa sayang! Cuba lagi 🥺";
            errorMessage.style.display = "block";
            
            gsap.fromTo(".login-box", 
                { x: -10 }, 
                { x: 10, duration: 0.1, repeat: 5, yoyo: true, onComplete: () => {
                    gsap.set(".login-box", { x: 0 });
                }}
            );
        }
    });
}

// ===============================
// Music Button
// ===============================

if (musicBtn) {
    musicBtn.addEventListener("click", () => {
        if (playing) {
            music.pause();
            musicBtn.innerHTML = '<i class="fa-solid fa-music"></i>';
        } else {
            music.play();
            musicBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        }
        playing = !playing;
    });
}

// ===============================
// Scroll Reveal
// ===============================

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.2
});

sections.forEach(section => {
    observer.observe(section);
});

// No Button Escape
function moveButton() {
    const invitationSection = document.getElementById("invitation");
    if (!invitationSection) return;

    const rect = invitationSection.getBoundingClientRect();
    
    const maxX = rect.width - noBtn.offsetWidth - 20;
    const maxY = rect.height - noBtn.offsetHeight - 20;

    const randomX = Math.random() * Math.max(0, maxX);
    const randomY = Math.random() * Math.max(0, maxY);

    noBtn.style.position = "absolute";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

if (noBtn) {
    const invitationSection = document.getElementById("invitation");
    if (invitationSection) {
        invitationSection.style.position = "relative";
    }

    noBtn.style.transition = "all 0.1s ease";
    noBtn.addEventListener("mouseover", moveButton);
    noBtn.addEventListener("click", moveButton);
}


// YES Button
if (yesBtn) {
    yesBtn.addEventListener("click", () => {
        if (typeof confetti === "function") {
            confetti({
                particleCount: 250,
                spread: 120,
                origin: {
                    y: 0.6
                }
            });
        }

        alert("YEAYY AYANG SETUJUUU!! ❤️\n\nsumpah tak sabarrr nak keluarr 🥰");

        // Diubah dari "ending" ke "letter" supaya skrin turun ke bahagian Dear Sayang dahulu
        const letterSection = document.getElementById("letter");
        if (letterSection) {
            letterSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}

// Mouse Glow
document.addEventListener("mousemove", (e) => {
    document.documentElement.style.setProperty("--mouse-x", e.clientX + "px");
    document.documentElement.style.setProperty("--mouse-y", e.clientY + "px");
});

// ===============================
// Fungsi Show/Hide Password
// ===============================
const togglePassword = document.getElementById("togglePassword");

if (togglePassword && passwordInput) {
    togglePassword.addEventListener("click", function () {
        // 1. Semak type input sekarang. Kalau 'password', tukar ke 'text'. Kalau 'text', tukar ke 'password'.
        const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
        passwordInput.setAttribute("type", type);
        
        // 2. Tukar kelas ikon Font Awesome (mata terbuka <-> mata dipangkah)
        this.classList.toggle("fa-eye");
        this.classList.toggle("fa-eye-slash");
        
        // 3. Tambah efek animasi kecil semasa klik
        gsap.fromTo(this, 
            { scale: 0.8 }, 
            { scale: 1.1, duration: 0.1, yoyo: true, repeat: 1 }
        );
    });
}

// Logik Aliran Butang Enter (Username -> Password -> Login)
if (usernameInput && passwordInput && loginSubmitBtn) {
    
    usernameInput.addEventListener("keydown", function(e) {
        if (e.key === "Enter") {
            e.preventDefault(); // Mengelakkan sebarang tindak balas lalai pelayar
            passwordInput.focus(); // Alihkan penanda taip (cursor) ke kotak password
        }
    });

    passwordInput.addEventListener("keydown", function(e) {
        if (e.key === "Enter") {
            e.preventDefault();
            loginSubmitBtn.click(); // Autoklik butang "Log in" untuk proses semakan
        }
    });
}


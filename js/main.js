function my_code_init() {
    const nav = document.getElementById("nav");
    const navBtn = document.getElementById("nav-btn");
    const navBtnImg = document.getElementById("nav-btn-img");

    if (!nav || !navBtn || !navBtnImg) return;

    navBtn.onclick = () => {
        if (nav.classList.toggle("open")) {
            navBtnImg.src = "./img/icons/nav_close.svg";
        } else {
            navBtnImg.src = "./img/icons/nav_open.svg";
        }
    };
}

my_code_init();

/* * AOS lib */
AOS.init({
    once: true,
});

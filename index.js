document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const logoutBtn = document.getElementById("logoutBtn");

    // LOGIN
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            window.location.href = "dashboard.html";
        });
    }

    // LOGOUT
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            window.location.href = "index.html";
        });
    }

});

document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const logoutBtn = document.getElementById("logoutBtn");
    const backBtn = document.getElementById("backBtn");
    const cityCards = document.querySelectorAll(".city-card");

    // LOGIN
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            window.location.href = "dashboard.html";
        });
    }

    // LOGOUT
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            window.location.href = "index.html";
        });
    }

  
    if (cityCards.length > 0) {
        cityCards.forEach(function(card) {
            card.addEventListener("click", function() {
                const page = card.getAttribute("data-page");
                if (page) {
                    window.location.href = page;
                }
            });
        });
    }


    if (backBtn) {
        backBtn.addEventListener("click", function (e) {
            e.preventDefault();
            window.location.href = "dashboard.html";
        });
    }

});

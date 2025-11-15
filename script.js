// script.js

$(document).ready(function () {

    /* ---------- TEMA CLARO / OSCURO ---------- */
    const THEME_KEY = "portfolioTheme";

    function aplicarTema(theme) {
        $("body").removeClass("light-theme dark-theme").addClass(theme);
    }

    // Tema guardado (por defecto oscuro)
    const temaGuardado = localStorage.getItem(THEME_KEY) || "dark-theme";
    aplicarTema(temaGuardado);

    $("#toggleTheme").on("click", function () {
        const nuevoTema = $("body").hasClass("dark-theme")
            ? "light-theme"
            : "dark-theme";

        aplicarTema(nuevoTema);
        localStorage.setItem(THEME_KEY, nuevoTema);
    });

    /* ---------- TAMAÑO DE FUENTE ---------- */
    let fontSize = 100; // porcentaje

    $("#fontIncrease").on("click", function () {
        fontSize += 10;
        $("html").css("font-size", fontSize + "%");
    });

    $("#fontDecrease").on("click", function () {
        fontSize = Math.max(70, fontSize - 10); // mínimo 70%
        $("html").css("font-size", fontSize + "%");
    });

    /* ---------- VALIDACIÓN FORMULARIO ---------- */
    $("#contactForm").on("submit", function (e) {
        let esValido = true;

        // Limpiar errores
        $(".error").text("");

        // Obtener valores
        const nombre = $("#name").val().trim();
        const email = $("#email").val().trim();
        const mensaje = $("#message").val().trim();

        // Nombre
        if (nombre === "") {
            $("#nameError").text("Por favor, ingresá tu nombre.");
            esValido = false;
        } else if (/\d/.test(nombre)) {
            $("#nameError").text("El nombre no puede contener números.");
            esValido = false;
        }

        // Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === "") {
            $("#emailError").text("Por favor, ingresá tu email.");
            esValido = false;
        } else if (!emailRegex.test(email)) {
            $("#emailError").text("Ingresá un email válido.");
            esValido = false;
        }

        // Mensaje
        if (mensaje === "") {
            $("#messageError").text("Por favor, escribí un mensaje.");
            esValido = false;
        } else if (mensaje.length < 10) {
            $("#messageError").text("El mensaje debe tener al menos 10 caracteres.");
            esValido = false;
        }

        // Si hay errores, no se envía
        if (!esValido) {
            e.preventDefault();
            return;
        }

        // Feedback al usuario (heurística de Nielsen)
        e.preventDefault(); // para que no recargue la página
        alert("Tus datos fueron enviados correctamente. ¡Gracias por contactarte!");
        this.reset();
    });
});

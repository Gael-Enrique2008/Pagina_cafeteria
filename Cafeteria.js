const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
});

const botonMenu = document.querySelector(".hero button");

botonMenu.addEventListener("click", () => {
    document.querySelector(".productos").scrollIntoView({
        behavior: "smooth"
    });
});

const formInputs = document.querySelectorAll(".formulario input, .formulario textarea");

const enviar = () => {
    let vacio = false;

    formInputs.forEach(input => {
        if (input.value.trim() === "") {
            vacio = true;
        }
    });

    if (vacio) {
        alert("Por favor llena todos los campos");
    } else {
        alert("Mensaje enviado ☕");
        formInputs.forEach(input => input.value = "");
    }
};

formInputs.forEach(input => {
    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter" && input.tagName !== "TEXTAREA") {
            enviar();
        }
    });
});
document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const destino = document.querySelector(this.getAttribute('href'));

        destino.scrollIntoView({
            behavior: 'smooth'
        });

        document.querySelector(".nav").classList.remove("active");
    });
});
function mostrarMensagem() {
    alert("Obrigado por visitar meu portfólio!");
}

/* animação ao rolar */
window.addEventListener("scroll", function() {
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        const posicao = card.getBoundingClientRect().top;

        if (posicao < window.innerHeight - 50) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
});
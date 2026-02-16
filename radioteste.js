const slider = document.getElementById("slider");
const checkboxes = document.querySelectorAll(".dot-check");
let slideInterval;

// Função para mover o slide
function goToSlide(index) {
  slider.scrollLeft = index * window.innerWidth;
}

// Gerencia a marcação das checkboxes e o scroll manual
slider.addEventListener("scroll", () => {
  const scrollIndex = Math.round(slider.scrollLeft / window.innerWidth);

  checkboxes.forEach((check, i) => {
    // Força a checkbox a ficar marcada apenas se for o slide atual
    check.checked = i === scrollIndex;
  });
});

// Habilita o clique nas checkboxes para navegar (ir e voltar)
checkboxes.forEach((check) => {
  check.addEventListener("click", (e) => {
    const targetIndex = parseInt(e.target.getAttribute("data-index"));
    goToSlide(targetIndex);

    // Reinicia o timer de transição automática ao interagir
    startAutoPlay();
  });
});
// add new branch
// Explicação
// Função de Transição Automática
function startAutoPlay() {
  clearInterval(slideInterval);
  slideInterval = setInterval(() => {
    const scrollIndex = Math.round(slider.scrollLeft / window.innerWidth);
    let nextSlide = scrollIndex + 1;

    if (nextSlide >= checkboxes.length) {
      nextSlide = 0; // Volta ao início
    }

    goToSlide(nextSlide);
  }, 5000); // Troca a cada 5 segundos
}

// Inicia o autoplay ao carregar a página
startAutoPlay();

// Ajusta o slide caso a janela mude de tamanho (responsividade)
window.addEventListener("resize", () => {
  const currentIndex = Math.round(slider.scrollLeft / window.innerWidth);
  goToSlide(currentIndex);
});

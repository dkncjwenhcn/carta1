window.addEventListener('scroll', rotateGlobes);
window.addEventListener('resize', rotateGlobes);

function rotateGlobes() {
    const globes = document.querySelectorAll('.globe');
    const angle = (window.scrollY + window.innerWidth) / 5; // Control de velocidad de rotación
    globes.forEach(globe => {
        globe.style.transform += ` rotateY(${angle}deg)`;
    });
}

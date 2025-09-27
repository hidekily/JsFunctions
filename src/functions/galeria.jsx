export function galeria() {
  const elemento = document.getElementById("galeria");

  if (elemento) {
    const isCurrentlyOpen = elemento.classList.contains("close");
    
    elemento.classList.toggle("close", !isCurrentlyOpen); 
    elemento.classList.toggle("open", isCurrentlyOpen);
  }
}
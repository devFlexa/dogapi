async function getDog() {
  try {
    const response = await fetch("https://dog.ceo/api/breeds/image/random");
    const data = await response.json();

    const img = document.createElement("img");
    img.src = data.message;
    img.alt = "Foto de cachorro";

    const container = document.getElementById("dog-container");
    container.innerHTML = ""; // limpa a imagem anterior
    container.appendChild(img);
  } catch (error) {
    console.error("Erro ao buscar cachorro:", error);
  }
}

const button = document.getElementById("checkButton");
const result = document.getElementById("result");

button.addEventListener("click", () => {
  const date = new Date().toLocaleString("ca-ES");
  result.textContent = `Funcionament correcte. JavaScript actiu. Verificació realitzada: ${date}`;
});

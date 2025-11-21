const form = document.getElementById("pizzaForm");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const params = new URLSearchParams(new FormData(form));
  window.location.href = "confirmation.html?" + params.toString();
});

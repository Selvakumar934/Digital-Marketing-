document.getElementById("ctaBtn").addEventListener("click", () => {
  alert("Welcome to Digital Marketing Pro! Let's grow your brand.");
});

document.getElementById("newsletterForm").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("message").textContent = "Thanks for subscribing!";
});
  // Função para alternar
  function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");

    // Salva a preferência no localStorage
    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
  }

  // Ao carregar a página, aplica a preferência
  window.onload = function() {
    const theme = localStorage.getItem("theme");
    if (theme === "dark") {
      document.body.classList.add("dark-mode");
    }
  };

  // Adiciona evento ao botão
  document.getElementById("darkModeBtn").addEventListener("click", toggleDarkMode);

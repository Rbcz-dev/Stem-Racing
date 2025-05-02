// Adicionar verificação para garantir que os elementos existam
document.addEventListener("DOMContentLoaded", () => {
  const prevButton = document.getElementById("prev")
  const nextButton = document.getElementById("next")
  const items = document.querySelectorAll(".item")
  const dots = document.querySelectorAll(".dot")
  const numberindicator = document.querySelector(".numbers")
  const list = document.querySelector(".list")
  const mobileMenuToggle = document.querySelector(".mobile-menu-toggle")
  const mobileMenu = document.querySelector(".mobile-menu")
  const mobileMenuLinks = document.querySelectorAll(".mobile-menu ul li a")
  const themeToggleBtn = document.getElementById("theme-toggle-btn")
  const htmlElement = document.documentElement
  const backToTopBtn = document.getElementById("back-to-top")

  // Verificar se todos os elementos necessários existem
  if (!items.length || !dots.length || !numberindicator || !prevButton || !nextButton) {
    console.error("Elementos necessários não encontrados")
    return
  }

  let active = 0
  let timer
  const total = items.length

  function update(direction) {
    const activeItem = document.querySelector(".item.active")
    const activeDot = document.querySelector(".dot.active")

    if (activeItem) activeItem.classList.remove("active")
    if (activeDot) activeDot.classList.remove("active")

    if (direction > 0) {
      active = active + 1

      if (active === total) {
        active = 0
      }
    } else if (direction < 0) {
      active = active - 1

      if (active < 0) {
        active = total - 1
      }
    }

    items[active].classList.add("active")
    dots[active].classList.add("active")

    numberindicator.textContent = String(active + 1).padStart(2, "0")
  }

  // Iniciar o carrossel
  clearInterval(timer)
  timer = setInterval(() => {
    update(1)
  }, 5000)

  prevButton.addEventListener("click", () => {
    update(-1)
  })

  nextButton.addEventListener("click", () => {
    update(1)
  })

  // Menu mobile toggle
  if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener("click", () => {
      mobileMenuToggle.classList.toggle("active")
      mobileMenu.classList.toggle("active")
      document.body.classList.toggle("menu-open")
    })
  }

  // Fechar menu mobile ao clicar em um link
  if (mobileMenuLinks.length && mobileMenu && mobileMenuToggle) {
    mobileMenuLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenuToggle.classList.remove("active")
        mobileMenu.classList.remove("active")
        document.body.classList.remove("menu-open")
      })
    })
  }

  // Alternância de tema
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      if (htmlElement.classList.contains("dark-theme")) {
        htmlElement.classList.remove("dark-theme")
        htmlElement.classList.add("light-theme")
        localStorage.setItem("theme", "light")
      } else {
        htmlElement.classList.remove("light-theme")
        htmlElement.classList.add("dark-theme")
        localStorage.setItem("theme", "dark")
      }
    })
  }

  // Verificar tema salvo
  const savedTheme = localStorage.getItem("theme")
  if (savedTheme === "light") {
    htmlElement.classList.remove("dark-theme")
    htmlElement.classList.add("light-theme")
  }

  // Adicionar rolagem suave para os links de navegação
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()

      const targetId = this.getAttribute("href")
      const targetElement = document.querySelector(targetId)

      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop,
          behavior: "smooth",
        })
      }
    })
  })

  // Destacar item de menu ativo durante a rolagem
  function updateActiveMenu() {
    const sections = document.querySelectorAll("section")
    const navItems = document.querySelectorAll("header nav ul li a")
    const scrollPosition = window.scrollY + 150

    let current = ""

    sections.forEach((section) => {
      const sectionTop = section.offsetTop
      const sectionHeight = section.clientHeight

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute("id")
      }
    })

    navItems.forEach((item) => {
      item.classList.remove("active")
      if (item.getAttribute("href") === `#${current}`) {
        item.classList.add("active")
      }
    })
  }

  window.addEventListener("scroll", updateActiveMenu)

  // Chamar uma vez para definir o item de menu ativo inicialmente
  updateActiveMenu()

  // Adicionar funcionalidade ao botão "Entre em Contato" na seção de parcerias
  const parceriaBtn = document.querySelector(".seja-parceiro .btn")
  if (parceriaBtn) {
    parceriaBtn.addEventListener("click", () => {
      const contatoSection = document.querySelector("#contato")
      if (contatoSection) {
        window.scrollTo({
          top: contatoSection.offsetTop,
          behavior: "smooth",
        })
      }
    })
  }

  // Botão Voltar ao Topo
  if (backToTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.pageYOffset > 300) {
        backToTopBtn.classList.add("visible")
      } else {
        backToTopBtn.classList.remove("visible")
      }
    })

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    })
  }

  // Animação para o formulário de newsletter
  const newsletterForm = document.querySelector(".newsletter-form")
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault()
      const input = newsletterForm.querySelector(".newsletter-input")
      const value = input.value.trim()

      if (value) {
        // Aqui você adicionaria a lógica para enviar o email para seu sistema
        alert("Obrigado por se inscrever em nossa newsletter!")
        input.value = ""
      }
    })
  }
  const form = document.getElementById("contact-form");
  const formSuccess = document.getElementById("form-success");

  window.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const success = params.get("success");

    if (success === "true") {
      form.classList.add("hidden");
      formSuccess.classList.remove("hidden");

      // Esconde a mensagem após 10 segundos
      setTimeout(() => {
        formSuccess.classList.add("hidden");
        form.classList.remove("hidden");
      }, 10000);

      // Limpa a URL para evitar exibição futura
      const cleanUrl = window.location.origin + window.location.pathname + "#contact";
      history.replaceState(null, null, cleanUrl);
    }
  });
})

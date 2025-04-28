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

let active = 0
let timer
const total = items.length

function update(direction) {
  document.querySelector(".item.active").classList.remove("active")
  document.querySelector(".dot.active").classList.remove("active")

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
mobileMenuToggle.addEventListener("click", () => {
  mobileMenuToggle.classList.toggle("active")
  mobileMenu.classList.toggle("active")
  document.body.classList.toggle("menu-open")
})

// Fechar menu mobile ao clicar em um link
mobileMenuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenuToggle.classList.remove("active")
    mobileMenu.classList.remove("active")
    document.body.classList.remove("menu-open")
  })
})

// Alternância de tema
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

// Verificar tema salvo
document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme")
  if (savedTheme === "light") {
    htmlElement.classList.remove("dark-theme")
    htmlElement.classList.add("light-theme")
  }
})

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
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section")
  const navItems = document.querySelectorAll("header nav ul li a")

  let current = ""

  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    const sectionHeight = section.clientHeight

    if (pageYOffset >= sectionTop - 300) {
      current = section.getAttribute("id")
    }
  })

  navItems.forEach((item) => {
    item.classList.remove("active")
    if (item.getAttribute("href") === `#${current}`) {
      item.classList.add("active")
    }
  })
})

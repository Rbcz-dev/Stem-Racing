// Mobile Navigation Toggle
const navToggle = document.getElementById("navToggle")
const navMenu = document.getElementById("navMenu")

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active")
})

// Close menu when clicking on a link
document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active")
  })
})

// Fade-in Animation on Scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible")
    }
  })
}, observerOptions)

document.querySelectorAll(".fade-in").forEach((element) => {
  observer.observe(element)
})

// Carousel Functionality
const carouselTrack = document.getElementById("carouselTrack")
const prevBtn = document.getElementById("prevBtn")
const nextBtn = document.getElementById("nextBtn")
let currentSlide = 0
const totalSlides = document.querySelectorAll(".carousel-slide").length

function updateCarousel() {
  const slideWidth = document.querySelector(".carousel-slide").offsetWidth
  carouselTrack.style.transform = `translateX(-${currentSlide * slideWidth}px)`
}

nextBtn.addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % totalSlides
  updateCarousel()
})

prevBtn.addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides
  updateCarousel()
})

// Auto-advance carousel
setInterval(() => {
  currentSlide = (currentSlide + 1) % totalSlides
  updateCarousel()
}, 5000)

// Contact Form Handling
const contactForm = document.getElementById("contactForm")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Show success message
  alert("Mensagem enviada com sucesso! Entraremos em contato em breve. 🚀")

  // Reset form
  contactForm.reset()
})

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Navbar background on scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar")
  if (window.scrollY > 100) {
    navbar.style.background = "rgba(10, 10, 12, 0.98)"
  } else {
    navbar.style.background = "rgba(10, 10, 12, 0.95)"
  }
})

console.log("[v0] PBR Racing Team website loaded successfully! 🏎️")

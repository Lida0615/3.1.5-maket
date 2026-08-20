import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import '../scss/style.scss'

const page = document.body
const overlay = document.querySelector('[data-overlay]')
const menu = document.querySelector('[data-menu]')
const menuToggle = document.querySelector('[data-menu-toggle]')
const menuClose = document.querySelector('[data-menu-close]')
const modalPanels = Array.from(document.querySelectorAll('[data-modal]'))
let lastFocusedElement = null

const isDesktop = () => window.matchMedia('(min-width: 1366px)').matches

const setOverlay = (isVisible) => {
  overlay.classList.toggle('page__overlay--visible', isVisible)
  page.classList.toggle('page--locked', isVisible)
}

const closeMenu = () => {
  menu.classList.remove('side-menu--open')
  menuToggle.setAttribute('aria-expanded', 'false')
  menu.setAttribute('aria-hidden', isDesktop() ? 'false' : 'true')
}

const closeModals = () => {
  modalPanels.forEach((panel) => {
    panel.classList.remove('modal-panel--open')
    panel.setAttribute('aria-hidden', 'true')
  })
}

const closePanels = () => {
  closeMenu()
  closeModals()
  setOverlay(false)

  if (lastFocusedElement) {
    lastFocusedElement.focus()
    lastFocusedElement = null
  }
}

const openMenu = () => {
  if (isDesktop()) return

  lastFocusedElement = document.activeElement
  closeModals()
  menu.classList.add('side-menu--open')
  menu.setAttribute('aria-hidden', 'false')
  menuToggle.setAttribute('aria-expanded', 'true')
  setOverlay(true)
  menuClose.focus()
}

const openModal = (name, trigger) => {
  const panel = document.querySelector(`[data-modal="${name}"]`)

  if (!panel) return

  lastFocusedElement = trigger
  closeMenu()
  closeModals()
  panel.classList.add('modal-panel--open')
  panel.setAttribute('aria-hidden', 'false')
  setOverlay(true)

  const firstField = panel.querySelector('input, textarea, button')
  firstField?.focus()
}

menu.setAttribute('aria-hidden', isDesktop() ? 'false' : 'true')
menuToggle.addEventListener('click', () => {
  if (menu.classList.contains('side-menu--open')) closePanels()
  else openMenu()
})
menuClose.addEventListener('click', closePanels)
overlay.addEventListener('click', closePanels)

document.querySelectorAll('[data-open-modal]').forEach((button) => {
  button.addEventListener('click', () => openModal(button.dataset.openModal, button))
})

document.querySelectorAll('[data-modal-close]').forEach((button) => {
  button.addEventListener('click', closePanels)
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && page.classList.contains('page--locked')) closePanels()
})

document.querySelectorAll('[data-list-toggle]').forEach((button) => {
  button.addEventListener('click', () => {
    const catalog = button.closest('.catalog')
    const expanded = catalog.classList.toggle('catalog--expanded')
    button.setAttribute('aria-expanded', String(expanded))
    button.querySelector('[data-toggle-label]').textContent = expanded ? 'Скрыть' : 'Показать все'
  })
})

const aboutToggle = document.querySelector('[data-about-toggle]')
const about = aboutToggle.closest('.about')

aboutToggle.addEventListener('click', () => {
  const expanded = about.classList.toggle('about--expanded')
  aboutToggle.setAttribute('aria-expanded', String(expanded))
  aboutToggle.querySelector('[data-toggle-label]').textContent = expanded ? 'Скрыть' : 'Читать далее'
})

document.querySelectorAll('.modal-form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    closePanels()
  })
})

const mobileWidth = window.matchMedia('(max-width: 767px)')
let swipers = []

const changeSliders = () => {
  if (mobileWidth.matches && swipers.length === 0) {
    swipers = Array.from(document.querySelectorAll('[data-swiper]')).map((slider) => {
      return new Swiper(slider, {
        modules: [Pagination],
        slidesPerView: 'auto',
        spaceBetween: 16,
        watchOverflow: true,
        pagination: {
          el: slider.querySelector('.swiper-pagination'),
          clickable: true,
        },
      })
    })
  }

  if (!mobileWidth.matches && swipers.length > 0) {
    swipers.forEach((swiper) => swiper.destroy(true, true))
    swipers = []
  }
}

changeSliders()
mobileWidth.addEventListener('change', changeSliders)

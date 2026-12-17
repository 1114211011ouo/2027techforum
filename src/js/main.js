// Import our custom CSS
import '../scss/styles.scss'

// Import all of Bootstrap's JS
import * as bootstrap from 'bootstrap'

// 聯絡表單送出回饋
const contactForm = document.getElementById('contactForm')
const formFeedback = document.getElementById('formFeedback')

if (contactForm && formFeedback) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault()
    formFeedback.classList.remove('d-none')
    contactForm.reset()
    setTimeout(() => {
      formFeedback.classList.add('d-none')
    }, 5000)
  })
}
'use strict'

let cookies = function() {
  let cookieModal = document.querySelector('.cookies');
  let btnAccept = cookieModal.querySelector('.js-button-accept');
  let btnDecline = cookieModal.querySelector('.js-button-close');

  btnDecline.addEventListener('click', () => {
    cookieModal.classList.add('cookies__close');
  })

  btnAccept.addEventListener('click', () => {
    cookieModal.classList.add('cookies__close');
  })
}

export default cookies()

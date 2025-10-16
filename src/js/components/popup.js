//------------------------------------------------------------------------popup
//const popupLinks = document.querySelectorAll('.popup-link');
//const body = document.body;
//const lockPadding = document.querySelectorAll(".lock-padding");
//
//let unlock = true;
//const timeout = 800;
//
//// Открытие попапа
//function popupOpen(currentPopup) {
//  if (currentPopup && unlock) {
//    const popupActive = document.querySelector('.popup.open');
//    if (popupActive) {
//      popupClose(popupActive, false);
//    } else {
//      bodyLock();
//    }
//    currentPopup.classList.add('open');
//    currentPopup.addEventListener("click", e => {
//      if (!e.target.closest('.popup__content')) {
//        popupClose(currentPopup);
//      }
//    });
//  }
//}
//
//// Закрытие попапа
//function popupClose(popupActive, doUnlock = true) {
//  if (popupActive && unlock) {
//    popupActive.classList.remove('open');
//    if (doUnlock) bodyUnlock();
//  }
//}
//
//// Лочим скролл
//function bodyLock() {
//  const lockPaddingValue = window.innerWidth - document.querySelector('.wrapper').offsetWidth + 'px';
//
//  lockPadding.forEach(el => el.style.paddingRight = lockPaddingValue);
//  body.style.paddingRight = lockPaddingValue;
//  body.classList.add('lock');
//
//  unlock = false;
//  setTimeout(() => unlock = true, timeout);
//}
//
//// Разлочим скролл
//function bodyUnlock() {
//  setTimeout(() => {
//    lockPadding.forEach(el => el.style.paddingRight = '0px');
//    body.style.paddingRight = '0px';
//    body.classList.remove('lock');
//  }, timeout);
//
//  unlock = false;
//  setTimeout(() => unlock = true, timeout);
//}
//
//// Навешиваем события
//popupLinks.forEach(link => {
//  link.addEventListener("click", e => {
//    e.preventDefault();
//    const popupName = link.getAttribute('href').replace('#', '');
//    const currentPopup = document.getElementById(popupName);
//    popupOpen(currentPopup);
//  });
//});
//
//document.querySelectorAll('.close-popup').forEach(btn => {
//  btn.addEventListener("click", e => {
//    e.preventDefault();
//    popupClose(btn.closest('.popup'));
//  });
//});
//
//document.addEventListener("keydown", e => {
//  if (e.key === "Escape") {
//    const popupActive = document.querySelector('.popup.open');
//    if (popupActive) popupClose(popupActive);
//  }
//});
//
//------------------------------------------------------------------------popup
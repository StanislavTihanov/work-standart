//------------------------------------------------------------------------Fancybox
//document.addEventListener("DOMContentLoaded", function () {
//  if (typeof Fancybox !== "undefined" && typeof Fancybox.bind === "function") {
//      Fancybox.bind("[data-fancybox]", {
//          // Кастомные опции
//      });
//  }
//});
//------------------------------------------------------------------------Fancybox

//------------------------------------------------------------------------Прокрутка при клике
//let buttons = document.querySelectorAll('.menu__link');
//
//buttons.forEach((elem)=>{
//  elem.addEventListener('click',()=>{
//    menuBody.classList.remove('_active');
//    burgerMenu.classList.remove('_active');
//  })
//})
//
//const menuLinks = document.querySelectorAll('.menu__link[data-goto]');
//
//if (menuLinks.length > 0) {
//  menuLinks.forEach(menuLink => {
//    menuLink.addEventListener("click", onMenuLinkClick);
//  });
//  function onMenuLinkClick(e) {
//    const menuLink = e.target;
//    if(menuLink.dataset.goto && document.querySelector(menuLink.dataset.goto)) {
//        const gotoBlock = document.querySelector(menuLink.dataset.goto);
//        const gotoBlockValue = gotoBlock.getBoundingClientRect().top + scrollY - document.querySelector('header').offsetHeight;
//      
//        window.scrollTo({
//        top:gotoBlockValue,
//        behavior: "smooth"
//      });
//      e.preventDefault();
//    }
//  }
//}
//------------------------------------------------------------------------Прокрутка при клике

//------------------------------------------------------------------------появление бекграунда у шапки при прокрутки вниз
//window.addEventListener('scroll', () => {
//  if(pageYOffset > 50) {
//    document.querySelector('.header').classList.add('header__bg');
//  } else {
//    document.querySelector('.header').classList.remove('header__bg');
//  }
//});
//------------------------------------------------------------------------появление бекграунда у шапки при прокрутки вниз

//------------------------------------------------------------------------Убераем весячие предлоги
document.addEventListener("DOMContentLoaded", () => {
  // Список коротких предлогов, после которых нужно ставить неразрывный пробел
  const prepositions = [
    "в", "с", "на", "по", "о", "к", "у", "и", "за", "из", "от", "для", "над"
  ];

  // Регулярное выражение:
  // \b — граница слова (чтобы не менять "навсегда" и т.п.)
  // \s+ — один или несколько пробелов
  // (?=\S) — за пробелом обязательно должен идти символ (а не конец строки)
  const PREPOSITION_REGEX = new RegExp(
    `\\b(${prepositions.join("|")})\\s+(?=\\S)`,
    "giu"
  );

  // Рекурсивная функция для обхода DOM-дерева
  function replacePrepositions(node) {
    // Пропускаем элементы, где нельзя менять текст
    if (
      node.nodeType === Node.ELEMENT_NODE &&
      /^(script|style|textarea|code)$/i.test(node.tagName)
    ) {
      return;
    }

    // Если это текстовый узел — выполняем замену
    if (node.nodeType === Node.TEXT_NODE) {
      const newText = node.textContent.replace(PREPOSITION_REGEX, "$1\u00A0");
      // Меняем текст только если он действительно изменился
      if (newText !== node.textContent) {
        node.textContent = newText;
      }
    } else {
      // Обходим все дочерние узлы
      for (const child of node.childNodes) {
        replacePrepositions(child);
      }
    }
  }

  // Запускаем обработку для всего документа
  replacePrepositions(document.body);
});

//------------------------------------------------------------------------Убераем весячие предлоги
"use strict";





document.addEventListener("DOMContentLoaded", () => {
  const prepositions = [
    "в", "с", "на", "по", "о", "к", "у", "и", "за", "из", "от", "для", "над"
  ];

  const PREPOSITION_REGEX = new RegExp(
    `\\b(${prepositions.join("|")})\\s+(?=\\S)`,
    "giu"
  );

  function replacePrepositions(node) {
    if (
      node.nodeType === Node.ELEMENT_NODE &&
      /^(script|style|textarea|code)$/i.test(node.tagName)
    ) {
      return;
    }

    if (node.nodeType === Node.TEXT_NODE) {
      const newText = node.textContent.replace(PREPOSITION_REGEX, "$1\u00A0");
      if (newText !== node.textContent) {
        node.textContent = newText;
      }
    } else {
      for (const child of node.childNodes) {
        replacePrepositions(child);
      }
    }
  }

  replacePrepositions(document.body);
});




const burgerMenu = document.querySelector('.burger');
const menuBody= document.querySelector('.menu');

if(burgerMenu) {
    burgerMenu.addEventListener("click", function (e) {
      burgerMenu.classList.toggle('_active');
      menuBody.classList.toggle('_active');
    });
}
document.addEventListener ('click', (e) => {
  if (!burgerMenu.contains(e.target)) {
    menuBody.classList.remove('_active');
    burgerMenu.classList.remove('_active');
  }
})



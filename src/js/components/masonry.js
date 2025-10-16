//------------------------------------------------------------------------вычесление высоты сетки масонри
//document.addEventListener('DOMContentLoaded', () => {
//  const masonry = document.querySelector('.masonry');
//  if (!masonry) return;
//
//  // === Настройки ===
//  const breakpoints = {
//    mobile: 768,
//    tablet: 1200
//  };
//
//  // === Основная функция ===
//  function updateMasonryHeight() {
//    const blocks = masonry.querySelectorAll('.masonry__block');
//    if (blocks.length === 0) {
//      masonry.style.height = 'auto';
//      return;
//    }
//
//    const width = window.innerWidth;
//    const columns =
//      width <= breakpoints.mobile ? 1 :
//      width <= breakpoints.tablet ? 2 : 3;
//
//    const maxHeight = Math.max(...Array.from(blocks, block => block.offsetHeight));
//
//    if (columns === 1) {
//      masonry.style.height = 'auto';
//      return;
//    }
//
//    const rows = Math.ceil(blocks.length / columns);
//    masonry.style.height = `${rows * maxHeight}px`;
//  }
//
//  // === Debounce для ресайза ===
//  let resizeTimer;
//  window.addEventListener('resize', () => {
//    clearTimeout(resizeTimer);
//    resizeTimer = setTimeout(updateMasonryHeight, 150);
//  });
//
//  // === Наблюдение за изменением контента ===
//  const observer = new MutationObserver(mutations => {
//    let changed = false;
//    for (const mutation of mutations) {
//      if (mutation.addedNodes.length || mutation.removedNodes.length) {
//        changed = true;
//        break;
//      }
//    }
//    if (changed) updateMasonryHeight();
//  });
//
//  observer.observe(masonry, { childList: true, subtree: false });
//
//  // === Наблюдение за изменением размеров блоков ===
//  const resizeObserver = new ResizeObserver(() => updateMasonryHeight());
//  const observeBlocks = () => {
//    masonry.querySelectorAll('.masonry__block').forEach(block => resizeObserver.observe(block));
//  };
//
//  // Следим за вновь добавленными блоками
//  observer.observe(masonry, { childList: true });
//  observeBlocks();
//
//  // === Инициализация ===
//  updateMasonryHeight();
//});
//
//------------------------------------------------------------------------вычесление высоты сетки масонри
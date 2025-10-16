//------------------------------------------------------------------------Аккардион
//document.querySelectorAll('.accordion__title').forEach(title => {
//  title.addEventListener('click', () => {
//    const contentId = title.getAttribute('data-a');
//    const content = document.querySelector(`[data-a-content="${contentId}"]`);
//    const isOpen = content.classList.contains('active');
//    
//    // Закрываем все аккордеоны
//    document.querySelectorAll('.accordion__content').forEach(item => {
//      item.classList.remove('active');
//      item.previousElementSibling.querySelector('span').textContent = '';
//    });
//    
//    // Открываем текущий, если он был закрыт
//    if (!isOpen) {
//      content.classList.add('active');
//      title.querySelector('span').textContent = '-';
//    }
//  });
//});
//------------------------------------------------------------------------Аккардион
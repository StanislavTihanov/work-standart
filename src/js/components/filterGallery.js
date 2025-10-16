//-----------------------------------------------------------------------сортировка по атрибутам

//class FilterGallery {
//  
//  constructor() {
//    // Находим элементы меню и контейнер с постами
//    this.filterMenuList = document.querySelectorAll('.filtermenu__list li');
//    this.container = document.querySelector('.filtermenu__container');
//    this.posts = Array.from(this.container.querySelectorAll('.post'));  // Собираем все посты один раз в массив
//    
//    // Устанавливаем активным первый элемент по умолчанию
//    this.updateMenu('01');
//    this.updateGallery('01');
//    this.filterMenuList.forEach(item => item.addEventListener('click', (event) => this.onClickFilterMenu(event)));
//  }
//
//  onClickFilterMenu(event) {
//    const target = event.target.closest('li');  // Используем closest чтобы найти li
//    const targetFilter = target.getAttribute('data-filter');
//
//    this.updateMenu(targetFilter);
//    this.updateGallery(targetFilter);
//  }
//
//  updateMenu(targetFilter) {
//    this.filterMenuList.forEach(item => item.classList.remove('show'));
//    const activeItem = Array.from(this.filterMenuList).find(item => item.getAttribute('data-filter') === targetFilter);
//    if (activeItem) activeItem.classList.add('show');
//  }
//
//  updateGallery(targetFilter) {
//    // Показываем только посты с соответствующим фильтром
//    this.posts.forEach(post => {
//      if (post.classList.contains(targetFilter)) {
//        post.style.display = '';
//      } else {
//        post.style.display = 'none';
//      }
//    });
//  }
//}
//
//const filterGallery = new FilterGallery();


//-----------------------------------------------------------------------сортировка по атрибутам
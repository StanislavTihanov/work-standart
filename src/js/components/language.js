//------------------------------------------------------------------------Переключение языков
// Конфигурация поддерживаемых языков
//const languages = {
//  en: {
//    name: "EN",
//    file: "en.json"  // Файл с переводами для английского
//  },
//  ru: {
//    name: "RU",
//    file: "ru.json"  // Файл с переводами для русского
//  }
//};
//
//// Получаем необходимые элементы DOM
//const languageBtn = document.getElementById('language-btn');        // Кнопка переключения языка
//const currentLanguage = document.getElementById('current-language'); // Текущий язык
//const languageDropdown = document.getElementById('language-dropdown'); // Выпадающий список
//const arrow = document.querySelector('.language__arrow');           // Стрелка для индикации
//
//// Текущий язык и загруженные переводы
//let currentLang = 'ru';  // По умолчанию русский
//let translations = {};   // Здесь будут храниться все переводы
//
//// 1. Инициализация приложения
//async function init() {
//  // Определяем предпочтительный язык пользователя
//  currentLang = getPreferredLanguage();
//  
//  // Загружаем переводы для выбранного языка
//  await loadTranslations(currentLang);
//  
//  // Обновляем интерфейс согласно переводам
//  updateUI();
//  
//  // Создаем выпадающий список с доступными языками
//  createLanguageDropdown();
//  
//  // Настраиваем обработчики событий
//  setupEventListeners();
//}
//
//// 2. Определение предпочтительного языка
//function getPreferredLanguage() {
//  // Проверяем сохраненный в localStorage выбор
//  const savedLang = localStorage.getItem('lang');
//  if (savedLang && languages[savedLang]) return savedLang;
//  
//  // Если сохраненного выбора нет - используем русский по умолчанию
//  return 'ru';
//}
//
//// 3. Загрузка переводов из JSON-файла
//async function loadTranslations(lang) {
//  try {
//    const response = await fetch(`translations/${languages[lang].file}`);
//    if (!response.ok) throw new Error('Файл переводов не найден');
//    translations = await response.json();
//  } catch (error) {
//    console.error('Ошибка загрузки переводов:', error);
//    // Запасные варианты переводов на случай ошибки
//    translations = {
//      welcome: lang === 'en' ? "Welcome" : "Добро пожаловать",
//      description: lang === 'en' ? "This is a demo text." : "Это демонстрационный текст."
//    };
//  }
//}
//
//// 4. Обновление интерфейса согласно текущему языку
//function updateUI() {
//  // Устанавливаем атрибут lang для всего документа
//  document.documentElement.lang = currentLang;
//  
//  // Обновляем текст на кнопке переключения языка
//  currentLanguage.textContent = languages[currentLang].name;
//  
//  // Обходим все элементы с атрибутом data-i18n
//  document.querySelectorAll('[data-i18n]').forEach(el => {
//    const key = el.getAttribute('data-i18n');
//    
//    // Для обычных элементов с текстом
//    if (translations[key]) {
//      el.innerHTML = translations[key];  // Используем innerHTML для сохранения HTML-разметки
//    }
//    
//    // Для ссылок (обновляем атрибут href)
//    const hrefKey = `${key}-href`;
//    if (translations[hrefKey] && el.tagName === 'A') {
//      el.href = translations[hrefKey];
//    }
//  });
//}
//
//// 5. Создание выпадающего списка языков
//function createLanguageDropdown() {
//  languageDropdown.innerHTML = '';  // Очищаем список
//  
//  // Добавляем все языки кроме текущего
//  Object.entries(languages).forEach(([code, lang]) => {
//    if (code === currentLang) return;
//    
//    const option = document.createElement('div');
//    option.className = 'language-option';
//    option.textContent = lang.name;
//    
//    // Обработчик клика по варианту языка
//    option.addEventListener('click', () => switchLanguage(code));
//    languageDropdown.appendChild(option);
//  });
//}
//
//// 6. Переключение языка
//async function switchLanguage(newLang) {
//  currentLang = newLang;
//  // Сохраняем выбор в localStorage
//  localStorage.setItem('lang', currentLang);
//  // Загружаем новые переводы
//  await loadTranslations(currentLang);
//  // Обновляем интерфейс
//  updateUI();
//  // Перестраиваем выпадающий список
//  createLanguageDropdown();
//  // Закрываем выпадающее меню
//  closeDropdown();
//}
//
//// 7. Управление выпадающим меню
//function toggleDropdown() {
//  // Переключаем видимость меню
//  languageDropdown.classList.toggle('_show');
//  // Анимируем стрелку
//  arrow.classList.toggle('up');
//}
//
//function closeDropdown() {
//  // Скрываем меню
//  languageDropdown.classList.remove('_show');
//  // Возвращаем стрелку в исходное положение
//  arrow.classList.remove('up');
//}
//
//// 8. Настройка обработчиков событий
//function setupEventListeners() {
//  // Клик по кнопке переключения языка
//  languageBtn.addEventListener('click', toggleDropdown);
//  
//  // Клик в любом месте документа
//  document.addEventListener('click', (e) => {
//    // Если клик был не по кнопке - закрываем меню
//    if (!languageBtn.contains(e.target)) {
//      closeDropdown();
//    }
//  });
//}
//
//// Запускаем приложение
//init();
//------------------------------------------------------------------------Переключение языков
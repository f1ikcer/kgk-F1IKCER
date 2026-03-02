// Объект с текстами для перевода
const langData = {
    ru: {
        navHome: "Главная",
        navSchedule: "Расписание",
        navContacts: "Контакты",
        welcomeTitle: "Добро пожаловать в КГК",
        welcomeText: "Качественное образование — залог успешного будущего.",
        scheduleTitle: "Расписание занятий",
        contactsTitle: "Контакты",
        addressLabel: "Адрес:",
        addressText: "г. Кобрин, ул. Дзержинского, 54",
        phoneLabel: "Телефон:"
    },
    by: {
        navHome: "Галоўная",
        navSchedule: "Расклад",
        navContacts: "Кантакты",
        welcomeTitle: "Сардэчна запрашаем у КДК",
        welcomeText: "Якасная адукацыя — залог паспяховай будучыні.",
        scheduleTitle: "Расклад заняткаў",
        contactsTitle: "Кантакты",
        addressLabel: "Адрас:",
        addressText: "г. Кобрын, вул. Дзяржынскага, 54",
        phoneLabel: "Тэлефон:"
    }
};

const btnRu = document.getElementById('btn-ru');
const btnBy = document.getElementById('btn-by');

function changeLanguage(lang) {
    // 1. Меняем активную кнопку
    if (lang === 'ru') {
        btnRu.classList.add('active');
        btnBy.classList.remove('active');
    } else {
        btnBy.classList.add('active');
        btnRu.classList.remove('active');
    }

    // 2. Ищем все элементы с атрибутом data-lang и меняем им текст
    document.querySelectorAll('[data-lang]').forEach(element => {
        const key = element.getAttribute('data-lang');
        element.textContent = langData[lang][key];
    });
}

// Слушатели нажатий
btnRu.onclick = () => changeLanguage('ru');
btnBy.onclick = () => changeLanguage('by');

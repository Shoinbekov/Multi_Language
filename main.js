const translation = {
    en: {
        selct : "Select a Language",
        title : "Welcome To Simple Web Code",
        pargr : "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus consectetur, aspernatur culpa veniam sed autem animi rerum magni nemo dolorem dolor. Doloremque vel perspiciatis maiores alias. Culpa eos accusamus molestias.",

    },
    ru: {
        selct : "Выберите язык",
        title : "Добро пожаловать в Simple Web Code",
        pargr : "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus consectetur, aspernatur culpa veniam sed autem animi rerum magni nemo dolorem dolor. Псевдоним Doloremque vel perspiciatis maiores. Culpa eos Accusamus Malestias.",

    }
}

const languageSelectop = document.querySelector("select");
let h1 = document.getElementById("h1");
let title = document.getElementById("title");
let par = document.getElementById("par");

languageSelectop.addEventListener("change", (event) => {
    setLanguage(event.target.value)
})

const setLanguage = (language) => {
    if(language == "ru"){
        h1.innerText = translation.ru.selct;
        title.innerText = translation.ru.title;
        par.innerText = translation.ru.pargr

    }else if(language == "en"){
        h1.innerText = translation.en.selct;
        title.innerText = translation.en.title;
        par.innerText = translation.en.pargr
    }
}
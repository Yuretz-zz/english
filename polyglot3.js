let bookNumber = 0;
let lang = 'ru';
const book = [
    // --- Блок 1: Глаголы действия (Урок 1 и 2) ---
    { ru: "Я люблю тебя.", en: "I love you." },
    { ru: "Она любит его?", en: "Does she love him?" },
    { ru: "Они не любили это.", en: "They did not (didn't) love it." },
    { ru: "Он будет работать завтра?", en: "Will he work tomorrow?" },
    { ru: "Мы работаем здесь.", en: "We work here." },
    { ru: "Ты не работаешь там.", en: "You do not (don't) work there." },
    { ru: "Я видел их вчера.", en: "I saw them yesterday." },
    { ru: "Ты видел её?", en: "Did you see her?" },
    { ru: "Он не увидит нас.", en: "He will not (won't) see us." },
    { ru: "Она пришла сюда.", en: "She came here." },
    { ru: "Когда они придут?", en: "When will they come?" },
    { ru: "Почему ты не пришел?", en: "Why did you not (didn't) come?" },
    { ru: "Мы ходили туда.", en: "We went there." },
    { ru: "Куда он ходит?", en: "Where does he go?" },
    { ru: "Я не пойду с ними.", en: "I will not (won't) go with them." },
    { ru: "Ну, я не знал этого.", en: "Well, I did not (didn't) know it." },
    { ru: "Она знает нашего друга?", en: "Does she know our friend?" },
    { ru: "Ты будешь знать это.", en: "You will know it." },
    { ru: "Он спросил меня.", en: "He asked me." },
    { ru: "Что они спрашивают?", en: "What do they ask?" },
    { ru: "Я не буду спрашивать её.", en: "I will not (won't) ask her." },
    { ru: "Она позвонит тебе.", en: "She will call you." },
    { ru: "Ты звонил им?", en: "Did you call them?" },
    { ru: "Он не звонит нам.", en: "He does not (doesn't) call us." },
    { ru: "Мы попробовали это.", en: "We tried it." },
    { ru: "Ты попробуешь сделать это?", en: "Will you try to do it?" },
    { ru: "Она не пытается помочь нам.", en: "She does not (doesn't) try to help us." },
    { ru: "Мне нужна твоя помощь.", en: "I need your help." },
    { ru: "Что им нужно?", en: "What do they need?" },
    { ru: "Ему не нужно было идти туда.", en: "He did not (didn't) need to go there." },
    { ru: "Я хочу говорить по-английски.", en: "I want to speak English." },
    { ru: "Что она хочет?", en: "What does she want?" },
    { ru: "Они не хотели брать это.", en: "They did not (didn't) want to take it." },
    { ru: "Посмотри на меня!", en: "Look at me!" },
    { ru: "Он посмотрел на неё.", en: "He looked at her." },
    { ru: "Почему ты не смотришь на нас?", en: "Why do you not (don't) look at us?" },
    { ru: "Мы используем это.", en: "We use it." },
    { ru: "Как вы используете их?", en: "How do you use them?" },
    { ru: "Она не использовала мою ручку.", en: "She did not (didn't) use my pen." },
    { ru: "Я помогу тебе.", en: "I will help you." },
    { ru: "Кто помог им?", en: "Who helped them?" },
    { ru: "Он не помогает своей сестре.", en: "He does not (doesn't) help his sister." },
    { ru: "Где вы живете?", en: "Where do you live?" },
    { ru: "Они жили в Москве.", en: "They lived in Moscow." },
    { ru: "Она не будет жить там.", en: "She will not (won't) live there." },
    { ru: "Я имею в виду, я думаю об этом.", en: "I mean, I think about it." },
    { ru: "Что он думает?", en: "What does he think?" },
    { ru: "Мы не думали об этом.", en: "We did not (didn't) think about it." },
    { ru: "Когда мы начнем?", en: "When will we start?" },
    { ru: "Она начала работать здесь.", en: "She started to work here." },
    { ru: "Он закончил свою работу.", en: "He finished his work." },
    { ru: "Ты закончил?", en: "Did you finish?" },
    { ru: "Почему он не отвечает мне?", en: "Why does he not (doesn't) answer me?" },
    { ru: "Я надеюсь увидеть тебя.", en: "I hope to see you." },
    { ru: "Они путешествовали в прошлом году.", en: "They traveled last year." },
    { ru: "Она любит танцевать.", en: "She loves to dance." },
    { ru: "Он сделал это для нас.", en: "He made it for us." },
    { ru: "Что она дала тебе?", en: "What did she give you?" },
    { ru: "Я говорил с ним вчера.", en: "I spoke with him yesterday." },
    { ru: "Кто взял мою книгу?", en: "Who took my book?" },
  
    // --- Блок 2: Глагол to be и длительное время -ing (Урок 3) ---
    { ru: "Я здесь.", en: "I am here." },
    { ru: "Он там?", en: "Is he there?" },
    { ru: "Они не дома.", en: "They are not (aren't) at home." },
    { ru: "Где ты был вчера?", en: "Where were you yesterday?" },
    { ru: "Она была счастлива.", en: "She was happy." },
    { ru: "Мы не были там.", en: "We were not (weren't) there." },
    { ru: "Я буду здесь завтра.", en: "I will be here tomorrow." },
    { ru: "Где они будут?", en: "Where will they be?" },
    { ru: "Это не будет легко.", en: "It will not (won't) be easy." },
    { ru: "Ты знаешь, я работаю сейчас.", en: "You know, I am working now." },
    { ru: "Что она делает сейчас?", en: "What is she doing now?" },
    { ru: "Они не смотрят на нас.", en: "They are not (aren't) looking at us." },
    { ru: "Он говорил по-английски.", en: "He was speaking English." },
    { ru: "Куда ты шел?", en: "Where were you going?" },
    { ru: "Мы не танцевали.", en: "We were not (weren't) dancing." },
    { ru: "Это их дом.", en: "It is their house." },
    { ru: "Кто он?", en: "Who is he?" },
    { ru: "Почему она была там?", en: "Why was she there?" },
    { ru: "Вы готовы?", en: "Are you ready?" },
    { ru: "Ну, это вроде того.", en: "Well, it is sort of that." },
  
    // --- Блок 3: Смешанные конструкции, предлоги и связки (Уроки 2 и 3) ---
    { ru: "Я хочу пойти в парк с ними.", en: "I want to go to the park with them." },
    { ru: "Откуда ты?", en: "Where are you from?" },
    { ru: "Он дал мне свой номер.", en: "He gave me his number." },
    { ru: "Ну, я пытаюсь понять тебя.", en: "Well, I am trying to understand you." },
    { ru: "Типа, она не знала их имени.", en: "Like, she did not (didn't) know their name." },
    { ru: "Почему ты хочешь жить здесь?", en: "Why do you want to live here?" },
    { ru: "Я имею в виду, он был моим другом.", en: "I mean, he was my friend." },
    { ru: "Ты знаешь, мы будем путешествовать.", en: "You know, we will travel." },
    { ru: "Она пришла из школы.", en: "She came from school." },
    { ru: "Как они сделали это?", en: "How did they make it?" }
  ];
  
  

function generate() {
    bookNumber = Math.floor(Math.random() * book.length);
    div.innerHTML = book[bookNumber].ru;
    lang = 'ru';
}

function trans() {
    if (lang == 'ru') {
        div.innerHTML = book[bookNumber].en;
        lang = 'en';
    } else {
        div.innerHTML = book[bookNumber].ru;
        lang = 'ru';
    }  
}

function view() {
  over.classList.toggle('view');
}

let div = document.createElement('div');
div.className = 'frase';
document.body.prepend(div);
generate();
let over = document.querySelector('.over');
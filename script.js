// Vocabulary Data
const vocabulary = {
    english: [
        {word:"Hello", meaning:"Hello"},
        {word:"Thank you", meaning:"Thank you"},
        {word:"Yes", meaning:"Yes"},
        {word:"No", meaning:"No"},
        {word:"Please", meaning:"Please"},
        {word:"Water", meaning:"Water"},
        {word:"Food", meaning:"Food"},
        {word:"House", meaning:"House"},
        {word:"Car", meaning:"Car"},
        {word:"Mother", meaning:"Mother"}
    ],
    urdu: [
        {word:"سلام", meaning:"Hello"},
        {word:"شکریہ", meaning:"Thank you"},
        {word:"جی ہاں", meaning:"Yes"},
        {word:"نہیں", meaning:"No"},
        {word:"براہِ مہربانی", meaning:"Please"},
        {word:"پانی", meaning:"Water"},
        {word:"خوراک", meaning:"Food"},
        {word:"گھر", meaning:"House"},
        {word:"کار", meaning:"Car"},
        {word:"ماں", meaning:"Mother"}
    ],
    spanish: [
        {word:"Hola", meaning:"Hello"},
        {word:"Gracias", meaning:"Thank you"},
        {word:"Sí", meaning:"Yes"},
        {word:"No", meaning:"No"},
        {word:"Por favor", meaning:"Please"},
        {word:"Agua", meaning:"Water"},
        {word:"Comida", meaning:"Food"},
        {word:"Casa", meaning:"House"},
        {word:"Coche", meaning:"Car"},
        {word:"Madre", meaning:"Mother"}
    ],
    turkish: [
        {word:"Merhaba", meaning:"Hello"},
        {word:"Teşekkür ederim", meaning:"Thank you"},
        {word:"Evet", meaning:"Yes"},
        {word:"Hayır", meaning:"No"},
        {word:"Lütfen", meaning:"Please"},
        {word:"Su", meaning:"Water"},
        {word:"Yemek", meaning:"Food"},
        {word:"Ev", meaning:"House"},
        {word:"Araba", meaning:"Car"},
        {word:"Anne", meaning:"Mother"}
    ],
    german: [
        {word:"Hallo", meaning:"Hello"},
        {word:"Danke", meaning:"Thank you"},
        {word:"Ja", meaning:"Yes"},
        {word:"Nein", meaning:"No"},
        {word:"Bitte", meaning:"Please"},
        {word:"Wasser", meaning:"Water"},
        {word:"Essen", meaning:"Food"},
        {word:"Haus", meaning:"House"},
        {word:"Auto", meaning:"Car"},
        {word:"Mutter", meaning:"Mother"}
    ],
    chinese: [
        {word:"你好", meaning:"Hello"},
        {word:"谢谢", meaning:"Thank you"},
        {word:"是", meaning:"Yes"},
        {word:"不是", meaning:"No"},
        {word:"请", meaning:"Please"},
        {word:"水", meaning:"Water"},
        {word:"食物", meaning:"Food"},
        {word:"房子", meaning:"House"},
        {word:"汽车", meaning:"Car"},
        {word:"妈妈", meaning:"Mother"}
    ]
};

// Current state
let currentLanguage = "english";
let currentIndex = 0;

// Quiz state
let correctCount = 0;
let totalAnswered = 0;

// Flashcard
function selectLanguage(lang) {
    currentLanguage = lang;
    currentIndex = 0;
    showFlashcard();
}

function showFlashcard() {
    const card = document.getElementById("flashcard");
    const vocab = vocabulary[currentLanguage][currentIndex];
    card.innerText = vocab.word;
    card.dataset.flipped = "false";
}

function flipCard() {
    const card = document.getElementById("flashcard");
    const vocab = vocabulary[currentLanguage][currentIndex];
    if(card.dataset.flipped === "false") {
        card.innerText = vocab.meaning;
        card.dataset.flipped = "true";
    } else {
        card.innerText = vocab.word;
        card.dataset.flipped = "false";
    }
}

function nextCard() {
    currentIndex++;
    if(currentIndex >= vocabulary[currentLanguage].length) currentIndex = 0;
    showFlashcard();
}

function prevCard() {
    currentIndex--;
    if(currentIndex < 0) currentIndex = vocabulary[currentLanguage].length - 1;
    showFlashcard();
}

// Quiz
function startQuiz() {
    const container = document.getElementById("quiz-container");
    container.innerHTML = "";

    const vocabList = vocabulary[currentLanguage];
    const randomIndex = Math.floor(Math.random() * vocabList.length);
    const correct = vocabList[randomIndex];

    // Generate options
    let options = [correct.meaning];
    while(options.length < 4){
        const rand = vocabList[Math.floor(Math.random() * vocabList.length)].meaning;
        if(!options.includes(rand)) options.push(rand);
    }

    options.sort(() => Math.random() - 0.5);

    container.innerHTML = `<p>What is the meaning of "<b>${correct.word}</b>"?</p>`;

    options.forEach(opt => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.onclick = () => {
            totalAnswered++;
            if(opt === correct.meaning) correctCount++;
            updateScore();
            updateProgress();
            startQuiz(); // Next question
        };
        container.appendChild(btn);
    });
}

// Update score
function updateScore() {
    document.getElementById("correct-score").innerText = correctCount;
    document.getElementById("total-score").innerText = totalAnswered;
}

// Progress bar
function updateProgress() {
    let progress = document.getElementById("progress-bar");
    if(!progress) {
        const barContainer = document.createElement("div");
        barContainer.classList.add("progress-container");
        progress = document.createElement("div");
        progress.id = "progress-bar";
        progress.classList.add("progress-bar");
        barContainer.appendChild(progress);
        document.getElementById("quiz").appendChild(barContainer);
    }
    let percent = (correctCount / (totalAnswered || 1)) * 100;
    document.getElementById("progress-bar").style.width = percent + "%";
}

// Initialize
showFlashcard();
updateScore();
updateProgress();



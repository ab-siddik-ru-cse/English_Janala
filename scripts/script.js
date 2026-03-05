const loadLevels = () => {
    const url = 'https://openapi.programming-hero.com/api/levels/all';
    fetch(url)
        .then(res => res.json())
        .then(result => displayLevels(result.data));
}

function pronounceWord(word) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-EN"; // English
    window.speechSynthesis.speak(utterance);
}


const displayLevels = (data) => {
    const learnLevelsContainer = document.getElementById('learnLevels');
    learnLevelsContainer.innerHTML = '';
    data.forEach(elem => {
        const buttonDiv = document.createElement('div');
        buttonDiv.innerHTML = `
        <button id='lesson-${elem.level_no}' onclick='loadLevel(${elem.level_no})' class="lesson-btn  text-[#422AD5] font-bold border-2 border-[#422AD5] py-3 px-5 rounded-sm cursor-pointer">
            <i class="fa-solid fa-book-open"></i> Lesson - ${elem.level_no}</button>
    `;
        learnLevelsContainer.appendChild(buttonDiv);
    })
}


const loadLevel = (id) => {
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
        .then(res => res.json())
        .then(result => displayLevel(result.data));


    removeActiveOnly();
    const addClassName = document.getElementById(`lesson-${id}`);
    addClassName.classList.add('active');
}
const removeActiveOnly = () => {
    const getActive = document.querySelectorAll('.lesson-btn');
    getActive.forEach(btn => {
        btn.classList.remove('active');
    })
}
const displayLevel = (words) => {
    const levelWordsContainer = document.getElementById('levelWords');
    levelWordsContainer.innerHTML = '';
    if (words.length === 0) {
        levelWordsContainer.innerHTML = `
            <div class="col-span-3 p-18 text-center rounded-xl space-y-6 ">
                <img class="mx-auto" src="assets/alert-error.png" alt="">
                <p class="font-semibold font-bangla text-gray-500">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <h1 class="font-bold font-bangla text-3xl text-gray-700">নেক্সট Lesson এ যান।</h1>
            </div>
        `;
        return;
    }

    words.forEach(word => {
        const wordCard = document.createElement('div');
        wordCard.innerHTML = `
            <div class="bg-[#FFFFFF] p-10 text-center m-6 rounded-xl space-y-5">
                <h2 class='font-bold text-4xl'> ${word.word ? word.word : "Word Pawajayni"}</h2>
                <p class='font-semibold text-sm'>Meaning /Pronounciation</p>
                <p class='font-semibold text-2xl text-[#49494d] text-opacity-80 font-bangla'>${word.meaning ? word.meaning : "Not Found"}/${word.pronunciation ? word.pronunciation : "Not Found"}</p>
                <div class="flex justify-between items-center">
                    <button onclick='openModalInfo(${word.id})' class='font-bold text-3xl bg-[#1A91FF10] hover:bg-[#1A91FF50] transition-colors p-4 rounded-md cursor-pointer'><i class="fa-solid fa-circle-info"></i></button>
                    <button onclick="pronounceWord('${word.word}')" class='font-bold text-3xl bg-[#1A91FF10] hover:bg-[#1A91FF50] transition-colors p-4 rounded-md cursor-pointer'><i class="fa-solid fa-volume-high"></i></button>
                </div>
            </div>
        `;
        levelWordsContainer.appendChild(wordCard);
    });
}


const openModalInfo = (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    fetch(url)
        .then(res => res.json())
        .then(result => showModalInfo(result.data));

}

const showModalInfo = (word_info) => {
    alert(`            Word : ${word_info.word}
            Meaning : ${word_info.meaning}
            Pronunciation : ${word_info.pronunciation}
            Example sentence : ${word_info.sentence}
            parts Of Speech : ${word_info.partsOfSpeech}
            Synonyms : ${word_info.synonyms}
        `);
}


const searchBtn = document.getElementById('search_submit');
searchBtn.addEventListener('click', function () {
    removeActiveOnly();
    const searchBox = document.getElementById('search_word');
    const searchValue = searchBox.value.trim().toLowerCase();

    fetch('https://openapi.programming-hero.com/api/words/all')
        .then(resp => resp.json())
        .then(result => {
            const allWords = result.data;
            const filterWords = allWords.filter(word => word.word.toLowerCase().includes(searchValue));
            displayLevel(filterWords);
        });
});


loadLevels();


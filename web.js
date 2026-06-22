const searchBtn = document.getElementById("searchBtn");
const wordInput = document.getElementById("wordInput");
const result = document.getElementById("result");

searchBtn.addEventListener("click", () => {
    const word = wordInput.value.trim();

    if(word === ""){
        alert("Please enter a word");
        return;
    }

    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    .then(response => response.json())
    .then(data => {

        result.innerHTML = `
            <div class="word">${data[0].word}</div>
            <div class="phonetic">${data[0].phonetic || ""}</div>

            <div class="meaning">
                <h3>${data[0].meanings[0].partOfSpeech}</h3>
                <p>${data[0].meanings[0].definitions[0].definition}</p>
            </div>
        `;
    })
    .catch(() => {
        result.innerHTML = `
            <h2>Word not found 😢</h2>
        `;
    });
});
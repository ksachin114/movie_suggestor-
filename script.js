const key = "956a86"; 

const input = document.getElementById("movieInput");
const btn = document.getElementById("searchBtn");

btn.addEventListener("click", () => searchMovie());

async function searchMovie() {
    const name = input.value.trim();
    if (!name) return alert("Enter a movie name");

    const url = `https://www.omdbapi.com/?apikey=${key}&t=${name}`;
    const res = await fetch(url);
    const data = await res.json();

    if (data.Response === "False") {
        alert("Movie not found!");
        return;
    }

    showMainMovie(data);
    loadRecommendations(name);
}

function showMainMovie(movie) {
    document.getElementById("main-movie").innerHTML = `
        <div class="movie-card">
            <img src="${movie.Poster}">
            <h3>${movie.Title}</h3>
            <p>${movie.Year}</p>
        </div>
    `;
}

async function loadRecommendations(movie) {
    const url = `https://www.omdbapi.com/?apikey=${key}&s=${movie}`;
    const res = await fetch(url);
    const data = await res.json();

    const rec = document.getElementById("rec-container");
    rec.innerHTML = "";
    document.getElementById("rec-title").innerText = "Recommended Movies";

    if (!data.Search) return;

    data.Search.slice(1, 6).forEach(m => {
        rec.innerHTML += `
            <div class="movie-card">
                <img src="${m.Poster}">
                <h3>${m.Title}</h3>
                <p>${m.Year}</p>
            </div>
        `;
    });
}
const API_KEY = "7dc2a15";
const grid = document.getElementById("movieGrid");
const searchInput = document.getElementById("searchBox");
const searchBtn = document.getElementById("searchBtn");

// Search Movies
async function searchMovies() {
    const query = searchInput.value.trim();

    if (!query) {
        alert("Please enter a movie name!");
        return;
    }

    const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.Response === "False") {
        grid.innerHTML = `<h2 style="text-align:center">No movies found 😕</h2>`;
        return;
    }

    displayMovies(data.Search);
}

// Display movies as Netflix grid
function displayMovies(movies) {
    grid.innerHTML = "";

    movies.forEach(movie => {
        const card = document.createElement("div");
        card.classList.add("movie-card");

        card.innerHTML = `
            <img src="${movie.Poster !== "N/A" ? movie.Poster : "placeholder.jpg"}">
            <h3>${movie.Title}</h3>
            <p>${movie.Year}</p>
        `;

        // Click → open YouTube trailer
        card.addEventListener("click", () => {
            const query = encodeURIComponent(movie.Title + " official trailer");
            const youtubeURL = `https://www.youtube.com/results?search_query=${query}`;
            window.open(youtubeURL, "_blank");
        });

        grid.appendChild(card);
    });
}

// Search button click
searchBtn.addEventListener("click", searchMovies);

// Search on Enter
searchInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") searchMovies();
});

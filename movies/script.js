const searchInput = document.getElementById('searchInput');
const moviesContainer = document.getElementById('moviesContainer');
const movieModal = document.getElementById('movieModal');
const movieDetails = document.getElementById('movieDetails');
const closeModal = document.getElementById('closeModal');
const searchBtn = document.getElementById('searchBtn');

let ghibliMovies = [];

// Load local JSON file
fetch('movies.json')
  .then(res => res.json())
  .then(data => {
    ghibliMovies = data;
    displayMovies(ghibliMovies);  // show all movies on load
  })
  .catch(() => {
    moviesContainer.innerHTML = '<p>Error loading movies.</p>';
  });

function displayMovies(movies) {
  moviesContainer.innerHTML = '';
  movies.forEach(movie => {
    const card = document.createElement('div');
    card.classList.add('movie-card');
    card.innerHTML = `
      <img src="${movie.image || 'https://via.placeholder.com/180x250'}" alt="${movie.title}">
      <h4>${movie.title} (${movie.release_date})</h4>
    `;
    card.addEventListener('click', () => showMovieDetails(movie));
    moviesContainer.appendChild(card);
  });
}

function showMovieDetails(movie) {
  movieDetails.innerHTML = `
    <h2>${movie.title} (${movie.release_date})</h2>
    <p><strong>Director:</strong> ${movie.director}</p>
    <p><strong>Producer:</strong> ${movie.producer}</p>
    <p><strong>Score:</strong> ${movie.rt_score}/100</p>
    <p><strong>Description:</strong> ${movie.description}</p>
  `;
  movieModal.classList.remove('hidden');
}

function performSearch() {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    displayMovies(ghibliMovies); // Show all movies if search is empty
    return;
  }

  const results = ghibliMovies.filter(movie =>
    movie.title.toLowerCase().includes(query)
  );

  if (results.length === 0) {
    moviesContainer.innerHTML = '<p>No movies found.</p>';
  } else {
    displayMovies(results);
  }
}

searchBtn.addEventListener('click', performSearch);

searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    performSearch();
  }
});

closeModal.addEventListener('click', () => {
  movieModal.classList.add('hidden');
});

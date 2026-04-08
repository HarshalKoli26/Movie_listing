const movies = [
  {
    title: "Wanda Vision",
    image: "images/movie1.jpg",
    description: "A Marvel series blending sitcoms with mystery."
  },
  {
    title: "Friends",
    image: "images/movie2.jpg",
    description: "Famous sitcom about friendship and life."
  },
  {
    title: "Hitman's Wife Bodyguard",
    image: "images/movie3.jpg",
    description: "Action comedy with thrilling sequences."
  },
  {
    title: "Raya and the Last Dragon",
    image: "images/movie4.jpg",
    description: "Animated fantasy adventure."
  },
  {
    title: "Sound of Metal",
    image: "images/movie5.jpg",
    description: "Story of a drummer losing hearing."
  },
  {
    title: "Nobody",
    image: "images/movie6.jpg",
    description: "An action-packed revenge story."
  },
  {
    title: "Inception",
    image: "images/movie7.jpg",
    description: "Dream inside a dream concept."
  },
  {
    title: "Avengers",
    image: "images/movie8.jpg",
    description: "Marvel superheroes unite."
  },
  {
    title: "Interstellar",
    image: "images/movie9.jpg",
    description: "Space exploration and time relativity."
  },
  {
    title: "Joker",
    image: "images/movie10.jpg",
    description: "Dark psychological drama."
  },
  {
    title: "Titanic",
    image: "images/movie11.jpg",
    description: "Classic love story."
  },
  {
    title: "The Batman",
    image: "images/movie12.jpg",
    description: "Detective-style superhero movie."
  }
];

const container = document.getElementById("movieContainer");

movies.forEach((movie, index) => {
  const card = `
    <div class="col-lg-4 col-md-6 col-12 mb-4">
      <div class="card p-2">
        <img src="${movie.image}" class="card-img-top" alt="${movie.title}">
        
        <div class="card-body">
          <h5 class="fw-bold">${movie.title}</h5>
          <p>${movie.description}</p>

          <div class="btn-group">
            <button class="btn btn-sm btn-primary" onclick="openModal(${index})">Explore</button>

            <button class="btn btn-sm btn-light" title="Edit">
              <i class="bi bi-pencil"></i>
            </button>

            <button class="btn btn-sm btn-light text-danger" title="Delete">
              <i class="bi bi-trash"></i>
            </button>
          </div>

        </div>
      </div>
    </div>
  `;

  container.innerHTML += card;
});

function openModal(index) {
  const movie = movies[index];

  document.getElementById("modalTitle").innerText = movie.title;
  document.getElementById("modalImage").src = movie.image;
  document.getElementById("modalDescription").innerText = movie.description;

  const modal = new bootstrap.Modal(document.getElementById('movieModal'));
  modal.show();
}
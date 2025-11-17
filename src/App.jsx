import "./App.css";

function App() {
  // List of movies with full details
  const movies = [
    {
      title: "Interstellar",
      genre: "Sci-Fi, Adventure",
      description:
        "I love Interstellar because it beautifully blends science with emotion. The visuals and music create an unforgettable atmosphere. The story makes you think deeply about time, family, and survival.",
      poster: "https://m.media-amazon.com/images/I/71niXI3lxlL._AC_SY679_.jpg",
    },
    {
      title: "Inception",
      genre: "Sci-Fi, Thriller",
      description:
        "This movie fascinates me because of its complex dream layers and mind-bending ideas. Every time I watch it, I notice something new. The action, score, and storytelling make it one of my all-time favorites.",
      poster: "https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SY679_.jpg",
    },
    {
      title: "The Dark Knight",
      genre: "Action, Crime",
      description:
        "I love The Dark Knight for its deep characters and intense storyline. Heath Ledger’s Joker is one of the best villains ever created. The movie explores chaos, morality, and justice in a powerful way.",
      poster: "https://m.media-amazon.com/images/I/51EbJjlZcxL.jpg",
    },
    {
      title: "La La Land",
      genre: "Romance, Musical",
      description:
        "La La Land inspires me with its music, colors, and emotional storytelling. The relationship feels raw and real, making the ending incredibly impactful. It's a movie that stays in your mind long after it ends.",
      poster: "https://m.media-amazon.com/images/I/71cDeXcRdLL._AC_SY679_.jpg",
    },
  ];

  return (
    <>
      {/* Header */}
      <header>
        <h1>🎬 My Favorite Movies</h1>
        <p className="subtitle">Movies That Inspire, Excite, and Stay With Me</p>
      </header>

      {/* Introduction Section */}
      <section className="intro">
        <h2>Why I Love Movies</h2>
        <p>
          Movies have always been a big part of my life. They allow me to escape
          reality and explore different worlds, emotions, and ideas. I enjoy
          movies that make me think deeply, feel strongly, or simply entertain me.
          From sci-fi adventures to emotional dramas, I love films that tell
          powerful stories in creative ways.
        </p>
      </section>

      {/* Movies List */}
      <section className="movie-list">
        {movies.map((movie, index) => (
          <div className="movie-card" key={index}>
            <img src={movie.poster} alt={movie.title} />
            <h3>{movie.title}</h3>
            <p><strong>Genre:</strong> {movie.genre}</p>
            <p className="description">{movie.description}</p>
          </div>
        ))}
      </section>

      {/* Movie Preferences Section */}
      <section className="intro">
        <h2>My Movie Preferences</h2>
        <p><strong>Favorite Genres:</strong> Sci-Fi, Romance, Thriller</p>
        <p><strong>Favorite Actor/Director:</strong> Christopher Nolan</p>
        <p><strong>How Often I Watch Movies:</strong> Weekend binge-watcher 🍿</p>
      </section>
    </>
  );
}

export default App;

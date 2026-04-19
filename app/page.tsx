"use client";

import { useState, useEffect } from "react";

type Movie = {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
};

export default function Home() {

  const [movies, setMovies] = useState<Movie[]>([]);
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const [search, setSearch] = useState("");
  const handleRemoveFavorite = (id: string) => {
  setFavorites(prev => prev.filter(movie => movie.imdbID !== id));
  };

  const handleFavorite = (movie: Movie) => {
    setFavorites(prev => {
      if (prev.some(fav => fav.imdbID === movie.imdbID)) {
        return prev;
      }
      return [...prev, movie];
    });
  };

  useEffect(() => {
  if (!search) return;

  fetch(`https://www.omdbapi.com/?s=${search}&apikey=dfa7a492`)
    .then(res => res.json())
    .then(data => {
    if (data.Response === "True") {

    const uniqueMovies = Array.from(
      new Map(data.Search.map((m: Movie) => [m.imdbID, m])).values()
    ) as Movie[];

    setMovies(uniqueMovies);

    } else {
    setMovies([]);
    }
  });
  }, [search]);

  return (
    <main style={{
      padding: "20px",
      maxWidth: "1200px",
      margin: "0 auto",
      textAlign: "center",
      marginBottom: "30px", 
    }}>
      <h1>Catálogo de Filmes</h1>
      <input
        type="text"
        placeholder="Buscar filmes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginTop: "20px",
          marginBottom: "20px",
          border: "1px solid #ccc",
          borderRadius: "12px",
        }}
        />
        <p style={{ marginBottom: "20px", opacity: 0.7 }}>
          Busque por filmes como: Batman, Avengers, Harry Potter, Spider-Man...
        </p>

        <h2>Favoritos</h2>
        {favorites.length === 0 && <p>Nenhum favorito ainda.</p>}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "20px",
          marginBottom: "40px",
        }}>
        {favorites.map(movie => (
          <div key={movie.imdbID} style={{
            border: "1px solid #ddd",
            padding: "12px",
            borderRadius: "8px",
            textAlign: "center",
          }}>
            <img
              src={movie.Poster}
              alt={movie.Title}
              width="150"
              style={{ display: "block", margin: "0 auto" }}
            />
            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>

            <button onClick={() => handleRemoveFavorite(movie.imdbID)}
              style={{
                marginTop: "10px",
                padding: "8px 12px",
                border: "none",
                borderRadius: "6px",
                backgroundColor: "#e63946",
                color: "#fff",
                cursor: "pointer",
                fontSize: "14px"
              }}
              >
              Remover
            </button>
          </div>
        ))}
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(5, 1fr)",
        gap: "20px"
      }}>
        {movies.map(movie => (
          <div key={movie.imdbID}style={{
            border: "1px solid #ccc",
            padding: "10px",
            borderRadius: "8px",
            textAlign: "center",
          }}>
            <img
              src={movie.Poster}
              alt={movie.Title}
              width="150"
              style={{ display: "block", margin: "0 auto" }}
            />
            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>
            <button onClick={() => handleFavorite(movie)}
              style={{
                marginTop: "10px",
                padding: "8px 12px",
                border: "none",
                borderRadius: "6px",
                backgroundColor: "#353738",
                color: "#fff",
                cursor: "pointer",
                fontSize: "14px"
              }}
              >
              Favoritar
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
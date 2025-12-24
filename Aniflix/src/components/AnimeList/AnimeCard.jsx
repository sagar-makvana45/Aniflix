import React from "react";

import "../MovieList/MovieCard.css"; // reuse same CSS
import Star from "../../assets/star.png";

const AnimeCard = ({ anime }) => {
  // safety: if anime is undefined, don't crash
  if (!anime) return null;

  const poster =
    anime.images?.jpg?.large_image_url ||
    anime.images?.jpg?.image_url ||
    "https://via.placeholder.com/300x450?text=No+Image";

  const title = anime.title || "Unknown Title";
  const year = anime.year || "N/A";
  const score = anime.score != null ? anime.score.toFixed(1) : "N/A";
  const synopsis = anime.synopsis || "No description available.";

  return (
    <a
      href={anime.url}
      target="_blank"
      rel="noreferrer"
      className="movie_card"
    >
      <img
        src={poster}
        alt="anime poster"
        className="movie_poster"
      />

      <div className="movie_details">
        <h3 className="movie_details_heading">{title}</h3>

        <div className="align_center movie_date_rate">
          <p>{year}</p>
          <p className="align_center">
            {score}
            <img
              src={Star}
              alt="rating icon"
              className="card_emoji"
            />
          </p>
        </div>

        <p className="movie_description">
          {synopsis.length > 100
            ? synopsis.slice(0, 100) + "..."
            : synopsis}
        </p>
      </div>
    </a>
  );
};

export default AnimeCard;

import React, { useEffect, useState } from "react";
import _ from "lodash";

import "./AnimeList.css";
import AnimeCard from "./AnimeCard";
import FilterGroup from "../MovieList/FilterGroup"; 

const AnimeList = ({ title, emoji }) => {
  const [anime, setAnime] = useState([]);
  const [filterAnime, setFilterAnime] = useState([]);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState({
    by: "default",
    order: "asc",
  });

  useEffect(() => {
    fetchAnime();
  }, []);

  useEffect(() => {
    if (sort.by !== "default") {
      const sortedAnime = _.orderBy(filterAnime, [sort.by], [sort.order]);
      setFilterAnime(sortedAnime);
    }
  }, [sort]);

  const fetchAnime = async () => {
    const response = await fetch(
      `https://api.jikan.moe/v4/top/anime?limit=24`
    );
    const data = await response.json();
    setAnime(data.data);
    setFilterAnime(data.data);
  };

  const handleFilter = (rate) => {
    if (rate === minRating) {
      setMinRating(0);
      setFilterAnime(anime);
    } else {
      setMinRating(rate);

      const filtered = anime.filter(
        (item) => item.score && item.score >= rate
      );
      setFilterAnime(filtered);
    }
  };

  const handleSort = (e) => {
    const { name, value } = e.target;
    setSort((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section className="anime_list" id="anime">
      <header className="align_center anime_list_header">
        <h2 className="align_center anime_list_heading">
          {title}{" "}
          <img src={emoji} alt="anime icon" className="navbar_emoji" />
        </h2>

        <div className="align_center anime_list_fs">
          <FilterGroup
            minRating={minRating}
            onRatingClick={handleFilter}
            ratings={[8, 7, 6]}
          />

          <select
            name="by"
            onChange={handleSort}
            value={sort.by}
            className="movie_sorting"
          >
            <option value="default">SortBy</option>
            <option value="year">Date</option>
            <option value="score">Rating</option>
          </select>

          <select
            name="order"
            onChange={handleSort}
            value={sort.order}
            className="movie_sorting"
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </header>

      <div className="movie_cards">
        {filterAnime.map((item) => (
          <AnimeCard key={item.mal_id} anime={item} />
        ))}
      </div>
    </section>
  );
};

export default AnimeList;

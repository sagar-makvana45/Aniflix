import React from "react";

import "./App.css";
import Fire from "./assets/fire.png";
import Star from "./assets/glowing-star.png";
import Party from "./assets/partying-face.png";
import Anime from "./assets/anime.png";
import Navbar from "./components/Navbar/Navbar";
import MovieList from "./components/MovieList/MovieList";
import AnimeList from "./components/AnimeList/AnimeList";

const App = () => {
    return (
        <div className='app'>
            <Navbar />

            <MovieList type='popular' title='Popular' emoji={Fire} />
            <MovieList type='top_rated' title='Top Rated' emoji={Star} />
            <MovieList type='upcoming' title='Upcoming' emoji={Party} />

            <AnimeList title="Anime" emoji={Anime} />
        </div>
    );
};

export default App;

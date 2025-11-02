import { useState } from 'react'
import './App.css';
import { genres } from './utils/data';
import { movies } from "./utils/data";
import MovieList from './components/MovieList';
import GenreFilter from "./components/GenreFilter"

function App() {
  const [newMovieList, setNewMovieList] = useState(movies)

  return (
    <div className="main-container">
      <h1>React Movie App</h1>
      <GenreFilter genres={genres} movies={movies} setNewMovieList={setNewMovieList} />
      <MovieList newMovieList={newMovieList} />
    </div>
  )
}

export default App;

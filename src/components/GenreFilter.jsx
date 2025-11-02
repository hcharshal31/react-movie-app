import React from 'react';
import "../App.css"

const GenreFilter = ({genres, movies, setNewMovieList}) => {

    const genreFilter = (type) => {
        const filteredList = movies.filter( item => item.genre === type );
        if(filteredList.length > 0) setNewMovieList(filteredList);
    }

    const showAll = () => {
        setNewMovieList(movies);
    }

  return (
    <div className='filter-section'>
        <h2>Filter by Genre</h2>
        <div className='button-container'>
            {
                (genres.length > 0) && genres.map((item) => {
                    return(
                        <button key={item} onClick={()=>{genreFilter(item)}}>{item}</button>
                    )
                })
            }
        </div>
        <button className="refresh" onClick={showAll}>Show All</button>
    </div>
  )
}

export default GenreFilter
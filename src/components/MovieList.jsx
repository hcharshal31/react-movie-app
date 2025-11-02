import React from "react";
import { movies } from "../utils/data";
import "../App.css";

const MovieList = ({newMovieList}) => {
    return (
        <div className="table-container">
            <table className="movie-list">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Genre</th>
                        <th>Year</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        newMovieList.map((item, index)=>{
                            console.log("Hi");
                            return(<tr key={index}>
                                <td>{item.title}</td>
                                <td>{item.genre}</td>
                                <td>{item.year}</td>
                            </tr>)
                        })
                    }
                </tbody>
            </table>
        </div>
    )
}

export default MovieList;
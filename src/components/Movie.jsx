import React, { useState } from 'react'
import { movies } from './data.js'
const Movie = () => {
  const [movieList, setMovieList] = useState(movies);

 
  const filterMovie = (cat) => {
    const filtered = movies.filter((data) => data.category === cat);
    setMovieList(filtered);
  }
  
  return (
    <>
      <div className='my-3' >
        <div style={{ width: "1000px", textAlign: "center", margin: "auto" }}>
          <button onClick={()=>setMovieList(movies)} type="button" class="btn btn-outline-info mx-3">All</button>
          <button onClick={()=>filterMovie("Action")}  type="button" class="btn btn-outline-primary mx-3">Action</button>
          <button onClick={()=>filterMovie("Thriller")}  type="button" class="btn btn-outline-success mx-3">Thriller</button>
          <button onClick={()=>filterMovie("Animation")}  type="button" class="btn btn-outline-danger mx-3">Animation</button>
          <button onClick={()=>filterMovie("Horror")}  type="button" class="btn btn-outline-warning mx-3">Horror</button>
          <button onClick={()=>filterMovie("Drama")}  type="button" class="btn btn-outline-info mx-3">Drama</button>
          <button onClick={()=>filterMovie("Sci-Fi")}  type="button" class="btn btn-outline-light mx-3">Sci-Fi</button>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: 'center',
          width: "1300px",
          flexWrap: 'wrap',
          margin: "auto",
          marginTop: '1.5rem'
        }}
      >
        {movieList.map((data) =>
          <div key={data.id} style={{ maxWidth: "280px", textAlign: "center" }}>
            <div style={{ padding: "10px" }} className='hover_effect'>
              <img src={data.poster_path} alt=""
                style={{
                  width: "250px",
                  border: "1px solid yellow",
                  borderRadius: "10px",
                  height: "250px"
                }}
              />
            </div>
            <h5>{data.title}</h5>
            <p>{data.release_date}</p>
          </div>)}
      </div>
    </>
  )
}

export default Movie
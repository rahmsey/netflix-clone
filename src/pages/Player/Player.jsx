import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useParams, useNavigate } from 'react-router-dom'

const Player = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [apiData, setApiData] = useState(null)   // start as null (not "No trailer")
  const [loading, setLoading] = useState(true)   // loading state

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
       Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2YmUyZTQyY2VkN2Y5YTc0YmUxNDk2NThkZjdkYjljYSIsIm5iZiI6MTc1ODM2OTE3Mi40MjgsInN1YiI6IjY4Y2U5NTk0OGVmNzFmMmYxNGQ0MTE5MiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.f_jMeSAXeOO-b9yZMy933yoTGkgRP8T54Fqfl6QTgA8'
  }
  }

  useEffect(() => {
    if (!id) return

    setLoading(true) // start loading whenever id changes

    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => {
        if (res.results && res.results.length > 0) {
          const trailer = res.results.find(v => v.type === "Trailer" && v.site === "YouTube")
          const teaser = res.results.find(v => v.type === "Teaser" && v.site === "YouTube")
          const clip = res.results.find(v => v.type === "Clip" && v.site === "YouTube")

          setApiData(trailer || teaser || clip || null)
        } else {
          setApiData(null)
        }
      })
      .catch(err => {
        console.error(err)
        setApiData(null)
      })
      .finally(() => setLoading(false)) // stop loading after fetch
  }, [id])

  return (
    <div className='player'>
      <div className='player-header'>
        <img 
          src={back_arrow_icon} 
          alt='Back' 
          onClick={() => navigate(-1)} 
          style={{cursor: "pointer"}} 
        />
      </div>

      <div className='player-video'>
        {loading ? (
          <p>Loading trailer...</p>
        ) : apiData?.key ? (
          <iframe
            src={`https://www.youtube.com/embed/${apiData.key}`}
            title={apiData.name}
            frameBorder='0'
            allowFullScreen
          ></iframe>
        ) : (
          <p>No trailer available</p>
        )}
      </div>

      {!loading && apiData && (
        <div className="player-info">
          <p>{apiData.published_at ? apiData.published_at.slice(0, 10) : ""}</p>
          <p>{apiData.name}</p>
          <p>{apiData.type}</p>
        </div>
      )}
    </div>
  )
}

export default Player

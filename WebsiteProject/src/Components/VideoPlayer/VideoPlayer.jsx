import React, { useRef } from 'react'
import "./VideoPlayer.css"
import College_video from "../../assets/CollegeVideo.mp4"

const VideoPlayer = ({playstate , setstate}) => {

    const player = useRef(null);

    const closeplayer =(e)=>{
        if(e.target === player.current){
            setstate(false);
        }  
    }

  return (
    <div className={`video-player ${playstate?"":"hide"}`} ref={player} onClick={closeplayer}>
      <video src={College_video} autoPlay muted controls></video>
    </div>
  )
}

export default VideoPlayer

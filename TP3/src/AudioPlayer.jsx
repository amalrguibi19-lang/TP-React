import { useRef } from "react";

function AudioPlayer() {

  const audioRef = useRef(null);

  const lecture = () => {
    audioRef.current.play();
  };

  const pause = () => {
    audioRef.current.pause();
  };

  const stop = () => {
    audioRef.current.pause();
    audioRef.current.currentTime = 0; 
  };

  const changerVolume = (e) => {
    audioRef.current.volume = e.target.value;
  };

  return (
    <div className="box">
      <h2>🎵 Lecteur Audio</h2>
      
      <audio ref={audioRef} src="public/AudioM.mp3" />

      <div className="btn">
        <button onClick={lecture}>Lecture</button>
        <button onClick={pause}>Pause</button>
        <button onClick={stop}>Stop</button>
      </div>

      <div>
        <label>Volume : </label>
        <input type="range" min="0" max="1" step="0.1" defaultValue="1" onChange={changerVolume} />
      </div>
    </div>
  );
}

export default AudioPlayer;
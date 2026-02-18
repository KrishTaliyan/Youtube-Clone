import { useParams } from "react-router-dom";

function Player() {

  const { id } = useParams();

  // Save watch history
  const saveWatchHistory = () => {
    let history = JSON.parse(localStorage.getItem("watchHistory")) || [];
    history.unshift(id);
    history = [...new Set(history)].slice(0, 20);
    localStorage.setItem("watchHistory", JSON.stringify(history));
  };

  saveWatchHistory();

  return (
    <div className="p-4">

      <div className="w-full aspect-video">
        <iframe
          className="w-full h-full rounded-lg"
          src={`https://www.youtube.com/embed/${id}`}
          title="YouTube video player"
          allowFullScreen
        ></iframe>
      </div>

    </div>
  );
}

export default Player;

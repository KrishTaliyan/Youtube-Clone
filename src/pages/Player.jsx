import { useParams } from "react-router-dom";

function Player() {

  const { id } = useParams();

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

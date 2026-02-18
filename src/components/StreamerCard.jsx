import { useNavigate } from "react-router-dom";

function StreamerCard({ video }) {
  const navigate = useNavigate();
  const { snippet } = video;

  const handleClick = () => {
    navigate(`/player/${video.id.videoId}`);
  };

  return (
    <div
      onClick={handleClick}
      className="bg-gray-300 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition duration-300 cursor-pointer"
    >
      <img
        src={snippet.thumbnails.medium.url}
        alt="thumbnail"
        className="w-full"
      />

      <div className="p-3">
        <h2 className="font-semibold text-sm line-clamp-2">
          {snippet.title}
        </h2>

        <p className="text-gray-600 text-xs mt-2">
          {snippet.channelTitle}
        </p>
      </div>
    </div>
  );
}

export default StreamerCard;

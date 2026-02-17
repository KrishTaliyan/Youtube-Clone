function VideoCard({ video }) {

  const { snippet } = video;

  return (
    <div className="bg-white shadow-md rounded overflow-hidden">
      
      <img
        src={snippet.thumbnails.medium.url}
        alt="thumbnail"
        className="w-full"
      />

      <div className="p-3">
        <h2 className="font-semibold text-sm">
          {snippet.title}
        </h2>

        <p className="text-gray-600 text-xs mt-1">
          {snippet.channelTitle}
        </p>
      </div>

    </div>
  );
}

export default VideoCard;

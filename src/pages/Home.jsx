import { useEffect, useState } from "react";
import axios from "axios";
import VideoCard from "../components/VideoCard";

function Home() {

  const [videos, setVideos] = useState([]);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const res = await axios.get(
        `https://www.googleapis.com/youtube/v3/search`,
        {
          params: {
            part: "snippet",
            maxResults: 12,
            q: "react js",
            key: import.meta.env.VITE_YOUTUBE_API_KEY,
          },
        }
      );

      setVideos(res.data.items);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="grid grid-cols-3 gap-4">
      {videos.map((video) => (
        <VideoCard key={video.id.videoId} video={video} />
      ))}
    </div>
  );
}

export default Home;

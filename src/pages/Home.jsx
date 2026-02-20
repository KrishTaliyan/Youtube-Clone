// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useLocation } from "react-router-dom";
// import StreamerCard from "../components/StreamerCard";

// function Home() {
 
//   const [videos, setVideos] = useState([]);
//   const [nextPageToken, setNextPageToken] = useState("");
//   const [prevPageToken, setPrevPageToken] = useState("");

//   const location = useLocation();

//   //URL se search term nikalna hein
//   const query = new URLSearchParams(location.search);
//   const searchTerm = query.get("search") || "react js";

//   // Video Nikalne
//   const fetchVideos = async (pageToken = "") => {
//     try {
//       const res = await axios.get(
//         "https://www.googleapis.com/youtube/v3/search",
//         {
//           params: {
//             part: "snippet",
//             maxResults: 12,
//             q: searchTerm,
//             key: import.meta.env.VITE_YOUTUBE_API_KEY,
//             pageToken: pageToken
//           },
//         }
//       );

//       const onlyVideos = res.data.items.filter(
//         (item) => item.id.videoId
//       );

//       setVideos(onlyVideos);
//       setNextPageToken(res.data.nextPageToken);
//       setPrevPageToken(res.data.prevPageToken);

//     } catch (error) {
//       console.log("Error fetching videos:", error);
//     }
//   };

//   // Search change hone par new fetch
//   useEffect(() => {
//     fetchVideos();
//   }, [searchTerm]);

//   return (
//     <div className="bg-gray-100 min-h-screen p-4">

//       <h1 className="text-xl font-semibold mb-6">
//         Results for: {searchTerm}
//       </h1>
           
//       {/* Video Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//         {videos.map((video) => (
//           <StreamerCard key={video.id.videoId} video={video} />
//         ))}
//       </div>

//       {/* Pagination Buttons */}
//       <div className="flex justify-center items-center gap-4 mt-8">

//         {prevPageToken && (
//           <button
//             onClick={() => fetchVideos(prevPageToken)}
//             className="bg-gray-300 px-4 py-2 rounded"
//           >
//              Previous
//           </button>
//         )}

//         {nextPageToken && (
//           <button
//             onClick={() => fetchVideos(nextPageToken)}
//             className="bg-red-500 text-white px-4 py-2 rounded"
//           >
//             Next 
//           </button>
//         )}

//       </div>

//     </div>
//   );
// }

// export default Home;





export default function Home() {
  return (
    <div className="p-6 text-center">
      <h1 className="text-4xl font-bold">Asset Manager</h1>
      <p className="mt-4 text-gray-500">
        Upload, manage and view your images & videos.
      </p>
    </div>
  );
}
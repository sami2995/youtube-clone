import './App.css';
import { useState, useEffect } from "react";
import youtube from "./api/youtube";
import SearchBar from "./components/SearchBar";
import VideoList from "./components/VideoList";
import VideoDetail from "./components/VideoDetail";

function App() {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    handleSearch("React tutorials"); // Default search
  }, []);

  const handleSearch = async (term) => {
    const response = await youtube.get("/search", {
      params: { q: term },
    });
    setVideos(response.data.items);
    setSelectedVideo(response.data.items[0]);
  };

  return (
    <div className="app-container">
      {/* Video player section */}
      <div className="video-detail">
        <VideoDetail video={selectedVideo} />
      </div>

      {/* Search bar + video list */}
      <div>
        <div className="search-bar">
          <SearchBar onFormSubmit={handleSearch} />
        </div>
        <div className="video-list">
          <VideoList videos={videos} onVideoSelect={setSelectedVideo} />
        </div>
      </div>
    </div>
  );
}

export default App;

function VideoDetail({ video }) {
  if (!video) return <div className="p-5">Search for a video...</div>;

  const videoSrc = `https://www.youtube.com/embed/${video.id.videoId}`;

  return (
    <div>
      <div className="mb-3">
        <iframe
          src={videoSrc}
          allowFullScreen
          title="Video Player"
          className="w-full h-96"
        ></iframe>
      </div>
      <h2 className="font-bold">{video.snippet.title}</h2>
      <p className="text-gray-700">{video.snippet.description}</p>
    </div>
  );
}

export default VideoDetail;

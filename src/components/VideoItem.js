function VideoItem({ video, onVideoSelect }) {
  return (
    <div
      onClick={() => onVideoSelect(video)}
      className="flex p-2 cursor-pointer hover:bg-gray-100"
    >
      <img
        src={video.snippet.thumbnails.medium.url}
        alt={video.snippet.title}
        className="w-40 h-24"
      />
      <div className="ml-3">
        <h4 className="font-bold">{video.snippet.title}</h4>
        <p className="text-sm text-gray-600">{video.snippet.channelTitle}</p>
      </div>
    </div>
  );
}

export default VideoItem;

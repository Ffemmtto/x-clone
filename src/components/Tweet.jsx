import "./Tweet.css";
import { Heart, MessageCircle, Repeat, Share } from "lucide-react";
import { api } from "../api";

export default function Tweet({ tweet, user, refresh }) {
  if (!user) return null;

  const currentUserId = 1;
  const isLiked = tweet.likedBy.includes(currentUserId);

  const toggleLike = async () => {
    const likedBy = isLiked
      ? tweet.likedBy.filter((id) => id !== currentUserId)
      : [...tweet.likedBy, currentUserId];

    await api.patch(`/tweets/${tweet.id}`, {
      likedBy,
      likes: likedBy.length,
    });

    refresh();
  };

  return (
    <div className="tweet">
      <img className="avatar" src={user.avatar} />

      <div className="tweet-body">
        <div className="tweet-header">
          <strong>{user.username}</strong>
          <span className="nickname">@{user.username.toLowerCase()}</span>
        </div>

        <p className="tweet-text">{tweet.text}</p>

        {tweet.media && (
          <div className="media-wrapper">
            {tweet.media.type === "image" && (
              <img src={tweet.media.url} />
            )}

            {tweet.media.type === "video" && (
              <video src={tweet.media.url} controls />
            )}
          </div>
        )}

        <div className="tweet-actions">
          <MessageCircle size={16} />
          <Repeat size={16} />
          <Share size={16} />

          <div className="like-box" onClick={toggleLike}>
            <Heart
              size={16}
              className="like"
              fill={isLiked ? "#ff4fa3" : "none"}
              stroke={isLiked ? "#ff4fa3" : "currentColor"}
            />
            <span>{tweet.likes}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

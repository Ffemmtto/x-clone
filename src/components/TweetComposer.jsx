import "./TweetComposer.css";
import { Send, ImagePlus } from "lucide-react";
import { useState, useRef } from "react";
import { api } from "../api";

export default function TweetComposer({ refresh }) {
  const [text, setText] = useState("");
  const textareaRef = useRef(null);

  const handleInput = (e) => {
    setText(e.target.value);
    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height =
      Math.min(textareaRef.current.scrollHeight, 160) + "px";
  };

  const postTweet = async () => {
    if (!text.trim()) return;

    await api.post("/tweets", {
      text,
      likes: 0,
      likedBy: [],
      createdAt: new Date().toISOString(),
      userId: 1,
    });

    setText("");
    textareaRef.current.style.height = "auto";
    refresh();
  };

  return (
    <div className="composer">
      <ImagePlus className="media-icon" />

      <textarea
        ref={textareaRef}
        value={text}
        onChange={handleInput}
        placeholder="What's happening?"
      />

      <button className="send-btn" onClick={postTweet}>
        <Send size={18} />
      </button>
    </div>
  );
}

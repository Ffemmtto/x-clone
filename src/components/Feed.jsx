import "./Feed.css";
import { useEffect, useState } from "react";
import { api } from "../api";
import Tweet from "./Tweet";

export default function Feed() {
  const [tweets, setTweets] = useState([]);
  const [users, setUsers] = useState([]);

  const loadData = async () => {
    const tweetsRes = await api.get("/tweets");
    const usersRes = await api.get("/users");

    setTweets(tweetsRes.data.reverse());
    setUsers(usersRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <main className="feed">
      {tweets.map((tweet) => {
        const user = users.find((u) => u.id === tweet.userId);
        return (
          <Tweet
            key={tweet.id}
            tweet={tweet}
            user={user}
            refresh={loadData}
          />
        );
      })}
    </main>
  );
}

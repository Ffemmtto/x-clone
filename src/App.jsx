import Sidebar from "./components/Sidebar";
import Feed from "./components/Feed";
import TweetComposer from "./components/TweetComposer";

export default function App() {
  return (
    <>
      <Sidebar />
      <Feed />
      <TweetComposer />
    </>
  );
}

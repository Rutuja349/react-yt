import React from "react";
import Section1 from "./components/section1/Section1";
import Section2 from "./components/section2/Section2";

const App = () => {
  const users = [
    {
      img: "https://i.pinimg.com/736x/7b/44/fa/7b44fa5aec6c468b295f546841510de2.jpg",
      intro: "Discover new adventures and make every moment count.",
      tag: "Unsubscribe",
    },
    {
      img: "https://i.pinimg.com/1200x/ad/0b/49/ad0b49371f364099e7aa7d8221eab7e7.jpg",
      intro: "Life is better when you explore something new.",
      tag: "Subscribe",
    },
    {
      img: "https://i.pinimg.com/1200x/25/d3/d5/25d3d5e4f2ac4fa242b47bd096a36ef8.jpg",
      intro: "Find your inspiration and follow your dreams.",
      tag: "Explore",
    },
    {
      img: "https://i.pinimg.com/736x/38/b2/a3/38b2a3237ed8411417a47e1fef92f94e.jpg",
      intro: "Every journey brings a new story to tell.",
      tag: "Follow",
    },
  ];

  return (
    <div>
      <Section1 users = {users} />
      <Section2 />
    </div>
  );
};

export default App;

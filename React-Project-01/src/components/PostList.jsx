import React, { useContext } from "react";
import Post from "./Post";
import { PostList as PostListData } from "../store/postList-store";

const PostList = () => {
  const { postList } = useContext(PostListData);

  return (
    <div className="postList-grid">
      {postList.map((post) => {
        return <Post key={post.id} post={post} />;
      })}
    </div>
  );
};

export default PostList;

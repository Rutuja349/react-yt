import { createContext, useReducer } from "react";

export const PostList = createContext({
  postList: [],
  addPost: () => {},
  deletePost: () => {},
});

const PostListReducer = (currentPostList, action) => {
  let newPostList = currentPostList;
  if (action.type === "DELETE_POST") {
    newPostList = currentPostList.filter(
      (post) => post.id !== action.payload.postId,
    );
  }else if(action.type === 'ADD_POST'){
    newPostList = [action.payload, ...currentPostList]
  }
  return newPostList;
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(
    PostListReducer,
    DEFAULT_POST_LIST,
  );

  const addPost = (userId, postTitle, postBody, reactions, tags) => {
    dispatchPostList({
      type: "ADD_POST",
      payload: {
        id: Date.now,
        title: postTitle,
        body: postBody,
        reactions: reactions,
        userId: userId,
        tags: tags,
      },
    });
  };

  const deletePost = (postId) => {
    dispatchPostList({
      type: "DELETE_POST",
      payload: {
        postId,
      },
    });
  };

  return (
    <PostList.Provider value={{ postList, addPost, deletePost }}>
      {children}
    </PostList.Provider>
  );
};

const DEFAULT_POST_LIST = [
  {
    id: "1",
    title: "Lets go for Trek",
    body: "Hi Friends, I am going to Raigad tomorrow...",
    reactions: 2,
    userId: "user-101",
    tags: ["raigad", "historical", "shivajiMaharaj"],
  },
  {
    id: "2",
    title: "Going to Pune",
    body: "Hey, I visited dagduSheth gapati it was so nice experience and feeling good blessful",
    reactions: 10,
    userId: "user-102",
    tags: ["devotional", "stayBlessed", "ganpatibappa"],
  },
  {
    id: "3",
    title: "Chrismas Party",
    body: "Hello Guys, Happy chrismas to all of you hope you enjoy today!!",
    reactions: 9,
    userId: "user-103",
    tags: ["festivalvibes", "secretSanta"],
  },
];

export default PostListProvider;

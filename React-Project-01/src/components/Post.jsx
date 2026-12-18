import React, { useContext } from "react";
import { TiDelete } from "react-icons/ti";
import { FaHeart } from "react-icons/fa";
import { PostList } from "../store/postList-store";

const Post = ({ post }) => {

  const {deletePost} = useContext(PostList)

  return (
    <section className="card post-card">
      <div className="card-body">
        <h4 className="card-title">
          {post.title}
          <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-danger border border-light d-flex align-items-center justify-content-center p-0"
            style={{ width: "28px", height: "28px" }}
            onClick={() => deletePost(post.id)}
          >
            <TiDelete size={20} color="white" />
            <span className="visually-hidden">Delete post</span>
          </span>
        </h4>
        <div className="card-badge-main">
          <p className="card-text">{post.body}</p>

          {post.tags.map((e) => {
            return (
              <span key={e} className="badge bg-primary-subtle text-primary-emphasis border border-primary-subtle m-1">
                {e}
              </span>
            );
          })}
        </div>

        <div className="alert alert-danger reactions-badge" role="alert">
          <p>
            <FaHeart /> &nbsp; Post has received <b>{post.reactions}</b> reactions.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Post;

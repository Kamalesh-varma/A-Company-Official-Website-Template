
import React from "react";
import BlogCard from "../components/BlogCard";

function Blog() {
  return (
    <div className="blog-container" style={{ padding: "40px 24px" }}>
      <h2 className="blog-text" >Blog</h2>

      <div className="bm-blog-grid">
        <BlogCard
          title={
            "BigBERT Telugu: A New Era for Telugu Natural Language Processing"
          }
          date={"July 5, 2025"}
          image={"/src/assets/blog.jpg"} /* put your image at this path */
        />
      </div>
    </div>
  );
}

export default Blog;

import React from "react";

function BlogCard({ title, date, image = "/src/assets/blog.jpg" }) {
  return (
    <article className="bm-blog-card">
      <div className="bm-card-image">
        <img src={image} alt={title} />
      </div>

      <div className="bm-card-body">
        <h3 className="bm-card-title">{title}</h3>

        <p className="bm-card-excerpt">
          Short excerpt that matches the styling on the original site.
        </p>

        <div className="bm-card-footer">
          <span className="bm-card-date">{date}</span>
          <a href="#" className="bm-card-read">Read More</a>
        </div>
      </div>
    </article>
  );
}

export default BlogCard;

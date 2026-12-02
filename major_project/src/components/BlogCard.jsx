import { useState } from 'react';

function BlogCard({
    image,
    title,
    category,
    description,
    content
}) {

    const [expanded, setExpanded] = useState(false);

    return (
        <article className="blog-card">

            <img
                src={`${import.meta.env.BASE_URL}${image.replace(/^\//, "")}`}
                alt={title}
                loading="lazy"
            />

            <div className="blog-content">

                <span className="category">
                    {category}
                </span>

                <h2>{title}</h2>

                <p>{description}</p>

                {expanded && (
                    <p className="full-content">
                        {content}
                    </p>
                )}

                <button
                    onClick={() => setExpanded(!expanded)}
                    aria-expanded={expanded}
                >
                    {expanded ? "Read Less" : "Read More"}
                </button>

            </div>
        </article>
    );
}

export default BlogCard;
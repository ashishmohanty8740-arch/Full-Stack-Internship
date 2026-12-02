import { useState } from 'react';

import BlogCard from './BlogCard';
import SearchBar from './SearchBar';
import CategoryFilter from './CategoryFilter';

import posts from '../data/posts.json';

function BlogList() {

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const categories = [
        ...new Set(posts.map(post => post.category))
    ];

    const filteredPosts = posts.filter((post) => {

        const matchesSearch = post.title
            .toLowerCase()
            .includes(search.trim().toLowerCase());

        const matchesCategory =
            category === "All" ||
            post.category === category;

        return matchesSearch && matchesCategory;
    });

    return (
        <section className="blog-section" id="blogs">

            <h1>Latest Articles</h1>

            <div className="filter-section">

                <SearchBar
                    search={search}
                    setSearch={setSearch}
                />

                <CategoryFilter
                    category={category}
                    setCategory={setCategory}
                    categories={categories}
                />

            </div>

            <p className="result-count">
                Showing {filteredPosts.length} of {posts.length} articles
            </p>

            {filteredPosts.length > 0 ? (

                <div className="blog-list">

                    {filteredPosts.map((post) => (
                        <BlogCard
                            key={post.id}
                            image={post.image}
                            title={post.title}
                            category={post.category}
                            description={post.description}
                            content={post.content}
                        />
                    ))}

                </div>

            ) : (

                <div className="no-results">
                    <h2>No articles found</h2>
                    <p>Try a different search or category.</p>
                </div>

            )}

        </section>
    );
}

export default BlogList;
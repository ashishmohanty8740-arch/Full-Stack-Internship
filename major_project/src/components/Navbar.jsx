import { useState } from 'react';

function Navbar({ name }) {

    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="navbar">

            <h2>{name}</h2>

            <button
                className="menu-toggle"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                aria-controls="nav-links"
            >
                {isOpen ? "✕" : "☰"}
            </button>

            <ul
                id="nav-links"
                className={isOpen ? "nav-links active" : "nav-links"}
            >
                <li>
                    <a href="#home" onClick={() => setIsOpen(false)}>
                        Home
                    </a>
                </li>

                <li>
                    <a href="#blogs" onClick={() => setIsOpen(false)}>
                        Blogs
                    </a>
                </li>

                <li>
                    <a href="#about" onClick={() => setIsOpen(false)}>
                        About
                    </a>
                </li>
            </ul>

        </nav>
    );
}

export default Navbar;
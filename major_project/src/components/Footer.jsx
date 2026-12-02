function Footer() {
    return (
        <footer className="footer" id="about">

            <h2>About BlogSpace</h2>

            <p>
                A learning platform for technology,
                programming and web development enthusiasts.
            </p>

            <p className="copyright">
                © {new Date().getFullYear()} BlogSpace.
                All rights reserved.
            </p>

        </footer>
    );
}

export default Footer;
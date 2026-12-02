function Footer({ company, year }) {
  return (
    <footer className="footer">
      <p>
        © {year} {company}. All rights reserved.
      </p>
      <p>Learn. Practice. Grow.</p>
    </footer>
  );
}

export default Footer;
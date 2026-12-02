function Header({ logo, navLinks }) {
  return (
    <header className="header">
      <h2 className="logo">{logo}</h2>

      <nav>
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.url}>{link.name}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
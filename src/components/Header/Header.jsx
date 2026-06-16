import "./Header.css";

function Header() {
  return (
    <header className="header">
      <img
        src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
        alt="logo"
        className="header-logo"
      />
      <div>
        <h1 className="header-title">Mini User Manager</h1>
        <p className="header-subtitle">Gestion moderne des utilisateurs avec React</p>
      </div>
    </header>
  );
}

export default Header;

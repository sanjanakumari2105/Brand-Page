function Navigation() {
  return (
    <nav className="container-fluid">
      <div className="logo">
        <img className="logo-img" src="/images/logo.png" alt="logo" />
      </div>
      <ul>
        <li href="#">Menu</li>
        <li href="#">Location</li>
        <li href="#">About</li>
        <li href="#">Contact</li>
      </ul>

      <button>login</button>
    </nav>
  );
};

export default Navigation;

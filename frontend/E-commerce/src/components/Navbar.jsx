import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const NavLink = ({ to, children, isPrimary = false }) => {
    const baseStyles =
      "px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2";

    if (isPrimary) {
      return (
        <Link
          to={to}
          className={`${baseStyles} bg-gradient-to-r from-liquid-main to-liquid-cyan text-white shadow-lg shadow-blue-500/20 hover:shadow-glow hover:-translate-y-0.5`}
        >
          {children}
        </Link>
      );
    }

    return (
      <Link
        to={to}
        className={`${baseStyles} ${
          isActive(to)
            ? "bg-glass-300 text-white"
            : "text-secondary hover:text-white hover:bg-glass-200"
        }`}
      >
        {children}
      </Link>
    );
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-glass-border backdrop-blur-2xl">
      {/* Inner Highlight Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-glass-highlight to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-liquid-main to-liquid-cyan flex items-center justify-center text-white font-bold text-base shadow-glow transition-transform duration-300 group-hover:scale-110">
              G
            </div>
            <span className="text-xl font-bold text-white tracking-tight group-hover:text-liquid-cyan transition-colors duration-300">
              GlassStore
            </span>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-1 sm:gap-2">
            <NavLink to="/">
              <span className="hidden sm:inline">🏠</span> Home
            </NavLink>
            <NavLink to="/cart">
              <span className="hidden sm:inline">🛒</span> Cart
            </NavLink>
            <NavLink to="/orders">
              <span className="hidden sm:inline">📦</span> Orders
            </NavLink>
            <div className="w-px h-6 bg-glass-border mx-2 hidden sm:block" />
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register" isPrimary>
              Register
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

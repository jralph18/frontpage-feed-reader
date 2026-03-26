const Navbar = () => {
  return (
    <nav className="bg-bg-primary text-white p-4 border-b border-border">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-lg font-bold">MyApp</div>
        <div>
          <a href="/" className="px-3 py-2 hover:bg-gray-700 rounded">
            Home
          </a>
          <a href="/about" className="px-3 py-2 hover:bg-gray-700 rounded">
            About
          </a>
          <a href="/contact" className="px-3 py-2 hover:bg-gray-700 rounded">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

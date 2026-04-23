import Image from "next/image";

const Navbar = () => {
  return (
    // TODO: change navbar to fixed vs sticky
    <nav className="bg-bg-primary p-4 border-b border-border fixed top-0 z-10 h-(--navbar-height) w-full">
      <div className="flex justify-between items-center px-3">
        <div className="flex items-center">
          <Image
            src="/images/icon.svg"
            alt="FrontPage Logo"
            width={24}
            height={24}
            className="w-6 h-6 inline-block mr-2"
          />
          <span className="text-lg font-bold">FrontPage</span>
        </div>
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

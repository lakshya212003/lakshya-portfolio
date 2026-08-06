const Navbar = () => {
    return (
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <h1 className="text-2xl font-bold text-white">
            Lakshya<span className="text-violet-500">.</span>
          </h1>
  
          <div className="text-gray-300">
            Navbar
          </div>
        </div>
      </header>
    );
  };
  
  export default Navbar;
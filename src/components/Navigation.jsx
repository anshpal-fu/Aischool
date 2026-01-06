const Navigation = () => {
  return (
    <nav className="fixed top-0 w-full bg-white z-50 py-4 px-6 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold text-blue-600">21K School</div>
        <div className="hidden md:flex space-x-6">
          <div className="relative group">
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Indian Pathway</a>
            <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md hidden group-hover:block">
              <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Thailand</a>
              <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Vietnam</a>
              <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Ukraine</a>
            </div>
          </div>
          
          <div className="relative group">
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">About</a>
            <div className="absolute left-0 mt-2 w-64 bg-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md hidden group-hover:block">
              <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">What sets us apart?</a>
              <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Values & Ethos</a>
              <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">21K Group</a>
              <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Our Leaders</a>
            </div>
          </div>
          
          <div className="relative group">
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Academics</a>
            <div className="absolute left-0 mt-2 w-64 bg-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md hidden group-hover:block">
              <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">NCF India</a>
              <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Learning Culture</a>
              <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Pre Primary</a>
              <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Primary</a>
            </div>
          </div>
          
          <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Electives</a>
          <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Admissions</a>
          <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">How it Works</a>
          <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Being 21K</a>
          <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Connect</a>
        </div>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Enquire Now
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
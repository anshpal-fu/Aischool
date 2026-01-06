const Hero = () => {
  return (
    <section className="pt-24 pb-16 px-4 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Find your path.
            </h1>
            <h2 className="text-2xl md:text-3xl font-bold text-blue-600 mb-6">
              With 21K School, India's Most Trusted Online School
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              Your child's future is not just about academics. It's about discovering who they are, what they love, and what they're capable of. At 21K School, our online school offers personalized learning that grows with your child, helping them build a future that's truly theirs.
            </p>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Enquire Now
            </button>
          </div>
          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-96 flex items-center justify-center text-gray-500">
            Hero Image
          </div>
        </div>
        
        {/* Form Section */}
        <div className="mt-12 bg-white p-8 rounded-xl shadow-lg max-w-4xl mx-auto">
          <h3 className="text-xl font-bold text-center text-gray-900 mb-6">Enquire Now</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 mb-2">Name *</label>
              <div className="flex gap-2">
                <input type="text" placeholder="First" className="w-full p-3 border border-gray-300 rounded-lg" />
                <input type="text" placeholder="Last" className="w-full p-3 border border-gray-300 rounded-lg" />
              </div>
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Phone *</label>
              <div className="flex gap-2">
                <select className="w-1/3 p-3 border border-gray-300 rounded-lg">
                  <option>+91</option>
                  <option>+1</option>
                  <option>+44</option>
                </select>
                <input type="tel" placeholder="Number" className="w-2/3 p-3 border border-gray-300 rounded-lg" />
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="block text-gray-700 mb-2">Email *</label>
              <input type="email" placeholder="Enter your email" className="w-full p-3 border border-gray-300 rounded-lg" />
            </div>
            <div className="md:col-span-2 flex items-center">
              <input type="checkbox" id="agreement" className="mr-2" />
              <label htmlFor="agreement" className="text-gray-700 text-sm">By submitting, I agree to 21K's terms, privacy & data use.</label>
            </div>
            <div className="md:col-span-2 text-center">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
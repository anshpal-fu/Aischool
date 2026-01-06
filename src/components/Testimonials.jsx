const Testimonials = () => {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          No two learners are alike, so why should their journey be?
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Our Online Learning School provides a seamless, tech-driven learning experience. With features such as progress tracking, on-demand access to materials, and interactive tools, our learners and expert faculty are always supported. Our Online Learning School's ease of use provides a holistic learning experience.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48 mb-4 flex items-center justify-center text-gray-500">
              Student Image
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Meet Divith Reddy</h3>
            <p className="text-gray-600 text-sm">An 8-year-old prodigy, Divith, recently won the U-8 World Chess Championship in Italy. With his love for chess, he is determined to become the world's youngest Grandmaster.</p>
          </div>
          
          <div className="text-center">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48 mb-4 flex items-center justify-center text-gray-500">
              Student Image
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Meet Keya Hatkar</h3>
            <p className="text-gray-600 text-sm">Thirteen-year-old Keya, recipient of the prestigious Pradhan Mantri Rashtriya Bal Puraskar, is an award-winning author, artist, and social impact entrepreneur recognized globally for her advocacy and inclusion work.</p>
          </div>
          
          <div className="text-center">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48 mb-4 flex items-center justify-center text-gray-500">
              Student Image
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Meet Anngad Maaholay</h3>
            <p className="text-gray-600 text-sm">An 11-year-old actor from Mumbai, Anngad is celebrated for his standout roles in Yeh Meri Family and Ram Setu.</p>
          </div>
          
          <div className="text-center">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48 mb-4 flex items-center justify-center text-gray-500">
              Student Image
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Meet Nithila Das</h3>
            <p className="text-gray-600 text-sm">A 2023 MTB Cycling National Silver Medalist, Nithila also holds the prestigious title of "Fastest Girl in India" as a motorbiker.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
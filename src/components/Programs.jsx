const Programs = () => {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          21K School Programs
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          A world where curiosity leads the way
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-sm text-center">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48 mb-4 flex items-center justify-center text-gray-500">
              Early Years Image
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Nurturing Curiosity and Exploration</h3>
            <p className="text-gray-600 text-sm mb-4">Our Early Years program provides an age-appropriate, activity-based academic plan. It fosters a love for learning through interactive activities to ignite curiosity for a lifelong learning foundation.</p>
            <button className="text-blue-600 font-medium hover:underline">Explore Early Years</button>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm text-center">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48 mb-4 flex items-center justify-center text-gray-500">
              Primary Image
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Building Strong Foundations</h3>
            <p className="text-gray-600 text-sm mb-4">In our Primary Program, learners are encouraged to explore a wide range of subjects while developing core academic and social skills through critical thinking, creativity and collaboration.</p>
            <button className="text-blue-600 font-medium hover:underline">Explore Primary Program</button>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm text-center">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48 mb-4 flex items-center justify-center text-gray-500">
              Middle School Image
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Expanding Horizons</h3>
            <p className="text-gray-600 text-sm mb-4">Our Middle School program, covering grades 6th to 8th (ages 11-13), focuses on developing essential life skills like independent thinking, problem-solving, and self-directed study.</p>
            <button className="text-blue-600 font-medium hover:underline">Explore Middle School</button>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm text-center">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48 mb-4 flex items-center justify-center text-gray-500">
              Senior School Image
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Shaping Future Leaders</h3>
            <p className="text-gray-600 text-sm mb-4">The Senior School program prepares learners with a strong academic curriculum, future - focused approach, and skills to build confidence to excel in their chosen fields.</p>
            <button className="text-blue-600 font-medium hover:underline">Explore Senior School</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;
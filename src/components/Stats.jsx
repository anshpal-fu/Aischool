const Stats = () => {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">The numbers tell a part of our story</h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          Our biggest wins are the 7500 learners who are growing with us every day, and the 314+ learners who have graduated from 21K and continued shining.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-5xl font-bold text-blue-600 mb-2">7500</div>
            <div className="text-gray-700">Learners growing with 21K</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-blue-600 mb-2">500</div>
            <div className="text-gray-700">Cities from where parents trust 21K</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-blue-600 mb-2">78+</div>
            <div className="text-gray-700">Countries from where learners bring global perspectives to class</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
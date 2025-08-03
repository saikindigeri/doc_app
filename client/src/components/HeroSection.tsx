import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-700 py-16">
      {/* Subtle Overlay */}
      <div className="absolute inset-0 bg-blue-900/20"></div>

      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
            Exceptional Care, <br />
            <span className="text-yellow-400">Just a Click Away</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Connect with top-rated doctors, book appointments instantly, and manage your health with ease. Your well-being is our mission.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/doctors"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-base font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-yellow-400 text-gray-900 hover:bg-yellow-500 hover:scale-105 shadow-lg h-12 px-8"
            >
              Find a Doctor
            </Link>
            <Link
              to="/specializations"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-base font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-2 border-white text-white hover:bg-white hover:text-indigo-700 hover:scale-105 h-12 px-8"
            >
              Explore Specializations
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
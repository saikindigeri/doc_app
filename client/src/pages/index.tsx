import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import DoctorCard from "../components/DoctorCard";
import SpecializationCard from "../components/SpecializationCard";

import { doctors, specializations } from "../data/mockData";
import { Link } from "react-router-dom";


const Index = () => {
  const featuredDoctors = doctors.slice(0, 3);
  const topSpecializations = specializations.slice(0, 6);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      
      {/* Featured Doctors Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Top-Rated Doctors</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Meet our highly qualified and experienced medical professionals who are committed to providing exceptional healthcare.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
          
          <div className="text-center">
            <button   className="bg-gradient-primary">
              <Link to="/doctors">View All Doctors</Link>
            </button>
          </div>
        </div>
      </section>

      {/* Specializations Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Specializations</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From primary care to specialized treatments, we offer comprehensive medical services across various fields.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {topSpecializations.map((specialization) => (
              <SpecializationCard key={specialization.id} specialization={specialization} />
            ))}
          </div>
          
          <div className="text-center">
            <button  >
              <Link to="/specializations">View All Specializations</Link>
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center text-white">
            <div className="animate-fade-in">
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-white/90">Expert Doctors</div>
            </div>
            <div className="animate-fade-in">
              <div className="text-4xl font-bold mb-2">10K+</div>
              <div className="text-white/90">Happy Patients</div>
            </div>
            <div className="animate-fade-in">
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-white/90">Emergency Care</div>
            </div>
            <div className="animate-fade-in">
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-white/90">Years Experience</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
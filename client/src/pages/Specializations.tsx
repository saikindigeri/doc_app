import { specializations } from '../data/mockData';
import Header from '../components/Header';
import SpecializationCard from '../components/SpecializationCard';

interface Specialization {
  name: string;
  icon: string;
  description: string;
  doctorCount: number;
}

const Specializations = () => {
  return (
    <>


      <Header />
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-gray-100 py-12">
    
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Medical Specializations
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our comprehensive range of medical specialties and find the right specialist for your healthcare needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {specializations.map((specialization: Specialization, idx: number) => (
            <SpecializationCard
              key={specialization.name || idx} // Use name as key if id is unavailable
              specialization={specialization}
            />
          ))}
        </div>
      </div>
    </div>    </>
  );
};

export default Specializations;
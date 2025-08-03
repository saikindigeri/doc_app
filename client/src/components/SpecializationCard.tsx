import { Link } from 'react-router-dom';

interface Specialization {
  name: string;
  icon: string;
  description: string;
  doctorCount: number;
}

interface SpecializationCardProps {
  specialization: Specialization;
}

const SpecializationCard = ({ specialization }: SpecializationCardProps) => {
  return (
    <div className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-lg border bg-white text-gray-900 shadow-md">
      <div className="p-6 text-center">
        <div className="text-4xl mb-4">{specialization.icon}</div>
        <h3 className="text-xl font-semibold mb-2 text-gray-900 group-hover:text-blue-500 transition-colors">
          {specialization.name}
        </h3>
        <p className="text-gray-500 text-sm mb-4">{specialization.description}</p>
        <p className="text-blue-500 font-medium mb-4">
          {specialization.doctorCount} Doctors Available
        </p>
        <Link
          to={`/doctors?specialization=${specialization.name}`}
          className="w-full inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-gray-300 bg-white hover:bg-gray-100 hover:text-gray-900 group-hover:bg-blue-500 group-hover:text-white h-10 px-4 py-2"
        >
          Find Doctors
        </Link>
      </div>
    </div>
  );
};

export default SpecializationCard;
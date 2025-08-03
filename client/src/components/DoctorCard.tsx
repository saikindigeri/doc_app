import { Link } from 'react-router-dom';
import SimpleButton from './SimpleButton';

interface Doctor {
  id: number;
  name: string;
  specialization: string;
  image: string;
  availability: { date: string; status: string }[];
  rating: number;
  experience: number;
  location: string;
  consultationFee: number;
}

interface DoctorCardProps {
  doctor: Doctor;
  onBook: (doctor: Doctor) => void; // Added to support booking functionality
}

const DoctorCard = ({ doctor, onBook }: DoctorCardProps) => {
  const getAvailabilityStatus = () => {
    const today = new Date().toISOString().split('T')[0];
    const todaySlots = doctor.availability.filter((slot) => slot.date === today);
    const availableSlots = todaySlots.filter((slot) => slot.status === 'available');

    if (availableSlots.length === 0) {
      return { status: 'Fully Booked', bgColor: 'bg-red-500', textColor: 'text-white' };
    } else if (availableSlots.length <= 2) {
      return { status: 'Limited Slots', bgColor: 'bg-yellow-500', textColor: 'text-white' };
    } else {
      return { status: 'Available', bgColor: 'bg-green-500', textColor: 'text-white' };
    }
  };

  const availability = getAvailabilityStatus();

  return (
    <div className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 rounded-lg border bg-white text-gray-900 shadow-md">
      <div className="p-6">
        <div className="flex items-start space-x-4">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-blue-500/20"
          />
          <div className="flex-1 space-y-2">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-lg text-gray-900 hover:text-blue-500 transition-colors">
                  {doctor.name}
                </h3>
                <p className="text-gray-500">{doctor.specialization}</p>
              </div>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${availability.bgColor} ${availability.textColor} ml-2`}
              >
                {availability.status}
              </span>
            </div>

            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <svg className="w-4 h-4 fill-yellow-400 text-yellow-400" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                <span>{doctor.rating}</span>
              </div>
              <div className="flex items-center space-x-1">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{doctor.experience} years exp</span>
              </div>
            </div>

            <div className="flex items-center space-x-1 text-sm text-gray-500">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25a7.5 7.5 0 1115 0z" />
              </svg>
              <span>{doctor.location}</span>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-lg font-semibold text-blue-500">${doctor.consultationFee}</span>
              <div className="flex space-x-2">
                <Link to={`/doctor/${doctor.id}`}>
                  <SimpleButton className="bg-blue-500 text-white hover:bg-blue-600">
                    View Profile
                  </SimpleButton>
                </Link>
                <SimpleButton
                  className="bg-green-500 text-white hover:bg-green-600"
                  onClick={() => onBook(doctor)}
                >
                  Book Now
                </SimpleButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;
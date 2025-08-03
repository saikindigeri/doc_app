import React, { useState, useMemo } from 'react';
import { doctors } from '../data/mockData';
import SimpleSelect from '../components/SimpleSelect';
import DoctorCard from '../components/DoctorCard';
import Header from '../components/Header';
import BookingModal from '../components/BookingModal';

interface Doctor {
  id: number;
  name: string;
  specialization: string;
  image: string;
  consultationFee: number;
  rating: number;
  experience: number;
  location: string;
  bio: string;
  education: string;
  availability: { date: string; time: string; status: string }[];
}

interface TimeSlot {
  date: string;
  time: string;
  status: string;
}

const DoctorsList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [doctorList, setDoctorList] = useState<Doctor[]>(doctors);

  const specializationOptions = [
    { value: '', label: 'All Specializations' },
    { value: 'Cardiology', label: 'Cardiology' },
    { value: 'Dermatology', label: 'Dermatology' },
    { value: 'Neurology', label: 'Neurology' },
    { value: 'Pediatrics', label: 'Pediatrics' },
    { value: 'Orthopedics', label: 'Orthopedics' },
    { value: 'Psychiatry', label: 'Psychiatry' },
  ];

  const sortOptions = [
    { value: 'name', label: 'Name A-Z' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'experience', label: 'Most Experienced' },
    { value: 'fee', label: 'Lowest Fee' },
  ];

  const filteredAndSortedDoctors = useMemo(() => {
    const filtered = doctorList.filter((doctor) => {
      const matchesSearch =
        doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSpecialization =
        !selectedSpecialization || doctor.specialization === selectedSpecialization;
      return matchesSearch && matchesSpecialization;
    });

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'experience':
          return b.experience - a.experience;
        case 'fee':
          return a.consultationFee - b.consultationFee;
        default:
          return a.name.localeCompare(b.name);
      }
    });
  }, [searchTerm, selectedSpecialization, sortBy, doctorList]);

  const handleBook = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
  };

  const handleBookSlot = (doctorId: number, slot: TimeSlot) => {
    setDoctorList((prevDoctors) =>
      prevDoctors.map((doctor) =>
        doctor.id === doctorId
          ? {
              ...doctor,
              availability: doctor.availability.map((s) =>
                s.time === slot.time && s.date === slot.date ? { ...s, status: 'booked' } : s
              ),
            }
          : doctor
      )
    );
  };

  return (
    
    <>
   <Header />
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-gray-100 py-12">
     
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-3">
            Find Your Doctor
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Connect with top healthcare professionals tailored to your needs
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-10">
          <div className="relative flex-1">
            <svg
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search doctors by name or specialization..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <SimpleSelect
            options={specializationOptions}
            value={selectedSpecialization}
            onValueChange={setSelectedSpecialization}
            placeholder="All Specializations"
            className="w-full md:w-64"
          />

          <SimpleSelect
            options={sortOptions}
            value={sortBy}
            onValueChange={setSortBy}
            placeholder="Sort by"
            className="w-full md:w-48"
          />
        </div>

        <div className="mb-6">
          <p className="text-sm text-gray-600">
            Showing {filteredAndSortedDoctors.length} doctor
            {filteredAndSortedDoctors.length !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSortedDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} onBook={handleBook} />
          ))}
        </div>

        {filteredAndSortedDoctors.length === 0 && (
          <div className="text-center py-16">
            <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <svg
                className="w-12 h-12 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Doctors Found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or filters.</p>
          </div>
        )}

        {selectedDoctor && (
          <BookingModal
            isOpen={!!selectedDoctor}
            onClose={() => setSelectedDoctor(null)}
            doctor={selectedDoctor}
            onBookSlot={handleBookSlot}
          />
        )}
      </div>
    </div> </>
  );
};

export default DoctorsList;
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { doctors, type TimeSlot } from "../data/mockData";


import BookingModal from '../components/BookingModal';
import SimpleButton from '../components/SimpleButton';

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
  availability: TimeSlot[];
}

const DoctorProfile = () => {
  const { id } = useParams<{ id: string }>();
  const [doctorList, setDoctorList] = useState<Doctor[]>(doctors);
  const doctor = doctorList.find((d) => d.id.toString() === id);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  if (!doctor) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Doctor Not Found</h1>
          <p className="text-gray-500">The doctor you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const handleSlotSelect = (slot: TimeSlot) => {
    if (slot.status === 'available') {
      setSelectedSlot(slot);
      setIsBookingModalOpen(true);
    }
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
    <div className="min-h-screen bg-gray-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg border shadow-md">
            <div className="p-6">
              <div className="flex flex-col md:flex-row items-start space-y-6 md:space-y-0 md:space-x-6">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-32 h-32 rounded-full object-cover border-4 border-blue-500/20 mx-auto md:mx-0"
                />
                <div className="flex-1 text-center md:text-left">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">Dr. {doctor.name}</h1>
                  <p className="text-xl text-gray-500 mb-4">{doctor.specialization}</p>

                  <div className="flex flex-wrap justify-center md:justify-start items-center space-x-6 text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-1">
                      <svg className="w-4 h-4 fill-yellow-400 text-yellow-400" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                      <span>{doctor.rating} Rating</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{doctor.experience} years experience</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25a7.5 7.5 0 1515 0z" />
                      </svg>
                      <span>{doctor.location}</span>
                    </div>
                  </div>

                  <div className="text-center md:text-left">
                    <span className="text-2xl font-bold text-blue-500">${doctor.consultationFee}</span>
                    <span className="text-gray-500 ml-2">consultation fee</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-lg border shadow-md">
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-4">About</h3>
                  <p className="text-gray-500 leading-relaxed">{doctor.bio}</p>
                </div>
              </div>

              <div className="bg-white rounded-lg border shadow-md">
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                    </svg>
                    <span>Education & Training</span>
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-900">{doctor.education}</h4>
                      <p className="text-sm text-gray-500">Medical Education</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{doctor.specialization} Specialist</h4>
                      <p className="text-sm text-gray-500">Specialized Training</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-lg border shadow-md">
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 002.25 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                    </svg>
                    <span>Available Slots</span>
                  </h3>

                  <div className="space-y-4">
                    {doctor.availability.slice(0, 10).map((slot, index) => (
                      <div key={index} className="border rounded-lg p-3">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium text-sm">{slot.date}</p>
                            <p className="text-sm text-gray-500">{slot.time}</p>
                          </div>
                          {slot.status === 'available' ? (
                            <SimpleButton
                              size="sm"
                              onClick={() => handleSlotSelect(slot)}
                              className="bg-blue-500 text-white hover:bg-blue-600"
                            >
                              Book
                            </SimpleButton>
                          ) : slot.status === 'booked' ? (
                            <span className="text-xs bg-red-500 text-white px-2 py-1 rounded">
                              Booked
                            </span>
                          ) : (
                            <span className="text-xs bg-yellow-500 text-white px-2 py-1 rounded">
                              On Leave
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedSlot && (
        <BookingModal
          isOpen={isBookingModalOpen}
          onClose={() => {
            setIsBookingModalOpen(false);
            setSelectedSlot(null);
          }}
          doctor={doctor}
          selectedSlot={selectedSlot}
          onBookSlot={handleBookSlot}
        />
      )}
    </div>
  );
};

export default DoctorProfile;
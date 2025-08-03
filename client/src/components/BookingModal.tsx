import React, { useState } from 'react';
import SimpleButton from './SimpleButton';
import SimpleInput from './SimpleInput';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctor: Doctor;
  selectedSlot: TimeSlot;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  reason: string;
}

interface Doctor {
  id: number;
  name: string;
  specialization: string;
  consultationFee: number;
}

interface TimeSlot {
  date: string;
  time: string;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, doctor, selectedSlot }) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    reason: '',
  });

  if (!isOpen) return null;

  const handleBooking = () => {
    console.log('Booking submitted:', {
      doctor: doctor.id,
      slot: selectedSlot,
      patient: formData,
    });
    setStep('success');
  };

  const handleClose = () => {
    setStep('form');
    setFormData({ name: '', email: '', phone: '', reason: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-80">
      <div className="fixed left-1/2 top-1/2 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 border bg-white p-6 shadow-lg sm:rounded-lg">
        <div className="flex flex-col space-y-1.5 text-center sm:text-left">
          <h2 className="text-lg font-semibold">
            {step === 'form' ? 'Book Appointment' : 'Booking Confirmed!'}
          </h2>
          {step === 'form' && (
            <p className="text-sm text-gray-500">
              Schedule your appointment with Dr. {doctor.name}
            </p>
          )}
          <SimpleButton
            variant="ghost"
            className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100"
            onClick={handleClose}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </SimpleButton>
        </div>

        {step === 'form' ? (
          <div className="space-y-4">
            <div className="rounded-lg bg-blue-50 p-4">
              <h3 className="font-medium text-blue-900">Appointment Details</h3>
              <div className="mt-2 space-y-1 text-sm text-blue-700">
                <p>
                  <span className="font-medium">Doctor:</span> Dr. {doctor.name}
                </p>
                <p>
                  <span className="font-medium">Specialization:</span> {doctor.specialization}
                </p>
                <p>
                  <span className="font-medium">Date:</span> {selectedSlot.date}
                </p>
                <p>
                  <span className="font-medium">Time:</span> {selectedSlot.time}
                </p>
                <p>
                  <span className="font-medium">Fee:</span> ${doctor.consultationFee}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <SimpleInput
                  label="Full Name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <SimpleInput
                  label="Phone Number"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
              <SimpleInput
                label="Email Address"
                type="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
              <div className="space-y-2">
                <label className="text-sm font-medium">Reason for Visit (Optional)</label>
                <textarea
                  className="min-h-[80px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="Describe your health concern or reason for consultation"
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <SimpleButton
                variant="outline"
                onClick={handleClose}
                className="flex-1"
              >
                Cancel
              </SimpleButton>
              <SimpleButton
                onClick={handleBooking}
                className="flex-1 bg-blue-500 text-white hover:bg-blue-600"
              >
                Confirm Booking
              </SimpleButton>
            </div>
          </div>
        ) : (
          <div className="space-y-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
              <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-medium">Appointment Booked Successfully!</h3>
              <p className="text-sm text-gray-500 mt-2">
                Your appointment with Dr. {doctor.name} has been confirmed for {selectedSlot.date} at {selectedSlot.time}.
              </p>
              <p className="text-sm text-gray-500 mt-2">
                A confirmation email has been sent to {formData.email}.
              </p>
            </div>
            <SimpleButton
              onClick={handleClose}
              className="w-full bg-blue-500 text-white hover:bg-blue-600"
            >
              Close
            </SimpleButton>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
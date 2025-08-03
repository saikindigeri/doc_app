export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  experience: number;
  rating: number;
  image: string;
  bio: string;
  education: string[];
  availability: TimeSlot[];
  location: string;
  consultationFee: number;
}

export interface TimeSlot {
  date: string;
  time: string;
  status: 'available' | 'booked' | 'leave';
}

export interface Specialization {
  id: string;
  name: string;
  description: string;
  icon: string;
  doctorCount: number;
}

export const specializations: Specialization[] = [
  {
    id: '1',
    name: 'Cardiology',
    description: 'Heart and cardiovascular system specialists',
    icon: '🫀',
    doctorCount: 12
  },
  {
    id: '2',
    name: 'Dermatology',
    description: 'Skin, hair, and nail condition experts',
    icon: '🩺',
    doctorCount: 8
  },
  {
    id: '3',
    name: 'Pediatrics',
    description: 'Medical care for infants, children, and adolescents',
    icon: '👶',
    doctorCount: 15
  },
  {
    id: '4',
    name: 'Orthopedics',
    description: 'Bone, joint, and muscle specialists',
    icon: '🦴',
    doctorCount: 10
  },
  {
    id: '5',
    name: 'Neurology',
    description: 'Brain and nervous system experts',
    icon: '🧠',
    doctorCount: 6
  },
  {
    id: '6',
    name: 'Gynecology',
    description: 'Women\'s reproductive health specialists',
    icon: '👩‍⚕️',
    doctorCount: 9
  }
];

export const doctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialization: 'Cardiology',
    experience: 15,
    rating: 4.9,
    image: '/placeholder.svg',
    bio: 'Dr. Sarah Johnson is a board-certified cardiologist with over 15 years of experience in treating heart conditions. She specializes in preventive cardiology and interventional procedures.',
    education: ['MD from Harvard Medical School', 'Residency at Mayo Clinic', 'Fellowship in Interventional Cardiology'],
    location: 'New York Medical Center',
    consultationFee: 250,
    availability: [
      { date: '2024-08-05', time: '09:00', status: 'available' },
      { date: '2024-08-05', time: '10:00', status: 'available' },
      { date: '2024-08-05', time: '11:00', status: 'booked' },
      { date: '2024-08-05', time: '14:00', status: 'available' },
      { date: '2024-08-06', time: '09:00', status: 'available' },
      { date: '2024-08-06', time: '10:00', status: 'leave' },
      { date: '2024-08-06', time: '11:00', status: 'available' },
    ]
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialization: 'Dermatology',
    experience: 12,
    rating: 4.8,
    image: '/placeholder.svg',
    bio: 'Dr. Michael Chen is a renowned dermatologist specializing in cosmetic and medical dermatology. He has extensive experience in skin cancer treatment and aesthetic procedures.',
    education: ['MD from Stanford University', 'Dermatology Residency at UCSF', 'Fellowship in Mohs Surgery'],
    location: 'Silicon Valley Dermatology',
    consultationFee: 200,
    availability: [
      { date: '2024-08-05', time: '08:00', status: 'available' },
      { date: '2024-08-05', time: '09:00', status: 'booked' },
      { date: '2024-08-05', time: '10:00', status: 'available' },
      { date: '2024-08-05', time: '15:00', status: 'available' },
      { date: '2024-08-06', time: '08:00', status: 'leave' },
      { date: '2024-08-06', time: '09:00', status: 'available' },
    ]
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    specialization: 'Pediatrics',
    experience: 10,
    rating: 4.9,
    image: '/placeholder.svg',
    bio: 'Dr. Emily Rodriguez is a compassionate pediatrician dedicated to providing comprehensive healthcare for children from birth to adolescence.',
    education: ['MD from Johns Hopkins University', 'Pediatric Residency at Children\'s Hospital Boston'],
    location: 'Children\'s Medical Center',
    consultationFee: 180,
    availability: [
      { date: '2024-08-05', time: '09:00', status: 'available' },
      { date: '2024-08-05', time: '10:00', status: 'available' },
      { date: '2024-08-05', time: '11:00', status: 'available' },
      { date: '2024-08-05', time: '14:00', status: 'booked' },
      { date: '2024-08-06', time: '09:00', status: 'available' },
      { date: '2024-08-06', time: '10:00', status: 'available' },
    ]
  },
  {
    id: '4',
    name: 'Dr. Robert Williams',
    specialization: 'Orthopedics',
    experience: 18,
    rating: 4.7,
    image: '/placeholder.svg',
    bio: 'Dr. Robert Williams is an experienced orthopedic surgeon specializing in sports medicine and joint replacement surgeries.',
    education: ['MD from UCLA', 'Orthopedic Surgery Residency at Hospital for Special Surgery', 'Sports Medicine Fellowship'],
    location: 'Orthopedic Specialists Clinic',
    consultationFee: 300,
    availability: [
      { date: '2024-08-05', time: '08:00', status: 'available' },
      { date: '2024-08-05', time: '09:00', status: 'available' },
      { date: '2024-08-05', time: '13:00', status: 'booked' },
      { date: '2024-08-05', time: '14:00', status: 'leave' },
      { date: '2024-08-06', time: '08:00', status: 'available' },
      { date: '2024-08-06', time: '09:00', status: 'available' },
    ]
  },
  {
    id: '5',
    name: 'Dr. Lisa Thompson',
    specialization: 'Neurology',
    experience: 14,
    rating: 4.8,
    image: '/placeholder.svg',
    bio: 'Dr. Lisa Thompson is a neurologist with expertise in treating neurological disorders including epilepsy, migraines, and movement disorders.',
    education: ['MD from Yale University', 'Neurology Residency at Massachusetts General Hospital'],
    location: 'Brain & Spine Institute',
    consultationFee: 280,
    availability: [
      { date: '2024-08-05', time: '10:00', status: 'available' },
      { date: '2024-08-05', time: '11:00', status: 'available' },
      { date: '2024-08-05', time: '15:00', status: 'booked' },
      { date: '2024-08-06', time: '10:00', status: 'leave' },
      { date: '2024-08-06', time: '11:00', status: 'available' },
      { date: '2024-08-06', time: '14:00', status: 'available' },
    ]
  },
  {
    id: '6',
    name: 'Dr. Amanda Davis',
    specialization: 'Gynecology',
    experience: 11,
    rating: 4.9,
    image: '/placeholder.svg',
    bio: 'Dr. Amanda Davis is a gynecologist committed to women\'s health, specializing in reproductive health and minimally invasive procedures.',
    education: ['MD from University of Pennsylvania', 'OB/GYN Residency at NYU Langone'],
    location: 'Women\'s Health Center',
    consultationFee: 220,
    availability: [
      { date: '2024-08-05', time: '09:00', status: 'available' },
      { date: '2024-08-05', time: '10:00', status: 'booked' },
      { date: '2024-08-05', time: '11:00', status: 'available' },
      { date: '2024-08-05', time: '14:00', status: 'available' },
      { date: '2024-08-06', time: '09:00', status: 'leave' },
      { date: '2024-08-06', time: '10:00', status: 'available' },
    ]
  }
];
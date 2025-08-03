export const doctors = [
  {
    id: 1,
    name: "Dr. John Smith",
    specialty: "Cardiologist",
    image: "https://via.placeholder.com/150",
    slots: [
      { time: "10:00 AM", date: "2025-08-04", booked: false },
      { time: "11:00 AM", date: "2025-08-04", booked: false },
      { time: "02:00 PM", date: "2025-08-04", booked: true },
      { time: "10:00 AM", date: "2025-08-05", booked: false, leave: true },
    ],
  },
  {
    id: 2,
    name: "Dr. Emily Johnson",
    specialty: "Neurologist",
    image: "https://via.placeholder.com/150",
    slots: [
      { time: "09:00 AM", date: "2025-08-04", booked: false },
      { time: "01:00 PM", date: "2025-08-04", booked: false },
    ],
  },
];
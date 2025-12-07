export interface Doctor {
  id: number;
  name: string;
  specialization: string;
  experience: number;
  fee: number;
}

export const defaultDoctors: Doctor[] = [
  { id: 1, name: "Dr. Rajesh Kumar", specialization: "Cardiology", experience: 15, fee: 500 },
  { id: 2, name: "Dr. Priya Singh", specialization: "Pediatrics", experience: 10, fee: 400 },
  { id: 3, name: "Dr. Amit Patel", specialization: "Orthopedics", experience: 20, fee: 600 },
  { id: 4, name: "Dr. Sangeeta Rao", specialization: "Dermatology", experience: 8, fee: 350 },
   { id: 4, name: "Dr. Sangeet Rao", specialization: "Dermatology", experience: 8, fee: 350 },
    { id: 4, name: "Dr. Sngeeta Rao", specialization: "Dermatology", experience: 8, fee: 350 },
     { id: 4, name: "Dr. Sangeta Rao", specialization: "Dermatology", experience: 8, fee: 350 },
];

export default defaultDoctors;

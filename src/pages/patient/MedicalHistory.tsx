import React from "react";

interface HistoryItem {
  id: number;
  doctor: string;
  date: string;
  diagnosis: string;
  prescription: string;
}

export default function MedicalHistory() {
  const history: HistoryItem[] = [
    {
      id: 1,
      doctor: "Dr. Rajesh Kumar",
      date: "2025-09-15",
      diagnosis: "High Fever & Body Pain",
      prescription: "Paracetamol 650mg, ORS, 3 days rest"
    },
    {
      id: 2,
      doctor: "Dr. Ananya Rao",
      date: "2025-10-22",
      diagnosis: "Skin Allergy",
      prescription: "Cetirizine 10mg for 5 days"
    },
    {
      id: 3,
      doctor: "Dr. Vivek Sharma",
      date: "2025-11-05",
      diagnosis: "Migraine",
      prescription: "Sumatriptan 50mg"
    }
  ];

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Medical History</h2>

      {history.length === 0 && (
        <p className="text-muted">No medical records available yet.</p>
      )}

      {history.map((item) => (
        <div key={item.id} className="card shadow-sm mb-3">
          <div className="card-body">
            <h4>{item.diagnosis}</h4>
            <p className="text-muted">Consulted: {item.doctor}</p>
            <p>
              <b>Date:</b> {item.date}
            </p>
            <p>
              <b>Prescription:</b> {item.prescription}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

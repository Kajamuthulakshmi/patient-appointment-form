import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [formData, setFormData] = useState({
    date: "",
    timeRange: "",
    patientName: "",
    gender: "",
    email: "",
    phone: "",
    doctor: "",
    appointmentPriority: "",
    liveConsultant: "",
    status: "",
    nurse: "",
    caseId: "",
    encounterId: "",
    paymentMode: "",
    paymentStatus: "",
  });

  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate mandatory fields
    const requiredFields = ["date", "timeRange", "patientName", "phone", "doctor", "liveConsultant"];
    const missingFields = requiredFields.filter((field) => !formData[field]);

    if (missingFields.length > 0) {
      alert("Please fill all mandatory fields (*)");
      return;
    }

    setShowModal(true);
  };

  return (
    <div className="container">
      <h2 className="title">Patient Appointment Form</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="form">
        <div className="grid">
          <div>
            <label>Date *</label>
            <input type="date" name="date" value={formData.date} onChange={handleChange} />
          </div>
          <div>
            <label>Time Range *</label>
            <input type="text" name="timeRange" placeholder="10:00 AM - 11:00 AM" value={formData.timeRange} onChange={handleChange} />
          </div>
          <div>
            <label>Patient Name *</label>
            <input type="text" name="patientName" placeholder="Enter Name" value={formData.patientName} onChange={handleChange} />
          </div>
          <div>
            <label>Gender</label>
            <select name="gender" value={formData.gender} onChange={handleChange}>
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label>Email</label>
            <input type="email" name="email" placeholder="Enter Email" value={formData.email} onChange={handleChange} />
          </div>
          <div>
            <label>Phone *</label>
            <input type="tel" name="phone" placeholder="Enter Phone" value={formData.phone} onChange={handleChange} />
          </div>
          <div>
            <label>Doctor *</label>
            <select name="doctor" value={formData.doctor} onChange={handleChange}>
              <option value="">Select Doctor</option>
              <option>Dr. George William</option>
              <option>Dr. Helen Jones</option>
              <option>Dr. Kofi Owusu</option>
            </select>
          </div>
          <div>
            <label>Appointment Priority</label>
            <select name="appointmentPriority" value={formData.appointmentPriority} onChange={handleChange}>
              <option value="">Select Priority</option>
              <option>Normal</option>
              <option>Urgent</option>
            </select>
          </div>
          <div>
            <label>Live Consultant *</label>
            <select name="liveConsultant" value={formData.liveConsultant} onChange={handleChange}>
              <option value="">Select Consultant</option>
              <option>Yes</option>
              <option>No</option>
            </select>
          </div>
          <div>
            <label>Status</label>
            <select name="status" value={formData.status} onChange={handleChange}>
              <option value="">Select Status</option>
              <option>Pending</option>
              <option>Confirmed</option>
              <option>Completed</option>
            </select>
          </div>
          <div>
            <label>Nurse</label>
            <input type="text" name="nurse" placeholder="Enter Nurse" value={formData.nurse} onChange={handleChange} />
          </div>
          <div>
            <label>Case ID</label>
            <input type="text" name="caseId" placeholder="Enter Case ID" value={formData.caseId} onChange={handleChange} />
          </div>
          <div>
            <label>Encounter ID</label>
            <input type="text" name="encounterId" placeholder="Enter Encounter ID" value={formData.encounterId} onChange={handleChange} />
          </div>
          <div>
            <label>Payment Mode</label>
            <select name="paymentMode" value={formData.paymentMode} onChange={handleChange}>
              <option value="">Select Mode</option>
              <option>Cash</option>
              <option>Card</option>
              <option>UPI</option>
            </select>
          </div>
          <div>
            <label>Payment Status</label>
            <select name="paymentStatus" value={formData.paymentStatus} onChange={handleChange}>
              <option value="">Select Status</option>
              <option>Paid</option>
              <option>Pending</option>
            </select>
          </div>
        </div>

        <button type="submit" className="btn">Save</button>
      </form>

      {/* Modal */}
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h3>Appointment Details</h3>
            {/* Safe render */}
            <pre style={{ textAlign: "left", background: "#f1f1f1", padding: "10px", borderRadius: "5px" }}>
              {JSON.stringify(formData, null, 2)}
            </pre>
            <button onClick={() => setShowModal(false)} className="btn-close">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

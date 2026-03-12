import { useEffect, useState } from 'react';
import axios from 'axios';

const StudentPayment = () => {
  const [admissionData, setAdmissionData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const studentData = JSON.parse(localStorage.getItem('student'));
    const email = studentData?.email;

    if (!email) {
      console.error("No student email found in localStorage");
      setLoading(false);
      return;
    }

    const fetchAdmission = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/admissions/by-email/${email}`);
        setAdmissionData(res.data);
      } catch (err) {
        console.error("Error fetching student admission", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdmission();
  }, []);

  if (loading) return <div className="p-4 text-center">Loading payment info...</div>;

  if (!admissionData) return <div className="p-4 text-red-500">No payment data found.</div>;

  return (
    <div className="max-w-xl mx-auto p-4 shadow rounded border mt-6">
      <h2 className="text-xl font-bold mb-4 text-center">💳 Payment Details</h2>

      <div className="space-y-3">
        <p><strong>Student:</strong> {admissionData.fullName}</p>
        <p><strong>Course:</strong> {admissionData.course?.title}</p>
        <p><strong>Total Fees:</strong> ₹{admissionData.feeAmount}</p>
        <p><strong>Amount Paid:</strong> ₹{admissionData.amountPaid}</p>
        <p><strong>Status:</strong> <span className={`font-semibold ${admissionData.feeStatus === "Pending" ? "text-red-600" : "text-green-600"}`}>{admissionData.feeStatus}</span></p>
        <p><strong>Payment Mode:</strong> {admissionData.paymentMode}</p>
        <p><strong>Admission Date:</strong> {new Date(admissionData.admissionDate).toLocaleDateString()}</p>
      </div>
    </div>
  );
};

export default StudentPayment;

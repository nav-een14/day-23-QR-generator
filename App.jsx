import { useEffect, useState } from "react";
import axios from "axios";
import QRForm from "./components/QRForm";
import QRList from "./components/QRList";
import "./App.css";

function App() {
  const [qrs, setQrs] = useState([]);

  // Fetch all QR history
  const getQRs = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/qr");
      setQrs(response.data);
    } catch (error) {
      console.log("Error fetching QR history:", error);
    }
  };

  // Load QR history when app starts
  useEffect(() => {
    getQRs();
  }, []);

  return (
    <div className="container">
      <h1>📱 MERN QR Code Generator</h1>

      {/* Generate QR Form */}
      <QRForm getQRs={getQRs} />

      <hr />

      {/* QR History */}
      <QRList qrs={qrs} getQRs={getQRs} />
    </div>
  );
}

export default App;
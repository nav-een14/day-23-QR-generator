import { useState } from "react";
import axios from "axios";

function QRForm({ getQRs }) {
  const [text, setText] = useState("");

  const generateQR = async () => {
    if (!text.trim()) {
      alert("Please enter text or URL");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/qr", {
        text,
      });

      setText("");
      getQRs();
    } catch (error) {
      console.log(error);
      alert("Failed to generate QR");
    }
  };

  return (
    <div className="form">
      <h2>Generate QR Code</h2>

      <input
        type="text"
        placeholder="Enter text or URL"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={generateQR}>
        Generate QR
      </button>
    </div>
  );
}

export default QRForm;
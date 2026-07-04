import axios from "axios";
import { QRCodeCanvas } from "qrcode.react";

function QRList({ qrs, getQRs }) {

  const deleteQR = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/qr/${id}`);
      getQRs();
    } catch (error) {
      console.log(error);
    }
  };

  const downloadQR = (id) => {

    const canvas = document.getElementById(`qr-${id}`);

    const image = canvas.toDataURL("image/png");

    const link = document.createElement("a");

    link.href = image;

    link.download = "QRCode.png";

    link.click();

  };

  return (
    <div>

      <h2>QR History</h2>

      {qrs.length === 0 ? (

        <p>No QR Codes Generated</p>

      ) : (

        qrs.map((qr) => (

          <div className="card" key={qr._id}>

            <p>

              <strong>Text / URL</strong>

            </p>

            <p>{qr.text}</p>

            <QRCodeCanvas
              id={`qr-${qr._id}`}
              value={qr.text}
              size={180}
            />

            <br />
            <br />

            <button
              onClick={() => downloadQR(qr._id)}
            >
              Download
            </button>

            <button
              onClick={() => deleteQR(qr._id)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>

          </div>

        ))

      )}

    </div>
  );
}

export default QRList;
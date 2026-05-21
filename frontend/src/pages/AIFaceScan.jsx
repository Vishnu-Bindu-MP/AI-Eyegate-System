import { useRef, useState } from "react";
import Webcam from "react-webcam";

function AIFaceScan() {
  const webcamRef = useRef(null);

  const [capturedImage, setCapturedImage] = useState(null);

  const capturePhoto = () => {
    const imageSrc = webcamRef.current.getScreenshot();

    setCapturedImage(imageSrc);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        AI Face Scan
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">
            Live Webcam
          </h2>

          <Webcam
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            className="rounded-xl w-full"
          />

          <button
            onClick={capturePhoto}
            className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"
          >
            Capture Face
          </button>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">
            Captured Image
          </h2>

          {capturedImage ? (
            <img
              src={capturedImage}
              alt="Captured"
              className="rounded-xl w-full"
            />
          ) : (
            <p>No image captured yet.</p>
          )}
        </div>

      </div>
    </div>
  );
}

export default AIFaceScan;
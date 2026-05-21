import { useContext, useRef, useState } from "react";
import { WorkerContext } from "../context/WorkerContext";
import { useNavigate } from "react-router-dom";
import Webcam from "react-webcam";

function NewRegistration() {
  const navigate = useNavigate();
  const { workerData, setWorkerData } = useContext(WorkerContext);

  const [aadhaar, setAadhaar] = useState("");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [contractor, setContractor] = useState("");
  const [address, setAddress] = useState("");
  const [capturedPhoto, setCapturedPhoto] = useState(null);

  const webcamRef = useRef(null);

  const handleSearch = () => {

    if (
      aadhaar === "123456789012" ||
      phone === "9999999999"
    ) {

      setName("Rahul Kumar");
      setContractor("ABC Contractors");
      setAddress("Kerala");

      alert("Existing Worker Found. Auto-filled data.");

    } else {

      setName("");
      setContractor("");
      setAddress("");

      alert("New Worker. Please continue registration.");
    }
  };
  const saveWorkerData = () => {
    setWorkerData({
       ...workerData,
       name: name,
       aadhaar: aadhaar,
       phone: phone,
       contractor: contractor,
       address: address,
       photo: capturedPhoto,
    });
    

    navigate("/generate-pass");

  };
  
  const capturePhoto = () => {
    const imageSrc = webcamRef.current.getScreenshot();

    setCapturedPhoto(imageSrc);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        New Registration
      </h1>

      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-3xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div> 
              <h2 className="text-2xl font-semibold mb-4">
                Live Camera
              </h2>

              <Webcam
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                mirrored={false}
                className="rounded-xl w-full"
              />

              <button
                onClick={capturePhoto}
                className="mt-4 bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700"
              >
                Capture Photo
              </button>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-4">
                Photo Preview
              </h2>

              {capturedPhoto ? (
                <img
                  src={capturedPhoto}
                  alt="Captured"
                  className="rounded-xl w-full"
                />
              ) : (
                <div className="bg-gray-200 h-64 rounded-xl flex items-center justify-center">
                  No Photo Captured
                </div>
              )}
            </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div>
            <label className="font-semibold">
              Aadhaar Number
            </label>

            <input
              type="text"
              value={aadhaar}
              onChange={(e) => setAadhaar(e.target.value)}
              className="w-full p-3 border rounded-lg mt-2"
              placeholder="Enter Aadhaar Number"
            />
          </div>

          <div>
            <label className="font-semibold">
              Phone Number
            </label>

            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-3 border rounded-lg mt-2"
              placeholder="Enter Phone Number"
            />
          </div>

          <div>
            <label className="font-semibold">
              Worker Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 border rounded-lg mt-2"
              placeholder="Worker Name"
            />
          </div>

          <div>
            <label className="font-semibold">
              Contractor Name
            </label>

            <input
              type="text"
              value={contractor}
              onChange={(e) => setContractor(e.target.value)}
              className="w-full p-3 border rounded-lg mt-2"
              placeholder="Contractor Name"
            />
          </div>

          <div className="md:col-span-2">
            <label className="font-semibold">
              Address
            </label>

            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full p-3 border rounded-lg mt-2"
              placeholder="Address"
            />
          </div>

        </div>

        <div className="flex">

          <button
            onClick={handleSearch}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"
          >
            Search Existing Worker
          </button>

          <button
            onClick={saveWorkerData}
            className="ml-4 bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700"
          >
            Save Worker
          </button>

        </div>

      </div>
    </div>
  );
}

export default NewRegistration;
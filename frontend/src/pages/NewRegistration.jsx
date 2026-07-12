import { useContext, useRef, useState } from "react";
import { WorkerContext } from "../context/WorkerContext";
import { useNavigate } from "react-router-dom";
import Webcam from "react-webcam";

function NewRegistration() {
  const countryStateMapping = {

  India: [

      "Andhra Pradesh",
      "Arunachal Pradesh",
      "Assam",
      "Bihar",
      "Chhattisgarh",
      "Goa",
      "Gujarat",
      "Haryana",
      "Himachal Pradesh",
      "Jharkhand",
      "Karnataka",
      "Kerala",
      "Madhya Pradesh",
      "Maharashtra",
      "Manipur",
      "Meghalaya",
      "Mizoram",
      "Nagaland",
      "Odisha",
      "Punjab",
      "Rajasthan",
      "Sikkim",
      "Tamil Nadu",
      "Telangana",
      "Tripura",
      "Uttar Pradesh",
      "Uttarakhand",
      "West Bengal",

    ],

    Australia: [

      "New South Wales",
      "Victoria",
      "Queensland",
      "Western Australia",
      "South Australia",
      "Tasmania",
      "Australian Capital Territory",
      "Northern Territory",

    ],

  };
  const navigate = useNavigate();
  const {
    workerData,
    setWorkerData,
    workers,
    setWorkers,
  } = useContext(WorkerContext);

  const [aadhaar, setAadhaar] = useState("");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [contractor, setContractor] = useState("");
  const [address, setAddress] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");
  const [country, setCountry] = useState("");
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [aadhaarPhoto, setAadhaarPhoto] = useState(null);

  const webcamRef = useRef(null);
  const aadhaarWebcamRef = useRef(null);

  const handleSearch = () => {

    if (
      aadhaar === "123456789012" ||
      phone === "9999999999"
    ) {

      setName("Rahul Kumar");
      setDob("1995-05-14");
      setAadhaar("123456789012");
      setPhone("9999999999");
      setContractor("ABC Contractors");
      setAddress("MG Road");
      setState("Kerala");
      setPincode("682001");
      setCountry("India");
      alert("Existing Worker Found. Auto-filled data.");

    } else {

      setName("");
      setDob("");
      setAadhaar("");
      setPhone("");
      setContractor("");
      setAddress("");
      setState("");
      setPincode("");
      setCountry("");

      alert("New Worker. Please continue registration.");
    }
  };
  const saveWorkerData = () => {
    
    const labourId =
      "L" +
      String(workers.length + 1)
        .padStart(5, "0");


    const newWorker = {
      ...workerData,

      name: name,
      dob: dob,
      aadhaar: aadhaar,
      phone: phone,
      contractor: contractor,
      address: address,
      state: state,
      pincode: pincode,
      country: country,
      photo: capturedPhoto,
      aadhaarPhoto: aadhaarPhoto,

      labourId: labourId,

      status: "Pending",
      blacklistReason: "",
    };
    
    setWorkerData(newWorker);

    setWorkers([
      ...workers,
      newWorker, 
    ]);

    navigate("/generate-pass");
  };
  
  const capturePhoto = () => {
    const imageSrc = webcamRef.current.getScreenshot();

    setCapturedPhoto(imageSrc);
  };
  const captureAadhaar = () => {

    const imageSrc =
      aadhaarWebcamRef.current
      .getScreenshot();

    setAadhaarPhoto(imageSrc);
    
  };
  const scanAadhaarQR = () => {

    if (!aadhaarPhoto) {

      alert(
        "Please capture Aadhaar first"
      );

      return;
    }

  // Demo QR Simulation
    setName("Rahul Kumar");
    setDob("1995-05-14");
    setAadhaar("123456789012");
    setAddress("MG Road");
    setCountry("India");
    setState("Kerala");
    setPincode("682001");

    alert(
      "✓ Aadhaar QR Scanned Successfully"
    );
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 mt-8">

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Aadhaar Card Camera
            </h2>

            <Webcam
              ref={aadhaarWebcamRef}
              screenshotFormat="image/jpeg"
              mirrored={false}
              className="rounded-xl w-full"
            />

            <button
              onClick={captureAadhaar}
              className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"
            >
              Capture Aadhaar
            </button>
            <button
              onClick={scanAadhaarQR}
              className="mt-3 bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700 w-full"
            >
              Scan Aadhaar QR
            </button>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Aadhaar Preview
            </h2>

            {aadhaarPhoto ? (
              <img
                src={aadhaarPhoto}
                alt="Aadhaar"
                className="rounded-xl w-full border"
              />
            ) : (
              <div className="bg-gray-200 h-64 rounded-xl flex items-center justify-center">
                No Aadhaar Captured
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
              value={aadhaar.replace(
                /(\d{4})(?=\d)/g,
                "$1 "
              )}
              onChange={(e) => {

                const rawValue =
                  e.target.value
                  .replace(/\s/g, "")
                  .replace(/\D/g, "");

                if (rawValue.length <= 12) {
                  setAadhaar(rawValue);
                }
              }}
              className="w-full p-3 border rounded-lg mt-2 "
              placeholder="Enter 12-Digit Aadhaar Number"
           />
          </div>

          <div>
            <label className="font-semibold">
              Phone Number
            </label>

            <input
              type="text"
              value={phone}
              onChange={(e) =>
                setPhone(
                  e.target.value.replace(/\D/g, "")
                )
              }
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
              Date of Birth
            </label>

            <input
              type="date"
              value={dob}
              onChange={(e) =>
                setDob(e.target.value)
              }
              className="w-full p-3 border rounded-lg mt-2"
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
          <div>
            <label className="font-semibold">
              Country
            </label>

              <select
                value={country}
                onChange={(e) => {
                  setCountry(e.target.value);
                  setState("");

                }}
                className="w-full p-3 border rounded-lg mt-2"
              >

                <option value="">
                  Select Country
                </option>

                <option value="India">
                  India
                </option>

                <option value="Australia">
                  Australia
                </option>

              </select>
          </div> 

          <div>
            <label className="font-semibold">
              State
            </label>

            <select
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="w-full p-3 border rounded-lg mt-2"
            >

              <option value="">
                Select State
              </option>

              {countryStateMapping[country]?.map((stateName) => (

              <option
                key={stateName}
                value={stateName}
              >

                {stateName}

              </option>

              ))}

            </select>
          </div>

          <div>
            <label className="font-semibold">
              Pincode
            </label>

            <input
              type="text"
              value={pincode}
              onChange={(e) =>
                setPincode(
                  e.target.value.replace(/\D/g, "")
                )
              }
              className="w-full p-3 border rounded-lg mt-2"
              placeholder="Pincode"
             />
          </div>


        </div>

        <div className="flex gap-4 mt-6">

          <button
            onClick={handleSearch}
            className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"
          >
            Search Existing Worker
          </button>

          <button
            onClick={saveWorkerData}
            className="flex-1 bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700"
          >
            Save Worker
          </button>
        </div>
      </div>
    </div>
  );
}

export default NewRegistration;
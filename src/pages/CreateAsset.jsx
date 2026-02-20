import { useState } from "react";
import { useDispatch } from "react-redux";
import { uploadAsset } from "../features/assets/assetSlice";

export default function CreateAsset() {
  const dispatch = useDispatch();
  const [file, setFile] = useState(null);

  const handleUpload = () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("visibility", "public");
    formData.append("user", "krish");

    dispatch(uploadAsset(formData));
    alert("Uploaded");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-[400px]">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Upload New Asset
        </h2>

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="border w-full p-2 rounded mb-4"
        />

        <button
          onClick={handleUpload}
          className="bg-blue-600 hover:bg-blue-700 transition text-white w-full py-2 rounded-lg font-semibold"
        >
          Upload Asset
        </button>
      </div>
    </div>
  );
}
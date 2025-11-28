import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [imageSrc, setImageSrc] = useState(null);
  const fileInputRef = useRef(null);

  // Load saved image from localStorage on first render
  useEffect(() => {
    const savedImage = localStorage.getItem("profileImage");
    if (savedImage) {
      setImageSrc(savedImage);
    }
  }, []);

  // When user selects a new image
  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target.result;
      setImageSrc(result);                 // show preview
      localStorage.setItem("profileImage", result); // save in localStorage
    };

    reader.readAsDataURL(file);
  };

  // Remove Image
  const removeImage = () => {
    localStorage.removeItem("profileImage");
    setImageSrc(null);

    // clear file input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="page">
      <h2>Simple Image Upload &amp; Preview</h2>

      {/* File Upload Input */}
      <input
        type="file"
        accept="image/*"
        id="imageInput"
        ref={fileInputRef}
        onChange={handleImageChange}
      />

      {/* Preview Image */}
      <div className="container">
        {imageSrc && (
          <img id="preview" src={imageSrc} alt="Selected Preview" />
        )}
      </div>

      {/* Remove Button */}
      <button onClick={removeImage}>Remove Image</button>
    </div>
  );
}

export default App;

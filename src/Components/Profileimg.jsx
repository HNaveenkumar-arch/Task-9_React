import React, { useContext, useRef, useState } from "react";
import { ThemeContext } from "../App";

export default function Profile() {
  const { theme } = useContext(ThemeContext);

  const [image, setImage] = useState("");
  const fileRef = useRef();

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      const url = URL.createObjectURL(file);
      setImage(url);
    }
  };

  return (
    <div className={`profile-container ${theme}`}>
      <input
        type="file"
        hidden
        ref={fileRef}
        accept="image/*"
        onChange={handleImage}
      />

      {image === "" ? (
        <div
          className="upload-box"
          onClick={() => fileRef.current.click()}
        >
          Upload Image
        </div>
      ) : (
        <img
          src={image}
          alt="profile"
          className="profile-img"
          onClick={() => fileRef.current.click()}
        />
      )}
    </div>
  );
}
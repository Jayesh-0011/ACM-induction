import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";

const UploadResume = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [data, setData]=useState()
  const { token }= useContext(AuthContext)

  const handleSelectFile = (e) => setFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {console.log('didnt recieved file')}
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://localhost:4000/upload", {
        headers: {"Authorization": `Bearer ${token}`},
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Upload failed");
      const result  = await res.json();
      console.log(result);
      setData(result)

    } catch (err) {
      console.error("Upload failed:", err);
    } finally {
      setLoading(false);

    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handleSelectFile}
        required
      />
      <button type="submit" disabled={!file || loading}>
        {loading ? "Uploading..." : "Upload"}
      </button>

      {data && (
        <p>
          ✅ Uploaded:{" "}
          <a href={data.url} target="_blank" rel="noreferrer">
            {data.url}
          </a>
        </p>
      )}
    </form>
  );
};

export default UploadResume;

import { useState } from "react";
import "./App.css";

const URL_API = import.meta.env.VITE_URL_API;
//console.log(URL_API);

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>("");

  //########### handleUpload
  const handleUpload = async () => {
    if (!file) {
      alert("Wähle eine Datei");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    //console.log(`${URL_API}/api/upload`);

    fetch(`${URL_API}/api/upload`, {
      method: "POST",
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        //console.log(data.fileUrl);

        setUploadedUrl(data.fileUrl || "");
      })
      .catch((err) => console.error("Fehler", err));
  };

  //########### changeFile
  const changeFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target?.files?.[0] || null);
  };
  return (
    <form className="text-center">
      <div>
        <input
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          type="file"
          name="file"
          accept="image/*"
          onChange={changeFile}
        />
        <button
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          type="button"
          onClick={handleUpload}
        >
          Upload
        </button>
        {uploadedUrl && (
          <div className="mt-4 flex flex-col items-center">
            <p>Bild erfolgreich hochgeladen:</p>
            <div className="w-50 h-50 rounded-full border-2 overflow-hidden">
              <img
                src={uploadedUrl}
                alt="Hochgeladenes Bild"
                className="w-full h-full  object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </form>
  );
}

export default App;

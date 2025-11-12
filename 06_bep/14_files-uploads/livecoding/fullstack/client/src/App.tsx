import { useState } from "react";
import "./App.css";

const URL_API = import.meta.env.VITE_URL_API;

function App() {
  const [files, setFiles] = useState<File[]>([]);
  const [uploadedUrls, setUploadedUrls] = useState<
    { url: string; fileName: string }[]
  >([]);

  //########### handleUpload
  const handleUpload = async () => {
    if (files.length === 0) {
      alert("Wähle mindesten eine Datei");
      return;
    }

    const formData = new FormData();

    files.forEach((file) => {
      formData.append("files", file);
    });
    console.log(`${URL_API}/api/upload-multi`);

    fetch(`${URL_API}/api/upload-multi`, {
      method: "POST",
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.files.length > 3) {
          alert("Fehler, nur bis drei Bilder kann man hochladen");
        }
        setUploadedUrls(data.files || []);
      })
      .catch((err) => {
        console.error("Fehler", err);
      });
  };

  //########### changeFile
  const changeFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectFiles = Array.from(e.target?.files || []);
    setFiles(selectFiles);
    setUploadedUrls([]);
  };
  return (
    <form className="text-center">
      <div>
        <input
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          type="file"
          name="file"
          multiple
          accept=".png, .jpg, .jpeg"
          onChange={changeFile}
        />
        <button
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          type="button"
          onClick={handleUpload}
        >
          Upload
        </button>
        {uploadedUrls && uploadedUrls.length > 0 && (
          <div className="mt-4 flex flex-col gap-4 items-center">
            {/* Angepasste Nachricht für mehrere Bilder */}
            <p className="text-2xl">
              {uploadedUrls.length} Bild(er) erfolgreich hochgeladen:
            </p>

            <div className="flex flex-wrap  justify-center gap-6 mt-6 items-center rounded-lg">
              {/* 🚀 KORREKTUR: Das Array mappen, um jedes Bild anzuzeigen */}
              {uploadedUrls.map((fileInfo, index) => (
                <div
                  key={fileInfo.fileName || index}
                  className=" flex flex-col items-center justify-center rounded-lg shadow-lg p-4"
                >
                  <div className="w-50 h-50 rounded-full overflow-hidden flex items-center justify-center ">
                    {/* WICHTIG: fileInfo.url ist der String, den src erwartet */}
                    <img
                      src={fileInfo.url}
                      alt={`Hochgeladenes Bild ${index + 1}: ${
                        fileInfo.fileName
                      }`}
                      className="max-w-xs h-auto object-cover rounded-full"
                      style={{ maxWidth: "200px", maxHeight: "200px" }} // Beispiel-Styling
                    />
                  </div>
                  <p className="text-sm mt-1 text-gray-600 truncate">
                    {fileInfo.fileName.slice(-30)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </form>
  );
}

export default App;

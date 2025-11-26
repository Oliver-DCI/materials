import React, { useState, type ChangeEvent } from "react";

const ShowInput = () => {
  const [inputText, setInputText] = useState<string>("");
  const [updatedText, setUpdatedText] = useState("");

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    //console.log(event.target.value);
    setInputText(event.target.value);
  };

  const handleOnClick = () => {
    //console.log("Du hast mich geklickt!");
    setUpdatedText(inputText);
  };
  return (
    <div className="bg-gray-400 p-10">
      <h2 className="text-2xl pb-2">Zustansänderung Schauen</h2>
      <div className="flex flex-col space-y-3">
        <div>
          <input
            type="text"
            id="inputText"
            className="bg-white"
            onChange={handleInputChange}
            placeholder="write yout Text"
          />
          <button
            className="bg-blue-700 text-white px-2 rounded"
            onClick={handleOnClick}
          >
            update
          </button>
        </div>
        <p>Input-Text:{inputText} </p>
        <p>Show-Text: {updatedText} </p>
      </div>
    </div>
  );
};

export default ShowInput;

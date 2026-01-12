import { useState } from "react";
import { useNextToBuyBook } from "../context/NextToBuyContext";

const BookToBuy = () => {
  const [text, setText] = useState("");
  const { buyList, buyListAdd, buyListRemove } = useNextToBuyBook();

  const handleAddText = () => {
    if (text.trim()) {
      buyListAdd(text);
      setText("");
    }
  };

  return (
    <div className=" min-h-screen bg-gray-50">
      <div>
        <input
          type="text"
          placeholder="enter your favorit book"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="bg-white p-1 border-2 border-blue-500 rounded"
        />
        <button
          className="bg-blue-700 text-white px-3 py-2 cursor-pointer"
          onClick={() => handleAddText()}
        >
          add Book
        </button>
      </div>
      {/* Auflisten */}
      <ul>
        {buyList.length === 0 ? (
          <p className="text-slate-700 p-4">Du hast keinen Eintrag</p>
        ) : (
          buyList.map((item) => (
            <li key={item} className="flex justify-between gap-6">
              <span>{item}</span>
              <button
                className="bg-red-400 px-3 py-1 text-white rounded"
                onClick={() => buyListRemove(item)}
              >
                {" "}
                delete
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default BookToBuy;

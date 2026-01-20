import { useNextToReadBook } from "../context/NextToReadContext";

const BookToRead = () => {
  const { readList, readListRemove } = useNextToReadBook();

  return (
    <div>
      <ul>
        {readList.length === 0 ? (
          <p className="text-slate-700 p-4">Du hast keinen Eintrag</p>
        ) : (
          readList.map((item) => (
            <li key={item.id} className="flex justify-between gap-6">
              <span>{item.book}</span>
              <button
                className="bg-red-400 px-3 py-1 text-white rounded"
                onClick={() => readListRemove(item.id)}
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

export default BookToRead;

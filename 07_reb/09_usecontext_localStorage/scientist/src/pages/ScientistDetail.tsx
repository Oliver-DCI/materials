/* ### Anforderung
- Daten
- useParams(), um die Id anzusprechen
- useNavigate(), 
*/
import { Link } from "react-router-dom";
import scientistData from "../data/scientists.json";
import { useParams } from "react-router-dom";
import { useNextToReadBook } from "../context/NextToReadContext";

const ScientistDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { readList, readListAdd, readListRemove } = useNextToReadBook();
  //const navigate = useNavigate();

  //### wir suchen nach Personen mithilfe seiner Id
  const person = scientistData.find((p) => p.id === Number(id));

  // #### Funktion, die Prüf, ob das Buch bereits in der Liste ist:
  const isBookInList = person
    ? readList.some((item) => item.id === person.id)
    : false;

  if (!person)
    return (
      <p className="text-lg text-gray-600 mb-8">
        Hoppla! Die von Ihnen gesuchte Person existiert nicht oder wurde
        gelöscht.
      </p>
    );

  return (
    <div className="min-h-screen flex items-center flex-col gap-4 bg-gray-200 shadow-lg p-4">
      {/* #### image */}
      <div className="max-w-lg ">
        <img
          src={person.imgUrl}
          alt={person.name}
          className="object-cover rounded-2xl"
        />
      </div>
      {/* #### button zum Main */}
      <div>
        {/* <button
          onClick={() => navigate("/")}
          className="bg-amber-600 text-white px-3 py-1 rounded"
        >
          {" "}
          zurück
        </button> */}
        <Link
          to="/"
          className="text-amber-600 font-semibold text-xl hover:underline"
        >
          ← Zurück
        </Link>
      </div>
      {/* ### */}
      <div className="">
        <h3 className="text-lg  text-gray-800 font-bold">{person.name}</h3>
        <div className="mt-1 space-y-1">
          <p className="text-sm">
            <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Profession:
            </span>
            <code className="ml-2 px-1  text-blue-700 font-mono text-xs">
              {" "}
              {person.profession}
            </code>
          </p>
          <p className="text-sm">
            <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Bereich:
            </span>
            <span className="text-sm ">{person.field}</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-2 mb-3 justify-center sm:justify-start">
          {person.traits.map((trait, index) => (
            <span
              key={index}
              className="bg-white/60 px-2 py-1 rounded text-xs font-semibold text-gray-700 border border-black/5"
            >
              {trait}
            </span>
          ))}
        </div>
        <p className="text-sm text-gray-700 leading-snug">
          <span className="font-bold">Erfolg:</span> {person.achievement}
        </p>

        {/* ### book & isbn */}
        <div className="space-y-4">
          <p className="text-sm text-gray-700 leading-snug">
            <span className="font-bold">Buch :</span> {person.book}
          </p>
          <p className="text-sm text-gray-700 leading-snug">
            <span className="font-bold">ISBN-10:</span> {person.isbn}
          </p>
        </div>
        <div className="mt-10">
          {/* <button className="px-3 py-1 bg-amber-600 text-white rounded">
            add to read | remove from the List
          </button> */}
          {isBookInList ? (
            <div className="mt-4 flex flex-col  gap-4">
              <span>√ in deiner Liste</span>
              <button
                onClick={() => readListRemove(person.id)}
                className="px-3 py-1 bg-amber-600 text-white rounded"
              >
                entfernen aus de Liste
              </button>
            </div>
          ) : (
            <button
              onClick={() => readListAdd(person)}
              className="text-blue-600 "
            >
              Lesen später
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScientistDetail;

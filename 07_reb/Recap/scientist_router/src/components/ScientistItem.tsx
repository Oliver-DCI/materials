import { Link } from "react-router-dom";
import type { Scientist } from "../helpers/types";

type ScientistItemProps = {
  person: Scientist;
};

const ScientistItem = ({ person }: ScientistItemProps) => {
  return (
    <div>
      <li
        className={`flex items-start gap-4 shadow-sm border border-gray-200 p-3 
                  ${
                    person.field === "Mathematik"
                      ? "bg-blue-100 border-blue-200 shadow-blue-100"
                      : "bg-emerald-100 border-emerald-50 shadow-emerald-100"
                  }
                `}
      >
        {/* image */}
        <div className="shrink-0">
          <img
            src={person.imgUrl}
            alt={person.name}
            className="w-24 h-36 object-cover rounded-full shadow-inner border-4 border-white"
          />
        </div>
        {/* Card text */}
        <div className="flex-1">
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
            {/*   <p className="text-sm">
              <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Bereich:
              </span>
              <span className="text-sm ">{person.field}</span>
            </p> */}
          </div>
          {/* <div className="flex flex-wrap gap-2 mb-3 justify-center sm:justify-start">
            {person.traits.map((trait, index) => (
              <span
                key={index}
                className="bg-white/60 px-2 py-1 rounded text-xs font-semibold text-gray-700 border border-black/5"
              >
                {trait}
              </span>
            ))}
          </div> */}
          {/* <p className="text-sm text-gray-700 leading-snug">
            <span className="font-bold">Erfolg:</span> {person.achievement}
          </p> */}
          <Link
            className="text-amber-600 font-semibold hover:underline"
            to={`person/${person.id}`}
          >
            More details
          </Link>
        </div>
      </li>
    </div>
  );
};

export default ScientistItem;

import type { Scientist } from "../helpers/types";

type ScientistItemProps = {
  person: Scientist;
};

const ScientistItem = ({ person }: ScientistItemProps) => {
  return (
    <li
      className={`p-6  rounded-xl  shadow-xl ${
        person.field === "Mathematik" ? "bg-blue-300" : "bg-gray-200"
      }`}
    >
      <div className="shrink-0">
        <img
          src={person.imgUrl}
          alt={person.name}
          className="w-32 object-cover border-2 border-white"
        />
      </div>
      <h3 className="text-xl font-semibold">{person.name}</h3>
      <div>{person.profession}</div>
      <div>{person.field}</div>
      <div>{person.achievement}</div>
      <div>
        {person.traits.map((item, index) => (
          <span className="p-2 text-green-600" key={index}>
            {item}
          </span>
        ))}
      </div>
    </li>
  );
};

export default ScientistItem;

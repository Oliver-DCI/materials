//import React from 'react'
/* 
person={{
          name: "Albert Einstein",
          src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Albert_Einstein_1921_by_F_Schmutzer.jpg/960px-Albert_Einstein_1921_by_F_Schmutzer.jpg",
        }}
*/
type Person = {
  name: string;
  src: string;
  profession: string;
};
type AvatarProps = {
  person: Person;
  size: number;
};

const Avatar = ({ person, size }: AvatarProps) => {
  return (
    <div className="space-y-2 bg-green-300 rounded-xl p-4">
      <img src={person.src} alt={person.name} width={size} />
      <p className="text-xl mt-2 font-bold">{person.name}</p>
      <p>
        Beruf:{" "}
        <span className="text-sm font-semibold">{person.profession}</span>
      </p>
    </div>
  );
};

export default Avatar;

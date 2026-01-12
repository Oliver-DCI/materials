//import React from 'react'
import ScientistItem from "./ScientistItem";
import type { Scientist } from "../helpers/types";

type ScientistListProps = {
  data: Scientist[];
};

const ScientistList = ({ data }: ScientistListProps) => {
  return (
    <article className="max-w-full mt-10">
      <h2 className="text-2xl font-bold">Wissenschafler</h2>
      <ul className="grid grid-cols gap-4">
        {data.map((item) => (
          <ScientistItem key={item.id} person={item} />
        ))}
      </ul>
    </article>
  );
};

export default ScientistList;

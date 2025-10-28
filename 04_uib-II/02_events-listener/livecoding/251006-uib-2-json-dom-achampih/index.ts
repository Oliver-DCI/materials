/* 
      <div class="flex justify-center aling-items-center py-4">
        <ul id="product-list">
         li....
        </ul>
      </div>

      {id: 1002, name: 'Banane', color: 'bg-yellow-400', img: '🍌', price: 0.89}
*/

// ##1. DataJson importieren
import fruitData from "./data/data.json";

interface Fruit {
  id: number;
  name: string;
  color?: string;
  img: string;
  price: number;
}

// ## 2. FruitData zur Verfügung stellen
const fruitsData: Fruit[] = fruitData as Fruit[];

// ## 3. HTML-Elementen bzw, Selektoren abrufen oder ansprechen.

// ## 4. Eltern-Element ansprechen , um darin die Kindler anzuhängen.
const parentUl = document.getElementById("product-list") as HTMLUListElement;
//console.log(parentUl);

//==========================

// ## 5. Funktion schreiben
function rendernList(): void {
  parentUl.classList.add("bg-yellow-100", "py-4", "px-10", "rounded-xl");

  if (!parentUl) {
    console.log("Parent-Elemnt gibt es nicht");
    return;
  }

  fruitData.forEach((fruit: Fruit, index: number) => {
    const listItem = document.createElement("li");
    /* listItem.textContent = "Hallo";
    parentUl.append(listItem);
    */
    // ## grobe Lösung
    /* listItem.innerHTML = `${index + 1}. 
    ${fruit.name} ${fruit.img}
    `; */

    // feine Lösung
    listItem.innerHTML = `<span class= "p-2 " > ${index + 1}. 
    ${fruit.name}</span> <span class = "text-sm bg-white p-1 rounded-xl">${
      fruit.img
    } </span>
    `;
    parentUl.append(listItem);
  });
}
rendernList();

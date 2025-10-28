// ## 1. wir legen unsere Klasse an:
export class Animal {
  name: string;
  species: string;

  // 2. Das ist unser Kontruktor
  constructor(name: string, species: string) {
    // ## 3.
    this.name = name;
    this.species = species;
  }

  // ## 4. Methoden

  getInfo(): string {
    //console.log();
    return `Hallo, ich bin ${this.name} und ich bin ein ${this.species} `;
  }
}

// #### Verebung

export class Dog extends Animal {
   constructor(name: string){
     super(name, "Hund")
   }
   // Methode
   info (): string {
      return super.getInfo();
   }

}

//  weitere Klassen können aus animal erweiteren
class Maus extends Animal {
  //...
}
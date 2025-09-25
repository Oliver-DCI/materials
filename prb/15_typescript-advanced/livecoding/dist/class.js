// ## 1. wir legen unsere Klasse an:
export class Animal {
    name;
    species;
    // 2. Das ist unser Kontruktor
    constructor(name, species) {
        // ## 3.
        this.name = name;
        this.species = species;
    }
    // ## 4. Methoden
    getInfo() {
        //console.log();
        return `Hallo, ich bin ${this.name} und ich bin ein ${this.species} `;
    }
}
// #### Verebung
export class Dog extends Animal {
    constructor(name) {
        super(name, "Hund");
    }
    // Methode
    info() {
        return super.getInfo();
    }
}
//  weitere Klassen können aus animal erweiteren
class Maus extends Animal {
}

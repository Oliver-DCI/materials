import fs from "fs";
import path from "path";

// ## Beim Dateisystem-I/O in Bun/Node.js notwendig, um den absoluten Pfad zu erreichen 
// ## Realativ zum Current Working Directory (CWD)
const CURRENT_DIR = import.meta.dir;

// ## Relativer Path für den Datenzugriff
const PRODUCTS_PATH = path.join(CURRENT_DIR, "..", "db", "products.json");

export interface Product {
  id: number;
  price: number;
  name: string;
}

// ## Diese Funktion lädt die Daten products.json aus dem Ordner  db
export function loadProduct(): Product[] {
  try {
    const stringData = fs.readFileSync(PRODUCTS_PATH, "utf-8");

    const data = JSON.parse(stringData);
    return data as Product[];
  } catch (error: any) {
    console.error(`Fehler beim Laden der Produkte: ${error.message}`);
    throw error;
  }
}

// ## Diese Funktion speichert  neues  Produkt in die Datei products.json, im dem Ordner "db"
export function saveProduct(products: Product[]): void {
  try {
    fs.mkdirSync(path.dirname(PRODUCTS_PATH), { recursive: true });

    fs.writeFileSync(PRODUCTS_PATH, JSON.stringify(products, null, 2), "utf-8");

    // ## Bestätigung bei einer neuen erfolreichen Produckterstellung
    console.log("a new Product was  saved");
  } catch (error: any) {
    console.error(`Error by saving  ${error.message}`);
    throw error;
  }
}

import { connectDB } from "@/lib/connectDb";
import { Product } from "@/models";
// #### Model.Methode();
// findAll()
// findOne({where: {email}})
// destroy()
// update()

export async function getAllProducts() {
  try {
    await connectDB();
    console.log("Mit Datenbank verbunden");
    // SELECT * FROM products;
    // ## mit { raw: true } bekommen wir reien JS-Objekt zurück
    const products = await Product.findAll({ raw: true });
    if (products.length > 0) {
      console.log("es wurden ", products.length, "Products gefunden");
    }
    return products;
  } catch (error) {
    console.log("Fehler beim Laden der Produckten");
    return [];
  }
}

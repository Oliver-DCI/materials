// SHA1
// MD5
// SHA256
import crypto from "crypto";
import { createHash } from "crypto";
import bcrypt from "bcryptjs";

const geheimText = "ich-gehe-nach&hause!1H";

const token = crypto
  .createHash("MD5") // Algorithmus
  .update(geheimText) // Das Password
  .digest("hex"); // Ausgabe im Hexa..

console.log(token);

/*
 *
 *
 */
function hashgeheimText(alg: string, geheimText: string) {
  return createHash(alg).update(geheimText).digest("hex");
}

console.log("MD5: ", hashgeheimText("md5", geheimText)); //
console.log("SHA1: ", hashgeheimText("sha1", geheimText)); //
console.log("SHA256:  ", hashgeheimText("sha256", geheimText)); //

//----------------------------
// Bank, Datenübertragung
//------------------------------
const token2 = crypto.randomBytes(16).toString("hex");

console.log(token2);

//-------------------
// Bcrypt, Argon
//----------------------

const saltRounds = 10;
console.time("Hashing-beginnt");
let password = "qand!33&GWksksieebr123456";

// ## Dieser Prozess findet beim Registrieren statt.
const hashedPassword = bcrypt.hashSync(password, saltRounds);
console.timeEnd("Hashing-beginnt");

// ## Jetzt möchte wir uns einlogen, um unsere Daten zu bekommen
//password = "solaaaaaaaaaa";
const comparePassword = bcrypt.compareSync(password, hashedPassword);
//------------ test ---------
console.log("\n######################## bcrypt ############");
console.log("hashedPassword: ", hashedPassword);
console.log("comparePassword:", comparePassword);

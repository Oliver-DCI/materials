import mongoose, { Mongoose } from "mongoose";
interface MongooseGlobal {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
}

// Globale Variable für Hot Reloading in Dev
const globalForMongoose = globalThis as unknown as {
  mongoose: MongooseGlobal;
};

/*- Verhindert doppelte Verbindung
- Funktioniert mit Hot-Reaload. , Next.js lädt Server-Code oft neue
- Einfache wiederverwendung
- LOgs nur einmal
*/
const uri = process.env.MONGODB_URL as string;
console.log(uri);

// Mit diser Funktion verwinden wir unser Projekt mit MongoDB-Compass

if (!uri) {
  throw new Error("❌ MONGODB_URL ist nicht definiert in .env.local");
}
//Next.js (im Development-Modus) lädt den Server-Code mehrfach neu (Hot-Reload).
// Dadurch wird mongoose.connect() sonst mehrfach aufgerufen, was zu Fehlern führt wie:
// Caching-Objekt im globalen Kontext
// Trying to open unclosed connection...
// 🔴 "MaxListenersExceededWarning"
//let cached = (global as any).mongoose;

/* 
- if (cached.conn)
→ Wenn bereits verbunden: keine neue Verbindung öffnen
----
 Wenn noch keine Verbindung aufgebaut wird, starten wir mongoose.connect(uri)
→ Gleichzeitig setzen wir einmal connected und error Events, damit wir Logs bekommen.
*/
const cached = globalForMongoose.mongoose || { conn: null, promise: null };

if (!globalForMongoose.mongoose) {
  globalForMongoose.mongoose = cached;
}

//#######################################
//######################################
export async function connect(): Promise<Mongoose> {
  /* 
  - if (cached.conn)
→ Wenn bereits verbunden: keine neue Verbindung öffnen
  */
  if (cached.conn) return cached.conn;

  /* 
 Wenn noch keine Verbindung aufgebaut wird, starten wir mongoose.connect(uri)
→ Gleichzeitig setzen wir einmal connected und error Events, damit wir Logs bekommen
 */
  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
      })
      .then((mongoose) => mongoose);
    // hier entsteht die Verbindung
    /* mongoose.connection.on("connected", () => {
      console.log("✅ Connected to MongoDB 🛜");
    });
    mongoose.connection.on("error", (err) => {
      console.error("❌ MongoDB connection error:", err);
    }); */
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    throw err;
  }
  return cached.conn;
}

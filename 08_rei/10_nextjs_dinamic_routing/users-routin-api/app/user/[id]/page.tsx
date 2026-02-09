import { UserType } from "@/lib/types/user";
import Link from "next/link";
import { Mail, Phone, Globe, MapPin, Building2, ArrowLeft } from "lucide-react";
import { getUserById, getUsers } from "@/lib/api/users";
import NotFoundPage from "@/components/ui/NotFoundPage";
import { notFound } from "next/navigation";

// ### 1. Typ für die Props dieses Page(der Seite)
type IdParamsProps = {
  params: Promise<{ id: string }>;
};

//######################### Best praxis
// ## Statische Pfade generieren
// ## 1. Die Liste: Next.js ruft generateStaticParams auf und erhält eine Liste von IDs (z. B. "1", "2", "3").
// ## 2. Die Schleife: Für jede dieser IDs führt Next.js deine Funktion CurrentUserProfile({ params: { id: "1" } }) einmal aus.
// ## 3. Das Abfüllen: In diesem Moment wird await getUserById("1") aufgerufen. Das Ergebnis wird genommen und fest in eine statische HTML-Datei „gegossen“.

export async function generateStaticParams() {
  // ### 1. Netx.js ruft einmalig allle Daten ab
  const users = await getUsers();

  //### 2. Die Funktion gibt ein Array von Objekten zurück. Jedes Objekt repräsentiert eine URL, die Next.js erstellen soll.
  return users.slice(1, 5).map((user) => ({
    // ### 3. HTML-Dateien "backen": Next.js nimmt jedes dieser Objekte und rendert die page.tsx für diese ID.
    // ### Typ-Sicherheit: id ist immer ein string, da URLs Text sind. Deine DB braucht vielleicht Number(id).
    id: String(user.id),
  }));
}
//#####################################
export default async function CurrentUserProfile({ params }: IdParamsProps) {
  // ### 2 Die Id aus der URL holen: Nextjs-15
  const { id } = await params;

  // ### 3. Den currentUser live von der Api abrufen
  const currentUser = await getUserById(id);

  // ### 4. Fallback, falls der User nicht gefunden wurde
  if (!currentUser) notFound();
  // ### Besser
  /* if (!currentUser) notFound();
  return (
    <>
      <NotFoundPage id={id} />
    </>
  ); */

  return (
    <main className="min-h-screen bg-slate-50 p-6 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200">
        {/* ### Header */}
        <div className="bg-slate-900 p-6 text-white text-center">
          <div className="w-20 h-20 bg-amber-400 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-slate-900">
            {currentUser.name.charAt(0)}
          </div>
          <h1 className="text-2xl font-bold">{currentUser.name}</h1>
          <p className="text-slate-400">@{currentUser.email}</p>
        </div>

        {/* ### Content */}
        <div className="p-6 space-y-6">
          {/* Kontakt-Liste */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-slate-600">
              <Mail size={18} className="text-amber-500" />
              <span className="text-sm">{currentUser.email}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <Phone size={18} className="text-amber-500" />
              <span className="text-sm">{currentUser.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <Globe size={18} className="text-amber-500" />
              <span className="text-sm">{currentUser.website}</span>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Info-Blöcke */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex gap-2">
              <MapPin size={18} className="text-slate-400 shrink-0" />
              <p className="text-xs text-slate-500 leading-tight">
                {currentUser.address.street}
                <br />
                {currentUser.address.city}
              </p>
            </div>
            <div className="flex gap-2">
              <Building2 size={18} className="text-slate-400 shrink-0" />
              <p className="text-xs text-slate-500 leading-tight font-medium">
                {currentUser.company.name}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <Link
          href="/user"
          className="flex items-center justify-center gap-2 p-4 bg-slate-50 text-slate-600 hover:text-amber-600 transition-colors text-sm font-semibold border-t border-slate-100"
        >
          <ArrowLeft size={20} /> Zurück zur Liste
        </Link>
      </div>
    </main>
  );
}

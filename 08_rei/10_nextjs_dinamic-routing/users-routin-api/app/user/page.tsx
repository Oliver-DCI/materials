import { getUsers } from "@/lib/api/users";
import { UserType } from "@/lib/types/user";
import Link from "next/link";
import { UserIcon, MailPlus } from "lucide-react";

export default async function PostPage() {
  const users: UserType[] = await getUsers();

  return (
    <section className="min-h-screen bg-gray-50 py-12 flex justify-center">
      <div className="w-full max-w-6xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Users Daten
          </h2>
          <p className="text-slate-500 mt-2">
            Verwalte deine Kontakte in der Übersicht
          </p>
        </div>

        {/* #### Das Grid: 1 Spalte auf Mobile, 2 Spalten ab 'lg' */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {users.map((user) => (
            <Link key={user.id} href={`/user/${user.id}`}>
              <article
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm 
                     hover:shadow-md hover:border-amber-400 transition-all duration-300
                     flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              >
                {/* #### Linke Seite: Name & Icon */}
                <div className="flex items-center gap-4 flex-1">
                  <div className="shrink-0 w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center">
                    <UserIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                      Name
                    </p>
                    <h3 className="text-slate-800 font-bold text-lg">
                      {user.name}
                    </h3>
                  </div>
                </div>

                {/* #### Trennlinie nur für Mobile */}
                <div className="h-px bg-slate-100 w-full sm:hidden"></div>

                {/* Rechte Seite: Email & Icon */}
                <div className="flex items-center gap-4 flex-1 sm:justify-end">
                  <div className="sm:text-right">
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                      Email
                    </p>
                    <p className="text-slate-600 font-medium break-all">
                      {user.email}
                    </p>
                  </div>
                  <div className="shrink-0 w-10 h-10 bg-blue-50 text-blue-500 rounded-lg flex items-center justify-center sm:order-last">
                    <MailPlus className="w-5 h-5" />
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

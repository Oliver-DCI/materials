// ### user/page-tsx
// ### /user/[id] -> Profilseite
// ### /user/[id]/hobbies -> Spezifische Hobby-Seite
import { User } from "@/lib/types";
import { users } from "@/lib/db/users";
import Link from "next/link";
export default function UserPage() {
  return (
    <div className="min-h-screen">
      {users.map((item) => (
        <div
          key={item.id}
          className="flex flex-col  justify-center items-center"
        >
          <Link href={`user/${item.id}`}>{item.name}</Link>
        </div>
      ))}
    </div>
  );
}

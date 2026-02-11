// src/app/(auth)/register/page.tsx
//import RegisterForm from "@/components/auth/RegisterForm";

import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 px-4 py-12">
      {/* Ein subtiles Muster im Hintergrund macht es edler */}

      <div className="relative z-10 w-full">
        <RegisterForm />
      </div>
    </div>
  );
}

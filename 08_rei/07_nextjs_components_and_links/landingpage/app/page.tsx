import Hero from "../components/Hero";
import ContactForm from "@/components/ContactForm";

export default function LandingPage() {
  return (
    <main>
      <Hero />

      {/* Sektion für das Formular auf der Landingpage */}
      <section className="py-16 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">
            Plane jetzt deine Peru-Reise
          </h2>
          {/* Einleitungstext auf der Startseite */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-6 max-w-3xl text-center">
              <h2 className="text-3xl font-bold mb-6 text-slate-800 uppercase tracking-widest">
                Warum Peru?
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                Peru ist mehr als nur Machu Picchu. Es ist das Flüstern der
                Inka-Geschichte in <strong>Cusco</strong>, die glitzernde
                Unendlichkeit des Titicacasees in <strong>Puno</strong> und die
                koloniale Eleganz der „Weißen Stadt“ <strong>Arequipa</strong>.
                Wir führen dich abseits der Touristenpfade zu den wahren Wundern
                dieses Landes.
              </p>
              <div className="flex justify-center gap-2 text-red-600 font-bold">
                <span>🏔️ Anden</span> • <span>⛵ Titicaca</span> •{" "}
                <span>🌋 Vulkane</span>
              </div>
            </div>
          </section>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}

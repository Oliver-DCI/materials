type NotFoundPageProps = {
  id: string;
};
export default function NotFoundPage({ id }: NotFoundPageProps) {
  return (
    <section className="flex flex-col items-center justify-center min-h-[60vh] w-full px-4">
      <div className="max-w-md w-full bg-white border border-red-100 shadow-xl rounded-2xl p-8 text-center">
        {/* Icon für visuelles Feedback */}
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-6">
          <span className="text-3xl text-red-600">!</span>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mb-2">
          Nicht gefunden
        </h2>

        <p className="text-slate-500 mb-8">
          Der gesuchte User mit der ID{" "}
          <span className="font-mono font-bold text-red-500">{id}</span> konnte
          im System nicht gefunden werden.
        </p>

        <a
          href="/user"
          className="inline-block bg-slate-900 hover:bg-slate-800 text-white font-medium py-2 px-6 rounded-lg transition-colors"
        >
          Zurück zur Übersicht
        </a>
      </div>
    </section>
  );
}

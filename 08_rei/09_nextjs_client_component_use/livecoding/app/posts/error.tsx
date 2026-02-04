"use client";

type ErrorProps = {
  error: Error;
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  return (
    <div className="mx-auto max-w-xl p-6 text-center">
      <h2 className="mb-2 text-xl font-semibold">Etwas ist schiefgelaufen</h2>

      <p className="mb-6 text-sm text-gray-500">{error.message}</p>

      <button
        onClick={reset}
        className="rounded bg-black px-4 py-2 text-white hover:bg-gray-800"
      >
        Erneut versuchen
      </button>
    </div>
  );
}

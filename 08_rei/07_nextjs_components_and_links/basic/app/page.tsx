"use client";
export default function page() {
  return (
    <main className="min-h-screen">
      <h2>Test</h2>
      <div>
        <button
          className="p-2 bg-amber-600 rounded cursor-pointer"
          onClick={() => alert("Hallo welt")}
        >
          send me
        </button>
      </div>
    </main>
  );
}

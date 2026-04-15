import Greet from "@/components/Greet";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex  w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-amber-300/10 ">
        <Greet name="" />
        <Greet name="Max" />
        <Greet name="David" />
      </main>
    </div>
  );
}

import DashboardGrid from "../components/DashboardGrid";

export default function DashboardPage() {
  return (
    <div className=" flex flex-col gap-5">
      <h2 className="text-3xl font-bold">Analytics Overview</h2>
      <p className="text-xl">Übersicht aller API-Daten</p>

      <DashboardGrid />
    </div>
  );
}

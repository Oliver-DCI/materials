import ScientistList from "../components/ScientistList";
import scientistData from "../data/scientists.json";
const Home = () => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gray-50">
      <ScientistList data={scientistData} />
    </div>
  );
};

export default Home;

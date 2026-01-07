import ScientistList from "../components/ScientistList";
import scientistData from "../data/scientists.json";
const Home = () => {
  return (
    <div>
      <ScientistList data={scientistData} />
    </div>
  );
};

export default Home;

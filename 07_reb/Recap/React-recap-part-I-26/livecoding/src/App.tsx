import Avatar from "./components/Avatar";
import Profile from "./components/Profile";
import ScientistList from "./components/ScientistList";

import scientists from "../src/data/scientists.json";

const App = () => {
  return (
    <main className="min-h-dvh w-full flex flex-col items-center justify-center bg-gray-50">
      <h1>mein Team!</h1>
      <div
        className="bg-gray-200 p-6 shadow-xl 
      flex flex-col gap-6
      "
      >
        {/* <img
          src="https://images.unsplash.com/photo-1691937031651-26f865ae8f08?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Papagai"
          width={100}
        /> */}

        <Avatar
          person={{
            name: "Albert Einstein",
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Albert_Einstein_1921_by_F_Schmutzer.jpg/960px-Albert_Einstein_1921_by_F_Schmutzer.jpg",
            profession: "Mathematik",
          }}
          size={100}
        />
        <Profile
          scientist={{
            name: " Car Friedrich Gauß",
            imgUrl:
              "https://upload.wikimedia.org/wikipedia/commons/9/9b/Carl_Friedrich_Gauss.jpg",
          }}
        />
        <ScientistList data = {scientists} 
        
        />
      </div>
    </main>
  );
};

export default App;

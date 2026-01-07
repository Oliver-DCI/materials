import { RouterProvider } from "react-router-dom";
import { routes } from "./helpers/routes";

const App = () => {
  /* return (
    <main className="min-h-dvh w-full flex flex-col items-center justify-center bg-gray-50">
      <h1>mein Team!</h1>
      <div
        className="bg-gray-200 p-6 shadow-xl 
      flex flex-col gap-6
      "
      >
        <ScientistList data={scientists} />
      </div>
    </main>
  ); */

  //#####
  
  return <RouterProvider router={routes} />;
};

export default App;

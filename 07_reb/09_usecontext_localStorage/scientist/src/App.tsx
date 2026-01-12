import { RouterProvider } from "react-router-dom";
import { routes } from "./helpers/routes";
import { NextToBuyProvider } from "./context/NextToBuyContext";
import { NextToReadProvider } from "./context/NextToReadContext";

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

  return (
    <NextToReadProvider>
      <NextToBuyProvider>
        <RouterProvider router={routes} />;
      </NextToBuyProvider>
    </NextToReadProvider>
  );
};

export default App;

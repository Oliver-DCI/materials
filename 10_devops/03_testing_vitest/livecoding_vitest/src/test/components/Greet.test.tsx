import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
//import Greet from "../../components/Greet";
//import userEvent from "testing-library/user-event"
import userEvent from "@testing-library/user-event";
import Greet from "@/components/Greet";

/* 
const Greet = ({ name }: GreetProsp) => {
  const [isLogedIn, setIsLoggedIn] = useState(false);
  if (name) return <h2>Hello {name}</h2>;

  if (isLogedIn) return <h2>Welcome!</h2>;

  return (
    <div>
      <button
        className="bg-yellow-700/50 px-3 py-2 rounded-xl "
        onClick={() => setIsLoggedIn(true)}
      >
        Login
      </button>
    </div>
  );
};

// http://localhost:51204/__vitest__/
*/
describe("Greet Component", () => {
  it("Falls de user nicht eingeloggt ist, dann bekommt der Besucher ein Button, wenn er drauf klick, dann wird er begrüßt", () => {
    render(<Greet name="" />);

    const button = screen.getByText(/login/i);

    expect(button).toBeInTheDocument();
    expect(button.tagName).toBe("BUTTON");
  });

  
  it("Check Title", () => {
    render(<Greet name="" />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Home" }),
    ).toBeDefined();
  });
});

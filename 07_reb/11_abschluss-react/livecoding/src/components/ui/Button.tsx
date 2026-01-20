import { useState } from "react";

type ButtonProps = {
  text?: string;
  bgAction?: string;
  textColor?: string;
};

const Button = ({
  text = "hallo",
  bgAction = "pink",
  textColor = "white",
}: ButtonProps) => {
  const [count, setCount] = useState(0);
  return (
    <button
      onClick={() => setCount((prev) => prev + 1)}
      className="px-3 py-1 rounded cursor-pointer hover:opacity-50"
      style={{ background: bgAction, color: textColor }}
    >
      {text}: {count}
    </button>
  );
};

export default Button;

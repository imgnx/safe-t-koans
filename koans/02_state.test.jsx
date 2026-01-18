import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { __, expectBlank, koan } from "./zen";

function Counter({ start = 0 }) {
  const [n, setN] = React.useState(start);
  return (
    <div>
      <div aria-label="count">{n}</div>
      <button onClick={() => setN(n + 1)}>Inc</button>
    </div>
  );
}

koan("A click turns potential into number", async () => {
  const user = userEvent.setup();
  render(<Counter start={expectBlank(__)} />);

  await user.click(screen.getByRole("button", { name: "Inc" }));
  expect(screen.getByLabelText("count")).toHaveTextContent("1");
});

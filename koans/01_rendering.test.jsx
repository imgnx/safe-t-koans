import React from "react";
import { render, screen } from "@testing-library/react";
import { __, expectBlank, koan } from "./zen";

function Greeting({ name }) {
  return <h1>Hello, {name}</h1>;
}

koan("A component speaks through its heading", () => {
  render(<Greeting name={expectBlank(__)} />);
  expect(screen.getByRole("heading")).toHaveTextContent("Hello, Donald");
});

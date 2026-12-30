import { render, screen } from "@testing-library/react";
import App from "./App";

test("shows the main sections", () => {
  render(<App />);
  ["Experience", "Projects", "Skills", "Contact"].forEach((name) => {
    expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
  });
});

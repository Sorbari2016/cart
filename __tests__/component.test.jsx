import { describe, it, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "../src/App";

describe("App testing", () => {
  it("renders the correct app heading", () => {
    render(<App />);
    expect(screen.getByRole("heading").textContent).toBe("This is the App!");
  });
});

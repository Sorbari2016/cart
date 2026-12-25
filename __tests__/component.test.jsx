import { describe, it, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  createBrowserRouter,
  createMemoryRouter,
  MemoryRouter,
  RouterProvider,
} from "react-router-dom";
import routes from "../routes/route.jsx";
import App from "../src/App.jsx";

// ROUTING TESTS
describe("Application Routing", () => {
  it("renders homepage and navigate safely", async () => {
    const router = createBrowserRouter(routes, {
      initialEntries: ["/"],
    });

    render(<RouterProvider router={router} />);

    expect(screen.getByText("Claremall")).toBeInTheDocument();
  });

  it("redirects to error page when route isnt defined", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/not-yet-defined"],
    });

    render(<RouterProvider router={router} />);

    expect(
      await screen.findByText(/Oh no, this route doesn't exist!/i),
    ).toBeInTheDocument();
  });
});

// COMPONENTS
describe("renders the Header component", () => {
  it("renders the header element", () => {
    const { container } = render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );

    expect(container.querySelector("header")).toBeInTheDocument();
  });

  it("renders clickable navigation links", () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );

    const links = screen.getAllByRole("link");
    expect(links.length).toBeGreaterThan(2);
    links.forEach((link) => {
      expect(link).toHaveAttribute("href");
    });
  });
});

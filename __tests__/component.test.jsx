import { describe, it, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  createBrowserRouter,
  createMemoryRouter,
  RouterProvider,
} from "react-router-dom";
import routes from "../routes/route.jsx";

// ROUTING TESTS
describe("Application Routing", () => {
  it("renders homepage and navigate safely", async () => {
    const router = createBrowserRouter(routes, {
      initialEntries: ["/"],
    });

    render(<RouterProvider router={router} />);

    expect(screen.getByText("This is the App!")).toBeInTheDocument();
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

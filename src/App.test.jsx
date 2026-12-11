import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import "@testing-library/jest-dom"
import App from "./App";

test("renders the main heading", () => {
    render(<App />);
    const headingElement = screen.getByText(/Testing React Components/i);
    expect(headingElement).toBeInTheDocument();
});

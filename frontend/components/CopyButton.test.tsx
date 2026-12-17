import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import CopyButton from "./CopyButton";

describe("CopyButton", () => {
  it("has visible text by default", () => {
    render(<CopyButton value="GTESTVALUE" />);

    const button = screen.getByRole("button", { name: "Copy to clipboard" });
    expect(button).toHaveTextContent("Copy");
    expect(screen.getByText("Copy")).toBeVisible();
  });

  it("uses an explicit label when one is provided", () => {
    render(<CopyButton value="GTESTVALUE" label="Copy address" />);

    expect(
      screen.getByRole("button", { name: "Copy to clipboard" }),
    ).toHaveTextContent("Copy address");
  });

  it("keeps the icon and existing accessible name alongside the text", () => {
    const { container } = render(<CopyButton value="GTESTVALUE" />);

    expect(container.querySelector("svg")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Copy to clipboard" }),
    ).toHaveAttribute("title", "Copy");
  });
});

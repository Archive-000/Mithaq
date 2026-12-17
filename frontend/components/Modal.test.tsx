import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Modal } from "./Modal";

describe("Modal", () => {
  it("calls onClose on Escape when a handler is provided", () => {
    const onClose = vi.fn();
    render(
      <Modal title="Details" onClose={onClose}>
        Body
      </Modal>,
    );

    fireEvent.keyDown(window, { key: "Escape" });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("ignores Escape when onClose is undefined", () => {
    render(
      <Modal title="Details" onClose={undefined}>
        Body
      </Modal>,
    );

    expect(() => fireEvent.keyDown(window, { key: "Escape" })).not.toThrow();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("allows onClose to be omitted entirely", () => {
    render(<Modal title="Details">Body</Modal>);

    expect(() => fireEvent.keyDown(window, { key: "Escape" })).not.toThrow();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("keeps the dialog mounted when backdrop or close button has no handler", () => {
    render(<Modal title="Details">Body</Modal>);
    const dialog = screen.getByRole("dialog");

    expect(() => fireEvent.click(dialog.parentElement!)).not.toThrow();
    expect(() =>
      fireEvent.click(screen.getByRole("button", { name: "Close" })),
    ).not.toThrow();
    expect(dialog).toBeInTheDocument();
  });
});

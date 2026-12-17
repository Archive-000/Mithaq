import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AccountSwitchBanner } from "./AccountSwitchBanner";
import { QrCodeModal } from "./QrCodeModal";

vi.mock("@/lib/wallet-context", () => ({
  useWallet: () => ({
    pendingAccountSwitch: { from: "GAAA", to: "GBBB", walletId: "w" },
    confirmAccountSwitch: vi.fn(),
    cancelAccountSwitch: vi.fn(),
  }),
}));

vi.mock("@/lib/qr", () => ({ toQrDataUrl: () => new Promise(() => {}) }));

describe("accessible names", () => {
  it("names the account switch dismiss button", () => {
    render(<AccountSwitchBanner />);
    expect(screen.getByRole("button", { name: "Dismiss account switch notice" })).toBeInTheDocument();
  });

  it("names the QR close button", async () => {
    render(<QrCodeModal title="Code" value="abc" onClose={vi.fn()} />);
    expect(await screen.findByRole("button", { name: "Close QR code" })).toBeInTheDocument();
  });
});

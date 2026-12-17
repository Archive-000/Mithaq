import { describe, expect, it } from "vitest";
import en from "../public/locales/en.json";
import { truncateWalletAddress } from "@/lib/format";

describe("wallet button labels", () => {
  it("shows an ellipsis while connecting", () => {
    expect(en.wallet.connecting.endsWith("…")).toBe(true);
  });

  it("truncates long addresses 6/4", () => {
    const address = "GABCDE" + "X".repeat(46) + "WXYZ";
    expect(truncateWalletAddress(address)).toBe("GABCDE...WXYZ");
    expect(truncateWalletAddress("GSHORT")).toBe("GSHORT");
  });
});

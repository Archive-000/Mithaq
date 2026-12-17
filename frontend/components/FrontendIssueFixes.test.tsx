import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CredentialCard } from "./CredentialCard";
import { Footer } from "./Footer";
import SubmissionHistory from "./SubmissionHistory";
import { UsageDashboard } from "./UsageDashboard";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

vi.mock("@/lib/history", () => ({
  getSubmissions: () => [],
}));

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("frontend issue fixes", () => {
  it("adds safe rel attributes to external footer links", () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => new Promise(() => {})),
    );

    const { container } = render(<Footer />);

    for (const link of container.querySelectorAll('a[target="_blank"]')) {
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  it("labels the credential status with its context", () => {
    render(
      <CredentialCard
        issuer="Test Issuer"
        type="Test Credential"
        holder="GTEST"
        fields={[]}
      />,
    );

    expect(screen.getByText("Verified credential")).toBeInTheDocument();
  });

  it("explains when there are no submissions", () => {
    render(<SubmissionHistory />);

    expect(screen.getByText("No submissions yet")).toBeInTheDocument();
  });

  it("formats missing usage counters as zero", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          scope: "self",
          windowSeconds: 60,
          limits: { perIp: 5, perWallet: 10 },
          usage: {
            ip: {
              used: undefined,
              limit: undefined,
              remaining: undefined,
              throttled: false,
              resetSeconds: 0,
              windowEnd: 0,
            },
          },
          throttled: false,
        }),
      }),
    );

    render(<UsageDashboard />);

    await screen.findByText("0 of 0 remaining");
    expect(document.body.textContent).toContain("used 0 / 0");
    expect(screen.getByText("0 of 0 remaining")).toBeInTheDocument();
  });
});

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CredentialCard } from "./CredentialCard";

describe("CredentialCard fallbacks", () => {
  it("never renders a blank issuer or type", () => {
    render(<CredentialCard issuer="  " type="" holder="GTEST" fields={[]} />);

    expect(screen.getByText("Unknown issuer")).toBeInTheDocument();
    expect(screen.getByText("Unknown credential")).toBeInTheDocument();
  });
});

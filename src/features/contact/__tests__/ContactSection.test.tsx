import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactSection } from "@/features/contact";
import { PORTFOLIO_DATA } from "@/shared/data/portfolio";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("ContactSection", () => {
  it("copia o email para a área de transferência e exibe uma mensagem de confirmação", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    const sector = PORTFOLIO_DATA.sectors.find((s) => s.id === "contato")!;
    render(<ContactSection contact={PORTFOLIO_DATA.contact} sector={sector} />);

    const copyButton = screen.getByRole("button", { name: /Copiar e-mail/i });
    await act(async () => {
      fireEvent.click(copyButton);
    });

    expect(writeText).toHaveBeenCalledWith(PORTFOLIO_DATA.contact.email);
    expect(screen.getByText(/E-mail copiado!/i)).toBeInTheDocument();
  });
});

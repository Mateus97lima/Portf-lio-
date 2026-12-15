import { cleanup, render } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RevealSection } from "@/shared/components/ui";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Testes de RevealSection", () => {
  it("Renderiza corretamente em produção e browser", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    const ssrHtml = renderToString(
      <RevealSection>
        <span>Conteúdo SSR</span>
      </RevealSection>
    );

    const mockObserver = vi.fn().mockImplementation(() => ({
      observe: vi.fn(),
      disconnect: vi.fn(),
      unobserve: vi.fn(),
    }));
    vi.stubGlobal("IntersectionObserver", mockObserver);

    const { container } = render(
      <RevealSection>
        <span>Conteúdo SSR</span>
      </RevealSection>
    );

    expect(ssrHtml).toContain("opacity-0");
    expect(container.firstElementChild).toHaveClass("opacity-0");
  });
});

import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "@/app/(home)/page";
import PublicForm from "@/app/(home)/public-form";

vi.mock("@/app/(home)/public-form", () => ({
  PublicForm: vi.fn(() => (
    <div data-testid="mock-public-form">Mock Public Form</div>
  )),
}));

describe("Home Page", () => {
  it("should render the page with correct title and description", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", { level: 1, name: /inscreva-se/i })
    ).toBeInTheDocument();

    expect(
      screen.getByText(/preencha o formulário para confirmar sua participação/i)
    ).toBeInTheDocument();
  });

  it("should render the PublicForm component inside a Card", () => {
    render(<Home />);

    const publicForm = screen.getByTestId("mock-public-form");
    expect(publicForm).toBeInTheDocument();

    const card = publicForm.closest(".relative");
    expect(card).toHaveClass(
      "rounded-xl",
      "border",
      "bg-card",
      "text-card-foreground",
      "shadow"
    );
  });

  it("should have the correct layout classes", () => {
    const { container } = render(<Home />);

    const mainElement = container.querySelector("main");
    expect(mainElement).toHaveClass(
      "container",
      "mx-auto",
      "px-4",
      "pt-16",
      "pb-6",
      "max-w-2xl"
    );
  });
});

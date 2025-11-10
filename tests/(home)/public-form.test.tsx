import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PublicForm from "@/app/(home)/public-form";
import useRegisterIntention from "@/hooks/useRegisterIntention";

vi.mock("@/hooks/useRegisterIntention");

const mockUseRegisterIntention = vi.mocked(useRegisterIntention);
const mockRegisterIntention = vi.fn();

describe("PublicForm", () => {
  const fillForm = async ({
    name = "any_name",
    email = "any_email@example.com",
    companyName = "any_company_name",
    text = "any_text",
  } = {}) => {
    const user = userEvent.setup();

    await user.type(screen.getByLabelText(/nome completo/i), name);
    await user.type(screen.getByLabelText(/email/i), email);
    await user.type(screen.getByLabelText(/nome da empresa/i), companyName);
    await user.type(
      screen.getByLabelText(/por que você quer participar do networking\?/i),
      text
    );

    return user;
  };

  beforeEach(() => {
    vi.clearAllMocks();
    mockUseRegisterIntention.mockReturnValue({
      mutateAsync: mockRegisterIntention,
    } as unknown as ReturnType<typeof useRegisterIntention>);
  });

  it("should render the form with all fields", () => {
    render(<PublicForm />);

    expect(screen.getByLabelText(/nome completo/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/nome da empresa/i)).toBeInTheDocument();
    expect(
      screen.getByLabelText(/por que você quer participar do networking\?/i)
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /enviar/i })).toBeInTheDocument();
  });

  it("should show validation errors for empty form submission", async () => {
    render(<PublicForm />);

    fireEvent.click(screen.getByRole("button", { name: /enviar/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/o nome deve ter pelo menos 2 caracteres/i)
      ).toBeInTheDocument();
      expect(
        screen.getByText(/por favor, insira um e-mail válido/i)
      ).toBeInTheDocument();
      expect(
        screen.getByText(/o nome da empresa deve ter pelo menos 2 caracteres/i)
      ).toBeInTheDocument();
      expect(
        screen.getByText(/a mensagem deve ter pelo menos 10 caracteres/i)
      ).toBeInTheDocument();
    });
  });

  it("should show error for invalid email format", async () => {
    render(<PublicForm />);

    await userEvent.type(screen.getByLabelText(/email/i), "invalid-email");
    fireEvent.click(screen.getByRole("button", { name: /enviar/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/por favor, insira um e-mail válido/i)
      ).toBeInTheDocument();
    });
  });

  it("should submit the form with valid data", async () => {
    const formData = {
      name: "any_name",
      email: "any_email@example.com",
      companyName: "any_company_name",
      text: "any_text",
    };

    mockRegisterIntention.mockResolvedValueOnce({});

    render(<PublicForm />);

    const user = await fillForm(formData);
    await user.click(screen.getByRole("button", { name: /enviar/i }));

    await waitFor(() => {
      expect(mockRegisterIntention).toHaveBeenCalledWith({
        name: formData.name,
        email: formData.email,
        companyName: formData.companyName,
        text: formData.text,
      });
    });

    expect(
      screen.getByLabelText<HTMLInputElement>(/nome completo/i).value
    ).toBe("");
  });

  it("should show loading state while submitting", async () => {
    let resolvePromise: (value: unknown) => void;
    const promise = new Promise<unknown>((resolve) => {
      resolvePromise = resolve;
    });

    mockRegisterIntention.mockImplementationOnce(() => promise);

    render(<PublicForm />);

    const user = await fillForm();
    await user.click(screen.getByRole("button", { name: /enviar/i }));

    expect(
      screen.getByRole("button", { name: /enviando.../i })
    ).toBeInTheDocument();
    expect(screen.getByRole("button")).toBeDisabled();

    resolvePromise!({});
    await waitFor(() => {
      expect(
        screen.queryByRole("button", { name: /enviando.../i })
      ).not.toBeInTheDocument();
    });
  });

  it("should show API error message when submission fails", async () => {
    const errorMessage = "Network error";
    mockRegisterIntention.mockRejectedValueOnce(new Error(errorMessage));

    render(<PublicForm />);

    const user = await fillForm();
    await user.click(screen.getByRole("button", { name: /enviar/i }));

    await waitFor(() => {
      expect(screen.getByText(errorMessage)).toBeInTheDocument();
    });
  });
});

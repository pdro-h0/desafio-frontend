/* eslint-disable @typescript-eslint/no-explicit-any */
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useRegisterMember } from "@/hooks/useRegisterMember";
import RegisterPage from "@/app/member/register/page";

vi.mock("@/hooks/useRegisterMember", () => ({
  useRegisterMember: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: vi.fn(() => ({
    push: vi.fn(),
  })),
}));

describe("RegisterPage", () => {
  const mockMutate = vi.fn();
  const mockUseRegisterMember = vi.mocked(useRegisterMember);
  const mockPush = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    mockUseRegisterMember.mockReturnValue({
      mutateAsync: mockMutate,
      isPending: false,
    } as any);
  });

  it("renders the registration form with all fields", () => {
    render(<RegisterPage />);

    expect(screen.getByText("Crie sua conta")).toBeInTheDocument();
    expect(screen.getByLabelText(/nome/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/senha/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /registrar/i })
    ).toBeInTheDocument();
  });

  it("shows validation errors when form is submitted empty", async () => {
    const user = userEvent.setup();
    render(<RegisterPage />);

    await user.click(screen.getByRole("button", { name: /registrar/i }));

    expect(await screen.findByText("Nome é obrigatório")).toBeInTheDocument();
    expect(await screen.findByText("Email é obrigatório")).toBeInTheDocument();
    expect(
      await screen.findByText("Senha deve ter pelo menos 7 caracteres")
    ).toBeInTheDocument();
    expect(mockMutate).not.toHaveBeenCalled();
  });

  it("shows validation error for invalid email", async () => {
    const user = userEvent.setup();
    render(<RegisterPage />);

    await user.type(screen.getByLabelText(/email/i), "invalid-email");
    await user.click(screen.getByRole("button", { name: /registrar/i }));

    expect(await screen.findByText("Email inválido")).toBeInTheDocument();
    expect(mockMutate).not.toHaveBeenCalled();
  });

  it("shows validation error for short password", async () => {
    const user = userEvent.setup();
    render(<RegisterPage />);

    await user.type(screen.getByLabelText(/senha/i), "short");
    await user.click(screen.getByRole("button", { name: /registrar/i }));

    expect(
      await screen.findByText("Senha deve ter pelo menos 7 caracteres")
    ).toBeInTheDocument();
    expect(mockMutate).not.toHaveBeenCalled();
  });

  it("submits the form with valid data", async () => {
    const user = userEvent.setup();
    mockMutate.mockResolvedValueOnce(undefined);

    render(<RegisterPage />);

    await user.type(screen.getByLabelText(/nome/i), "John Doe");
    await user.type(screen.getByLabelText(/email/i), "john@example.com");
    await user.type(screen.getByLabelText(/senha/i), "password123");
    await user.click(screen.getByRole("button", { name: /registrar/i }));

    await waitFor(() => {
      expect(mockMutate).toHaveBeenCalledWith({
        name: "John Doe",
        email: "john@example.com",
        password: "password123",
      });
    });
  });

  it("shows loading state during form submission", async () => {
    const user = userEvent.setup();

    let resolveMutate: (value?: any) => void;
    const delayedPromise = new Promise((resolve) => {
      resolveMutate = resolve;
    });

    mockMutate.mockReturnValue(delayedPromise);

    mockUseRegisterMember.mockReturnValue({
      mutateAsync: mockMutate,
      isPending: false,
    } as any);

    const { rerender } = render(<RegisterPage />);

    await user.type(screen.getByLabelText(/nome/i), "John Doe");
    await user.type(screen.getByLabelText(/email/i), "john@example.com");
    await user.type(screen.getByLabelText(/senha/i), "password123");

    const clickPromise = user.click(
      screen.getByRole("button", { name: /registrar/i })
    );

    mockUseRegisterMember.mockReturnValue({
      mutateAsync: mockMutate,
      isPending: true,
    } as any);
    rerender(<RegisterPage />);

    expect(screen.getByRole("button")).toBeDisabled();
    expect(screen.getByText(/registrando.../i)).toBeInTheDocument();

    resolveMutate!();
    await clickPromise;
  });

  it("displays API error message on registration failure", async () => {
    const user = userEvent.setup();
    const errorMessage = "Email já está em uso";
    mockMutate.mockRejectedValueOnce(new Error(errorMessage));

    render(<RegisterPage />);

    await user.type(screen.getByLabelText(/nome/i), "John Doe");
    await user.type(screen.getByLabelText(/email/i), "existing@example.com");
    await user.type(screen.getByLabelText(/senha/i), "password123");
    await user.click(screen.getByRole("button", { name: /registrar/i }));

    expect(await screen.findByText(errorMessage)).toBeInTheDocument();
  });

  it("redirects to login page on successful registration", async () => {
    const user = userEvent.setup();
    mockMutate.mockResolvedValueOnce(undefined);

    render(<RegisterPage />);

    await user.type(screen.getByLabelText(/nome/i), "John Doe");
    await user.type(screen.getByLabelText(/email/i), "john@example.com");
    await user.type(screen.getByLabelText(/senha/i), "password123");
    await user.click(screen.getByRole("button", { name: /registrar/i }));

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/member/login");
    });
  });

  it("clears form and errors on successful submission", async () => {
    const user = userEvent.setup();
    mockMutate.mockResolvedValueOnce(undefined);

    const { container } = render(<RegisterPage />);
    const nameInput = screen.getByLabelText(/nome/i) as HTMLInputElement;
    const emailInput = screen.getByLabelText(/email/i) as HTMLInputElement;
    const passwordInput = screen.getByLabelText(/senha/i) as HTMLInputElement;

    await user.type(nameInput, "John Doe");
    await user.type(emailInput, "john@example.com");
    await user.type(passwordInput, "password123");
    await user.click(screen.getByRole("button", { name: /registrar/i }));

    await waitFor(() => {
      expect(nameInput.value).toBe("");
      expect(emailInput.value).toBe("");
      expect(passwordInput.value).toBe("");
    });

    const errorMessages = container.querySelectorAll(".text-red-600");
    expect(errorMessages.length).toBe(0);
  });
});

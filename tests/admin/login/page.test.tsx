/* eslint-disable @typescript-eslint/no-explicit-any */
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useAuthenticate } from "@/hooks/useAuthenticate";
import AdminLoginPage from "@/app/admin/login/page";
import { vi, describe, it, expect, beforeEach } from "vitest";

vi.mock("@/hooks/useAuthenticate", () => ({
  useAuthenticate: vi.fn(),
}));

const mockReload = vi.fn();
Object.defineProperty(window, "location", {
  value: { reload: mockReload },
  writable: true,
});

describe("AdminLoginPage", () => {
  const mockMutate = vi.fn();
  const mockUseAuthenticate = vi.mocked(useAuthenticate);

  beforeEach(() => {
    vi.clearAllMocks();
    mockUseAuthenticate.mockReturnValue({
      mutateAsync: mockMutate,
      isPending: false,
    } as any);
  });

  it("renders the login form with all fields", () => {
    render(<AdminLoginPage />);

    expect(
      screen.getByText("Acesse sua conta de administrador")
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/senha/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /entrar/i })).toBeInTheDocument();
  });

  it("shows validation errors when form is submitted empty", async () => {
    const user = userEvent.setup();
    render(<AdminLoginPage />);

    await user.click(screen.getByRole("button", { name: /entrar/i }));

    expect(await screen.findByText("Email é obrigatório")).toBeInTheDocument();
    expect(await screen.findByText("Senha é obrigatória")).toBeInTheDocument();
    expect(mockMutate).not.toHaveBeenCalled();
  });

  it("shows validation error for invalid email", async () => {
    const user = userEvent.setup();
    render(<AdminLoginPage />);

    await user.type(screen.getByLabelText(/email/i), "invalid-email");
    await user.click(screen.getByRole("button", { name: /entrar/i }));

    expect(await screen.findByText("Email inválido")).toBeInTheDocument();
    expect(mockMutate).not.toHaveBeenCalled();
  });

  it("submits the form with valid data", async () => {
    const user = userEvent.setup();
    mockMutate.mockResolvedValueOnce(undefined);

    render(<AdminLoginPage />);

    await user.type(screen.getByLabelText(/email/i), "admin@example.com");
    await user.type(screen.getByLabelText(/senha/i), "password123");
    await user.click(screen.getByRole("button", { name: /entrar/i }));

    await waitFor(() => {
      expect(mockMutate).toHaveBeenCalledWith({
        email: "admin@example.com",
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

    mockUseAuthenticate.mockReturnValue({
      mutateAsync: mockMutate,
      isPending: false,
    } as any);

    const { rerender } = render(<AdminLoginPage />);

    await user.type(screen.getByLabelText(/email/i), "admin@example.com");
    await user.type(screen.getByLabelText(/senha/i), "password123");

    const clickPromise = user.click(
      screen.getByRole("button", { name: /entrar/i })
    );

    mockUseAuthenticate.mockReturnValue({
      mutateAsync: mockMutate,
      isPending: true,
    } as any);
    rerender(<AdminLoginPage />);

    expect(screen.getByRole("button")).toBeDisabled();
    expect(screen.getByText(/entrando.../i)).toBeInTheDocument();

    resolveMutate!();
    await clickPromise;
  });

  it("displays API error message on login failure", async () => {
    const user = userEvent.setup();
    const errorMessage = "Credenciais inválidas";
    mockMutate.mockRejectedValueOnce(new Error(errorMessage));

    render(<AdminLoginPage />);

    await user.type(screen.getByLabelText(/email/i), "wrong@example.com");
    await user.type(screen.getByLabelText(/senha/i), "wrongpassword");
    await user.click(screen.getByRole("button", { name: /entrar/i }));

    expect(await screen.findByText(errorMessage)).toBeInTheDocument();
  });

  it("reloads the page on successful login", async () => {
    const user = userEvent.setup();
    mockMutate.mockResolvedValueOnce(undefined);

    render(<AdminLoginPage />);

    await user.type(screen.getByLabelText(/email/i), "admin@example.com");
    await user.type(screen.getByLabelText(/senha/i), "password123");
    await user.click(screen.getByRole("button", { name: /entrar/i }));

    await waitFor(() => {
      expect(mockReload).toHaveBeenCalled();
    });
  });

  it("clears form and errors on successful submission", async () => {
    const user = userEvent.setup();
    mockMutate.mockResolvedValueOnce(undefined);

    const { container } = render(<AdminLoginPage />);
    const emailInput = screen.getByLabelText(/email/i) as HTMLInputElement;
    const passwordInput = screen.getByLabelText(/senha/i) as HTMLInputElement;

    await user.type(emailInput, "admin@example.com");
    await user.type(passwordInput, "password123");
    await user.click(screen.getByRole("button", { name: /entrar/i }));

    await waitFor(() => {
      expect(emailInput.value).toBe("");
      expect(passwordInput.value).toBe("");
    });

    const errorMessages = container.querySelectorAll(".text-red-600");
    expect(errorMessages.length).toBe(0);
  });
});

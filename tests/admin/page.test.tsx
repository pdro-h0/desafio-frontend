/* eslint-disable @typescript-eslint/no-explicit-any */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AdminPage from "@/app/admin/page";
import { useFetchIntentionList, Intention } from "@/hooks/useFetchIntentios";
import { useProcessIntention } from "@/hooks/useProcessIntention";

vi.mock("@/hooks/useFetchIntentios", () => ({
  useFetchIntentionList: vi.fn(),
}));
vi.mock("@/hooks/useProcessIntention", () => ({
  useProcessIntention: vi.fn(),
}));

const mockUseFetchIntentionList = vi.mocked(useFetchIntentionList);
const mockUseProcessIntention = vi.mocked(useProcessIntention);
const mockMutate = vi.fn();

const mockIntentions: Intention[] = [
  {
    id: 1,
    name: "any_name",
    email: "any_email@example.com",
    companyName: "any_company_name",
    text: "any_text",
    status: "sent",
    createdAt: "2025-10-27T10:00:00Z",
    updatedAt: "2025-10-27T10:00:00Z",
  },
];

describe("AdminPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mockUseFetchIntentionList.mockReturnValue({
      data: mockIntentions,
      isLoading: false,
      isError: false,
      error: null,
    } as any);

    mockUseProcessIntention.mockReturnValue({
      mutate: mockMutate,
      isPending: false,
    } as any);
  });

  it("should display loading state", () => {
    mockUseFetchIntentionList.mockReturnValueOnce({
      data: undefined,
      isLoading: true,
      isError: false,
      error: null,
    } as any);

    render(<AdminPage />);
    expect(screen.getByText(/carregando.../i)).toBeInTheDocument();
  });

  it("should display error state", () => {
    const errorMessage = "Failed to load";
    mockUseFetchIntentionList.mockReturnValueOnce({
      data: undefined,
      isLoading: false,
      isError: true,
      error: { message: errorMessage } as Error,
    } as any);

    render(<AdminPage />);
    expect(
      screen.getByText(
        new RegExp(`erro ao carregar dados: ${errorMessage}`, "i")
      )
    ).toBeInTheDocument();
  });

  it("should display the list of intentions", () => {
    render(<AdminPage />);

    expect(
      screen.getByRole("heading", { name: /painel administrativo/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /intenções recentes/i })
    ).toBeInTheDocument();
    expect(screen.getByText(mockIntentions[0].name)).toBeInTheDocument();
    expect(screen.getByText(mockIntentions[0].companyName)).toBeInTheDocument();
    expect(screen.getByText(mockIntentions[0].text)).toBeInTheDocument();
  });

  it("should display the correct status badge", () => {
    render(<AdminPage />);

    const statusBadge = screen.getByText(/pendente/i);
    expect(statusBadge).toHaveClass("bg-yellow-100", "text-yellow-800");
  });

  it("should call processIntention with correct parameters when approve button is clicked", async () => {
    render(<AdminPage />);

    const approveButton = screen.getByRole("button", { name: /aprovar/i });
    await userEvent.click(approveButton);

    expect(mockMutate).toHaveBeenCalledWith({
      id: mockIntentions[0].id,
      status: "approved",
    });
  });

  it("should call processIntention with correct parameters when reject button is clicked", async () => {
    render(<AdminPage />);

    const rejectButton = screen.getByRole("button", { name: /rejeitar/i });
    await userEvent.click(rejectButton);

    expect(mockMutate).toHaveBeenCalledWith({
      id: mockIntentions[0].id,
      status: "rejected",
    });
  });

  it("should disable approve button when status is approved", () => {
    const approvedIntention = {
      ...mockIntentions[0],
      status: "approved" as const,
    };
    mockUseFetchIntentionList.mockReturnValueOnce({
      data: [approvedIntention],
      isLoading: false,
      isError: false,
      error: null,
    } as any);

    render(<AdminPage />);

    const approveButton = screen.getByRole("button", { name: /aprovar/i });
    expect(approveButton).toBeDisabled();
  });

  it("should disable reject button when status is rejected", () => {
    const rejectedIntention = {
      ...mockIntentions[0],
      status: "rejected" as const,
    };
    mockUseFetchIntentionList.mockReturnValueOnce({
      data: [rejectedIntention],
      isLoading: false,
      isError: false,
      error: null,
    } as any);

    render(<AdminPage />);

    const rejectButton = screen.getByRole("button", { name: /rejeitar/i });
    expect(rejectButton).toBeDisabled();
  });
});

import { useMutation, useQueryClient } from "@tanstack/react-query";

interface ProcessIntentionParams {
  id: number;
  status: "approved" | "rejected";
}

export const useProcessIntention = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: ProcessIntentionParams) => {
      const response = await fetch(
        `http://localhost:3333/admin/applications/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(data),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message);
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["intentions"] });
    },
  });
};

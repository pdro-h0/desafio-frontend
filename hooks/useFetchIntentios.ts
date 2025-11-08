import { useQuery } from "@tanstack/react-query";

export interface Intention {
  id: number;
  name: string;
  email: string;
  companyName: string;
  text: string;
  status: "sent" | "approved" | "rejected";
  createdAt: string;
  updatedAt: string;
}

export const useFetchIntentionList = () => {
  return useQuery<Intention[]>({
    queryKey: ["intentions"],
    queryFn: async () => {
      const response = await fetch("http://localhost:3333/admin/applications", {
        credentials: "include",
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message);
      }
      const intentionsList = await response.json();
      return intentionsList;
    },
  });
};

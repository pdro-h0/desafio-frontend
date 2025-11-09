import { useMutation } from "@tanstack/react-query";

interface RegisterMemberData {
  name: string;
  email: string;
  password: string;
}

export const useRegisterMember = () => {
  return useMutation({
    mutationFn: async (data: RegisterMemberData) => {
      const response = await fetch("http://localhost:3333/members", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error);
      }
    },
  });
};

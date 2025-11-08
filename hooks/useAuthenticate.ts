import { useMutation } from "@tanstack/react-query";

interface AuthenticateData {
  email: string;
  password: string;
}

export const useAuthenticate = () => {
  return useMutation({
    mutationFn: async (data: AuthenticateData) => {
      const response = await fetch("http://localhost:3333/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error);
      }
      const tokenObj = await response.json();
      return tokenObj.token;
    },
  });
};

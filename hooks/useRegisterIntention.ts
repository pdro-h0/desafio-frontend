import { useMutation } from "@tanstack/react-query";

interface RegisterIntentionData {
  name: string;
  email: string;
  companyName: string;
  text: string;
}

const useRegisterIntention = () => {
  return useMutation({
    mutationFn: async (data: RegisterIntentionData) => {
      const response = await fetch("http://localhost:3333/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error);
      }
    },
  });
};
export default useRegisterIntention;

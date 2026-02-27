import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import type { MessageInput } from "@shared/routes";

export function useSubmitContact() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: MessageInput) => {
      const res = await fetch(api.messages.create.path, {
        method: api.messages.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to send message");
      }

      return api.messages.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Message envoyé ! 🎉",
        description: "Merci pour votre message, je vous réponds très vite.",
      });
    },
    onError: (error) => {
      toast({
        title: "Oups...",
        description: error.message || "Une erreur est survenue.",
        variant: "destructive",
      });
    },
  });
}

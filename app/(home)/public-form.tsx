"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import * as z from "zod";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2Icon } from "lucide-react";
import useRegisterIntention from "@/hooks/useRegisterIntention";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "O nome deve ter pelo menos 2 caracteres.",
  }),
  email: z.email({
    message: "Por favor, insira um e-mail válido.",
  }),
  companyName: z.string().min(2, {
    message: "O nome da empresa deve ter pelo menos 2 caracteres.",
  }),
  text: z.string().min(10, {
    message: "A mensagem deve ter pelo menos 10 caracteres.",
  }),
});

type FormValues = z.infer<typeof formSchema>;

const PublicForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiErrorMessage, setApiErrorMessage] = useState<string | undefined>(
    undefined
  );
  const { mutateAsync: registerIntention } = useRegisterIntention();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      companyName: "",
      text: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsSubmitting(true);
    try {
      await registerIntention({
        name: values.name,
        email: values.email,
        companyName: values.companyName,
        text: values.text,
      });
      form.reset();
      setApiErrorMessage(undefined);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      setApiErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="space-y-6">
      <div className="flex flex-col gap-y-2">
        <Label htmlFor="name">Nome Completo</Label>
        <Input
          type="text"
          id="name"
          placeholder="Digite seu nome"
          {...form.register("name")}
        />
        <p className="text-red-500">{form.formState.errors.name?.message}</p>
      </div>
      <div className="flex flex-col gap-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          type="email"
          id="email"
          placeholder="Digite seu email"
          {...form.register("email")}
        />
        <p className="text-red-500">{form.formState.errors.email?.message}</p>
      </div>
      <div className="flex flex-col gap-y-2">
        <Label htmlFor="companyName">Nome da Empresa</Label>
        <Input
          type="text"
          id="companyName"
          placeholder="Digite o nome da empresa"
          {...form.register("companyName")}
        />
        <p className="text-red-500">
          {form.formState.errors.companyName?.message}
        </p>
      </div>
      <div className="flex flex-col gap-y-2">
        <Label htmlFor="text">
          Por que você quer participar do networking?
        </Label>
        <Textarea
          placeholder="Digite sua mensagem"
          id="text"
          {...form.register("text")}
        />
        <p className="text-red-500">{form.formState.errors.text?.message}</p>
      </div>
      <Button
        className="w-full bg-blue-500 hover:bg-blue-700 transition-colors cursor-pointer"
        onClick={form.handleSubmit(onSubmit)}
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2Icon className="mr-2 size-5 animate-spin" />
            Enviando...
          </>
        ) : (
          "Enviar"
        )}
      </Button>
      {apiErrorMessage && <p className="text-red-500">{apiErrorMessage}</p>}
    </form>
  );
};
export default PublicForm;

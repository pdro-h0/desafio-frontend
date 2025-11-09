"use client";

import { useFetchIntentionList } from "@/hooks/useFetchIntentios";
import { useProcessIntention } from "@/hooks/useProcessIntention";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import AdminHeader from "./components/admin-header";

export default function AdminPage() {
  const {
    data: intentions,
    isLoading: isLoadingIntentions,
    isError,
    error,
  } = useFetchIntentionList();
  const { mutate: processIntention } = useProcessIntention();

  if (isLoadingIntentions) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Carregando...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-red-500">
          Erro ao carregar dados: {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <AdminHeader
        route="/admin/dashboard"
        title="Painel Administrativo"
        buttonContent="Dashboard"
      />
      <h2 className="text-2xl font-semibold mb-4">Intenções Recentes</h2>
      <div className="grid gap-6">
        {intentions?.map((intention) => (
          <Card key={intention.id} className="mb-4">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{intention.name}</CardTitle>
                  <CardDescription>{intention.companyName}</CardDescription>
                  <a
                    href={`mailto:${intention.email}`}
                    className="text-blue-600 hover:underline text-sm"
                  >
                    {intention.email}
                  </a>
                </div>
                <span
                  className={`px-2 py-1 rounded text-sm font-medium ${
                    intention.status === "approved"
                      ? "bg-green-100 text-green-800"
                      : intention.status === "rejected"
                      ? "bg-red-100 text-red-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {intention.status === "approved"
                    ? "Aprovado"
                    : intention.status === "rejected"
                    ? "Rejeitado"
                    : "Pendente"}
                </span>
              </div>
            </CardHeader>
            <CardContent className="overflow-auto">
              <p className="whitespace-pre-line">{intention.text}</p>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button
                className="cursor-pointer"
                variant="outline"
                size="sm"
                disabled={intention.status === "approved"}
                onClick={() =>
                  processIntention({ id: intention.id, status: "approved" })
                }
              >
                Aprovar
              </Button>
              <Button
                className="cursor-pointer"
                variant="destructive"
                size="sm"
                disabled={intention.status === "rejected"}
                onClick={() =>
                  processIntention({ id: intention.id, status: "rejected" })
                }
              >
                Rejeitar
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

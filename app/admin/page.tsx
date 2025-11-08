"use client";

import { useFetchIntentionList } from "@/hooks/useFetchIntentios";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useProcessIntention } from "@/hooks/useProcessIntention";

export default function AdminPage() {
  const { data, isLoading, isError, error } = useFetchIntentionList();
  const { mutate: processIntention } = useProcessIntention();

  if (isLoading) {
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
          Erro ao carregar intenções: {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8">Painel Administrativo</h1>

      <div className="grid gap-6">
        {data?.map((intention) => (
          <Card key={intention.id} className="mb-4">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{intention.name}</CardTitle>
                  <CardDescription>{intention.companyName}</CardDescription>
                  <a
                    href={`mailto:${intention.email}`}
                    className="text-blue-600 hover:underline"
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
            <CardContent>
              <p className="whitespace-pre-line">{intention.text}</p>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button
                variant="outline"
                disabled={intention.status === "approved"}
                onClick={() =>
                  processIntention({ id: intention.id, status: "approved" })
                }
              >
                Aprovar
              </Button>
              <Button
                variant="destructive"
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

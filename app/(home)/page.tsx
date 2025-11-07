import {
  Card,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import PublicForm from "./public-form";

export default function Home() {
  return (
    <main className="container mx-auto px-4 pt-16 pb-6 max-w-2xl">
      <Card>
        <CardTitle className="text-2xl font-bold text-foreground mb-1 px-6 pt-6">
          Inscreva-se
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground px-6">
          Preencha o formulário para confirmar sua participação
        </CardDescription>
        <CardContent className="pt-6">
          <PublicForm />
        </CardContent>
      </Card>
    </main>
  );
}

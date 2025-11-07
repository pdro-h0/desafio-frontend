import { Button } from "@/components/ui/button";
import {
  Card,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function Home() {
  return (
    <main className="container mx-auto px-4 pt-16 pb-6 max-w-2xl">
      <Card className="">
        <CardTitle className="text-2xl font-bold text-foreground mb-1 px-6">
          Inscreva-se
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground px-6">
          Preencha o formulário para confirmar sua participação
        </CardDescription>
        <CardContent>
          <form className="space-y-6">
            <div className="flex flex-col gap-y-2">
              <Label htmlFor="name">Nome Completo</Label>
              <Input type="text" id="name" placeholder="Digite seu nome" />
            </div>
            <div className="flex flex-col gap-y-2">
              <Label htmlFor="email">Email</Label>
              <Input type="email" id="email" placeholder="Digite seu email" />
            </div>
            <div className="flex flex-col gap-y-2">
              <Label htmlFor="company">Nome da Empresa</Label>
              <Input
                type="text"
                id="company"
                placeholder="Digite o nome da empresa"
              />
            </div>
            <div className="flex flex-col gap-y-2">
              <Label htmlFor="message">
                Por que você quer participar do networking?
              </Label>
              <Textarea placeholder="Digite sua mensagem" id="message" />
            </div>
            <Button
              className="w-full bg-blue-500 hover:bg-blue-700 transition-colors cursor-pointer"
              type="submit"
            >
              Enviar
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}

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
    <>
      <header className="border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-linear-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">D</span>
            </div>
            <h1 className="text-xl font-bold text-foreground">esafio</h1>
          </div>
        </div>
      </header>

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

      <footer className="border-t border-border mt-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-sm text-muted-foreground">
            © 2025 Desafio. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </>
  );
}

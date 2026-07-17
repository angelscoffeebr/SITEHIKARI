import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function Terms() {
  return (
    <div className="min-h-screen bg-background text-ink px-6 py-16 max-w-3xl mx-auto font-body">
      <Link to="/" className="inline-flex items-center gap-2 text-primary text-sm mb-10 lift-on-hover">
        <ArrowLeft className="h-4 w-4" /> Voltar ao site
      </Link>
      <h1 className="font-display font-bold text-3xl sm:text-4xl mb-6">Termos de Uso</h1>
      <div className="space-y-5 text-muted leading-relaxed text-sm sm:text-base">
        <p>Este site é um canal informativo e de contato da Hikari Sushi (Uruaçu - GO). Pedidos e pagamentos são processados diretamente na plataforma parceira Cardápio Web, acessada pelo botão "Fazer meu Pedido".</p>
        <p>Reservas de mesa solicitadas pelo formulário de contato estão sujeitas à confirmação e à disponibilidade do restaurante.</p>
        <p>Cardápio, preços e horário de funcionamento podem sofrer alterações sem aviso prévio. Consulte sempre o Instagram @hikar.isushi ou o WhatsApp (62) 99437-5543 para informações atualizadas.</p>
      </div>
    </div>
  )
}

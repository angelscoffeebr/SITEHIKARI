import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background text-ink px-6 py-16 max-w-3xl mx-auto font-body">
      <Link to="/" className="inline-flex items-center gap-2 text-primary text-sm mb-10 lift-on-hover">
        <ArrowLeft className="h-4 w-4" /> Voltar ao site
      </Link>
      <h1 className="font-display font-bold text-3xl sm:text-4xl mb-6">Política de Privacidade</h1>
      <div className="space-y-5 text-muted leading-relaxed text-sm sm:text-base">
        <p>A Hikari Sushi respeita a sua privacidade. Os dados enviados por meio do formulário de contato ou reserva neste site (nome, telefone, e-mail e mensagem) são usados exclusivamente para retornar o seu contato e organizar reservas ou pedidos.</p>
        <p>Não compartilhamos, vendemos ou cedemos seus dados a terceiros para fins de marketing. As informações ficam armazenadas apenas pelo tempo necessário para o atendimento da sua solicitação.</p>
        <p>Ao utilizar o botão "Fazer meu Pedido", você será redirecionado para a plataforma parceira Cardápio Web, que possui sua própria política de privacidade.</p>
        <p>Dúvidas sobre seus dados podem ser esclarecidas diretamente pelo WhatsApp (62) 99437-5543.</p>
      </div>
    </div>
  )
}

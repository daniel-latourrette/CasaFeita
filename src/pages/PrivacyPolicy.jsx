import { Link } from 'react-router-dom'
import { ArrowLeft, Sparkles } from 'lucide-react'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background text-ink">
      <div className="max-w-3xl mx-auto px-6 py-16 sm:py-24">
        <Link to="/" className="inline-flex items-center gap-2 text-primary-dark font-medium mb-10 lift-on-hover">
          <ArrowLeft className="h-4 w-4" /> Voltar ao início
        </Link>

        <div className="flex items-center gap-2 mb-8">
          <span className="h-9 w-9 rounded-full bg-primary flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-white" strokeWidth={2.2} />
          </span>
          <span className="font-display font-bold text-lg">Casa Feita</span>
        </div>

        <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight mb-4">
          Política de Privacidade
        </h1>
        <p className="font-mono text-xs uppercase tracking-widest text-muted mb-12">
          Última atualização · Julho de 2026
        </p>

        <div className="prose-casa space-y-8 text-muted leading-relaxed">
          <section>
            <h2 className="font-display font-bold text-2xl text-ink mb-3">1. Quem somos</h2>
            <p>
              A Casa Feita é uma empresa de serviços de limpeza doméstica que opera na região
              da Grande Lisboa. Levamos a privacidade dos seus dados a sério e apenas os recolhemos
              para responder ao seu pedido e prestar o serviço solicitado.
            </p>
          </section>
          <section>
            <h2 className="font-display font-bold text-2xl text-ink mb-3">2. Que dados recolhemos</h2>
            <p>
              Recolhemos apenas os dados que nos fornece através do formulário de contacto: nome,
              endereço de e-mail, número de telefone, código-postal e a mensagem com a descrição
              do serviço pretendido. Se anexar fotografias, estas são utilizadas apenas para
              preparar o orçamento.
            </p>
          </section>
          <section>
            <h2 className="font-display font-bold text-2xl text-ink mb-3">3. Como usamos os dados</h2>
            <p>
              Os seus dados são utilizados exclusivamente para o contactar acerca do seu pedido,
              elaborar orçamentos e agendar serviços. Não vendemos, alugamos nem partilhamos os
              seus dados com terceiros para fins de marketing.
            </p>
          </section>
          <section>
            <h2 className="font-display font-bold text-2xl text-ink mb-3">4. Os seus direitos (RGPD)</h2>
            <p>
              Ao abrigo do Regulamento Geral sobre a Proteção de Dados, tem o direito de aceder,
              retificar ou eliminar os seus dados a qualquer momento. Para exercer estes direitos,
              contacte-nos através de <span className="text-primary-dark">geral@casafeita.pt</span>.
            </p>
          </section>
          <section>
            <h2 className="font-display font-bold text-2xl text-ink mb-3">5. Conservação dos dados</h2>
            <p>
              Conservamos os seus dados apenas durante o tempo necessário para prestar o serviço
              e cumprir obrigações legais. Depois disso, são eliminados de forma segura.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

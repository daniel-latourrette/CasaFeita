import { Link } from 'react-router-dom'
import { ArrowLeft, Sparkles } from 'lucide-react'

export default function Terms() {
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
          Termos e Condições
        </h1>
        <p className="font-mono text-xs uppercase tracking-widest text-muted mb-12">
          Última atualização · Julho de 2026
        </p>

        <div className="space-y-8 text-muted leading-relaxed">
          <section>
            <h2 className="font-display font-bold text-2xl text-ink mb-3">1. Serviços</h2>
            <p>
              A Casa Feita presta serviços profissionais de limpeza doméstica, incluindo limpeza
              regular, limpeza profunda, limpeza pós-obras e limpeza de fim de arrendamento na
              região da Grande Lisboa. Todos os serviços são confirmados previamente por orçamento.
            </p>
          </section>
          <section>
            <h2 className="font-display font-bold text-2xl text-ink mb-3">2. Orçamentos e pagamentos</h2>
            <p>
              Os orçamentos são gratuitos e sem compromisso. O valor final é acordado antes do início
              do serviço. O pagamento é efetuado após a conclusão da limpeza, salvo acordo em contrário.
            </p>
          </section>
          <section>
            <h2 className="font-display font-bold text-2xl text-ink mb-3">3. Agendamento e cancelamento</h2>
            <p>
              Os serviços são agendados por marcação. Pedimos que qualquer cancelamento ou alteração
              seja comunicado com pelo menos 24 horas de antecedência, para que possamos reorganizar a
              agenda da equipa.
            </p>
          </section>
          <section>
            <h2 className="font-display font-bold text-2xl text-ink mb-3">4. Satisfação garantida</h2>
            <p>
              O nosso compromisso é a sua satisfação. Se não ficar satisfeito com algum ponto da limpeza,
              informe-nos no prazo de 24 horas e voltamos para o corrigir sem custos adicionais.
            </p>
          </section>
          <section>
            <h2 className="font-display font-bold text-2xl text-ink mb-3">5. Responsabilidade</h2>
            <p>
              A nossa equipa é segurada e verificada. Trabalhamos com todo o cuidado nas suas
              instalações; qualquer ocorrência deve ser comunicada de imediato para que a possamos
              resolver de forma justa e transparente.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

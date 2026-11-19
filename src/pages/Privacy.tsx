import { ChevronLeft, Headphones } from 'lucide-react';

interface LegalPageProps {
  onBack: () => void;
}

const sections = [
  {
    title: '1. Informacoes que coletamos',
    content: [
      'Coletamos apenas as informacoes necessarias para prestar o atendimento solicitado, incluindo:',
      '• Nome, idade e dados de contato fornecidos voluntariamente pelo paciente ou responsavel;',
      '• Informacoes de contato e mensagens enviadas via WhatsApp ou outros canais;',
      '• Dados tecnicos como endereco IP, tipo de navegador e dispositivo, coletados automaticamente.',
    ],
  },
  {
    title: '2. Como utilizamos suas informacoes',
    content: [
      'As informacoes coletadas sao utilizadas exclusivamente para:',
      '• Prestar o atendimento e suporte solicitados;',
      '• Agendar atendimentos, emitir documentos e orientar sobre servicos;',
      '• Cumprir obrigacoes legais e regulamentarias aplicaveis.',
    ],
  },
  {
    title: '3. Compartilhamento de dados',
    content: [
      'Nao vendemos, alugamos ou comercializamos seus dados pessoais. As informacoes podem ser compartilhadas apenas:',
      '• Com atendentes e prestadores de servicos credenciados;',
      '• Quando exigido por lei, ordem judicial ou por autoridades competentes;',
      '• Mediante consentimento explicito do titular dos dados ou responsavel.',
    ],
  },
  {
    title: '4. Seguranca das informacoes',
    content: [
      'Adotamos medidas tecnicas e organizacionais para proteger seus dados pessoais e medicos contra acesso nao autorizado, alteracao ou divulgacao indevida. Entre as medidas estao:',
      '• Criptografia de dados em transito;',
      '• Controle de acesso restrito a pessoal autorizado;',
      '• Sigilo e confidencialidade das informacoes dos usuarios.',
    ],
  },
  {
    title: '5. Seus direitos (LGPD - Lei n. 13.709/2018)',
    content: [
      'Voce tem o direito de:',
      '• Confirmar a existencia de tratamento dos seus dados;',
      '• Acessar, corrigir, atualizar ou excluir seus dados;',
      '• Solicitar a portabilidade dos dados;',
      '• Revogar o consentimento a qualquer momento.',
      'Para exercer seus direitos, entre em contato pelo WhatsApp: (13) 98152-8550.',
    ],
  },
  {
    title: '6. Retencao de dados',
    content: [
      'Mantemos seus dados pessoais apenas pelo tempo necessario para cumprir as finalidades descritas nesta politica ou conforme exigido por lei. Apos esse periodo, os dados sao excluidos de forma segura.',
    ],
  },
  {
    title: '7. Alteracoes desta politica',
    content: [
      'Esta politica pode ser atualizada periodicamente. Recomendamos que voce revise esta pagina com regularidade para se manter informado sobre quaisquer mudancas.',
    ],
  },
];

export default function Privacy({ onBack }: LegalPageProps) {
  return (
    <div className="min-h-screen bg-ink-50 flex flex-col">
      <header className="bg-brand-950 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
          <button onClick={onBack} className="flex items-center gap-1 text-brand-300 hover:text-brand-200 transition-colors font-medium text-sm">
            <ChevronLeft className="w-5 h-5" />
            Voltar
          </button>
          <h1 className="text-lg font-bold text-white">Politica de Privacidade</h1>
        </div>
      </header>
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-10">
        <div className="bg-white rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-ink-100 p-6 sm:p-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
              <Headphones className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-ink-800">Politica de Privacidade</h2>
          </div>
          <p className="text-sm text-ink-400 mb-8">Ultima atualizacao: 14 de setembro de 2026</p>
          {sections.map((section, i) => (
            <div key={i} className={i > 0 ? 'mt-8 pt-8 border-t border-ink-50' : ''}>
              <h3 className="text-lg font-bold text-ink-800 mb-3">{section.title}</h3>
              {section.content.map((line, j) => (
                <p key={j} className="text-ink-600 leading-relaxed mb-2">{line}</p>
              ))}
            </div>
          ))}
          <div className="mt-10 pt-6 border-t border-ink-100">
            <p className="text-ink-500 text-sm">
              Em caso de duvidas sobre esta Politica de Privacidade, entre em contato atraves do WhatsApp: (13) 98152-8550.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

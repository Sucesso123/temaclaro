import { ChevronLeft, Headphones } from 'lucide-react';

interface LegalPageProps {
  onBack: () => void;
}

const sections = [
  {
    title: '1. Aceitacao dos termos',
    content: [
      'Ao acessar e utilizar este site, voce concorda com estes Termos de Uso. Caso nao concorde com qualquer um dos termos, por favor nao utilize o site.',
    ],
  },
  {
    title: '2. Descricao do servico',
    content: [
      'Este site oferece uma central de atendimento online para usuarios com canais de comunicacao via WhatsApp para suporte, solicitacao de 2ª via de boleto, negociacao de debitos e atendimento direto. O atendimento e prestado por atendentes qualificados.',
    ],
  },
  {
    title: '3. Uso permitido',
    content: [
      'Voce concorda em utilizar o site apenas para fins legitimos e de acordo com a legislacao aplicavel. E proibido:',
      '• Utilizar o site para qualquer finalidade ilegal ou nao autorizada;',
      '• Tentar acessar areas restritas sem autorizacao;',
      '• Enviar conteudo ofensivo, fraudulento ou que viole direitos de terceiros;',
      '• Utilizar sistemas automatizados para sobrecarregar o site.',
    ],
  },
  {
    title: '4. Comunicacao via WhatsApp',
    content: [
      'Ao iniciar uma conversa pelo WhatsApp, voce concorda em compartilhar informacoes com nossa equipe para fins de atendimento. As conversas sao regidas tambem pela Politica de Privacidade do WhatsApp e pela nossa Politica de Privacidade.',
    ],
  },
  {
    title: '5. Propriedade intelectual',
    content: [
      'Todo o conteudo deste site, incluindo textos, imagens, logotipos e design, e de propriedade do Atendimento ao Usuario ou de seus licenciadores e esta protegido por leis de propriedade intelectual. E proibida a reproducao sem autorizacao expressa.',
    ],
  },
  {
    title: '6. Limitacao de responsabilidade',
    content: [
      'O Atendimento ao Usuario nao se responsabiliza por:',
      '• Indisponibilidade temporaria do site por questoes tecnicas;',
      '• Danos decorrentes do uso indevido do site;',
      '• Informacoes imprecisas fornecidas por terceiros.',
      'O atendimento e prestado com a maxima diligencia, mas nao garantimos resultados especificos de cada solicitacao.',
    ],
  },
  {
    title: '7. Links externos',
    content: [
      'Este site pode conter links para sites de terceiros. O Atendimento ao Usuario nao se responsabiliza pelo conteudo ou pelas praticas de privacidade desses sites.',
    ],
  },
  {
    title: '8. Alteracoes dos termos',
    content: [
      'Reservamo-nos o direito de modificar estes Termos de Uso a qualquer momento. As alteracoes entram em vigor imediatamente apos a publicacao no site.',
    ],
  },
];

export default function Terms({ onBack }: LegalPageProps) {
  return (
    <div className="min-h-screen bg-ink-50 flex flex-col">
      <header className="bg-brand-950 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
          <button onClick={onBack} className="flex items-center gap-1 text-brand-300 hover:text-brand-200 transition-colors font-medium text-sm">
            <ChevronLeft className="w-5 h-5" />
            Voltar
          </button>
          <h1 className="text-lg font-bold text-white">Termos de Uso</h1>
        </div>
      </header>
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-10">
        <div className="bg-white rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-ink-100 p-6 sm:p-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
              <Headphones className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-ink-800">Termos de Uso</h2>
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
              Em caso de duvidas sobre estes Termos de Uso, entre em contato atraves do WhatsApp: (13) 98152-8550.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

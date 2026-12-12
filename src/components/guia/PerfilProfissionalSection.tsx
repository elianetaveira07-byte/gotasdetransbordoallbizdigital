import { Link } from 'react-router-dom';
import {
  MapPin, Briefcase, Phone, Mail, FileText, ShieldCheck, Wrench, BarChart3, MessageCircle,
  UtensilsCrossed, Megaphone, Building2, Store, Workflow, TrendingUp, ChefHat, Truck, CheckCircle2,
} from 'lucide-react';
import diegoPerfil from '@/assets/diego_allas_perfil_2026.webp.asset.json';

const pilares = ['Marketing Operations', 'CRM + WhatsApp', 'Delivery & PDV', 'Mensuração & Mídia', 'IA & Automação'];

const numeros = [
  { value: '12×', label: 'faturamento diário em 90–120 dias', sub: 'negócio próprio de food service' },
  { value: '7 semanas', label: 'para implantar um setor interno de marketing do zero', sub: 'com o time treinado' },
  { value: '30 · 60 · 90', label: 'planejamento de marketing 360° por etapas', sub: 'adaptado ao diagnóstico de cada operação' },
];

const especialidades = [
  { icon: ShieldCheck, title: 'Diagnóstico, governança e recuperação', text: 'Auditoria de ativos, titularidade no CNPJ da empresa, acessos individuais e 2FA. Regularização de estruturas herdadas: sem administrador, Página presa a portfólio desconhecido, contas restritas.' },
  { icon: Wrench, title: 'Implantação técnica', text: 'Portfólio Meta, Página e Instagram, conta de anúncios, domínio, e-mail autenticado (SPF, DKIM, DMARC), site, landing pages e Google Perfil.' },
  { icon: BarChart3, title: 'Dados e mensuração', text: 'GTM, GA4, Pixel e API de Conversões, UTMs, Search Console e consentimento (LGPD), com eventos testados e sem duplicidade.' },
  { icon: MessageCircle, title: 'CRM, WhatsApp e recompra', text: 'CRM como fonte da verdade, funis e automações; WhatsApp Business e API oficial; Click-to-WhatsApp, RFV, recompra e SDR com IA e transferência para humano.' },
  { icon: UtensilsCrossed, title: 'Cardápio, delivery e PDV', text: 'Cardápio próprio com pedido direto e cupom, sem comissão por pedido; PDV e comanda; delivery centralizado e marketplaces (iFood) integrados.' },
  { icon: Megaphone, title: 'Mídia, SEO local e conteúdo', text: 'Meta Ads e Google Ads com leitura de resultado, SEO local + GEO, Google Perfil, avaliações, roteiros e painéis de CAC, CPL, LTV e ROI.' },
];

const experiencias = [
  { icon: Building2, period: '2026 – atual · Goiânia', role: 'Analista de Marketing — Associação de Proteção Veicular', note: 'empresa em sigilo', items: [
    'Setor interno de marketing implantado do zero em 7 semanas: acessos recuperados, Google Perfil verificado, Google Ads regularizado e Meta Ads no ar.',
    'Mensuração completa (Pixel, GTM, GA4, conversões) e CRM com WhatsApp oficial, time treinado e conta com qualidade Alta.',
    '4 sistemas internos com IA sob direção humana, incluindo painel de CAC, CPL, LTV e ROI e um verificador de conformidade de conteúdo.',
  ] },
  { icon: Store, period: '2026 · planejamento documentado', role: 'Infraestrutura Digital — Projetos para Restaurantes', note: 'propostas sujeitas à aprovação · nomes preservados', items: [
    'Projeto Meta elaborado em 12 fases: segurança, portfólio, nova Página, Instagram preservado, anúncios, WhatsApps, domínio, e-mail e mensuração.',
    'Diagnóstico de busca local e plano de SEO local + GEO: correção de dados em diretórios, Google Perfil, avaliações e site com cardápio e FAQ.',
    'Proposta comercial com implantação pontual, operação mensal e módulos separados de CRM, cardápio e PDV. Custos de terceiros no CNPJ do cliente, sem promessa de vendas ou posição no Google.',
  ] },
  { icon: Workflow, period: 'Projeto autoral · protótipo', role: 'Máquina de Vendas com WhatsApp e IA', note: 'demo executiva', items: [
    'Operação de ponta a ponta com o CRM como fonte da verdade: tráfego, Click-to-WhatsApp, SDR com IA, vendedor humano e retenção.',
    'Arquitetura proposta com n8n, webhooks e API oficial do WhatsApp e painel de comando. Protótipo para validação antes da implantação, não uma operação em produção.',
  ] },
];

const base = [
  { icon: TrendingUp, period: '~2 anos', role: 'Responsável por Marketing — Food Service familiar', detail: 'Faturamento diário de ~R$ 800 para R$ 5.000–10.000 (até 12×) em 90 a 120 dias, com marketing 360° offline e digital, delivery e recompra via WhatsApp.' },
  { icon: ChefHat, period: '~10 anos', role: 'Gestor de Operações — Food Service', detail: 'Cozinha, salão, compras, custos, delivery e equipes: a base que ancora cada decisão de marketing.' },
  { icon: Truck, period: '~6 anos', role: 'Logística & Supply Chain', detail: 'Planejamento, distribuição e roteirização em três empresas do setor.' },
];

const metodo = [
  { fase: 'Dias 1–30 · Fundação', text: 'Acessos e governança; Google Perfil; Pixel, GTM e GA4 com conversões; CRM com WhatsApp oficial e fluxos comerciais.' },
  { fase: 'Dias 31–60 · Aquisição', text: 'Instagram e linha editorial; Meta Ads e Google Ads com mensuração; iFood, cardápio e preço por canal; SEO local.' },
  { fase: 'Dias 61–90 · Retenção', text: 'Recompra via WhatsApp; painel de CAC, CPL, LTV e ROI; automações e agentes de IA sob direção humana.' },
];

const Tag = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-block text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-guia-blue-light text-primary mb-3">{children}</span>
);

const PerfilProfissionalSection = () => (
  <section id="perfil-profissional" className="pt-28 pb-[72px] bg-secondary/40">
    <div className="container">
      <div className="mb-14 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-10 items-center">
        <div>
          <span className="text-xs font-semibold tracking-widest uppercase text-primary bg-guia-blue-light inline-block px-3.5 py-1.5 rounded-full mb-3.5">
            Goiânia-GO · disponível
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground leading-tight">Diego Allas</h1>
          <p className="mt-2 font-serif text-xl md:text-2xl text-primary leading-snug">
            Marketing para Food Service · Infraestrutura Digital & Marketing Operations
          </p>
          <p className="mt-4 text-guia-text-muted text-base md:text-lg leading-[1.75] max-w-2xl">
            Desde 2024, estruturo, implanto e integro a infraestrutura digital de ponta a ponta: ativos no nome da
            própria empresa, mensuração, CRM, WhatsApp oficial, cardápio próprio, delivery, mídia e IA.
            Faço a operação digital funcionar de verdade.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {pilares.map((p) => (
              <span key={p} className="text-xs font-semibold rounded-full border border-primary/30 bg-card px-3 py-1 text-primary">{p}</span>
            ))}
          </div>
          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-foreground">
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" />Goiânia-GO · presencial ou híbrido</li>
            <li className="flex items-center gap-2"><Briefcase className="w-4 h-4 text-primary" />Aberto a CLT, PJ ou projeto</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" />(62) 99968-8700</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary" />anfitriaonexialista@gmail.com</li>
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="https://wa.me/5562999688700?text=Ol%C3%A1%20Diego!" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground no-underline hover:opacity-90">
              <Phone className="w-4 h-4" /> Chamar no WhatsApp
            </a>
            <Link to="/apresentacao" className="inline-flex items-center gap-2 rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary no-underline hover:bg-guia-blue-light">
              <FileText className="w-4 h-4" /> Ver caso documentado
            </Link>
          </div>
        </div>
        <div className="flex justify-center">
          <img src={diegoPerfil.url} alt="Diego Allas" className="w-full max-w-[340px] h-auto object-contain rounded-2xl shadow-guia" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        {numeros.map((n) => (
          <div key={n.value} className="bg-card rounded-lg p-6 shadow-guia border-t-[4px] border-guia-green">
            <div className="font-serif text-3xl font-semibold text-foreground mb-1">{n.value}</div>
            <div className="text-sm font-medium text-foreground">{n.label}</div>
            <div className="text-xs text-guia-text-muted mt-0.5">{n.sub}</div>
          </div>
        ))}
      </div>

      <div className="bg-card rounded-lg p-8 md:p-10 shadow-guia border-l-[5px] border-guia-amber mb-12">
        <Tag>O cenário que encontro</Tag>
        <p className="text-[0.98rem] text-guia-text-muted leading-[1.8]">
          É comum assumir uma estrutura digital desorganizada: o administrador saiu, a Página está presa a um portfólio
          que ninguém controla, contas ficam restritas sem explicação e a medição não fecha.{' '}
          <strong className="text-foreground">Ter acesso a uma Página não é controlar os ativos da empresa.</strong>{' '}
          Eu diagnostico, regularizo e entrego tudo no nome do dono, com acessos individuais e documentação.
        </p>
      </div>

      <div className="mb-12">
        <Tag>Especialidade</Tag>
        <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-6">O que eu implanto</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {especialidades.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-card rounded-lg p-6 shadow-guia">
              <div className="w-10 h-10 rounded-full bg-guia-blue-light flex items-center justify-center mb-3"><Icon className="w-5 h-5 text-primary" /></div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-1.5">{title}</h3>
              <p className="text-sm text-guia-text-muted leading-[1.7]">{text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-12">
        <Tag>Experiência recente · desde 2024</Tag>
        <div className="space-y-5">
          {experiencias.map(({ icon: Icon, period, role, note, items }) => (
            <div key={role} className="bg-card rounded-lg p-7 shadow-guia border-l-[5px] border-primary">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <Icon className="w-5 h-5 text-primary" />
                <h3 className="font-serif text-xl font-semibold text-foreground">{role}</h3>
                <span className="text-xs text-guia-text-muted">{period} · {note}</span>
              </div>
              <ul className="space-y-2">
                {items.map((it) => (
                  <li key={it} className="flex gap-2.5 text-[0.95rem] text-foreground leading-[1.6]">
                    <CheckCircle2 className="w-5 h-5 text-guia-green flex-shrink-0 mt-0.5" />{it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-12 border-y border-border py-8">
        <Tag>Suporte e implantação de sistemas</Tag>
        <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-3">Entender, configurar, treinar e acompanhar</h2>
        <p className="text-guia-text-muted leading-[1.8] max-w-3xl">
          Minha experiência também se aplica a equipes de software e atendimento: conhecer a operação do cliente,
          configurar sistemas e integrações, organizar cadastros e permissões, documentar processos e treinar quem
          vai usar a ferramenta. A entrega só faz sentido quando a equipe consegue trabalhar com ela na rotina.
        </p>
        <p className="mt-3 text-sm text-guia-text-muted leading-[1.75]">
          CRM e WhatsApp oficial com equipe treinada já fazem parte da experiência documentada.
          Cardápio próprio, PDV e delivery aparecem nos projetos como módulos previstos, implantados conforme escopo e aprovação.
        </p>
      </div>

      <div className="mb-12">
        <Tag>Método · roadmap 30 · 60 · 90</Tag>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {metodo.map((m) => (
            <div key={m.fase} className="bg-card rounded-lg p-6 shadow-guia border-t-[4px] border-guia-amber">
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">{m.fase}</h3>
              <p className="text-sm text-guia-text-muted leading-[1.7]">{m.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-guia-text-muted leading-relaxed">Roteiro de planejamento, não promessa de prazo ou resultado. A execução depende dos acessos, das aprovações e das integrações disponíveis.</p>
      </div>

      <div>
        <Tag>A base que sustenta tudo</Tag>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {base.map(({ icon: Icon, period, role, detail }) => (
            <div key={role} className="bg-card rounded-lg p-7 shadow-guia border-t-[4px] border-primary">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-full bg-guia-blue-light flex items-center justify-center"><Icon className="w-5 h-5 text-primary" /></div>
                <span className="text-xs font-bold tracking-wider uppercase text-guia-text-muted">{period}</span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground leading-snug mb-2">{role}</h3>
              <p className="text-[0.95rem] text-guia-text-muted leading-[1.7]">{detail}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-guia-text-muted mt-6">Referências, depoimentos e certificados apresentados pessoalmente.</p>
      </div>
    </div>
  </section>
);

export default PerfilProfissionalSection;

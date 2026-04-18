import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  MessageCircle, Zap, Shield, Clock, CheckCircle,
  Monitor, Cpu, HardDrive, Settings, Database,
  ChevronDown, Star, ArrowRight, Phone, Menu, X,
  Wrench, Search, RefreshCw, Package, Download
} from "lucide-react";

// ─── Animation Variants ───────────────────────────────────────────────────────

const stagger = { visible: { transition: { staggerChildren: 0.1 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

// ─── Section Wrapper ──────────────────────────────────────────────────────────

function Section({ children, className = "", id = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.section
      id={id}
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={stagger}
      className={`relative ${className}`}
    >
      {children}
    </motion.section>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const WHATSAPP = "5589994386200";
const wa = (msg = "") =>
  msg
    ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`
    : `https://wa.me/${WHATSAPP}`;

const SERVICES = [
  { icon: Search, name: "Diagnóstico", desc: "Identificamos o problema com precisão antes de qualquer intervenção.", price: "Grátis ou a partir de R$ 20", time: "Mesmo dia", gradient: "from-cyan-500 to-blue-500" },
  { icon: RefreshCw, name: "Formatação", desc: "Sistema operacional limpo, configurado e pronto para uso.", price: "A partir de R$ 110", time: "1–2 dias úteis", gradient: "from-blue-500 to-violet-500" },
  { icon: Wrench, name: "Limpeza Física", desc: "Remoção de poeira, troca de pasta térmica e verificação geral.", price: "A partir de R$ 90", time: "1 dia útil", gradient: "from-emerald-500 to-cyan-500" },
  { icon: Zap, name: "Limpeza Lógica", desc: "Otimização, desfragmentação e aceleração do sistema.", price: "A partir de R$ 75", time: "1 dia útil", gradient: "from-amber-500 to-orange-500" },
  { icon: Shield, name: "Remoção de Vírus", desc: "Eliminação completa de malwares, spywares e adwares.", price: "A partir de R$ 75", time: "1–2 dias úteis", gradient: "from-rose-500 to-pink-500" },
  { icon: Database, name: "Backup de Dados", desc: "Cópia segura dos seus arquivos antes de qualquer serviço.", price: "A partir de R$ 30 / 20 GB", time: "Mesmo dia", gradient: "from-violet-500 to-purple-500" },
  { icon: HardDrive, name: "Instalação de SSD", desc: "Troca do HD por SSD para velocidade máxima no sistema.", price: "A partir de R$ 100", time: "1 dia útil", gradient: "from-cyan-500 to-teal-500" },
  { icon: Cpu, name: "RAM + SSD", desc: "Upgrade completo: mais memória e mais velocidade juntos.", price: "A partir de R$ 116", time: "1 dia útil", gradient: "from-blue-500 to-cyan-500" },
  { icon: Download, name: "Reinstalação de Programas", desc: "Office, drivers, navegadores e todos os softwares essenciais.", price: "Sob orçamento", time: "Sob consulta", gradient: "from-indigo-500 to-blue-500" },
  { icon: Settings, name: "Manutenção Preventiva", desc: "Pacote completo para manter o equipamento saudável por mais tempo.", price: "Sob orçamento", time: "Sob consulta", gradient: "from-teal-500 to-emerald-500" },
];

const STEPS = [
  { icon: MessageCircle, title: "Fale no WhatsApp", desc: "Envie uma mensagem com o problema do seu equipamento. Respondemos rápido." },
  { icon: Monitor, title: "Descreva o Problema", desc: "Conte os detalhes. Quanto mais informações, mais preciso o diagnóstico." },
  { icon: Search, title: "Receba o Orçamento", desc: "Analisamos e enviamos um orçamento claro, sem surpresas nem letra miúda." },
  { icon: CheckCircle, title: "A HTECH Resolve", desc: "Confirmou? Vamos direto ao ponto. Rápido, profissional, sem enrolação." },
];

const PACKAGES = [
  {
    name: "Básico",
    tag: null,
    price: "A partir de R$ 110",
    features: ["Formatação completa", "Instalação do sistema operacional", "Drivers essenciais configurados", "Configuração inicial do sistema"],
    cta: "Pedir Orçamento",
    highlight: false,
  },
  {
    name: "Padrão",
    tag: "⭐ Mais popular",
    price: "A partir de R$ 190",
    features: ["Formatação completa", "Limpeza física interna", "Limpeza lógica e otimização", "Remoção de vírus e malwares", "Backup de dados", "Reinstalação de programas essenciais"],
    cta: "Escolher Padrão",
    highlight: true,
  },
  {
    name: "Completo",
    tag: null,
    price: "Sob orçamento",
    features: ["Tudo do Padrão", "Instalação de SSD (peça à parte)", "Upgrade de RAM (peça à parte)", "Manutenção preventiva", "Suporte pós-serviço via WhatsApp"],
    cta: "Montar Pacote",
    highlight: false,
  },
];

const WHYS = [
  { icon: Zap, title: "Atendimento Rápido", desc: "Respondemos no WhatsApp em minutos, não em dias." },
  { icon: MessageCircle, title: "Linguagem Simples", desc: "Sem termos técnicos desnecessários. Clareza do início ao fim." },
  { icon: Shield, title: "Orçamento Claro", desc: "Preço confirmado antes de qualquer serviço. Zero surpresa no final." },
  { icon: CheckCircle, title: "Foco em Solução", desc: "Diagnóstico correto e resolução objetiva. Sem enrolação." },
  { icon: Star, title: "Profissionalismo", desc: "Atendimento sério, pontual e com cuidado total com o equipamento." },
  { icon: Phone, title: "Suporte via WhatsApp", desc: "Acompanhe o andamento do serviço direto no chat, a qualquer hora." },
];

const FAQS = [
  { q: "Quanto custa o serviço?", a: "Os valores variam de acordo com o tipo de serviço, estado do equipamento e necessidade de peças. Trabalhamos com faixas estimadas confirmadas após o diagnóstico. Confira os serviços na seção acima para uma ideia inicial." },
  { q: "Vocês fazem orçamento grátis?", a: "Sim! O diagnóstico básico pode ser feito gratuitamente ou é abatido no valor final do serviço caso você aprove o orçamento. Você não paga nada sem saber o preço antes." },
  { q: "Vocês trabalham com peças?", a: "Trabalhamos com a instalação de peças como SSD e memória RAM. As peças são cobradas à parte e o valor é informado no orçamento antes de qualquer execução." },
  { q: "Vocês fazem solda em placa-mãe?", a: "Não. A HTECH é especializada em manutenção de software, limpeza, upgrades e serviços gerais. Não realizamos soldagem nem reparo eletrônico avançado em placa-mãe. Se precisar desse tipo de serviço, indicamos a melhor opção." },
  { q: "Quanto tempo demora o serviço?", a: "Serviços simples como diagnóstico e limpeza física costumam ser realizados no mesmo dia. Formatações e upgrades levam 1 a 2 dias úteis. Serviços mais complexos podem variar — sempre informamos o prazo antes de começar." },
  { q: "Quais formas de pagamento aceitam?", a: "Trabalhamos com Pix, dinheiro e transferência bancária. Outras formas de pagamento podem ser combinadas diretamente pelo WhatsApp." },
];

// ─── Main Component ───────────────────────────────────────────────────────────

export default function HTech() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", problem: "" });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleFormSend = () => {
    const msg = `Olá, HTECH! Me chamo ${form.name}. Meu WhatsApp é ${form.phone}. Problema: ${form.problem}`;
    window.open(wa(msg), "_blank");
  };

  return (
    <div className="min-h-screen text-white" style={{ fontFamily: "'DM Sans', sans-serif", background: "#050d1a" }}>
      {/* ── Global Styles ─────────────────────────────────────────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap');

        .font-display { font-family: 'Syne', sans-serif !important; }

        .text-gradient {
          background: linear-gradient(130deg, #22d3ee 0%, #3b82f6 60%, #8b5cf6 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .bg-grid-tech {
          background-image:
            linear-gradient(rgba(34, 211, 238, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 211, 238, 0.04) 1px, transparent 1px);
          background-size: 44px 44px;
        }

        .glass-card {
          background: rgba(255,255,255,0.03);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }

        .glow-hover { transition: box-shadow 0.3s ease; }
        .glow-hover:hover { box-shadow: 0 0 40px rgba(34,211,238,0.12); }

        .wa-pulse {
          animation: waPulse 2.2s ease-in-out infinite;
        }
        @keyframes waPulse {
          0%   { box-shadow: 0 0 0 0 rgba(34,197,94,0.55); }
          70%  { box-shadow: 0 0 0 14px rgba(34,197,94,0); }
          100% { box-shadow: 0 0 0 0 rgba(34,197,94,0); }
        }

        .dot-live {
          animation: dotLive 1.8s ease-in-out infinite;
        }
        @keyframes dotLive {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.3; }
        }

        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #050d1a; }
        ::-webkit-scrollbar-thumb { background: #22d3ee55; border-radius: 99px; }

        input:focus, textarea:focus { outline: none; }
      `}</style>

      {/* ── Header ────────────────────────────────────────────────── */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          transition: "all 0.3s ease",
          background: scrolled ? "rgba(5,13,26,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: "linear-gradient(135deg, #22d3ee, #3b82f6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Cpu size={16} color="white" />
            </div>
            <span className="font-display" style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.5 }}>
              <span className="text-gradient">H</span>
              <span style={{ color: "#fff" }}>TECH</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav style={{ display: "flex", gap: 32, alignItems: "center" }} className="hidden-mobile">
            {[["Serviços", "#serviços"], ["Pacotes", "#pacotes"], ["Sobre", "#sobre"], ["FAQ", "#faq"]].map(([label, href]) => (
              <a key={label} href={href} style={{ color: "#94a3b8", fontSize: 14, textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#22d3ee"}
                onMouseLeave={e => e.target.style.color = "#94a3b8"}>
                {label}
              </a>
            ))}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <a
              href={wa("Olá, HTECH! Gostaria de um orçamento.")}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex", alignItems: "center", gap: 8,
                background: "#22c55e", color: "#fff", fontSize: 13, fontWeight: 600,
                padding: "8px 18px", borderRadius: 999, textDecoration: "none",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#16a34a"; e.currentTarget.style.transform = "scale(1.04)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#22c55e"; e.currentTarget.style.transform = "scale(1)"; }}
              className="cta-wa"
            >
              <MessageCircle size={14} />
              WhatsApp
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer", padding: 4 }}
              className="show-mobile"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              style={{ background: "rgba(5,13,26,0.97)", borderTop: "1px solid rgba(255,255,255,0.06)", overflow: "hidden" }}
            >
              <div style={{ padding: "16px 20px", display: "flex", flexDirection: "column", gap: 4 }}>
                {[["Serviços", "#serviços"], ["Pacotes", "#pacotes"], ["Sobre", "#sobre"], ["FAQ", "#faq"]].map(([label, href]) => (
                  <a key={label} href={href} onClick={() => setMenuOpen(false)}
                    style={{ color: "#cbd5e1", fontSize: 15, padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", textDecoration: "none" }}>
                    {label}
                  </a>
                ))}
                <a
                  href={wa("Olá, HTECH!")}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#22c55e", color: "#fff", fontWeight: 600, padding: "14px 0", borderRadius: 14, textDecoration: "none", marginTop: 8 }}
                >
                  <MessageCircle size={16} />
                  Chamar no WhatsApp
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section
        className="bg-grid-tech"
        style={{
          minHeight: "100vh", display: "flex", alignItems: "center",
          paddingTop: 80, position: "relative", overflow: "hidden",
        }}
      >
        {/* Orbs */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: "15%", right: "-5%", width: 600, height: 600, background: "radial-gradient(circle, rgba(34,211,238,0.07) 0%, transparent 70%)", borderRadius: "50%" }} />
          <div style={{ position: "absolute", bottom: "10%", left: "-10%", width: 500, height: 500, background: "radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 70%)", borderRadius: "50%" }} />
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 900, height: 400, background: "radial-gradient(ellipse, rgba(139,92,246,0.04) 0%, transparent 70%)", borderRadius: "50%" }} />
        </div>

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 20px", position: "relative", zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(34,211,238,0.08)", border: "1px solid rgba(34,211,238,0.2)", color: "#22d3ee", fontSize: 13, padding: "8px 16px", borderRadius: 999, marginBottom: 32 }}
          >
            <div className="dot-live" style={{ width: 8, height: 8, background: "#22c55e", borderRadius: "50%" }} />
            Atendimento disponível agora
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display"
            style={{ fontSize: "clamp(36px, 7vw, 76px)", fontWeight: 800, lineHeight: 1.08, marginBottom: 24, letterSpacing: -2 }}
          >
            Seu notebook{" "}
            <span className="text-gradient">lento, travando</span>
            <br />
            ou com problema?
            <br />
            <span style={{ color: "#fff" }}>A HTECH resolve.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}
            style={{ color: "#94a3b8", fontSize: "clamp(16px, 2.5vw, 20px)", maxWidth: 520, marginBottom: 12, lineHeight: 1.65 }}
          >
            Diagnóstico rápido, orçamento claro e atendimento direto no WhatsApp.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.4 }}
            style={{ color: "#475569", fontSize: 14, marginBottom: 40, letterSpacing: 0.3 }}
          >
            Sem enrolação. Sem letra miúda. Só solução.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}
            style={{ display: "flex", gap: 12, flexWrap: "wrap" }}
          >
            <a
              href={wa("Olá, HTECH! Preciso de ajuda com meu equipamento.")}
              target="_blank" rel="noopener noreferrer"
              style={{
                display: "flex", alignItems: "center", gap: 10,
                background: "linear-gradient(135deg, #22d3ee, #3b82f6)",
                color: "#fff", fontWeight: 700, fontSize: 15,
                padding: "15px 28px", borderRadius: 16, textDecoration: "none",
                boxShadow: "0 16px 48px rgba(34,211,238,0.25)",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.04) translateY(-2px)"; e.currentTarget.style.boxShadow = "0 20px 60px rgba(34,211,238,0.35)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 16px 48px rgba(34,211,238,0.25)"; }}
            >
              <MessageCircle size={20} />
              Pedir orçamento no WhatsApp
            </a>
            <a
              href="#serviços"
              style={{
                display: "flex", alignItems: "center", gap: 8,
                background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                color: "#94a3b8", fontWeight: 500, fontSize: 15,
                padding: "15px 28px", borderRadius: 16, textDecoration: "none",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "#94a3b8"; }}
            >
              Ver serviços <ArrowRight size={16} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.8 }}
            style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 48 }}
          >
            {["Diagnóstico sem compromisso", "Orçamento antes de qualquer serviço", "Atendimento via WhatsApp"].map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, color: "#475569", fontSize: 13 }}>
                <CheckCircle size={14} color="#22d3ee" />
                {t}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── How It Works ──────────────────────────────────────────── */}
      <Section id="como-funciona" style={{ padding: "100px 0", background: "rgba(255,255,255,0.015)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px" }}>
          <motion.div variants={fadeUp} style={{ textAlign: "center", marginBottom: 60 }}>
            <span style={{ color: "#22d3ee", fontSize: 12, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase" }}>Como funciona</span>
            <h2 className="font-display" style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, marginTop: 12, color: "#fff", letterSpacing: -1 }}>
              Simples. Direto. Sem complicação.
            </h2>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
            {STEPS.map((step, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="glow-hover"
                style={{
                  background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 20, padding: 28, position: "relative",
                  transition: "border-color 0.3s ease",
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(34,211,238,0.3)"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"}
              >
                <span className="font-display" style={{ position: "absolute", top: 20, right: 24, fontSize: 42, fontWeight: 800, color: "rgba(255,255,255,0.04)" }}>
                  0{i + 1}
                </span>
                <div style={{
                  width: 48, height: 48, borderRadius: 14,
                  background: "linear-gradient(135deg, rgba(34,211,238,0.15), rgba(59,130,246,0.15))",
                  border: "1px solid rgba(34,211,238,0.2)",
                  display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18
                }}>
                  <step.icon size={22} color="#22d3ee" />
                </div>
                <h3 className="font-display" style={{ color: "#f1f5f9", fontSize: 17, fontWeight: 700, marginBottom: 8 }}>{step.title}</h3>
                <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.7 }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Services ──────────────────────────────────────────────── */}
      <Section id="serviços" className="bg-grid-tech" style={{ padding: "100px 0", background: "#050d1a" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px" }}>
          <motion.div variants={fadeUp} style={{ textAlign: "center", marginBottom: 60 }}>
            <span style={{ color: "#22d3ee", fontSize: 12, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase" }}>Catálogo</span>
            <h2 className="font-display" style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, marginTop: 12, color: "#fff", letterSpacing: -1 }}>
              Nossos serviços
            </h2>
            <p style={{ color: "#64748b", marginTop: 14, maxWidth: 480, margin: "14px auto 0", fontSize: 15, lineHeight: 1.7 }}>
              Peças à parte. Transparência total no orçamento. Serviço confirmado somente após sua aprovação.
            </p>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
            {SERVICES.map((s, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="glow-hover"
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 20, padding: "24px", cursor: "pointer",
                  transition: "border-color 0.3s ease",
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"}
              >
                <div style={{
                  width: 44, height: 44, borderRadius: 13,
                  background: `linear-gradient(135deg, ${s.gradient.includes("cyan") ? "rgba(34,211,238,0.25)" : s.gradient.includes("emerald") ? "rgba(16,185,129,0.25)" : s.gradient.includes("rose") ? "rgba(244,63,94,0.25)" : s.gradient.includes("amber") ? "rgba(245,158,11,0.25)" : s.gradient.includes("violet") ? "rgba(139,92,246,0.25)" : "rgba(99,102,241,0.25)"}, transparent)`,
                  border: "1px solid rgba(255,255,255,0.08)",
                  display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16
                }}>
                  <s.icon size={20} color="#22d3ee" />
                </div>
                <h3 className="font-display" style={{ color: "#f1f5f9", fontSize: 17, fontWeight: 700, marginBottom: 6 }}>{s.name}</h3>
                <p style={{ color: "#64748b", fontSize: 13.5, lineHeight: 1.65, marginBottom: 16 }}>{s.desc}</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <div>
                    <div style={{ color: "#22d3ee", fontWeight: 700, fontSize: 13 }}>{s.price}</div>
                    <div style={{ color: "#475569", fontSize: 11.5, marginTop: 2, display: "flex", alignItems: "center", gap: 4 }}>
                      <Clock size={10} /> {s.time}
                    </div>
                  </div>
                  <a
                    href={wa(`Olá, HTECH! Quero orçar: ${s.name}`)}
                    target="_blank" rel="noopener noreferrer"
                    onClick={e => e.stopPropagation()}
                    style={{
                      display: "flex", alignItems: "center", gap: 6,
                      background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                      color: "#94a3b8", fontSize: 12, fontWeight: 500, padding: "7px 14px",
                      borderRadius: 10, textDecoration: "none", transition: "all 0.2s ease"
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = "rgba(34,211,238,0.12)"; e.currentTarget.style.color = "#22d3ee"; e.currentTarget.style.borderColor = "rgba(34,211,238,0.3)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "#94a3b8"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
                  >
                    Orçamento <ArrowRight size={11} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p variants={fadeUp} style={{ textAlign: "center", color: "#334155", fontSize: 13, marginTop: 32 }}>
            * Valores são estimativas. O orçamento final é confirmado após avaliação do equipamento.
          </motion.p>
        </div>
      </Section>

      {/* ── Pricing Transparency ──────────────────────────────────── */}
      <Section style={{ padding: "80px 0", background: "rgba(255,255,255,0.015)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 20px" }}>
          <motion.div
            variants={fadeUp}
            style={{
              background: "linear-gradient(135deg, rgba(34,211,238,0.05), rgba(59,130,246,0.05))",
              border: "1px solid rgba(34,211,238,0.12)",
              borderRadius: 28, padding: "clamp(32px, 5vw, 56px)"
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <span style={{ color: "#22d3ee", fontSize: 12, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase" }}>Transparência</span>
              <h2 className="font-display" style={{ fontSize: "clamp(24px, 3.5vw, 36px)", fontWeight: 800, color: "#fff", marginTop: 12, letterSpacing: -0.5 }}>
                Como funciona o orçamento
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 28 }}>
              {[
                { icon: Search, title: "Diagnóstico sem compromisso", desc: "Avaliamos gratuitamente ou com valor abatido no serviço final." },
                { icon: Shield, title: "Sem surpresas no final", desc: "Preço confirmado antes de qualquer trabalho. Você aprova ou não, sem pressão." },
                { icon: Package, title: "Peças são cobradas à parte", desc: "SSD, RAM e demais peças têm custo separado, sempre informado previamente." },
                { icon: CheckCircle, title: "Serviço confirmado após avaliação", desc: "Nenhum serviço inicia sem sua aprovação. Você manda no processo." },
              ].map((item, i) => (
                <motion.div key={i} variants={fadeUp} style={{ display: "flex", gap: 16 }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: 12,
                    background: "rgba(34,211,238,0.1)", border: "1px solid rgba(34,211,238,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2
                  }}>
                    <item.icon size={18} color="#22d3ee" />
                  </div>
                  <div>
                    <h4 className="font-display" style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15, marginBottom: 5 }}>{item.title}</h4>
                    <p style={{ color: "#64748b", fontSize: 13.5, lineHeight: 1.65 }}>{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* ── Packages ──────────────────────────────────────────────── */}
      <Section id="pacotes" style={{ padding: "100px 0", background: "#050d1a" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px" }}>
          <motion.div variants={fadeUp} style={{ textAlign: "center", marginBottom: 60 }}>
            <span style={{ color: "#22d3ee", fontSize: 12, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase" }}>Pacotes</span>
            <h2 className="font-display" style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, color: "#fff", marginTop: 12, letterSpacing: -1 }}>
              Escolha o que faz sentido pra você
            </h2>
            <p style={{ color: "#64748b", marginTop: 14, fontSize: 15 }}>
              Peças não estão inclusas e são cobradas à parte.
            </p>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, alignItems: "center" }}>
            {PACKAGES.map((pkg, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                style={{
                  position: "relative",
                  background: pkg.highlight
                    ? "linear-gradient(135deg, rgba(34,211,238,0.07), rgba(59,130,246,0.07))"
                    : "rgba(255,255,255,0.025)",
                  border: pkg.highlight ? "2px solid rgba(34,211,238,0.35)" : "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 24, padding: "36px 28px",
                  boxShadow: pkg.highlight ? "0 24px 80px rgba(34,211,238,0.1)" : "none",
                  transition: "all 0.3s ease",
                }}
              >
                {pkg.tag && (
                  <div style={{
                    position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)",
                    background: "linear-gradient(135deg, #22d3ee, #3b82f6)",
                    color: "#fff", fontSize: 12, fontWeight: 700, padding: "5px 16px", borderRadius: 999,
                    whiteSpace: "nowrap"
                  }}>
                    {pkg.tag}
                  </div>
                )}
                <h3 className="font-display" style={{ color: "#f8fafc", fontSize: 24, fontWeight: 800, marginBottom: 8 }}>{pkg.name}</h3>
                <div style={{ fontSize: 18, fontWeight: 700, color: pkg.highlight ? "#22d3ee" : "#94a3b8", marginBottom: 28 }}>
                  {pkg.price}
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 32px", display: "flex", flexDirection: "column", gap: 12 }}>
                  {pkg.features.map((f, fi) => (
                    <li key={fi} style={{ display: "flex", alignItems: "flex-start", gap: 10, color: "#cbd5e1", fontSize: 14 }}>
                      <CheckCircle size={15} color={pkg.highlight ? "#22d3ee" : "#475569"} style={{ marginTop: 2, flexShrink: 0 }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={wa(`Olá, HTECH! Tenho interesse no pacote ${pkg.name}.`)}
                  target="_blank" rel="noopener noreferrer"
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                    width: "100%", padding: "13px 0", borderRadius: 14,
                    fontWeight: 700, fontSize: 14, textDecoration: "none",
                    background: pkg.highlight ? "linear-gradient(135deg, #22d3ee, #3b82f6)" : "rgba(255,255,255,0.07)",
                    color: pkg.highlight ? "#fff" : "#94a3b8",
                    boxShadow: pkg.highlight ? "0 8px 32px rgba(34,211,238,0.25)" : "none",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
                >
                  <MessageCircle size={15} />
                  {pkg.cta}
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Why HTECH ─────────────────────────────────────────────── */}
      <Section id="sobre" style={{ padding: "100px 0", background: "rgba(255,255,255,0.015)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px" }}>
          <motion.div variants={fadeUp} style={{ textAlign: "center", marginBottom: 60 }}>
            <span style={{ color: "#22d3ee", fontSize: 12, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase" }}>Diferenciais</span>
            <h2 className="font-display" style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, color: "#fff", marginTop: 12, letterSpacing: -1 }}>
              Por que escolher a HTECH?
            </h2>
            <p style={{ color: "#64748b", marginTop: 14, fontSize: 15, maxWidth: 440, margin: "14px auto 0" }}>
              Seu equipamento merece atendimento sério. É isso que a HTECH entrega.
            </p>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
            {WHYS.map((w, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="glow-hover"
                style={{
                  background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 20, padding: "24px 24px",
                  transition: "border-color 0.3s ease",
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(34,211,238,0.2)"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"}
              >
                <div style={{
                  width: 44, height: 44, borderRadius: 13,
                  background: "rgba(34,211,238,0.08)", border: "1px solid rgba(34,211,238,0.15)",
                  display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16
                }}>
                  <w.icon size={20} color="#22d3ee" />
                </div>
                <h3 className="font-display" style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 17, marginBottom: 8 }}>{w.title}</h3>
                <p style={{ color: "#64748b", fontSize: 13.5, lineHeight: 1.7 }}>{w.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── FAQ ───────────────────────────────────────────────────── */}
      <Section id="faq" style={{ padding: "100px 0", background: "#050d1a" }}>
        <div style={{ maxWidth: 780, margin: "0 auto", padding: "0 20px" }}>
          <motion.div variants={fadeUp} style={{ textAlign: "center", marginBottom: 60 }}>
            <span style={{ color: "#22d3ee", fontSize: 12, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase" }}>FAQ</span>
            <h2 className="font-display" style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, color: "#fff", marginTop: 12, letterSpacing: -1 }}>
              Perguntas frequentes
            </h2>
          </motion.div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {FAQS.map((faq, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                style={{
                  background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 18, overflow: "hidden",
                  transition: "border-color 0.3s ease",
                  ...(activeAccordion === i && { borderColor: "rgba(34,211,238,0.2)" })
                }}
              >
                <button
                  onClick={() => setActiveAccordion(activeAccordion === i ? null : i)}
                  style={{
                    width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "20px 24px", background: "none", border: "none", cursor: "pointer", textAlign: "left", gap: 16
                  }}
                >
                  <span className="font-display" style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15, flexGrow: 1 }}>{faq.q}</span>
                  <motion.div animate={{ rotate: activeAccordion === i ? 180 : 0 }} transition={{ duration: 0.2 }} style={{ flexShrink: 0, color: "#22d3ee" }}>
                    <ChevronDown size={20} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {activeAccordion === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      style={{ overflow: "hidden" }}
                    >
                      <p style={{
                        padding: "0 24px 20px", color: "#64748b", fontSize: 14, lineHeight: 1.75,
                        borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: 16
                      }}>
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Contact Form ──────────────────────────────────────────── */}
      <Section style={{ padding: "80px 0", background: "rgba(255,255,255,0.015)" }}>
        <div style={{ maxWidth: 560, margin: "0 auto", padding: "0 20px" }}>
          <motion.div variants={fadeUp} style={{ textAlign: "center", marginBottom: 40 }}>
            <span style={{ color: "#22d3ee", fontSize: 12, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase" }}>Contato rápido</span>
            <h2 className="font-display" style={{ fontSize: "clamp(24px, 3.5vw, 36px)", fontWeight: 800, color: "#fff", marginTop: 12, letterSpacing: -0.5 }}>
              Descreva seu problema
            </h2>
            <p style={{ color: "#64748b", marginTop: 12, fontSize: 14 }}>
              Preencha abaixo e vá direto ao WhatsApp com sua mensagem já pronta.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            style={{
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 24, padding: 32, display: "flex", flexDirection: "column", gap: 16
            }}
          >
            {[
              { label: "Seu nome", key: "name", type: "text", placeholder: "Ex: João Silva" },
              { label: "Seu WhatsApp", key: "phone", type: "tel", placeholder: "(XX) XXXXX-XXXX" },
            ].map(field => (
              <div key={field.key}>
                <label style={{ fontSize: 13, color: "#64748b", display: "block", marginBottom: 8 }}>{field.label}</label>
                <input
                  type={field.type}
                  value={form[field.key]}
                  onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                  placeholder={field.placeholder}
                  style={{
                    width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 12, padding: "12px 16px", color: "#f1f5f9", fontSize: 14,
                    transition: "border-color 0.2s", boxSizing: "border-box"
                  }}
                  onFocus={e => e.target.style.borderColor = "rgba(34,211,238,0.4)"}
                  onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
                />
              </div>
            ))}
            <div>
              <label style={{ fontSize: 13, color: "#64748b", display: "block", marginBottom: 8 }}>Qual é o problema?</label>
              <textarea
                value={form.problem}
                onChange={e => setForm({ ...form, problem: e.target.value })}
                placeholder="Ex: Notebook lento, tela travando, suspeita de vírus..."
                rows={3}
                style={{
                  width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 12, padding: "12px 16px", color: "#f1f5f9", fontSize: 14,
                  resize: "none", boxSizing: "border-box", transition: "border-color 0.2s", fontFamily: "inherit"
                }}
                onFocus={e => e.target.style.borderColor = "rgba(34,211,238,0.4)"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
              />
            </div>
            <motion.button
              onClick={handleFormSend}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                background: "linear-gradient(135deg, #22c55e, #16a34a)",
                color: "#fff", fontWeight: 700, fontSize: 15, padding: "15px 0",
                borderRadius: 14, border: "none", cursor: "pointer",
                boxShadow: "0 8px 32px rgba(34,197,94,0.25)",
              }}
            >
              <MessageCircle size={18} />
              Enviar pelo WhatsApp
            </motion.button>
          </motion.div>
        </div>
      </Section>

      {/* ── Final CTA ─────────────────────────────────────────────── */}
      <Section style={{ padding: "120px 0", background: "#050d1a", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(34,211,238,0.04), rgba(59,130,246,0.04), rgba(139,92,246,0.04))" }} />
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 900, height: 500, background: "radial-gradient(ellipse, rgba(34,211,238,0.06) 0%, transparent 70%)", borderRadius: "50%" }} />
        </div>
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 20px", textAlign: "center", position: "relative", zIndex: 1 }}>
          <motion.div variants={fadeUp}>
            <h2 className="font-display" style={{ fontSize: "clamp(36px, 6vw, 64px)", fontWeight: 800, color: "#fff", marginBottom: 20, lineHeight: 1.1, letterSpacing: -2 }}>
              Quer resolver isso{" "}
              <span className="text-gradient">sem enrolação?</span>
            </h2>
            <p style={{ color: "#64748b", fontSize: "clamp(16px, 2vw, 19px)", marginBottom: 40, lineHeight: 1.7, maxWidth: 500, margin: "0 auto 40px" }}>
              Chama a HTECH no WhatsApp agora. Diagnóstico rápido, orçamento claro, problema resolvido.
            </p>
            <motion.a
              href={wa("Olá, HTECH! Preciso de ajuda com meu equipamento. Pode me ajudar?")}
              target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: "inline-flex", alignItems: "center", gap: 12,
                background: "linear-gradient(135deg, #22c55e, #16a34a)",
                color: "#fff", fontWeight: 800, fontSize: 18,
                padding: "18px 40px", borderRadius: 20, textDecoration: "none",
                boxShadow: "0 20px 60px rgba(34,197,94,0.3)",
              }}
            >
              <MessageCircle size={22} />
              Chamar no WhatsApp agora
            </motion.a>
            <p style={{ color: "#334155", fontSize: 13, marginTop: 20 }}>
              +55 89 99438-6200 · Resposta rápida · Sem compromisso
            </p>
          </motion.div>
        </div>
      </Section>

      {/* ── Footer ────────────────────────────────────────────────── */}
      <footer style={{ background: "rgba(255,255,255,0.015)", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "48px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px", display: "flex", flexWrap: "wrap", gap: 32, justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{ width: 30, height: 30, borderRadius: 9, background: "linear-gradient(135deg, #22d3ee, #3b82f6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Cpu size={14} color="white" />
              </div>
              <span className="font-display" style={{ fontSize: 20, fontWeight: 800 }}>
                <span className="text-gradient">H</span><span style={{ color: "#fff" }}>TECH</span>
              </span>
            </div>
            <p style={{ color: "#334155", fontSize: 13, maxWidth: 260, lineHeight: 1.7 }}>
              Manutenção de computadores e notebooks. Atendimento profissional, orçamento claro.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <p style={{ color: "#1e293b", fontSize: 12 }}>⚠️ Não realizamos solda nem reparo em placa-mãe</p>
            <p style={{ color: "#1e293b", fontSize: 12 }}>⚠️ Peças e componentes são cobrados à parte</p>
            <p style={{ color: "#334155", fontSize: 12, marginTop: 4 }}>🕐 Seg–Sex 08h–18h · Sábado 08h–13h</p>
          </div>

          <div style={{ textAlign: "right" }}>
            <a
              href={wa()}
              target="_blank" rel="noopener noreferrer"
              style={{ display: "flex", alignItems: "center", gap: 8, color: "#22c55e", textDecoration: "none", fontWeight: 600, fontSize: 15, justifyContent: "flex-end", transition: "color 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.color = "#86efac"}
              onMouseLeave={e => e.currentTarget.style.color = "#22c55e"}
            >
              <MessageCircle size={16} />
              +55 89 99438-6200
            </a>
            <p style={{ color: "#1e293b", fontSize: 12, marginTop: 8 }}>
              Seu equipamento merece atendimento sério.
            </p>
          </div>
        </div>
      </footer>

      {/* ── Floating WhatsApp ─────────────────────────────────────── */}
      <motion.a
        href={wa("Olá, HTECH! Preciso de ajuda.")}
        target="_blank" rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 15 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.92 }}
        className="wa-pulse"
        aria-label="Chamar no WhatsApp"
        style={{
          position: "fixed", bottom: 24, right: 24, zIndex: 200,
          width: 58, height: 58, borderRadius: "50%",
          background: "linear-gradient(135deg, #22c55e, #16a34a)",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 8px 32px rgba(34,197,94,0.45)",
          textDecoration: "none",
        }}
      >
        <MessageCircle size={26} color="white" />
      </motion.a>

      {/* ── Responsive Helpers ────────────────────────────────────── */}
      <style>{`
        @media (min-width: 768px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
          .cta-wa { display: flex !important; }
        }
        @media (max-width: 767px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
          .cta-wa { display: none !important; }
        }
      `}</style>
    </div>
  );
}

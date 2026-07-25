import { createRoot } from "react-dom/client";
import "./styles.css";

const flow = ["Tarefa", "Agente", "Workspace isolado", "Preview", "Evidência", "Revisão"];

function Mark({ label }: { label: string }) {
  return <span className="mark" aria-hidden="true">{label}</span>;
}

function App() {
  return (
    <main>
      <nav className="nav shell" aria-label="Navegação principal">
        <a className="wordmark" href="#visao" aria-label="Dev10x">Dev10x<span>_</span></a>
        <div className="nav-links">
          <a href="#visao">Visão</a><a href="#fluxo">Fluxo</a><a href="#agentes">Agentes</a><a href="#evidencias">Evidências</a>
        </div>
        <a className="nav-cta" href="#projeto">COMEÇAR <span>↗</span></a>
      </nav>

      <section className="hero shell" id="visao" aria-labelledby="hero-title">
        <div className="eyebrow"><i /> DEV10X / SISTEMA DE EXECUÇÃO</div>
        <p className="hero-kicker">A infraestrutura para quem transforma decisões técnicas em mudanças verificáveis.</p>
        <h1 id="hero-title">Engenharia em movimento.<br /><em>Prova</em> antes da revisão.</h1>
        <div className="hero-bottom">
          <p>Dev10x organiza sessões, tarefas e workspaces para que cada etapa avance com contexto preservado — e chegue à revisão com o que comprova a mudança.</p>
          <div className="hero-actions">
            <a className="button button-main" href="#fluxo">Ver o fluxo <span aria-hidden="true">↓</span></a>
            <a className="button button-quiet" href="#projeto">Iniciar um projeto <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="telemetry" aria-label="Telemetria de execução">
          <span className="pulse" /> <b>RUN 042</b><span>contexto: preservado</span><span>estado: verificando</span><span className="telemetry-end">⌁ 00:14:32</span>
        </div>
      </section>

      <section className="signal-band" aria-label="Mensagem de produto">
        <div className="shell"><span>INTENÇÃO</span><b>→</b><strong>EXECUÇÃO COM RASTRO</strong><b>→</b><span>PROVA</span></div>
      </section>

      <section className="flow shell" id="fluxo" aria-labelledby="flow-title">
        <div className="section-meta"><span>01 / FLUXO</span><span>UMA LINHA CONTÍNUA, NÃO UMA CAIXA-PRETA</span></div>
        <div className="section-heading"><h2 id="flow-title">Da intenção à revisão</h2><p>O trabalho encontra a próxima etapa certa. Pessoas acompanham o percurso, não caçam atualizações.</p></div>
        <ol className="flow-line">
          {flow.map((item, index) => <li key={item} className={index === 4 ? "active" : ""}><span>0{index + 1}</span><b>{item}</b><i /></li>)}
        </ol>
        <div className="flow-note"><span>↳</span><p>Uma tarefa ganha um operador, um lugar para mudar o código e um registro do que foi observado.</p><code>dev10x / run / evidence-ready</code></div>
      </section>

      <section className="agents" id="agentes" aria-labelledby="agents-title">
        <div className="shell">
          <div className="section-meta light"><span>02 / AGENTES</span><span>O AGENTE CERTO PARA A FASE CERTA</span></div>
          <div className="section-heading light"><h2 id="agents-title">Três formas de<br /><em>fazer acontecer.</em></h2><p>Dev10x mantém as decisões, o histórico e o ambiente de trabalho conectados, qualquer que seja o agente em ação.</p></div>
          <div className="agent-grid">
            <article className="agent-card codex"><Mark label="C" /><span className="card-id">AGENTE / 01</span><h3>Codex</h3><p>Execução longa com objetivo claro, checkpoints e continuidade entre turnos.</p><a href="#projeto">Explorar sessões <span>↗</span></a></article>
            <article className="agent-card cursor"><Mark label="⌘" /><span className="card-id">AGENTE / 02</span><h3>Cursor</h3><p>Interação próxima ao editor para decisões que pedem mão humana no circuito.</p><a href="#projeto">Abrir no workspace <span>↗</span></a></article>
            <article className="agent-card claude"><Mark label="✦" /><span className="card-id">AGENTE / 03</span><h3>Claude</h3><p>Raciocínio e implementação coordenados para mudanças que atravessam o sistema.</p><a href="#projeto">Ver orquestração <span>↗</span></a></article>
          </div>
        </div>
      </section>

      <section className="sessions shell" aria-labelledby="sessions-title">
        <div className="session-art" aria-hidden="true"><div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="core">▶</div><span>LIVE<br />SESSION</span></div>
        <div className="session-copy"><div className="section-meta"><span>03 / SESSÕES</span><span>CONTROLE QUANDO IMPORTA</span></div><h2 id="sessions-title">Entre na conversa.<br />Deixe a execução <em>seguir.</em></h2><p>Sessões interativas são o espaço para explorar, decidir e redirecionar. Quando o escopo está claro, o orquestrador leva a tarefa adiante — com workspaces isolados e estado visível.</p><ul><li><b>01</b> Contexto ligado à tarefa</li><li><b>02</b> Execução paralela quando faz sentido</li><li><b>03</b> Preview acessível antes do handoff</li></ul></div>
      </section>

      <section className="evidence" id="evidencias" aria-labelledby="evidence-title">
        <div className="shell evidence-inner"><div><div className="section-meta"><span>04 / EVIDÊNCIAS</span><span>O QUE MUDOU, VISTO E REPRODUZÍVEL</span></div><h2 id="evidence-title">Evidência que acompanha <em>o código</em></h2></div><p>Em vez de “feito”, cada entrega carrega o sinal que uma revisão precisa para acontecer com confiança.</p></div>
        <div className="evidence-list shell">
          <article><span>01</span><h3>Testes</h3><p>Saídas reais para sustentar o comportamento esperado.</p><b>PASS <i /></b></article>
          <article><span>02</span><h3>Screenshots</h3><p>O estado visual capturado no viewport que importa.</p><b>PNG <i /></b></article>
          <article><span>03</span><h3>Vídeo</h3><p>O fluxo inteiro, gravado para revisão assíncrona.</p><b>WEBM <i /></b></article>
          <article><span>04</span><h3>Trace</h3><p>Passos, rede e diagnóstico para reproduzir sem adivinhar.</p><b>TRACE <i /></b></article>
        </div>
      </section>

      <section className="closing shell" id="projeto"><div className="closing-top"><span>PRONTO PARA O PRÓXIMO MOVIMENTO?</span><span>DEV10X / 2026</span></div><h2>Construa com<br /><em>rastro de prova.</em></h2><a className="launch" href="mailto:hello@dev10x.dev">Iniciar um projeto <span>↗</span></a></section>
      <footer className="shell"><a className="wordmark" href="#visao">Dev10x<span>_</span></a><p>Engenharia que deixa evidência.</p><span>© 2026</span></footer>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<App />);

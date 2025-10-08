import React, { useState } from 'react';
import './App.css';

function App() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [formEnviado, setFormEnviado] = useState(false);

  const toggleMenu = () => {
    setMenuAberto(!menuAberto);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormEnviado(true);
    // Aqui normalmente enviaríamos os dados do formulário
  };

  return (
    <div className="app">
      <a href="#conteudoacessivel" className="skip-link">
        Pular para o conteúdo principal
      </a>
      
      <header role="banner">
        <h1>Site Acessível - Direitos das Pessoas com Deficiência</h1>
      </header>
      
      <nav aria-label="Menu de Navegação Principal">
        <button 
          className="menu-toggle"
          aria-expanded={menuAberto}
          aria-controls="menu-principal"
          onClick={toggleMenu}
        >
          {menuAberto ? 'Fechar Menu' : 'Abrir Menu'}
        </button>
        
        <ul id="menu-principal" className={menuAberto ? 'aberto' : ''}>
          <li>
            <a href="#inicio">Início</a>
          </li>
          <li>
            <a href="#direitos">Direitos</a>
          </li>
          <li>
            <a href="#recursos">Recursos</a>
          </li>
          <li>
            <a href="#contato">Contato</a>
          </li>
        </ul>
      </nav>
      
      <main id="conteudoacessivel" role="main">
        <section id="inicio" aria-labelledby="titulo-inicio">
          <h2 id="titulo-inicio">Direitos das Pessoas com Deficiência</h2>
          <p>
            Esta página tem como objetivo disseminar informações sobre os direitos das pessoas com 
            deficiência, promovendo inclusão e acessibilidade em todos os aspectos da sociedade.
          </p>
          
          <div className="imagem-container">
            <img 
              src="https://via.placeholder.com/800x400/6a0dad/ffffff?text=Pessoas+com+deficiência+em+atividades+inclusivas" 
              alt="Grupo diversificado de pessoas com diferentes tipos de deficiência participando de atividades inclusivas"
            />
          </div>
        </section>
        
        <section id="direitos" aria-labelledby="titulo-direitos">
          <h2 id="titulo-direitos">Principais Direitos</h2>
          
          <article aria-labelledby="direito1-titulo">
            <h3 id="direito1-titulo">Acessibilidade</h3>
            <p>
              Direito de acesso a espaços públicos, transportes, informação e comunicação, 
              incluindo sistemas e tecnologias da informação e comunicação.
            </p>
          </article>
          
          <article aria-labelledby="direito2-titulo">
            <h3 id="direito2-titulo">Educação Inclusiva</h3>
            <p>
              Direito a educação inclusiva em todos os níveis, com adaptações necessárias e 
              apoio especializado quando necessário.
            </p>
          </article>
          
          <article aria-labelledby="direito3-titulo">
            <h3 id="direito3-titulo">Trabalho e Emprego</h3>
            <p>
              Direito ao trabalho em igualdade de oportunidades, com condições justas e 
              favoráveis, incluindo medidas de ação afirmativa.
            </p>
          </article>
        </section>
        
        <section id="recursos" aria-labelledby="titulo-recursos">
          <h2 id="titulo-recursos">Recursos e Materiais</h2>
          
          <div className="cards-container">
            <article className="card" aria-labelledby="recurso1-titulo">
              <h3 id="recurso1-titulo">Legislação</h3>
              <p>Conheça as leis e decretos que garantem os direitos das pessoas com deficiência.</p>
              <button 
                aria-label="Acessar informações sobre legislação de direitos das pessoas com deficiência"
              >
                Saiba Mais
              </button>
            </article>
            
            <article className="card" aria-labelledby="recurso2-titulo">
              <h3 id="recurso2-titulo">Organizações</h3>
              <p>Lista de organizações que trabalham em prol dos direitos das pessoas com deficiência.</p>
              <button 
                aria-label="Conhecer organizações de apoio às pessoas com deficiência"
              >
                Saiba Mais
              </button>
            </article>
            
            <article className="card" aria-labelledby="recurso3-titulo">
              <h3 id="recurso3-titulo">Notícias</h3>
              <p>Acompanhe as últimas notícias sobre avanços e desafios na área da inclusão.</p>
              <button 
                aria-label="Acessar notícias sobre direitos das pessoas com deficiência"
              >
                Saiba Mais
              </button>
            </article>
          </div>
        </section>
        
        <section id="contato" aria-labelledby="titulo-contato">
          <h2 id="titulo-contato">Entre em Contato</h2>
          
          {formEnviado ? (
            <div 
              className="mensagem-sucesso" 
              role="alert" 
              aria-live="polite"
            >
              <p>Obrigado pelo seu contato! Retornaremos em breve.</p>
              <button onClick={() => setFormEnviado(false)}>
                Enviar nova mensagem
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="campo-formulario">
                <label htmlFor="nome">Nome completo:</label>
                <input 
                  type="text" 
                  id="nome" 
                  name="nome" 
                  required 
                  aria-required="true"
                  aria-describedby="erro-nome"
                />
                <span id="erro-nome" className="mensagem-erro" aria-live="polite"></span>
              </div>
              
              <div className="campo-formulario">
                <label htmlFor="email">E-mail:</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  required 
                  aria-required="true"
                  aria-describedby="erro-email"
                />
                <span id="erro-email" className="mensagem-erro" aria-live="polite"></span>
              </div>
              
              <div className="campo-formulario">
                <label htmlFor="assunto">Assunto:</label>
                <select id="assunto" name="assunto" required aria-required="true">
                  <option value="">Selecione um assunto</option>
                  <option value="direitos">Direitos</option>
                  <option value="acessibilidade">Acessibilidade</option>
                  <option value="denuncia">Denúncia</option>
                  <option value="outro">Outro</option>
                </select>
              </div>
              
              <div className="campo-formulario">
                <label htmlFor="mensagem">Mensagem:</label>
                <textarea 
                  id="mensagem" 
                  name="mensagem" 
                  rows="5" 
                  required 
                  aria-required="true"
                  aria-describedby="erro-mensagem"
                ></textarea>
                <span id="erro-mensagem" className="mensagem-erro" aria-live="polite"></span>
              </div>
              
              <button type="submit">Enviar Mensagem</button>
            </form>
          )}
        </section>
      </main>
      
      <footer role="contentinfo">
        <div className="footer-content">
          <p id="copyright">&copy; 2025 Site Acessível - Direitos das Pessoas com Deficiência. Todos os direitos reservados.</p>
          <p>
            Este site foi desenvolvido seguindo as diretrizes de acessibilidade WCAG 2.1 
            para garantir acesso a todas as pessoas.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
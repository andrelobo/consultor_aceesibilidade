# Consultor de Acessibilidade Digital - MVP

## Descrição do Projeto

Este é um Produto Mínimo Viável (MVP) de um Progressive Web App (PWA) para consultoria em acessibilidade corporativa, desenvolvido para Heberton Pinheiro Treinamentos.

## Funcionalidades Implementadas

### ✅ MVP Completo
- **Landing Page Profissional** - Apresentação dos serviços e valor da consultoria
- **Checklist de Autoavaliação Interativo** - 15 perguntas divididas em 3 categorias
- **Geração de Relatório Imediato** - Pontuação e recomendações personalizadas
- **Formulário de Contato Inteligente** - Solicitação de consultoria integrada
- **PWA Configurado** - Funcionalidades offline e instalação como app

### 🎯 Categorias de Avaliação
1. **Acessibilidade Física** (5 perguntas) - Estrutura, acessos e instalações
2. **Acessibilidade Digital** (5 perguntas) - Websites, sistemas e conteúdo
3. **Acessibilidade de Comunicação/RH** (5 perguntas) - Processos e inclusão

### 🛠️ Tecnologias Utilizadas
- **Frontend**: HTML5, CSS3 (Tailwind), JavaScript ES6+
- **PWA**: Service Worker, Web App Manifest
- **Bibliotecas**: 
  - Anime.js (animações)
  - ECharts.js (visualização de dados)
  - Splide.js (carrossel)
  - p5.js (efeitos visuais)

### 📱 Características do PWA
- **Instalável** - Pode ser instalado como app em dispositivos móveis
- **Offline** - Funciona sem conexão com internet
- **Responsivo** - Adaptado para todos os tamanhos de tela
- **Acessível** - Segue diretrizes WCAG 2.1 AA

## Estrutura do Projeto

```
/
├── index.html          # Landing page principal
├── assessment.html     # Formulário de autoavaliação
├── results.html        # Página de resultados e relatórios
├── contact.html        # Formulário de solicitação de consultoria
├── main.js            # Lógica principal da aplicação
├── manifest.json      # Configuração do PWA
├── sw.js             # Service Worker
├── resources/        # Imagens e assets
│   ├── hero-main.jpg
│   ├── hero-consultant.jpg
│   ├── accessibility-ramp.jpg
│   ├── team-meeting.jpg
│   ├── training-session.jpg
│   ├── icon-192.png
│   └── icon-512.png
├── design.md         # Especificações de design
├── interaction.md    # Documentação de interações
└── project-outline.md # Visão geral do projeto
```

## Como Usar

### 1. Iniciar Avaliação
- Acesse a landing page
- Clique em "Iniciar Autoavaliação Gratuita"
- Responda as 15 perguntas sobre acessibilidade

### 2. Ver Resultados
- Receba sua pontuação geral (0-100 pontos)
- Analise o desempenho por categoria
- Veja recomendações personalizadas

### 3. Solicitar Consultoria
- Preencha o formulário de contato
- Selecione os serviços de interesse
- Receba proposta personalizada em até 24h

## Serviços Oferecidos

1. **Treinamento** - Capacitação em acessibilidade e inclusão
2. **Consultoria** - Análise e recomendações personalizadas
3. **Intérpretes** - Serviço de interpretação em Libras
4. **Recursos Humanos** - Inclusão de PCDs no ambiente de trabalho
5. **Conteúdo Acessível** - Materiais digitais e impressos acessíveis

## Acessibilidade

O projeto segue rigorosamente as diretrizes de acessibilidade:
- **Alto contraste** - Opção alternativa de cores
- **Tamanhos de fonte** - Ajustáveis pelo usuário
- **Navegação por teclado** - Totalmente navegável
- **Leitores de tela** - Compatible com tecnologias assistivas
- **WCAG 2.1 AA** - Conformidade total com as diretrizes

## Performance

- **Carregamento rápido** - Otimizado para performance
- **Offline first** - Funciona sem conexão
- **Responsivo** - Experiência consistente em todos dispositivos
- **SEO otimizado** - Estrutura semântica e metadados

## Instalação

### Como PWA
1. Acesse o site em um navegador compatível
2. Clique no prompt de instalação
3. O app será instalado na tela inicial

### Como Website
1. Faça download dos arquivos
2. Abra `index.html` em um navegador
3. Ou sirva com um servidor HTTP local

## Desenvolvimento

### Pré-requisitos
- Navegador web moderno
- Servidor HTTP local (opcional)

### Estrutura de Desenvolvimento
- **HTML5 semântico** - Estrutura clara e acessível
- **CSS moderno** - Tailwind CSS + custom properties
- **JavaScript modular** - Código organizado e reutilizável
- **PWA patterns** - Service Worker e offline functionality

## Deploy

O projeto está configurado para deploy estático:
- Todos os assets são locais
- Não requer servidor backend
- Compatível com qualquer hospedagem estática

## Melhorias Futuras

- [ ] Integração com sistema de CRM
- [ ] Dashboard administrativo
- [ ] Acompanhamento de projetos
- [ ] Certificados digitais
- [ ] Comunidade de usuários

## Suporte

Para dúvidas ou suporte técnico:
- Email: contato@hebertonpinheiro.com
- Telefone: +55 11 99999-9999

## Licença

© 2024 Heberton Pinheiro Consultoria. Todos os direitos reservados.

---

**Desenvolvido com ❤️ e acessibilidade em mente**
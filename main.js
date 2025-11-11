// Main JavaScript for Consultor de Acessibilidade Digital
class AccessibilityApp {
    constructor() {
        this.assessmentData = {
            responses: [],
            score: 0,
            categories: {
                fisica: { score: 0, total: 5 },
                digital: { score: 0, total: 5 },
                comunicacao: { score: 0, total: 5 }
            }
        };
        
        this.questions = [
            // Categoria: Acessibilidade Física
            {
                id: 1,
                category: 'fisica',
                question: 'Sua empresa possui rampas de acesso para pessoas com mobilidade reduzida?',
                options: ['Sim', 'Não', 'Em parte']
            },
            {
                id: 2,
                category: 'fisica',
                question: 'Os banheiros da empresa são adaptados para pessoas com deficiência?',
                options: ['Sim', 'Não', 'Parcialmente']
            },
            {
                id: 3,
                category: 'fisica',
                question: 'Existem vagas de estacionamento reservadas para PCDs?',
                options: ['Sim', 'Não', 'Não se aplica']
            },
            {
                id: 4,
                category: 'fisica',
                question: 'As portas e corredores são largos o suficiente para cadeiras de rodas?',
                options: ['Sim', 'Não', 'Em algumas áreas']
            },
            {
                id: 5,
                category: 'fisica',
                question: 'Há sinalização tátil e visual para pessoas com deficiência visual?',
                options: ['Sim', 'Não', 'Parcialmente']
            },
            // Categoria: Acessibilidade Digital
            {
                id: 6,
                category: 'digital',
                question: 'Seu site é compatível com leitores de tela?',
                options: ['Sim', 'Não', 'Não sei']
            },
            {
                id: 7,
                category: 'digital',
                question: 'Os documentos digitais possuem contraste adequado e fontes acessíveis?',
                options: ['Sim', 'Não', 'Parcialmente']
            },
            {
                id: 8,
                category: 'digital',
                question: 'Sistemas internos têm recursos de acessibilidade ativados?',
                options: ['Sim', 'Não', 'Alguns sistemas']
            },
            {
                id: 9,
                category: 'digital',
                question: 'Vídeos e materiais multimídia têm legendas ou Libras?',
                options: ['Sim', 'Não', 'Alguns materiais']
            },
            {
                id: 10,
                category: 'digital',
                question: 'Existe um canal digital acessível para atendimento ao cliente?',
                options: ['Sim', 'Não', 'Em desenvolvimento']
            },
            // Categoria: Acessibilidade de Comunicação/RH
            {
                id: 11,
                category: 'comunicacao',
                question: 'Processos de seleção são acessíveis para candidatos com deficiência?',
                options: ['Sim', 'Não', 'Parcialmente']
            },
            {
                id: 12,
                category: 'comunicacao',
                question: 'Funcionários receberam treinamento sobre inclusão e acessibilidade?',
                options: ['Sim', 'Não', 'Em andamento']
            },
            {
                id: 13,
                category: 'comunicacao',
                question: 'Há intérpretes de Libras disponíveis para reuniões quando necessário?',
                options: ['Sim', 'Não', 'Sob demanda']
            },
            {
                id: 14,
                category: 'comunicacao',
                question: 'Materiais de comunicação interna são produzidos em formatos acessíveis?',
                options: ['Sim', 'Não', 'Alguns materiais']
            },
            {
                id: 15,
                category: 'comunicacao',
                question: 'Existe um comitê ou responsável por acessibilidade na empresa?',
                options: ['Sim', 'Não', 'Está sendo criado']
            }
        ];
        
        this.currentQuestion = 0;
        this.isHighContrast = false;
        this.fontSize = 'normal';
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.initializeAnimations();
        this.initializeParticles();
        this.initializeTestimonialSlider();
        this.loadAssessmentData();
    }
    
    setupEventListeners() {
        // Accessibility controls
        const contrastToggle = document.getElementById('contrast-toggle');
        const fontSizeToggle = document.getElementById('font-size-toggle');
        
        if (contrastToggle) {
            contrastToggle.addEventListener('click', () => this.toggleHighContrast());
        }
        
        if (fontSizeToggle) {
            fontSizeToggle.addEventListener('click', () => this.cycleFontSize());
        }
        
        // Smooth scrolling for navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
        
        // Assessment form handlers
        this.setupAssessmentHandlers();
    }
    
    setupAssessmentHandlers() {
        // Start assessment button
        const startBtn = document.getElementById('start-assessment');
        if (startBtn) {
            startBtn.addEventListener('click', () => this.startAssessment());
        }
        
        // Question navigation
        const nextBtn = document.getElementById('next-question');
        const prevBtn = document.getElementById('prev-question');
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextQuestion());
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.prevQuestion());
        }
        
        // Answer selection
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('answer-option')) {
                this.selectAnswer(e.target);
            }
        });
        
        // Contact form
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleContactSubmit(e));
        }
    }
    
    initializeAnimations() {
        // Hero text animations
        if (document.getElementById('hero-title')) {
            anime.timeline()
                .add({
                    targets: '#hero-title',
                    opacity: [0, 1],
                    translateY: [50, 0],
                    duration: 1000,
                    easing: 'easeOutExpo'
                })
                .add({
                    targets: '#hero-subtitle',
                    opacity: [0, 1],
                    translateY: [50, 0],
                    duration: 1000,
                    easing: 'easeOutExpo'
                }, '-=500')
                .add({
                    targets: '#hero-description',
                    opacity: [0, 1],
                    translateY: [30, 0],
                    duration: 800,
                    easing: 'easeOutExpo'
                }, '-=300');
        }
        
        // Service cards animation
        const serviceCards = document.querySelectorAll('.card-hover');
        if (serviceCards.length > 0) {
            anime({
                targets: serviceCards,
                opacity: [0, 1],
                translateY: [50, 0],
                delay: anime.stagger(200),
                duration: 800,
                easing: 'easeOutExpo'
            });
        }
        
        // Scroll-triggered animations
        this.setupScrollAnimations();
    }
    
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    
                    anime({
                        targets: target,
                        opacity: [0, 1],
                        translateY: [30, 0],
                        duration: 800,
                        easing: 'easeOutExpo'
                    });
                    
                    observer.unobserve(target);
                }
            });
        }, observerOptions);
        
        // Observe elements for scroll animations
        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            el.style.opacity = '0';
            observer.observe(el);
        });
    }
    
    initializeParticles() {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;
        
        // Simple particle system using p5.js
        new p5((p) => {
            let particles = [];
            
            p.setup = () => {
                const canvas = p.createCanvas(p.windowWidth, p.windowHeight);
                canvas.parent('particles');
                canvas.style('position', 'absolute');
                canvas.style('top', '0');
                canvas.style('left', '0');
                canvas.style('z-index', '-1');
                
                // Create particles
                for (let i = 0; i < 50; i++) {
                    particles.push({
                        x: p.random(p.width),
                        y: p.random(p.height),
                        size: p.random(2, 6),
                        speedX: p.random(-0.5, 0.5),
                        speedY: p.random(-0.5, 0.5),
                        opacity: p.random(0.1, 0.3)
                    });
                }
            };
            
            p.draw = () => {
                p.clear();
                
                particles.forEach(particle => {
                    p.fill(37, 99, 235, particle.opacity * 255);
                    p.noStroke();
                    p.circle(particle.x, particle.y, particle.size);
                    
                    particle.x += particle.speedX;
                    particle.y += particle.speedY;
                    
                    // Wrap around edges
                    if (particle.x < 0) particle.x = p.width;
                    if (particle.x > p.width) particle.x = 0;
                    if (particle.y < 0) particle.y = p.height;
                    if (particle.y > p.height) particle.y = 0;
                });
            };
            
            p.windowResized = () => {
                p.resizeCanvas(p.windowWidth, p.windowHeight);
            };
        });
    }
    
    initializeTestimonialSlider() {
        const slider = document.getElementById('testimonial-slider');
        if (slider) {
            new Splide(slider, {
                type: 'loop',
                perPage: 1,
                perMove: 1,
                gap: '2rem',
                autoplay: true,
                interval: 5000,
                pauseOnHover: true,
                breakpoints: {
                    768: {
                        perPage: 1
                    }
                }
            }).mount();
        }
    }
    
    // Assessment functionality
    startAssessment() {
        this.currentQuestion = 0;
        this.assessmentData.responses = [];
        this.assessmentData.score = 0;
        
        // Reset category scores
        Object.keys(this.assessmentData.categories).forEach(category => {
            this.assessmentData.categories[category].score = 0;
        });
        
        this.showQuestion();
    }
    
    showQuestion() {
        const question = this.questions[this.currentQuestion];
        if (!question) {
            this.completeAssessment();
            return;
        }
        
        // Update progress
        const progress = ((this.currentQuestion + 1) / this.questions.length) * 100;
        const progressBar = document.getElementById('progress-bar');
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }
        
        const progressText = document.getElementById('progress-text');
        if (progressText) {
            progressText.textContent = `Pergunta ${this.currentQuestion + 1} de ${this.questions.length}`;
        }
        
        // Update category indicator
        const categoryIndicator = document.getElementById('category-indicator');
        if (categoryIndicator) {
            const categoryNames = {
                fisica: 'Acessibilidade Física',
                digital: 'Acessibilidade Digital',
                comunicacao: 'Acessibilidade de Comunicação/RH'
            };
            categoryIndicator.textContent = categoryNames[question.category];
        }
        
        // Display question
        const questionElement = document.getElementById('question-text');
        if (questionElement) {
            questionElement.textContent = question.question;
        }
        
        // Display options
        const optionsContainer = document.getElementById('answer-options');
        if (optionsContainer) {
            optionsContainer.innerHTML = '';
            question.options.forEach((option, index) => {
                const button = document.createElement('button');
                button.className = 'answer-option w-full text-left p-4 rounded-lg border-2 border-gray-200 hover:border-primary hover:bg-primary hover:text-white transition-all';
                button.textContent = option;
                button.setAttribute('data-value', option);
                button.setAttribute('data-question-id', question.id);
                optionsContainer.appendChild(button);
            });
        }
        
        // Update navigation buttons
        const prevBtn = document.getElementById('prev-question');
        if (prevBtn) {
            prevBtn.style.display = this.currentQuestion > 0 ? 'block' : 'none';
        }
        
        const nextBtn = document.getElementById('next-question');
        if (nextBtn) {
            nextBtn.textContent = this.currentQuestion === this.questions.length - 1 ? 'Finalizar' : 'Próxima';
        }
        
        // Animate question appearance
        anime({
            targets: '#question-container',
            opacity: [0, 1],
            translateX: [50, 0],
            duration: 500,
            easing: 'easeOutExpo'
        });
    }
    
    selectAnswer(button) {
        // Remove previous selections
        document.querySelectorAll('.answer-option').forEach(opt => {
            opt.classList.remove('bg-primary', 'text-white', 'border-primary');
            opt.classList.add('border-gray-200');
        });
        
        // Highlight selected answer
        button.classList.add('bg-primary', 'text-white', 'border-primary');
        button.classList.remove('border-gray-200');
        
        // Store response
        const questionId = parseInt(button.getAttribute('data-question-id'));
        const value = button.getAttribute('data-value');
        
        // Find the question
        const question = this.questions.find(q => q.id === questionId);
        if (question) {
            // Store or update response
            const existingResponse = this.assessmentData.responses.find(r => r.questionId === questionId);
            if (existingResponse) {
                existingResponse.answer = value;
            } else {
                this.assessmentData.responses.push({
                    questionId,
                    category: question.category,
                    answer: value
                });
            }
            
            // Enable next button
            const nextBtn = document.getElementById('next-question');
            if (nextBtn) {
                nextBtn.disabled = false;
                nextBtn.classList.remove('opacity-50', 'cursor-not-allowed');
            }
        }
    }
    
    nextQuestion() {
        // Check if current question is answered
        const currentQ = this.questions[this.currentQuestion];
        const hasAnswer = this.assessmentData.responses.find(r => r.questionId === currentQ.id);
        
        if (!hasAnswer) {
            this.showNotification('Por favor, selecione uma resposta antes de continuar.', 'warning');
            return;
        }
        
        this.currentQuestion++;
        this.showQuestion();
    }
    
    prevQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.showQuestion();
        }
    }
    
    completeAssessment() {
        this.calculateScore();
        this.saveAssessmentData();
        window.location.href = 'results.html';
    }
    
    calculateScore() {
        let totalScore = 0;
        const maxScore = this.questions.length;
        
        // Reset category scores
        Object.keys(this.assessmentData.categories).forEach(category => {
            this.assessmentData.categories[category].score = 0;
        });
        
        this.assessmentData.responses.forEach(response => {
            let points = 0;
            
            switch (response.answer) {
                case 'Sim':
                    points = 1;
                    break;
                case 'Em parte':
                case 'Parcialmente':
                case 'Alguns materiais':
                case 'Em algumas áreas':
                case 'Em andamento':
                case 'Está sendo criado':
                case 'Em desenvolvimento':
                case 'Sob demanda':
                    points = 0.5;
                    break;
                case 'Não':
                case 'Não sei':
                case 'Não se aplica':
                default:
                    points = 0;
                    break;
            }
            
            totalScore += points;
            this.assessmentData.categories[response.category].score += points;
        });
        
        this.assessmentData.score = Math.round((totalScore / maxScore) * 100);
    }
    
    saveAssessmentData() {
        localStorage.setItem('accessibilityAssessment', JSON.stringify(this.assessmentData));
    }
    
    loadAssessmentData() {
        const saved = localStorage.getItem('accessibilityAssessment');
        if (saved) {
            this.assessmentData = JSON.parse(saved);
        }
    }
    
    // Accessibility features
    toggleHighContrast() {
        this.isHighContrast = !this.isHighContrast;
        document.body.classList.toggle('high-contrast', this.isHighContrast);
        
        // Update button state
        const button = document.getElementById('contrast-toggle');
        if (button) {
            button.classList.toggle('bg-primary', this.isHighContrast);
            button.classList.toggle('text-white', this.isHighContrast);
        }
    }
    
    cycleFontSize() {
        const sizes = ['normal', 'large', 'larger'];
        const currentIndex = sizes.indexOf(this.fontSize);
        const nextIndex = (currentIndex + 1) % sizes.length;
        
        this.fontSize = sizes[nextIndex];
        document.body.classList.remove('font-large', 'font-larger');
        
        if (this.fontSize === 'large') {
            document.body.classList.add('font-large');
        } else if (this.fontSize === 'larger') {
            document.body.classList.add('font-larger');
        }
    }
    
    // Utility functions
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm ${
            type === 'success' ? 'bg-success text-white' :
            type === 'warning' ? 'bg-warning text-white' :
            type === 'error' ? 'bg-error text-white' :
            'bg-primary text-white'
        }`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        anime({
            targets: notification,
            opacity: [0, 1],
            translateX: [100, 0],
            duration: 300,
            easing: 'easeOutExpo'
        });
        
        // Remove after 3 seconds
        setTimeout(() => {
            anime({
                targets: notification,
                opacity: [1, 0],
                translateX: [0, 100],
                duration: 300,
                easing: 'easeInExpo',
                complete: () => {
                    document.body.removeChild(notification);
                }
            });
        }, 3000);
    }
    
    // Contact form handling
    handleContactSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        
        // Simulate form submission
        this.showNotification('Solicitação enviada com sucesso! Entraremos em contato em breve.', 'success');
        
        // Reset form
        e.target.reset();
        
        // Redirect to thank you page or show success message
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }
}

// PWA Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.accessibilityApp = new AccessibilityApp();
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AccessibilityApp;
}
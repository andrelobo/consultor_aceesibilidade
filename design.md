# Design Specification - Consultor de Acessibilidade Digital

## Design Philosophy

### Color Palette
- **Primary Blue**: #2563eb (Professional, trustworthy)
- **Secondary Blue**: #3b82f6 (Lighter accent)
- **Background White**: #ffffff (Clean, accessible)
- **Text Dark**: #1f2937 (High contrast)
- **Success Green**: #059669 (Positive feedback)
- **Warning Orange**: #ea580c (Areas needing attention)
- **Error Red**: #dc2626 (Critical issues)

### Typography
- **Display Font**: Inter (700-800 weight) - Modern, professional
- **Body Font**: Inter (400-500 weight) - Excellent readability
- **Monospace**: JetBrains Mono - For technical content

### Visual Language
- Clean, minimalist interface with generous white space
- High contrast ratios (minimum 4.5:1) for accessibility
- Consistent 8px grid system for spacing
- Subtle shadows and borders for depth
- Professional iconography with consistent stroke width

## Visual Effects

### Used Libraries
- **Anime.js**: Smooth micro-interactions and form transitions
- **ECharts.js**: Accessibility score visualization
- **Splide.js**: Testimonial carousel
- **p5.js**: Subtle background particle animation

### Effects & Animation
- **Text Effects**: 
  - Color cycling emphasis on key metrics
  - Split-by-letter stagger for headings
  - Gradient text animation for CTAs
- **Background**: 
  - Subtle particle system with blue accent dots
  - Clean white base with minimal visual noise
- **Interactions**:
  - Smooth form field focus animations
  - Progress bar animations for checklist completion
  - Gentle hover states with scale transforms

### Styling Approach
- **Layout**: CSS Grid and Flexbox for responsive design
- **Components**: Modular design system with consistent spacing
- **Accessibility**: WCAG 2.1 AA compliance throughout
- **Mobile-First**: Responsive breakpoints at 640px, 768px, 1024px

### Header Effect
- Clean navigation bar with subtle shadow
- Fixed position with backdrop blur
- Smooth scroll behavior with active section highlighting
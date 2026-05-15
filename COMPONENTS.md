# 🧩 Referência de Componentes - Hahaha School

## 📋 Componentes Existentes

### 1. Logo
```tsx
<Logo small={false} />
<Logo small={true} />
```
- Mostra "Hahaha School" + "Acima do sistema escolar"
- Props: `small` (true = menor para navbar)
- Cores: Gradient roxo-rosa-cyan

### 2. Navbar
```tsx
<Navbar onMenuToggle={() => setMenuOpen(!menuOpen)} />
```
- Menu desktop com links (Home, Recursos, Preços)
- Botões Login/Cadastro
- Menu mobile com hamburger
- Props: `onMenuToggle` (callback)

### 3. Hero Section
```tsx
<HeroSection />
```
- Logo grande
- Título animado
- Descrição
- 2 CTAs
- 3 feature cards
- Mouse glow effect
- Background com gradientes animados

### 4. Profile Card
```tsx
<ProfileCard
  name="Noah"
  username="noah_dev"
  bio="Sempre um passo acima."
  status="Estudante Premium"
  avatar="🚀"
  joinedDate="Mar 2024"
  tasksSeen={234}
/>
```
Props:
- `name` (string): Nome do usuário
- `username` (string): @username
- `bio` (string): Bio entre aspas
- `status` (string): Status/cargo
- `avatar` (string): Emoji ou letra
- `joinedDate` (string): "Mês Ano"
- `tasksSeen` (number): Quantidade

### 5. Loading Screen
```tsx
<LoadingScreen show={true} />
```
- Logo animado
- Spinner girando
- Mensagem "Carregando a magia..."
- Props: `show` (boolean)

---

## 🎨 Classes Tailwind Customizadas

### Botões
```tsx
className="btn-premium"      // Gradient roxo-rosa com glow
className="btn-secondary"    // Outline roxo com hover
```

### Efeitos Visuais
```tsx
className="glassmorphism"    // Vidro pequeno
className="glassmorphism-lg" // Vidro grande
className="glow-primary"     // Sombra glow
className="glow-hover"       // Glow no hover
className="hover-lift"       // Levanta no hover
className="text-premium"     // Texto gradient
className="text-glow"        // Glow no texto
className="grid-bg"          // Background grid
```

### Cores Disponíveis
```tsx
className="bg-dark-900"     // Fundo mais escuro
className="bg-dark-800"     // Fundo escuro
className="text-primary-300" // Texto roxo claro
className="text-primary-400" // Texto roxo médio
className="text-primary-500" // Texto roxo forte
```

---

## 🎬 Animações Framer Motion

### Fade + Scale (inicial)
```tsx
<motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8 }}
>
```

### Hover Scale
```tsx
<motion.div
  whileHover={{ scale: 1.05 }}
>
```

### Hover Lift
```tsx
<motion.div
  whileHover={{ y: -8 }}
>
```

### Infinite Float
```tsx
<motion.div
  animate={{
    y: [0, -20, 0],
    x: [0, 10, 0],
  }}
  transition={{ duration: 8, repeat: Infinity }}
>
```

### Scroll (In View)
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
>
```

### Cursor Glow
```tsx
<motion.div
  animate={{
    x: mousePosition.x - 128,
    y: mousePosition.y - 128,
    opacity: 0.1,
  }}
  transition={{ type: 'spring', damping: 30, mass: 0.2 }}
>
```

---

## 🔨 Como Usar em Novo Componente

### Passo 1: Import
```tsx
import React from 'react';
import { motion } from 'framer-motion';
```

### Passo 2: Criar Componente
```tsx
function MyComponent() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glassmorphism p-6 hover-lift"
    >
      <h3 className="text-premium">Meu Título</h3>
      <p className="text-gray-400">Minha descrição</p>
    </motion.div>
  );
}
```

### Passo 3: Usar
```tsx
<MyComponent />
```

---

## 📱 Responsividade

### Mobile-first Approach
```tsx
// Base = mobile
className="text-lg"
// Tablet+
className="md:text-2xl"
// Desktop+
className="lg:text-3xl"
```

### Grid Responsivo
```tsx
className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
// Mobile: 1 coluna
// Tablet: 2 colunas
// Desktop: 3 colunas
```

### Hidden/Show
```tsx
className="hidden md:flex"     // Hidden em mobile
className="md:hidden"          // Só em mobile
className="hidden lg:block"    // Só em desktop
```

---

## 🎯 Seções com Frases

### Hero
- "Acima do sistema escolar" (subtítulo)
- "A plataforma inteligente que..." (descrição)

### Profiles
- "Sempre um passo acima." (Noah bio)
- "Conhecimento é poder." (Sofia bio)
- "Código e criatividade." (Alex bio)

### Features
- "Respostas Inteligentes em segundos"
- "Tecnologia feita para estudantes"
- "Seu hub escolar inteligente"

### CTA
- "Estude menos. Resolva mais." (tagline)
- "Sua inteligência escolar elevada." (tagline)

---

## 🎨 Paleta de Cores

```
Purple (Primary):
- primary-300: #d0b1ff (muito claro)
- primary-400: #b877ff (claro)
- primary-500: #a855f7 (forte - principal)
- primary-600: #9333ea (mais escuro)

Pink (Accent):
- pink-400: #f472b6
- pink-500: #ec4899 (principal)

Cyan (Accent):
- cyan-400: #22d3ee
- cyan-500: #06b6d4 (principal)

Dark (Background):
- dark-800: #1e293b
- dark-900: #0f172a (principal)
```

---

## 🚀 Próxima Refatoração

Para deixar mais organizado, futuramente separar em:

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── Layout.tsx
│   ├── hero/
│   │   ├── HeroSection.tsx
│   │   └── Logo.tsx
│   ├── profile/
│   │   └── ProfileCard.tsx
│   ├── common/
│   │   ├── LoadingScreen.tsx
│   │   ├── Button.tsx
│   │   └── Card.tsx
│   └── animations/
│       └── AnimatedText.tsx
├── pages/
│   ├── Home.tsx
│   ├── Dashboard.tsx
│   ├── Profile.tsx
│   └── Login.tsx
├── hooks/
│   ├── useMousePosition.ts
│   └── useAnimation.ts
├── types/
│   └── index.ts
└── utils/
    └── animations.ts
```

---

## 📚 Documentação das Libs

- [React 18 Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion)
- [Lucide Icons](https://lucide.dev)

---

**Última atualização**: 2024  
**Versão de referência**: 0.1.0

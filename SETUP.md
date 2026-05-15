# 🚀 Setup Rápido - Hahaha School

## Pré-requisitos

- ✅ Node.js 18+ ([Download](https://nodejs.org))
- ✅ npm ou yarn

## 📦 Instalação (2 minutos)

### Step 1: Abrir Terminal
```bash
# Windows PowerShell, CMD ou WSL
# Mac/Linux: Terminal
```

### Step 2: Navegar para o Projeto
```bash
cd "hahaha school"
```

### Step 3: Instalar Dependências
```bash
npm install
```
⏳ Aguarde 2-3 minutos

### Step 4: Iniciar o Dev Server
```bash
npm run dev
```

### Step 5: Abrir no Navegador
```
http://localhost:5173
```

**✅ Pronto! O projeto está rodando!**

---

## 🎯 Verificar se Tudo Funciona

Você deve ver:
1. ✅ Logo "Hahaha School" com subtítulo
2. ✅ Hero section com fundo animado
3. ✅ Botões "Começar Agora" e "Ver Recursos"
4. ✅ Cards flutuando com hover effects
5. ✅ Cores roxo/rosa/cyan vibrantes
6. ✅ Transições suaves

---

## 🛠️ Comandos Principais

### Desenvolvimento
```bash
npm run dev
```
- Hot reload habilitado
- Ctrl + C para parar

### Build Produção
```bash
npm run build
```
- Cria pasta `dist/` otimizada
- ~150KB gzipped

### Preview (testar build)
```bash
npm run preview
```

---

## 📁 Estrutura Atual

```
hahaha-school/
├── main.tsx          ← Todos os componentes (TODO: refatorar)
├── index.css         ← Estilos Tailwind
├── index.html        ← HTML template
├── package.json      ← Dependências
├── tailwind.config.js ← Design tokens
├── vite.config.ts    ← Config Vite
├── tsconfig.json     ← Config TypeScript
└── README.md         ← Docs
```

---

## 🎨 Customizações Rápidas

### Mudar Cor Principal
Edite `tailwind.config.js`, procure por `primary: { 500: '#a855f7' }` e altere para sua cor hex.

### Adicionar Nova Seção
Adicione novo `<section>` em `main.tsx` antes do `</main>`.

### Mudar Frases
Busque por "Acima do sistema escolar" e edite diretamente.

---

## ❌ Se der erro

### "npm: command not found"
→ Instale Node.js em https://nodejs.org

### "Port 5173 already in use"
→ Mude em `vite.config.ts`: `port: 5174`

### "Module not found"
→ Delete `node_modules/` e rode `npm install` novamente

### Outros erros
→ Cheque se Node.js 18+ está instalado:
```bash
node --version
```

---

## 📱 Testar Responsividade

1. Abra Chrome DevTools (F12)
2. Clique em ☎️ (Responsive)
3. Escolha:
   - iPhone 12 (390px)
   - iPad (768px)
   - Desktop (1920px)

Todos os componentes já são 100% responsivos!

---

## 🚀 Deploy (Futuro)

### Vercel (Recomendado)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy
```

---

## 💡 Próximas Ações

1. ✅ **Agora**: Rodar `npm run dev` e testar
2. 📝 **Depois**: Separar componentes em arquivos
3. 🗄️ **Depois**: Adicionar backend/database
4. 📱 **Depois**: Criar app mobile
5. 🚀 **Depois**: Deploy em produção

---

## 📞 Precisa de Ajuda?

- Docs React: https://react.dev
- Docs Tailwind: https://tailwindcss.com
- Docs Framer Motion: https://www.framer.com/motion

---

**Ready?** Execute agora:
```bash
npm install && npm run dev
```

🎓✨ **Hahaha School - Acima do sistema escolar**

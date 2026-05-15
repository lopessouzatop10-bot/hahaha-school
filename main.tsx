import React from 'react';
import ReactDOM from 'react-dom/client';
import { motion } from 'framer-motion';
import './index.css';

// Logo Component
const Logo = ({ small = false }: { small?: boolean }) => (
  <div className="flex flex-col items-center gap-1">
    <div className={`font-display font-bold ${small ? 'text-xl' : 'text-3xl'} bg-gradient-to-r from-primary-400 to-pink-400 bg-clip-text text-transparent`}>
      Hahaha School
    </div>
    <div className="text-xs font-light text-primary-300/70 tracking-widest uppercase">
      Acima do sistema escolar
    </div>
  </div>
);

// Hero Section
const HeroSection = () => {
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      className="min-h-screen relative overflow-hidden bg-dark-900 grid-bg flex items-center justify-center pt-20"
      onMouseMove={handleMouseMove}
    >
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-20 w-72 h-72 bg-primary-500 rounded-full filter blur-3xl opacity-10"
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-32 right-20 w-96 h-96 bg-pink-500 rounded-full filter blur-3xl opacity-10"
          animate={{
            y: [0, 20, 0],
            x: [0, -10, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-20">
        <motion.div
          className="text-center space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Logo />

          <motion.h1
            className="text-6xl md:text-7xl font-display font-bold"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <span className="text-premium">Hahaha School</span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-primary-300/80 font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Acima do sistema escolar
          </motion.p>

          <motion.p
            className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            A plataforma inteligente que transforma tarefas escolares em soluções rápidas, modernas e organizadas através de inteligência artificial.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <button className="btn-premium">Começar Agora</button>
            <button className="btn-secondary">Ver Recursos</button>
          </motion.div>

          <motion.div
            className="mt-16 grid grid-cols-3 gap-4 max-w-2xl mx-auto text-center text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <div className="glassmorphism p-4 hover-lift">
              <div className="text-2xl mb-2">⚡</div>
              <p className="text-primary-300">Respostas Rápidas</p>
            </div>
            <div className="glassmorphism p-4 hover-lift">
              <div className="text-2xl mb-2">🎯</div>
              <p className="text-primary-300">100% Inteligente</p>
            </div>
            <div className="glassmorphism p-4 hover-lift">
              <div className="text-2xl mb-2">✨</div>
              <p className="text-primary-300">Premium Design</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="fixed pointer-events-none w-64 h-64 bg-primary-500 rounded-full filter blur-3xl opacity-0"
        animate={{
          x: mousePosition.x - 128,
          y: mousePosition.y - 128,
          opacity: 0.1,
        }}
        transition={{ type: 'spring', damping: 30, mass: 0.2 }}
      />
    </section>
  );
};

// Profile Card
const ProfileCard = ({
  name,
  username,
  bio,
  status,
  avatar,
  joinedDate,
  tasksSeen,
}: {
  name: string;
  username: string;
  bio: string;
  status: string;
  avatar: string;
  joinedDate: string;
  tasksSeen: number;
}) => (
  <motion.div
    className="glassmorphism-lg p-6 max-w-md hover-lift"
    whileHover={{ y: -8 }}
  >
    <div className="h-32 bg-gradient-to-r from-primary-500/20 to-pink-500/20 rounded-lg mb-4 relative -m-6 mb-0 rounded-t-lg" />

    <div className="flex flex-col items-center -mt-16 mb-4">
      <motion.div
        className="w-24 h-24 rounded-full border-4 border-dark-900 bg-gradient-to-br from-primary-400 to-pink-400 flex items-center justify-center text-3xl font-bold shadow-glow-lg"
        whileHover={{ scale: 1.05, rotateZ: 5 }}
      >
        {avatar}
      </motion.div>
    </div>

    <div className="text-center space-y-2">
      <h3 className="text-2xl font-bold text-white">{name}</h3>
      <p className="text-primary-400">@{username}</p>
      <p className="text-gray-400 italic text-sm">"{bio}"</p>
      <div className="flex justify-center gap-2 pt-2">
        <span className="px-3 py-1 rounded-full bg-primary-500/20 text-primary-300 text-xs font-semibold">
          {status}
        </span>
      </div>
    </div>

    <div className="grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-white/5">
      <div className="text-center">
        <div className="text-2xl font-bold text-primary-400">{tasksSeen}</div>
        <div className="text-xs text-gray-500">Tarefas Vistas</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-primary-400">{joinedDate}</div>
        <div className="text-xs text-gray-500">Desde</div>
      </div>
    </div>
  </motion.div>
);

// Navbar
const Navbar = ({ onMenuToggle }: { onMenuToggle: () => void }) => (
  <nav className="fixed top-0 left-0 right-0 z-50 glassmorphism-lg border-b border-white/10">
    <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
      <Logo small />
      <div className="hidden md:flex items-center gap-8">
        <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
          Home
        </a>
        <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
          Recursos
        </a>
        <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
          Preços
        </a>
      </div>
      <div className="hidden md:flex items-center gap-4">
        <button className="btn-secondary text-xs py-2 px-4">Login</button>
        <button className="btn-premium text-xs py-2 px-4">Cadastro</button>
      </div>
      <button
        className="md:hidden text-primary-400"
        onClick={onMenuToggle}
      >
        <span>☰</span>
      </button>
    </div>
  </nav>
);

// Loading Screen
const LoadingScreen = ({ show }: { show: boolean }) => (
  <motion.div
    className="fixed inset-0 z-50 bg-dark-900 flex items-center justify-center"
    initial={{ opacity: 1 }}
    animate={{ opacity: show ? 1 : 0 }}
    transition={{ duration: 0.5 }}
    style={{ pointerEvents: show ? 'auto' : 'none' }}
  >
    <div className="text-center space-y-8">
      <Logo />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        className="w-12 h-12 border-2 border-primary-500 border-t-transparent rounded-full mx-auto"
      />
      <p className="text-primary-300/60 text-sm">Carregando a magia...</p>
    </div>
  </motion.div>
);

// Main App
function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-dark-900">
      <LoadingScreen show={loading} />
      <Navbar onMenuToggle={() => setMenuOpen(!menuOpen)} />
      
      <main className="pt-20">
        <HeroSection />

        {/* Profiles Section */}
        <section className="min-h-screen bg-dark-900 py-20 px-4 grid-bg relative">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-display font-bold mb-4">
                <span className="text-premium">Perfis Premium</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Conheça nossa comunidade de usuários premium com bio elegante e estatísticas
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <ProfileCard
                name="Noah"
                username="noah_dev"
                bio="Sempre um passo acima."
                status="Estudante Premium"
                avatar="🚀"
                joinedDate="Mar 2024"
                tasksSeen={234}
              />
              <ProfileCard
                name="Sofia"
                username="sofia_learn"
                bio="Conhecimento é poder."
                status="Membro Elite"
                avatar="⭐"
                joinedDate="Jan 2024"
                tasksSeen={512}
              />
              <ProfileCard
                name="Alex"
                username="alex_code"
                bio="Código e criatividade."
                status="Desenvolvedor Pro"
                avatar="💻"
                joinedDate="Feb 2024"
                tasksSeen={891}
              />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="min-h-screen bg-dark-800 py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-display font-bold mb-4">
                Recursos <span className="text-premium">Incríveis</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: '⚡', title: 'Respostas Instantâneas', desc: 'Respostas inteligentes em segundos' },
                { icon: '🎯', title: 'IA Educacional', desc: 'Tecnologia feita para estudantes' },
                { icon: '✨', title: 'Design Premium', desc: 'Interface moderna e intuitiva' },
                { icon: '📊', title: 'Análise Completa', desc: 'Seu hub escolar inteligente' },
                { icon: '🔐', title: 'Segurança Total', desc: 'Dados protegidos e criptografados' },
                { icon: '🌍', title: 'Acesso Global', desc: 'Use em qualquer dispositivo' },
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  className="glassmorphism p-6 hover-lift group cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-400">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-dark-900 relative overflow-hidden">
          <motion.div
            className="absolute top-10 left-10 w-96 h-96 bg-primary-500 rounded-full filter blur-3xl opacity-10"
            animate={{ y: [0, 30, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-5xl font-display font-bold mb-6">
              Pronto para <span className="text-premium">começar?</span>
            </h2>
            <p className="text-gray-400 mb-8 text-lg">
              Estude menos. Resolva mais. Sua inteligência escolar elevada.
            </p>
            <motion.button
              className="btn-premium text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Acessar Agora
            </motion.button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-dark-800 border-t border-white/5 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center text-gray-500 text-sm">
          <p>© 2024 Hahaha School. Acima do sistema escolar. 🎓✨</p>
        </div>
      </footer>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<App />);

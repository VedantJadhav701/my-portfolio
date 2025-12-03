import React, { useState, useEffect, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Float, Stars, Text } from '@react-three/drei';
import emailjs from 'emailjs-com';
import { 
  Github, 
  Linkedin, 
  Mail, 
  FileText, 
  Moon, 
  Sun, 
  Code, 
  Cpu, 
  Database, 
  Terminal, 
  ExternalLink,
  Award,
  Server,
  Brain,
  MessageSquare,
  Eye,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

// --- Assets & Data ---

const SKILLS = {
  "AI/ML": ["LLMs", "RAG Pipelines", "SLMs", "Transformers", "Fine-tuning", "Computer Vision"],
  "Deployment": ["Docker", "CI/CD", "FastAPI", "Streamlit", "ONNX"],
  "Vector DBs": ["ChromaDB", "FAISS", "Pinecone"],
  "Frameworks": ["PyTorch", "TensorFlow", "Scikit-Learn", "HuggingFace"],
  "Cloud": ["AWS", "GCP", "Azure"],
  "Programming": ["Python", "JavaScript", "SQL", "C++"]
};

const EXPERIENCE = [
  {
    role: "AI Developer Intern",
    company: "DPulseAI Pvt. Ltd.",
    period: "Oct 2025 – Apr 2026",
    details: [
      "Built LLM and RAG automation systems improving retrieval accuracy by 35%.",
      "Implemented vector DB search (ChromaDB, FAISS) reducing latency by 45%.",
      "Designed Docker-based ML pipelines reducing deployment time to under 10 minutes.",
      "Built CI/CD workflows improving release reliability by 25%.",
      "Optimized model inference improving response speed by 28%."
    ]
  },
  {
    role: "AI/ML Intern",
    company: "Tamizhan Skills",
    period: "Apr 2025 – May 2025",
    details: [
      "Delivered 5+ NLP applications using AWS Lambda + Streamlit.",
      "Automated workflows reducing manual work by 30%."
    ]
  },
  {
    role: "ML Intern",
    company: "Edunet Foundation",
    period: "May 2024 – Jun 2024",
    details: [
      "Designed supervised learning models increasing accuracy by 12%.",
      "Improved preprocessing pipelines by 40%."
    ]
  }
];

const PROJECTS = [
  {
    title: "ILM – Institutional Language Model",
    subtitle: "Healthcare RAG + SLM Platform",
    tags: ["RAG", "SLM", "Healthcare", "NLP"],
    icon: <Brain className="w-6 h-6" />,
    points: [
      "On-prem hospital intelligence engine using RAG + SLM.",
      "Reduced clinical data retrieval latency by 50%.",
      "Built fine-tuned agents for ICU/OPD/Insurance."
    ]
  },
  {
    title: "AUDITRON",
    subtitle: "AI Accounting Automation Agent",
    tags: ["Automation", "Docker", "CI/CD", "VLM"],
    icon: <Server className="w-6 h-6" />,
    points: [
      "Automated invoice parsing, GST tagging, ledger checks.",
      "Reduced manual review by 60%.",
      "Achieved 94% accuracy using Donut VLM fine-tuning.",
      "Fully Dockerized with CI/CD integration."
    ]
  },
  {
    title: "Corrosion Detection System",
    subtitle: "Computer Vision Inspection",
    tags: ["Computer Vision", "ResNet18", "Streamlit"],
    icon: <Eye className="w-6 h-6" />,
    points: [
      "ResNet18 model achieving 97% precision.",
      "GPU-accelerated Streamlit dashboard (4× faster inspections)."
    ]
  },
  {
    title: "Multi-Agent RAG Chat System",
    subtitle: "Intelligent Workflow Automation",
    tags: ["Multi-Agent", "FAISS", "GenAI"],
    icon: <MessageSquare className="w-6 h-6" />,
    points: [
      "Built multi-agent system for Q&A, summarization, workflow automation.",
      "Integrated FAISS achieving sub-second retrieval."
    ]
  }
];

const ACHIEVEMENTS = [
  { title: "3rd Place - National Hackathon at IIT Indore", icon: <Award className="w-5 h-5" /> },
  { title: "Winner - 2 Coding Competitions", icon: <Code className="w-5 h-5" /> },
  { title: "Delivered 3+ Technical Sessions on ML Deployment & AI Ethics", icon: <ExternalLink className="w-5 h-5" /> }
];

// --- Three.js 3D Components ---

const SkillOrbit = ({ radius, speed, label, angle = 0 }) => {
  const meshRef = useRef();
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime() * speed + angle;
      groupRef.current.position.x = Math.cos(time) * radius;
      groupRef.current.position.z = Math.sin(time) * radius;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.3}>
        <mesh ref={meshRef}>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshStandardMaterial 
            color="#3b82f6" 
            emissive="#1e40af"
            emissiveIntensity={0.3}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        <Text
          position={[0, 0.6, 0]}
          fontSize={0.25}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#000000"
        >
          {label}
        </Text>
      </Float>
    </group>
  );
};

const OrbitRing = ({ radius }) => {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[radius, 0.01, 16, 100]} />
      <meshBasicMaterial color="#3b82f6" transparent opacity={0.15} />
    </mesh>
  );
};

const CentralCore = () => {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
      meshRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[0.8, 1]} />
      <meshStandardMaterial 
        color="#06b6d4" 
        emissive="#0891b2"
        emissiveIntensity={0.5}
        wireframe 
      />
    </mesh>
  );
};

const ParticleField = () => {
  const pointsRef = useRef();
  const particleCount = 200;

  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 15;
  }

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#60a5fa" transparent opacity={0.6} />
    </points>
  );
};

const Scene3D = () => {
  return (
    <Canvas camera={{ position: [0, 2, 8], fov: 50 }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[0, 0, 0]} color="#06b6d4" intensity={1} distance={10} />
        
        {/* Central Core */}
        <CentralCore />
        
        {/* Orbit Rings */}
        <OrbitRing radius={2} />
        <OrbitRing radius={3.5} />
        <OrbitRing radius={5} />
        
        {/* Orbiting Skills - Inner Ring */}
        <SkillOrbit radius={2} speed={0.5} label="AI" angle={0} />
        <SkillOrbit radius={2} speed={0.5} label="ML" angle={Math.PI} />
        
        {/* Middle Ring */}
        <SkillOrbit radius={3.5} speed={0.3} label="Python" angle={0} />
        <SkillOrbit radius={3.5} speed={0.3} label="Docker" angle={Math.PI * 0.66} />
        <SkillOrbit radius={3.5} speed={0.3} label="RAG" angle={Math.PI * 1.33} />
        
        {/* Outer Ring */}
        <SkillOrbit radius={5} speed={0.2} label="LLM" angle={0} />
        <SkillOrbit radius={5} speed={0.2} label="Cloud" angle={Math.PI * 0.5} />
        <SkillOrbit radius={5} speed={0.2} label="CV" angle={Math.PI} />
        <SkillOrbit radius={5} speed={0.2} label="NLP" angle={Math.PI * 1.5} />
        
        {/* Background Particles */}
        <ParticleField />
        
        {/* Stars */}
        <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
        
        <OrbitControls 
          enableZoom={false} 
          autoRotate 
          autoRotateSpeed={0.5} 
          enablePan={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Suspense>
    </Canvas>
  );
};

// --- Components ---

const SectionTitle = ({ children, align = "center" }) => (
  <h2 className={`text-3xl md:text-4xl font-bold mb-12 text-${align} bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300`}>
    {children}
  </h2>
);

const Card = ({ children, className = "" }) => (
  <div className={`p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg hover:shadow-xl hover:border-blue-400/50 transition-all duration-300 ${className}`}>
    {children}
  </div>
);

const Badge = ({ children }) => (
  <span className="px-3 py-1 text-sm font-medium rounded-full bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-cyan-400 border border-blue-100 dark:border-slate-700">
    {children}
  </span>
);

// --- Main Application ---

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("AI/ML");
  
  // Typing effect state
  const roles = ["AI/ML Engineer", "LLM + RAG Systems", "Computer Vision", "AI Developer"];
  const [text, setText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [delta, setDelta] = useState(150);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Typing effect logic
  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, delta);

    return () => clearInterval(ticker);
  }, [text, delta]);

  const tick = () => {
    let i = roleIndex % roles.length;
    let fullText = roles[i];
    let updatedText = isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setDelta(prevDelta => prevDelta / 1.5);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setDelta(1500); // Pause at end
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setRoleIndex(prev => prev + 1);
      setDelta(100);
    } else if (!isDeleting && updatedText !== fullText) {
      setDelta(100);
    }
  };

  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  };

  const [formStatus, setFormStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus('');

    // ============================================================
    // 📧 EmailJS Configuration
    // ============================================================
    // ✅ All credentials configured!
    
    const serviceID = 'service_13cvs4r';           // ✅ Configured
    const templateID = 'template_7cineqm';          // ✅ Configured
    const userID = '7qw7vr2JfFVTMYp2U';            // ✅ Configured
    
    // ============================================================

    emailjs.sendForm(serviceID, templateID, e.target, userID)
      .then((result) => {
        console.log('Email sent successfully:', result.text);
        setFormStatus('success');
        setIsSubmitting(false);
        e.target.reset();
        setTimeout(() => setFormStatus(''), 5000);
      }, (error) => {
        console.error('Email send failed:', error.text);
        setFormStatus('error');
        setIsSubmitting(false);
        setTimeout(() => setFormStatus(''), 5000);
      });
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* --- Navigation --- */}
      <nav className="fixed w-full z-50 top-0 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0 font-bold text-xl tracking-tighter cursor-pointer" onClick={() => window.scrollTo(0,0)}>
              <span className="text-blue-600 dark:text-blue-400">VEDANT</span>
              <span className="text-slate-800 dark:text-white">JADHAV</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                <button 
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-sm font-medium hover:text-blue-500 transition-colors"
                >
                  {item}
                </button>
              ))}
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-4">
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute w-full bg-white dark:bg-slate-950 border-b border-slate-800 px-4 py-4 flex flex-col space-y-4">
             {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                <button 
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-left font-medium py-2"
                >
                  {item}
                </button>
              ))}
          </div>
        )}
      </nav>

      {/* --- Hero Section --- */}
      <section id="about" className="pt-32 pb-20 px-4 min-h-screen flex flex-col justify-center relative overflow-hidden">
        {/* Background Decorative Blobs */}
        <div className="absolute top-20 right-0 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Open to Opportunities
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-400">Vedant Jadhav</span>
            </h1>

            <div className="text-xl md:text-2xl font-mono text-slate-600 dark:text-slate-300 h-8">
              I build <span className="text-blue-500">{text}</span>
              <span className="animate-blink border-r-2 border-blue-500 ml-1"></span>
            </div>

            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
              Building intelligent systems using LLMs, RAG pipelines, and production-grade ML deployment.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a href="https://linkedin.com/in/vedantjadhav-ai" target="_blank" rel="noreferrer" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all shadow-lg shadow-blue-500/25 flex items-center gap-2">
                <Linkedin size={18} /> Connect on LinkedIn
              </a>
              <button onClick={() => scrollToSection('contact')} className="px-6 py-3 border border-slate-300 dark:border-slate-700 hover:border-blue-500 hover:text-blue-500 rounded-lg font-medium transition-all flex items-center gap-2 bg-white dark:bg-slate-900">
                <Mail size={18} /> Contact Me
              </button>
            </div>

            <div className="flex gap-6 pt-6 text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <Mail size={16} /> vedantjadhav1414@gmail.com
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-1 h-1 bg-slate-500 rounded-full"></div>
                Pune, Maharashtra
              </div>
            </div>
          </div>

          {/* Three.js 3D Visualization */}
          <div className="relative hidden md:flex justify-center items-center h-[500px]">
            <Scene3D />
          </div>
        </div>
      </section>

      {/* --- Summary Section --- */}
      <section className="py-20 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <SectionTitle>Professional Summary</SectionTitle>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
            AI/ML Engineer with experience building LLM-backed systems, RAG pipelines, SLM-based models, and enterprise ML deployments. Skilled in fine-tuning, vector search, scalable Dockerized ML services, and CI/CD automation. Delivered 10+ AI solutions improving automation accuracy, reducing manual workflows by up to 40%, and accelerating inference latency by 30–60%.
          </p>
        </div>
      </section>

      {/* --- Experience Section --- */}
      <section id="experience" className="py-20 max-w-5xl mx-auto px-4">
        <SectionTitle>Experience</SectionTitle>
        <div className="space-y-12 relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-[20px] top-4 bottom-4 w-0.5 bg-slate-200 dark:bg-slate-800"></div>

          {EXPERIENCE.map((job, idx) => (
            <div key={idx} className="relative md:pl-12 group">
              {/* Dot */}
              <div className="hidden md:block absolute left-[11px] top-6 w-5 h-5 rounded-full border-4 border-white dark:border-slate-950 bg-blue-500 z-10 group-hover:scale-125 transition-transform"></div>
              
              <Card className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/3">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{job.role}</h3>
                  <div className="text-blue-600 dark:text-cyan-400 font-medium mb-1">{job.company}</div>
                  <div className="text-sm text-slate-500 font-mono">{job.period}</div>
                </div>
                <div className="md:w-2/3">
                  <ul className="space-y-3">
                    {job.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                        <ChevronRight size={16} className="mt-1 flex-shrink-0 text-blue-500" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </section>

      {/* --- Projects Section --- */}
      <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle>Featured Projects</SectionTitle>
          <div className="grid md:grid-cols-2 gap-8">
            {PROJECTS.map((project, idx) => (
              <Card key={idx} className="group hover:-translate-y-1 transition-transform">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 rounded-lg bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    {project.icon}
                  </div>
                  <div className="flex gap-2">
                    <Github className="w-5 h-5 text-slate-400 hover:text-white cursor-pointer" />
                    <ExternalLink className="w-5 h-5 text-slate-400 hover:text-white cursor-pointer" />
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{project.title}</h3>
                <p className="text-blue-600 dark:text-cyan-400 text-sm font-medium mb-4">{project.subtitle}</p>
                
                <ul className="space-y-2 mb-6">
                  {project.points.map((point, i) => (
                    <li key={i} className="text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2"></div>
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-mono px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      #{tag}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* --- Skills Section --- */}
      <section id="skills" className="py-20 max-w-6xl mx-auto px-4">
        <SectionTitle>Technical Arsenal</SectionTitle>
        
        {/* Skills Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {Object.keys(SKILLS).map(category => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === category 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="min-h-[200px]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {SKILLS[activeTab].map((skill, idx) => (
              <div key={idx} className="p-4 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-center font-medium hover:border-blue-500 transition-colors shadow-sm">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Achievements --- */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4">
          <SectionTitle align="center">Achievements</SectionTitle>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {ACHIEVEMENTS.map((ach, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:bg-white/10 transition-colors">
                <div className="inline-flex p-4 rounded-full bg-blue-500/20 text-blue-300 mb-4">
                  {ach.icon}
                </div>
                <h3 className="text-lg font-semibold">{ach.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Contact Section --- */}
      <section id="contact" className="py-20 max-w-3xl mx-auto px-4">
        <SectionTitle>Get In Touch</SectionTitle>
        <Card className="p-8">
          <form className="space-y-6" onSubmit={handleContactSubmit}>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Name</label>
                <input name="name" type="text" className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="John Doe" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email</label>
                <input name="email" type="email" className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="john@example.com" required />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Message</label>
              <textarea name="message" rows="4" className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="Let's build something amazing..." required></textarea>
            </div>
            
            {/* Status Messages */}
            {formStatus === 'success' && (
              <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 text-center animate-in fade-in slide-in-from-bottom-4">
                ✓ Message sent successfully! I'll get back to you soon.
              </div>
            )}
            {formStatus === 'error' && (
              <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-center animate-in fade-in slide-in-from-bottom-4">
                ✗ Failed to send message. Please try again or email me directly.
              </div>
            )}

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold rounded-lg shadow-lg shadow-blue-500/25 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>

          <div className="mt-12 flex justify-center space-x-8">
            <a href="mailto:vedantjadhav1414@gmail.com" className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-blue-500 transition-colors">
              <Mail size={20} /> vedantjadhav1414@gmail.com
            </a>
            <span className="text-slate-300">|</span>
            <a href="tel:+917410036328" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 transition-colors">
              +91 7410036328
            </a>
          </div>
        </Card>
      </section>

      {/* --- Footer --- */}
      <footer className="py-8 text-center text-slate-600 dark:text-slate-500 border-t border-slate-200 dark:border-slate-900 bg-slate-50 dark:bg-slate-950">
        <p>© {new Date().getFullYear()} Vedant Sanjay Jadhav. All rights reserved.</p>
        <p className="text-xs mt-2">Built with React & Tailwind</p>
      </footer>
      
      {/* Global Styles for Animations */}
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s step-end infinite;
        }
      `}</style>
    </div>
  );
}
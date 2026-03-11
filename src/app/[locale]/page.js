// app/[locale]/page.js
"use client";

import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { useInView } from "react-intersection-observer";
import Link from "next/link";
import {
  ArrowRight,
  Users,
  Target,
  TrendingUp,
  Instagram,
  Sparkles,
  Zap,
  Shield,
  Rocket,
  Star,
  Award,
  ChevronRight,
  Play,
  MessageCircle,
  Clock,
  BarChart,
  Heart,
  Camera,
  Film,
  Palette,
  Megaphone,
  CheckCircle,
  Globe,
  Smartphone,
  Mail,
  Phone,
  MapPin,
  Send,
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { useState, useRef, useEffect } from "react";

// مكون Motion Graphics المخصص
const MotionGraphicsBackground = ({ mousePosition }) => {
  const canvasRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    canvas.width = dimensions.width;
    canvas.height = dimensions.height;

    let particles = [];
    const particleCount = 100;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        color: `rgba(255, 255, 255, ${Math.random() * 0.5})`,
        originalX: Math.random() * canvas.width,
        originalY: Math.random() * canvas.height,
        angle: Math.random() * Math.PI * 2,
      });
    }

    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mouseInfluenceX = mousePosition.x * 2;
      const mouseInfluenceY = mousePosition.y * 2;

      particles.forEach((particle, index) => {
        particle.angle += 0.01;

        particle.x =
          particle.originalX +
          Math.sin(particle.angle + time) * 20 +
          mouseInfluenceX * 0.1;
        particle.y =
          particle.originalY +
          Math.cos(particle.angle + time) * 20 +
          mouseInfluenceY * 0.1;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.fill();

        for (let j = index + 1; j < particles.length; j++) {
          const dx = particle.x - particles[j].x;
          const dy = particle.y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.2 * (1 - distance / 100)})`;
            ctx.lineWidth = 1;
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      });

      time += 0.01;
      requestAnimationFrame(animate);
    };

    animate();

    return () => {};
  }, [dimensions, mousePosition]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ mixBlendMode: "screen" }}
    />
  );
};

// مكون الأشكال الهندسية المتحركة
const AnimatedShapes = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`circle-${i}`}
          className="absolute border-2 border-white/20 rounded-full"
          style={{
            width: `${Math.random() * 200 + 100}px`,
            height: `${Math.random() * 200 + 100}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, Math.random() * 100 - 50, 0],
            y: [0, Math.random() * 100 - 50, 0],
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`triangle-${i}`}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: Math.random() * 15 + 15,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <svg width="60" height="60" viewBox="0 0 60 60">
            <polygon
              points="30,5 55,55 5,55"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="2"
            />
          </svg>
        </motion.div>
      ))}

      {[...Array(4)].map((_, i) => (
        <motion.div
          key={`square-${i}`}
          className="absolute border-2 border-white/10"
          style={{
            width: `${Math.random() * 150 + 50}px`,
            height: `${Math.random() * 150 + 50}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, Math.random() * 200 - 100, 0],
            y: [0, Math.random() * 200 - 100, 0],
            rotate: [0, 45, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: Math.random() * 20 + 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

// مكون الموجات المتحركة
const AnimatedWaves = () => {
  return (
    <div className="absolute bottom-0 left-0 w-full">
      <svg className="w-full h-auto" viewBox="0 0 1440 320">
        <defs>
          <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#667eea" stopOpacity="0.3">
              <animate
                attributeName="stop-color"
                values="#667eea;#764ba2;#667eea"
                dur="8s"
                repeatCount="indefinite"
              />
            </stop>
            <stop offset="100%" stopColor="#764ba2" stopOpacity="0.3">
              <animate
                attributeName="stop-color"
                values="#764ba2;#667eea;#764ba2"
                dur="8s"
                repeatCount="indefinite"
              />
            </stop>
          </linearGradient>
        </defs>

        <motion.path
          fill="url(#wave-gradient)"
          animate={{
            d: [
              "M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,165.3C960,149,1056,171,1152,186.7C1248,203,1344,213,1392,218.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              "M0,224L48,213.3C96,203,192,181,288,176C384,171,480,181,576,197.3C672,213,768,235,864,229.3C960,224,1056,192,1152,181.3C1248,171,1344,181,1392,186.7L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              "M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,165.3C960,149,1056,171,1152,186.7C1248,203,1344,213,1392,218.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
            ],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />

        <motion.path
          fill="url(#wave-gradient)"
          animate={{
            d: [
              "M0,256L48,245.3C96,235,192,213,288,208C384,203,480,213,576,229.3C672,245,768,267,864,261.3C960,256,1056,224,1152,213.3C1248,203,1344,213,1392,218.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              "M0,288L48,277.3C96,267,192,245,288,240C384,235,480,245,576,261.3C672,277,768,299,864,293.3C960,288,1056,256,1152,245.3C1248,235,1344,245,1392,250.7L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
            ],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
          style={{ opacity: 0.5 }}
        />
      </svg>
    </div>
  );
};

// مكون النجوم المتلألئة
const TwinklingStars = () => {
  return (
    <div className="absolute inset-0">
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
};

// مكون الخطوط المتقاطعة المتحركة
const GridLines = () => {
  return (
    <svg className="absolute inset-0 w-full h-full">
      <defs>
        <pattern
          id="moving-grid"
          x="0"
          y="0"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <motion.path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1"
            animate={{
              stroke: [
                "rgba(255,255,255,0.1)",
                "rgba(255,255,255,0.3)",
                "rgba(255,255,255,0.1)",
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </pattern>
      </defs>
      <motion.rect
        x="0"
        y="0"
        width="100%"
        height="100%"
        fill="url(#moving-grid)"
        animate={{
          x: [0, -40, 0],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </svg>
  );
};

export default function Home() {
  const { t, locale } = useLanguage();

  // Refs for scroll animations
  const containerRef = useRef(null);
  const heroRef = useRef(null);

  // Scroll progress for parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Transform values for parallax effects
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  // Intersection observers for sections
  const [servicesRef, servicesInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [statsRef, statsInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [testimonialsRef, testimonialsInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [processRef, processInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [ctaRef, ctaInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [projectsRef, projectsInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [contactRef, contactInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // State for interactive elements
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredService, setHoveredService] = useState(null);
  const [hoveredProject, setHoveredProject] = useState(null);

  // Mouse move effect for hero section
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Service data
  const services = [
    {
      icon: Instagram,
      title: t("services.socialMedia.title"),
      description: t("services.socialMedia.description"),
      color: "from-pink-500 to-orange-500",
      stats: "+200%",
      statsLabel: t("services.socialMedia.stats"),
      features: [
        t("services.socialMedia.features.0"),
        t("services.socialMedia.features.1"),
        t("services.socialMedia.features.2"),
        t("services.socialMedia.features.3"),
      ],
    },
    {
      icon: Camera,
      title: t("services.content.title"),
      description: t("services.content.description"),
      color: "from-blue-500 to-cyan-500",
      stats: "500+",
      statsLabel: t("services.content.stats"),
      features: [
        t("services.content.features.0"),
        t("services.content.features.1"),
        t("services.content.features.2"),
        t("services.content.features.3"),
      ],
    },
    {
      icon: Palette,
      title: t("services.design.title"),
      description: t("services.design.description"),
      color: "from-purple-500 to-pink-500",
      stats: "1000+",
      statsLabel: t("services.design.stats"),
      features: [
        t("services.design.features.0"),
        t("services.design.features.1"),
        t("services.design.features.2"),
        t("services.design.features.3"),
      ],
    },
    {
      icon: Film,
      title: t("services.video.title"),
      description: t("services.video.description"),
      color: "from-green-500 to-emerald-500",
      stats: "50M+",
      statsLabel: t("services.video.stats"),
      features: [
        t("services.video.features.0"),
        t("services.video.features.1"),
        t("services.video.features.2"),
        t("services.video.features.3"),
      ],
    },
    {
      icon: Megaphone,
      title: t("services.consulting.title"),
      description: t("services.consulting.description"),
      color: "from-red-500 to-orange-500",
      stats: "150+",
      statsLabel: t("services.consulting.stats"),
      features: [
        t("services.consulting.features.0"),
        t("services.consulting.features.1"),
        t("services.consulting.features.2"),
        t("services.consulting.features.3"),
      ],
    },
    {
      icon: Globe,
      title: t("services.brand.title"),
      description: t("services.brand.description"),
      color: "from-indigo-500 to-purple-500",
      stats: "98%",
      statsLabel: t("services.brand.stats"),
      features: [
        t("services.brand.features.0"),
        t("services.brand.features.1"),
        t("services.brand.features.2"),
        t("services.brand.features.3"),
      ],
    },
  ];

  // Statistics data
  const stats = [
    {
      icon: Users,
      value: "500+",
      label: t("stats.happyClients"),
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Award,
      value: "50+",
      label: t("stats.awardsWon"),
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Clock,
      value: "5+",
      label: t("stats.yearsExperience"),
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Heart,
      value: "1000+",
      label: t("stats.projectsDone"),
      color: "from-red-500 to-orange-500",
    },
  ];

  // Process steps
  const processSteps = [
    {
      icon: MessageCircle,
      title: t("process.discovery"),
      description: t("process.discoveryDesc"),
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Palette,
      title: t("process.strategy"),
      description: t("process.strategyDesc"),
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Rocket,
      title: t("process.execution"),
      description: t("process.executionDesc"),
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: BarChart,
      title: t("process.analysis"),
      description: t("process.analysisDesc"),
      color: "from-red-500 to-orange-500",
    },
  ];

  // Projects data
  const projects = [
    {
      title: t("projects.socialCampaign"),
      category: t("projects.campaigns"),
      image:
        "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600",
      color: "from-pink-500 to-orange-500",
    },
    {
      title: t("projects.brandIdentity"),
      category: t("projects.branding"),
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: t("projects.socialPosts"),
      category: t("projects.social"),
      image:
        "https://images.unsplash.com/photo-1611162616305-3d7c5c3b4c5a?w=600",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: t("projects.marketingCampaign"),
      category: t("projects.campaigns"),
      image: "https://images.unsplash.com/photo-1557838923-2985c318be48?w=600",
      color: "from-green-500 to-emerald-500",
    },
    {
      title: t("projects.logoDesign"),
      category: t("projects.branding"),
      image:
        "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600",
      color: "from-red-500 to-orange-500",
    },
    {
      title: t("projects.instagramStories"),
      category: t("projects.social"),
      image:
        "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=600",
      color: "from-indigo-500 to-purple-500",
    },
  ];

  // Testimonials data
  const testimonials = [
    {
      name: "Ahmed Hassan",
      role: t("testimonials.ceo"),
      content: t("testimonials.testimonial1"),
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
      company: "TechCo",
    },
    {
      name: "Sara Mohammed",
      role: t("testimonials.marketingDirector"),
      content: t("testimonials.testimonial2"),
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1494790108777-296fd5c6a575?w=150",
      company: "Fashion Hub",
    },
    {
      name: "Omar Khalid",
      role: t("testimonials.founder"),
      content: t("testimonials.testimonial3"),
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43f?w=150",
      company: "StartUp XYZ",
    },
    {
      name: "Layla Ahmed",
      role: t("testimonials.brandManager"),
      content: t("testimonials.testimonial4"),
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
      company: "Luxury Brand",
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const floatingAnimation = {
    y: [0, -15, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  };

  return (
    <div
      ref={containerRef}
      className="min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900"
    >
      {/* Hero Section with Custom Motion Graphics */}
      <motion.section
        ref={heroRef}
        style={{
          opacity: heroOpacity,
          scale: heroScale,
          y: heroY,
        }}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Motion Graphics Layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/50 via-purple-900/50 to-pink-900/50" />

        {/* Canvas Particles */}
        <MotionGraphicsBackground mousePosition={mousePosition} />

        {/* Animated Shapes */}
        <AnimatedShapes />

        {/* Grid Lines */}
        <GridLines />

        {/* Twinkling Stars */}
        <TwinklingStars />

        {/* Animated Waves */}
        <AnimatedWaves />

        {/* Floating Orbs */}
        <motion.div
          animate={{
            x: mousePosition.x,
            y: mousePosition.y,
          }}
          transition={{ type: "spring", stiffness: 50, damping: 30 }}
          className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-primary-500/20 to-purple-500/20 rounded-full blur-3xl"
        />

        <motion.div
          animate={{
            x: -mousePosition.x,
            y: -mousePosition.y,
          }}
          transition={{ type: "spring", stiffness: 50, damping: 30 }}
          className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-pink-500/20 to-orange-500/20 rounded-full blur-3xl"
        />

        {/* Hero Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-20"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 mb-8 border border-white/20"
          >
            <Sparkles className="w-4 h-4 text-yellow-400 mt-3" />
            <span className="text-sm font-medium text-white">
              {t("hero.badge")}
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-8xl font-bold mb-6"
          >
            <span className="text-white">{t("hero.title1")}</span>
            <br />
            <span className="relative">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500">
                {t("hero.title2")}
              </span>
              <motion.span
                animate={floatingAnimation}
                className="absolute -top-6 -right-6 text-4xl"
              >
                ✨
              </motion.span>
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-white/80 mb-10 max-w-3xl mx-auto"
          >
            {t("hero.description")}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href={`/${locale}/contact`}
                className="group relative px-8 py-4 bg-white text-gray-900 rounded-lg hover:shadow-2xl transition-all text-lg font-semibold inline-flex items-center space-x-2 overflow-hidden"
              >
                <span className="relative z-10">{t("hero.cta1")}</span>
                <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.5 }}
                />
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href={`/${locale}/portfolio`}
                className="group px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-lg hover:bg-white/20 transition-all text-lg font-semibold inline-flex items-center space-x-2 border border-white/20"
              >
                <Play className="w-5 h-5" />
                <span>{t("hero.cta2")}</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Floating Stats */}
          {/* <motion.div
            variants={itemVariants}
            className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-8 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
          >
            {[
              { value: "500+", label: t("stats.projects") },
              { value: "98%", label: t("stats.satisfaction") },
              { value: "50+", label: t("stats.awards") },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </div>
            ))}
          </motion.div> */}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 "
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-2 bg-white rounded-full mt-2"
            />
          </div>
        </motion.div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        ref={statsRef}
        variants={containerVariants}
        initial="hidden"
        animate={statsInView ? "visible" : "hidden"}
        className="py-20 bg-white dark:bg-gray-900"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="text-center group"
                >
                  <div className={`relative inline-block mb-4`}>
                    <div
                      className={`absolute inset-0 bg-gradient-to-r ${stat.color} rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity`}
                    />
                    <div
                      className={`relative w-20 h-20 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center mx-auto`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={statsInView ? { scale: 1 } : {}}
                    transition={{ delay: index * 0.1, type: "spring" }}
                    className="text-3xl font-bold gradient-text mb-2"
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* Services Section */}
      <motion.section
        ref={servicesRef}
        variants={containerVariants}
        initial="hidden"
        animate={servicesInView ? "visible" : "hidden"}
        className="py-20 relative overflow-hidden bg-gray-50 dark:bg-gray-800"
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <motion.span
              animate={floatingAnimation}
              className="inline-block mb-4"
            >
              <Sparkles className="w-8 h-8 text-primary-500" />
            </motion.span>
            <h2 className="text-5xl font-bold mb-4">
              <span className="gradient-text">{t("services.title")}</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {t("services.subtitle")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{
                    y: -10,
                    transition: { type: "spring", stiffness: 300 },
                  }}
                  onHoverStart={() => setHoveredService(index)}
                  onHoverEnd={() => setHoveredService(null)}
                  className="group relative bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                  />

                  <motion.div
                    animate={hoveredService === index ? { rotate: 360 } : {}}
                    transition={{ duration: 0.5 }}
                    className={`relative w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center mb-6`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>

                  <h3 className="text-xl font-bold mb-3 group-hover:gradient-text transition-all">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {service.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    {service.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center text-sm text-gray-500 dark:text-gray-500"
                      >
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div>
                      <div className="text-2xl font-bold gradient-text">
                        {service.stats}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-500">
                        {service.statsLabel}
                      </div>
                    </div>

                    <motion.div
                      whileHover={{ x: 5 }}
                      className="text-primary-600 dark:text-primary-400"
                    >
                      <Link
                        href={`/${locale}/services`}
                        className="flex items-center space-x-1"
                      >
                        <span className="text-sm">
                          {t("services.learnMore")}
                        </span>
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* Process Section */}
      <motion.section
        ref={processRef}
        variants={containerVariants}
        initial="hidden"
        animate={processInView ? "visible" : "hidden"}
        className="py-20 bg-white dark:bg-gray-900"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">
              <span className="gradient-text">{t("process.title")}</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              {t("process.subtitle")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative"
                >
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-24 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary-500 to-transparent" />
                  )}

                  <div className="relative text-center">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className={`relative w-24 h-24 mx-auto mb-6 bg-gradient-to-r ${step.color} rounded-2xl flex items-center justify-center`}
                    >
                      <Icon className="w-10 h-10 text-white" />
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-lg font-bold text-primary-600">
                        {index + 1}
                      </div>
                    </motion.div>

                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* Projects Section */}
      <motion.section
        ref={projectsRef}
        variants={containerVariants}
        initial="hidden"
        animate={projectsInView ? "visible" : "hidden"}
        className="py-20 relative overflow-hidden bg-gray-50 dark:bg-gray-800"
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">
              <span className="gradient-text">{t("projects.title")}</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              {t("projects.subtitle")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                onHoverStart={() => setHoveredProject(index)}
                onHoverEnd={() => setHoveredProject(null)}
                className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
              >
                <div
                  className="h-80 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${project.image})` }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-6 text-white">
                    <span
                      className={`inline-block px-3 py-1 mb-3 bg-gradient-to-r ${project.color} rounded-full text-xs font-semibold`}
                    >
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <motion.div
                      initial={{ x: -20, opacity: 0 }}
                      animate={
                        hoveredProject === index ? { x: 0, opacity: 1 } : {}
                      }
                      transition={{ duration: 0.3 }}
                    >
                      <Link
                        href={`/${locale}/portfolio`}
                        className="inline-flex items-center text-sm text-white/80 hover:text-white"
                      >
                        {t("projects.viewProject")}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={itemVariants} className="text-center mt-12">
            <Link
              href={`/${locale}/portfolio`}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg hover:shadow-xl transition-all text-lg font-semibold"
            >
              {t("projects.viewAll")}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        ref={testimonialsRef}
        variants={containerVariants}
        initial="hidden"
        animate={testimonialsInView ? "visible" : "hidden"}
        className="py-20 relative overflow-hidden bg-white dark:bg-gray-900"
      >
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">
              <span className="gradient-text">{t("testimonials.title")}</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              {t("testimonials.subtitle")}
            </p>
          </motion.div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl"
              >
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="relative">
                    <motion.div
                      animate={floatingAnimation}
                      className="absolute inset-0 gradient-bg rounded-full blur-xl"
                    />
                    <img
                      src={testimonials[activeTestimonial].image}
                      alt={testimonials[activeTestimonial].name}
                      className="relative w-32 h-32 rounded-full object-cover border-4 border-white dark:border-gray-700"
                    />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center space-x-1 mb-4">
                      {[...Array(testimonials[activeTestimonial].rating)].map(
                        (_, i) => (
                          <motion.div
                            key={i}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                          >
                            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                          </motion.div>
                        ),
                      )}
                    </div>

                    <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
                      "{testimonials[activeTestimonial].content}"
                    </p>

                    <div>
                      <h4 className="font-bold text-lg">
                        {testimonials[activeTestimonial].name}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400">
                        {testimonials[activeTestimonial].role}{" "}
                        {t("testimonials.at")}{" "}
                        {testimonials[activeTestimonial].company}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center space-x-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    activeTestimonial === index
                      ? "w-10 bg-primary-600"
                      : "bg-gray-300 dark:bg-gray-600 hover:bg-primary-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        ref={contactRef}
        variants={containerVariants}
        initial="hidden"
        animate={contactInView ? "visible" : "hidden"}
        className="py-20 relative overflow-hidden bg-gray-50 dark:bg-gray-800"
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">
              <span className="gradient-text">{t("contact.title")}</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              {t("contact.subtitle")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-xl"
            >
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t("contact.name")}
                  </label>
                  <input
                    type="text"
                    placeholder={t("contact.namePlaceholder")}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500 outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t("contact.email")}
                  </label>
                  <input
                    type="email"
                    placeholder={t("contact.emailPlaceholder")}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500 outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    {t("contact.message")}
                  </label>
                  <textarea
                    rows="5"
                    placeholder={t("contact.messagePlaceholder")}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500 outline-none transition"
                  ></textarea>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all flex items-center justify-center"
                >
                  <Send className="w-5 h-5 mr-2" />
                  {t("contact.send")}
                </motion.button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold mb-6 gradient-text">
                  {t("contact.info")}
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Mail className="w-6 h-6 text-primary-500 mr-4" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {t("contact.email")}
                      </p>
                      <a
                        href="mailto:info@tamsoft.com"
                        className="text-gray-900 dark:text-white hover:text-primary-600"
                      >
                        info@tamsoft.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-6 h-6 text-primary-500 mr-4" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {t("contact.phone")}
                      </p>
                      <a
                        href="tel:+1234567890"
                        className="text-gray-900 dark:text-white hover:text-primary-600"
                      >
                        +1 234 567 890
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-6 h-6 text-primary-500 mr-4" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {t("contact.address")}
                      </p>
                      <p className="text-gray-900 dark:text-white">
                        123 Business Ave, Suite 100
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold mb-6 gradient-text">
                  {t("contact.follow")}
                </h3>
                <div className="flex space-x-4">
                  <motion.a
                    whileHover={{ scale: 1.1, y: -5 }}
                    href="#"
                    className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white hover:shadow-xl transition-all"
                  >
                    <Facebook className="w-6 h-6" />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1, y: -5 }}
                    href="#"
                    className="w-12 h-12 bg-gradient-to-r from-sky-500 to-sky-600 rounded-xl flex items-center justify-center text-white hover:shadow-xl transition-all"
                  >
                    <Twitter className="w-6 h-6" />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1, y: -5 }}
                    href="#"
                    className="w-12 h-12 bg-gradient-to-r from-pink-500 to-pink-600 rounded-xl flex items-center justify-center text-white hover:shadow-xl transition-all"
                  >
                    <Instagram className="w-6 h-6" />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1, y: -5 }}
                    href="#"
                    className="w-12 h-12 bg-gradient-to-r from-blue-700 to-blue-800 rounded-xl flex items-center justify-center text-white hover:shadow-xl transition-all"
                  >
                    <Linkedin className="w-6 h-6" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        ref={ctaRef}
        variants={containerVariants}
        initial="hidden"
        animate={ctaInView ? "visible" : "hidden"}
        className="py-20 relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-purple-600" />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 45, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full"
          />
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              rotate: [0, -45, 0],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/10 rounded-full"
          />
        </div>

        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div variants={itemVariants} className="text-white">
            <motion.span
              animate={floatingAnimation}
              className="inline-block mb-6"
            >
              <Rocket className="w-12 h-12" />
            </motion.span>

            <h2 className="text-5xl font-bold mb-6">{t("cta.title")}</h2>

            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              {t("cta.description")}
            </p>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block"
            >
              <Link
                href={`/${locale}/contact`}
                className="group px-8 py-4 bg-white text-gray-900 rounded-lg hover:shadow-2xl transition-all text-lg font-semibold inline-flex items-center space-x-2"
              >
                <span>{t("cta.button")}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            <div className="flex flex-wrap justify-center gap-8 mt-12">
              {[
                { icon: Shield, text: t("cta.trust1") },
                { icon: Award, text: t("cta.trust2") },
                { icon: MessageCircle, text: t("cta.trust3") },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="flex items-center space-x-2 text-white/80"
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.text}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}

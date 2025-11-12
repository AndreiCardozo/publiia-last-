"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Instagram,
  Facebook,
  MessageCircle,
  Play,
  Pause,
  ChevronUp,
  BadgeDollarSignIcon,
  Target,
  TrendingUp,
  Users,
  Video,
  DollarSignIcon,
  Star,
  ArrowRight,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Quote,
  User,
  Mail,
  Phone,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  Lightbulb,
  Share2,
  Film,
} from "lucide-react"
import emailjs from 'emailjs-com';

const VideoCarousel: React.FC = () => {
  const [currentVideo, setCurrentVideo] = useState(0)
  const [showFullscreen, setShowFullscreen] = useState(false)

  // Função para extrair o ID do vídeo do YouTube
  const getYouTubeVideoId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
    const match = url.match(regExp)
    return match && match[2].length === 11 ? match[2] : null
  }

  // Lista de vídeos fornecida pelo usuário
  const videos = [
    {
      id: 1,
      title: "Startup Digital",
      videoUrl: "https://youtu.be/ir9wTCoeJ5I",
      views: "2.5M",
      engagement: "95%",
    },
    {
      id: 2,
      title: "Pets Love",
      videoUrl: "https://youtu.be/ubHq4KpKdVE",
      views: "1.8M",
      engagement: "87%",
    },
    {
      id: 3,
      title: "Revolução com IA",
      videoUrl: "https://youtu.be/g0kQPS182kY",
      views: "3.2M",
      engagement: "92%",
    },
    {
      id: 4,
      title: "Apresentação",
      videoUrl: "https://youtu.be/hbe8Xmpqk0Q",
      views: "4.1M",
      engagement: "96%",
    },
    {
      id: 5,
      title: "Apresentação 2",
      videoUrl: "https://youtu.be/0pu00uk7wBk",
      views: "1.5M",
      engagement: "89%",
    },
    {
      id: 6,
      title: "LipoClin Prime",
      videoUrl: "https://youtu.be/wD2YNHOKnuk",
      views: "2.9M",
      engagement: "93%",
    },
  ]

  // Gera thumbnails reais do YouTube com máxima qualidade
  const getThumbnail = (url: string) => {
    const id = getYouTubeVideoId(url)
    if (!id) return "/video-thumbnail.png"
    
    // Usa a qualidade máxima disponível (1280x720)
    return `https://img.youtube.com/vi/${id}/maxresdefault.jpg`
  }

  // Rotação automática do carrossel, pausa quando o modal está aberto
  useEffect(() => {
    if (showFullscreen) return;
    const interval = setInterval(() => {
      setCurrentVideo((prev) => (prev + 1) % videos.length);
    }, 4000); // 4 segundos
    return () => clearInterval(interval);
  }, [showFullscreen, videos.length]);

  return (
    <section className="py-20 px-4 relative bg-gradient-to-r from-purple-900/20 to-pink-900/20">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Nossos Sucessos Virais
          </motion.h2>
          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Veja alguns dos nossos trabalhos que conquistaram milhões de visualizações e transformaram marcas em fenômenos digitais
          </motion.p>
        </motion.div>

        {/* Main Video Display (thumbnail + botão de play) */}
        <motion.div
          className="relative group mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-900/50 to-pink-900/50 p-2">
            <div className="relative aspect-video bg-gray-800 rounded-2xl overflow-hidden">
              <img
                src={getThumbnail(videos[currentVideo].videoUrl)}
                alt={videos[currentVideo].title}
                className="w-full h-full object-cover"
              />
              {/* Botão de play centralizado, clicável apenas no ícone */}
              <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                <button
                  className="flex items-center justify-center bg-black/60 hover:bg-black/80 rounded-full p-6 transition pointer-events-auto"
                  onClick={() => setShowFullscreen(true)}
                  aria-label="Assistir vídeo"
                  style={{ zIndex: 20 }}
                >
                  <Play size={64} className="text-white drop-shadow-lg" />
                </button>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6 z-10 pointer-events-none">
                <h3 className="text-2xl font-bold text-white mb-2">{videos[currentVideo].title}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-300">
                  <span className="flex items-center gap-1">👁️ {videos[currentVideo].views} views</span>
                  <span className="flex items-center gap-1">💖 {videos[currentVideo].engagement} engagement</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <motion.button
            onClick={() => setCurrentVideo((prev) => (prev - 1 + videos.length) % videos.length)}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white transform transition-all duration-300 hover:scale-110 hover:bg-black/70"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft size={20} />
          </motion.button>
          <motion.button
            onClick={() => setCurrentVideo((prev) => (prev + 1) % videos.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white transform transition-all duration-300 hover:scale-110 hover:bg-black/70"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronRight size={20} />
          </motion.button>
        </motion.div>

        {/* Thumbnails dos vídeos */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          {videos.map((video, index) => (
            <motion.button
              key={video.id}
              onClick={() => setCurrentVideo(index)}
              className={`relative aspect-video rounded-xl overflow-hidden transform transition-all duration-300 hover:scale-105 ${
                currentVideo === index
                  ? "ring-4 ring-purple-500 ring-offset-2 ring-offset-gray-900"
                  : "opacity-70 hover:opacity-100"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: currentVideo === index ? 1 : 0.7, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <img
                src={getThumbnail(video.videoUrl)}
                alt={video.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-2 left-2 right-2">
                <p className="text-white text-xs font-medium line-clamp-2">{video.title}</p>
              </div>
              {currentVideo === index && <div className="absolute inset-0 bg-purple-500/20"></div>}
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Modal de vídeo fullscreen */}
      <AnimatePresence>
        {showFullscreen && (
          <motion.div
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="relative max-w-6xl w-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <button
                onClick={() => setShowFullscreen(false)}
                className="absolute -top-12 right-0 text-white text-xl hover:text-purple-400 transition-colors"
              >
                ✕ Fechar
              </button>
              <div className="aspect-video bg-gray-800 rounded-xl overflow-hidden">
                <iframe
                  src={`https://www.youtube.com/embed/${getYouTubeVideoId(videos[currentVideo].videoUrl)}?rel=0&autoplay=1`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full object-cover"
                  title={videos[currentVideo].title}
                ></iframe>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

const Testimonials: React.FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: "Carlos Silva",
      company: "TechStart Brasil",
      role: "CEO",
      content:
        "A Publi.IA transformou completamente nossa presença digital. Em 3 meses, nosso engajamento aumentou 400% e as vendas triplicaram!",
      results: "400% mais engajamento",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 5,
    },
    {
      name: "Marina Costa",
      company: "BeautyLux",
      role: "Fundadora",
      content:
        "Nunca imaginei que nossa marca local poderia alcançar milhões de pessoas. O trabalho da equipe é simplesmente extraordinário!",
      results: "2.5M visualizações",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 5,
    },
    {
      name: "Ricardo Ferreira",
      company: "FitLife Academia",
      role: "Diretor de Marketing",
      content:
        "O conteúdo viral criado pela Publi.IA nos trouxe 500 novos alunos em apenas um mês. ROI impressionante!",
      results: "500 novos clientes",
      image: "https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 5,
    },
    {
      name: "Fernanda Lima",
      company: "Moda Urbana",
      role: "Gerente de Marca",
      content:
        "A Publi.IA capturou a essência da nossa marca e a transformou em campanhas que realmente ressoaram com nosso público. Incrível!",
      results: "Marca reconhecida",
      image: "/woman-fashion-manager.png",
      rating: 5,
    },
    {
      name: "Gustavo Mendes",
      company: "E-commerce de Games",
      role: "Diretor de Vendas",
      content: "Nossas vendas dispararam após a campanha viral da Publi.IA. Eles entendem de engajamento como ninguém!",
      results: "Vendas 2x maiores",
      image: "/man-gaming-director.png",
      rating: 5,
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [testimonials.length])

  return (
    <motion.section
      className="py-20 px-4 relative overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.6, 0.3, 0.6] }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
            Resultados que Falam
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Veja o que nossos clientes dizem sobre as campanhas que transformaram seus negócios
          </p>
        </motion.div>

        {/* Main Testimonial */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-gray-800/80 to-gray-700/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-gray-600/30 shadow-2xl">
            {/* Quote Icon */}
            <div className="flex justify-center mb-8">
              <motion.div
                className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              >
                <Quote className="w-8 h-8 text-white" />
              </motion.div>
            </div>

            {/* Testimonial Content */}
            <div className="text-center mb-8">
              <motion.p
                className="text-xl md:text-2xl text-gray-100 leading-relaxed mb-6 italic"
                key={currentTestimonial}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                "{testimonials[currentTestimonial].content}"
              </motion.p>

              {/* Rating */}
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, delay: i * 0.1, repeat: Number.POSITIVE_INFINITY, repeatDelay: 3 }}
                  >
                    <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                  </motion.div>
                ))}
              </div>

              {/* Results Badge */}
              <motion.div
                className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 rounded-full px-6 py-2 mb-6"
                whileHover={{ scale: 1.05 }}
              >
                <span className="text-white font-bold flex items-center gap-2">
                  <TrendingUp size={16} />
                  {testimonials[currentTestimonial].results}
                </span>
              </motion.div>
            </div>

            {/* Client Info */}
            <motion.div
              className="flex items-center justify-center gap-4"
              key={currentTestimonial}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <img
                src={testimonials[currentTestimonial].image || "/placeholder.svg"}
                alt={testimonials[currentTestimonial].name}
                className="w-16 h-16 rounded-full object-cover border-4 border-purple-500/50"
              />
              <div className="text-left">
                <h4 className="text-xl font-bold text-white">{testimonials[currentTestimonial].name}</h4>
                <p className="text-purple-400 font-medium">{testimonials[currentTestimonial].role}</p>
                <p className="text-gray-400 text-sm">{testimonials[currentTestimonial].company}</p>
              </div>
            </motion.div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentTestimonial === index
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 scale-125"
                    : "bg-gray-600 hover:bg-gray-500"
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          {[
            { number: "150+", label: "Campanhas Virais", icon: TrendingUp },
            { number: "50M+", label: "Visualizações Geradas", icon: Users },
            { number: "300%", label: "ROI Médio", icon: TrendingUp },
            { number: "95%", label: "Taxa de Sucesso", icon: Star },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center p-6 rounded-2xl bg-gray-800/30 backdrop-blur-sm border border-gray-700/30 transform transition-all duration-300 hover:scale-105"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              >
                <stat.icon className="w-8 h-8 text-purple-400 mx-auto mb-3" />
              </motion.div>
              <div className="text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-gray-300 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) {
      newErrors.name = "Nome é obrigatório"
    }
    if (!formData.email.trim()) {
      newErrors.email = "E-mail é obrigatório"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "E-mail inválido"
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Telefone é obrigatório"
    }
    if (!formData.message.trim()) {
      newErrors.message = "Mensagem é obrigatória"
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return
    setIsSubmitting(true)

    try {
      await emailjs.send(
        'service_ir55htc',
        'template_8qqj4aa',
        {
          email: formData.email, // campo obrigatório do template
          from_name: formData.name,
          phone: formData.phone,
          message: formData.message,
        },
        'kL78_nTqqVYZaPdjT'
      )
      setIsSubmitting(false)
      setShowSuccess(true)
      setTimeout(() => {
        setFormData({ name: '', email: '', phone: '', message: '' })
        setShowSuccess(false)
      }, 3000)
    } catch (error) {
      setIsSubmitting(false)
      alert('Erro ao enviar mensagem. Tente novamente mais tarde.')
    }
  }

  return (
    <motion.section
      id="contact"
      className="py-20 px-4 relative"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
            Bora Conversar?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Conte-nos sobre seu projeto e descubra como podemos transformar sua marca em um fenômeno viral
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Form Container with Glowing Border */}
          <div className="relative p-1 rounded-3xl bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500">
            <motion.div
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500"
            />
            <form onSubmit={handleSubmit} className="relative bg-gray-900 rounded-3xl p-8 md:p-12 space-y-6">
              {/* Success Message */}
              <AnimatePresence>
                {showSuccess && (
                  <motion.div
                    className="flex items-center gap-3 p-4 rounded-2xl bg-green-600/20 border border-green-500/50 text-green-300"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <CheckCircle className="w-6 h-6" />
                    <span className="font-medium">Mensagem enviada com sucesso! Entraremos em contato em breve.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Form Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Name Field */}
                <motion.div
                  className="space-y-2"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <label htmlFor="name" className="flex items-center gap-2 text-gray-300 font-medium">
                    <User size={18} className="text-purple-400" />
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-gray-800/50 border ${
                      errors.name ? "border-red-500" : "border-gray-600"
                    } text-white placeholder-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300`}
                    placeholder="Seu nome completo"
                  />
                  <AnimatePresence>
                    {errors.name && (
                      <motion.div
                        className="flex items-center gap-2 text-red-400 text-sm"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        <AlertCircle size={16} />
                        {errors.name}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Email Field */}
                <motion.div
                  className="space-y-2"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <label htmlFor="email" className="flex items-center gap-2 text-gray-300 font-medium">
                    <Mail size={18} className="text-purple-400" />
                    E-mail
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-gray-800/50 border ${
                      errors.email ? "border-red-500" : "border-gray-600"
                    } text-white placeholder-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300`}
                    placeholder="seu@email.com"
                  />
                  <AnimatePresence>
                    {errors.email && (
                      <motion.div
                        className="flex items-center gap-2 text-red-400 text-sm"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        <AlertCircle size={16} />
                        {errors.email}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>

              {/* Phone Field */}
              <motion.div
                className="space-y-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <label htmlFor="phone" className="flex items-center gap-2 text-gray-300 font-medium">
                  <Phone size={18} className="text-purple-400" />
                  Telefone/WhatsApp
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl bg-gray-800/50 border ${
                    errors.phone ? "border-red-500" : "border-gray-600"
                  } text-white placeholder-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300`}
                  placeholder="(99) 99999-9999"
                />
                <AnimatePresence>
                  {errors.phone && (
                    <motion.div
                      className="flex items-center gap-2 text-red-400 text-sm"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <AlertCircle size={16} />
                      {errors.phone}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Message Field */}
              <motion.div
                className="space-y-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <label htmlFor="message" className="flex items-center gap-2 text-gray-300 font-medium">
                  <MessageSquare size={18} className="text-purple-400" />
                  Conte sobre seu projeto
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl bg-gray-800/50 border ${
                    errors.message ? "border-red-500" : "border-gray-600"
                  } text-white placeholder-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 resize-none`}
                  placeholder="Descreva sua marca, objetivo, público-alvo e o que você espera alcançar com nossa parceria..."
                />
                <AnimatePresence>
                  {errors.message && (
                    <motion.div
                      className="flex items-center gap-2 text-red-400 text-sm"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <AlertCircle size={16} />
                      {errors.message}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Submit Button - mantendo o original */}
              <motion.div
                className="text-center pt-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-12 py-4 text-lg rounded-full shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                >
                  <motion.span
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  >
                    {isSubmitting ? "Enviando..." : "Enviar Mensagem 🚀"}
                  </motion.span>
                </Button>
              </motion.div>

              {/* Privacy Notice */}
              <motion.p
                className="text-center text-sm text-gray-400 pt-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                viewport={{ once: true }}
              >
                🔒 Seus dados estão seguros conosco e nunca serão compartilhados com terceiros
              </motion.p>
            </form>
          </div>

          {/* Floating Contact Info */}
          <motion.div
            className="absolute -right-4 top-1/2 -translate-y-1/2 hidden lg:block"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="space-y-4">
              <motion.div
                className="p-4 rounded-2xl bg-gray-800/80 backdrop-blur-sm border border-gray-700/50"
                whileHover={{ scale: 1.05, x: -10 }}
              >
                <p className="text-sm text-gray-400">Resposta rápida</p>
                <p className="font-bold text-purple-400">Em até 2 horas</p>
              </motion.div>
              <motion.div
                className="p-4 rounded-2xl bg-gray-800/80 backdrop-blur-sm border border-gray-700/50"
                whileHover={{ scale: 1.05, x: -10 }}
              >
                <p className="text-sm text-gray-400">WhatsApp direto</p>
                <p className="font-bold text-green-400">(21) 95930-4891</p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  )
}

export default function PubliIALanding() {
  const [currentVideo, setCurrentVideo] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [typewriterText, setTypewriterText] = useState("")
  const [showScrollTop, setShowScrollTop] = useState(false)

  const { scrollYProgress } = useScroll()
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  const fullText = "Criamos conteúdo que viraliza e converte!"

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setTypewriterText(fullText.slice(0, i + 1))
        i++
      } else {
        clearInterval(timer)
      }
    }, 100)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const videos = [
    { id: 1, title: "Startup Digital", thumbnail: "/placeholder.svg?height=300&width=400" },
    { id: 2, title: "Pets Love", thumbnail: "/placeholder.svg?height=300&width=400" },
    { id: 3, title: "Revolução com IA", thumbnail: "/placeholder.svg?height=300&width=400" },
    { id: 4, title: "Apresentação", thumbnail: "/placeholder.svg?height=300&width=400" },
  ]

  useEffect(() => {
    if (isPlaying) {
      const timer = setInterval(() => {
        setCurrentVideo((prev) => (prev + 1) % videos.length)
      }, 4000)
      return () => clearInterval(timer)
    }
  }, [isPlaying, videos.length])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Animated Background */}
      <motion.div className="fixed inset-0 opacity-20" style={{ y: backgroundY }}>
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-900 to-orange-900" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),transparent_50%)]" />
      </motion.div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-orange-600/20 animate-pulse" />

        <motion.div
          className="text-center z-10 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            className="mb-8"
            animate={{
              scale: [1, 1.05, 1],
              rotate: [0, 1, -1, 0],
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            {/* Substituir Sparkles por logo */}
            <img
              src="/logo.png"
              alt="Logo Publi.IA"
              className="w-64 h-64 mx-auto mb-4"
              style={{ objectFit: 'contain' }}
            />
          </motion.div>

          <motion.h1
            className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          >
            {/* Remover texto Publi.IA, pois já está na logo */}
          </motion.h1>

          <motion.div
            className="text-2xl md:text-4xl mb-8 h-16 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <span className="text-white font-light">
              {typewriterText}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Number.POSITIVE_INFINITY }}
                className="text-pink-400"
              >
                |
              </motion.span>
            </span>
          </motion.div>

          <motion.p
            className="text-xl md:text-2xl mb-12 text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            Transformamos sua marca em fenômeno viral através de conteúdo audiovisual estratégico com influenciadores
            digitais
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              onClick={scrollToContact}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-12 py-6 text-xl rounded-full shadow-2xl hover:shadow-purple-500/25 transition-all duration-300"
            >
              <motion.span animate={{ x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}>
                Vamos Viralizar! 🚀
              </motion.span>
            </Button>
          </motion.div>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          className="absolute top-20 left-10 text-purple-400"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <BadgeDollarSignIcon className="w-8 h-8" />
        </motion.div>

        <motion.div
          className="absolute bottom-20 right-10 text-pink-400"
          animate={{
            y: [0, 20, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <DollarSignIcon className="w-10 h-10" />
        </motion.div>
      </section>

      {/* New AI Explanation Section */}
      <section className="py-20 px-4 relative bg-gradient-to-r from-pink-900/20 to-orange-900/20">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-5xl md:text-6xl font-black text-center mb-16 bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            A Revolução do Conteúdo com IA
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
            >
              <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800 hover:border-purple-500 transition-all duration-300 h-full">
                <CardContent className="p-8">
                  <div className="flex items-center justify-center mb-6">
                    <motion.div
                      className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center"
                      animate={{
                        rotate: [0, 360],
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }}
                    >
                      <Lightbulb className="w-8 h-8 text-white" />
                    </motion.div>
                  </div>
                  <h3 className="text-3xl font-bold mb-4 text-white text-center">
                    Vídeos Publicitários com IA
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-center">
                  Utilizamos inteligência artificial avançada para gerar e otimizar seu anúncio audiovisual.  Desde a criação de roteiros e vozes realistas até a geração de imagens, trilhas sonoras e influencers de IA.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
            >
              <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800 hover:border-pink-500 transition-all duration-300 h-full">
                <CardContent className="p-8">
                  <div className="flex items-center justify-center mb-6">
                    <motion.div
                      className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 flex items-center justify-center"
                      animate={{
                        rotate: [0, -360],
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }}
                    >
                      <Share2 className="w-8 h-8 text-white" />
                    </motion.div>
                  </div>
                  <h3 className="text-3xl font-bold mb-4 text-white text-center">Vinculados em Diversas Plataformas</h3>
                  <p className="text-gray-300 leading-relaxed text-center">
                    Vídeos podem ser veiculados em diversas plataformas, como televisão, redes sociais, sites e em
                    anúncios pagos no Facebook, Instagram, YouTube, etc.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
            >
              <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800 hover:border-orange-500 transition-all duration-300 h-full">
                <CardContent className="p-8">
                  <div className="flex items-center justify-center mb-6">
                    <motion.div
                      className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center"
                      animate={{
                        rotate: [0, 360],
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }}
                    >
                      <Film className="w-8 h-8 text-white" />
                    </motion.div>
                  </div>
                  <h3 className="text-3xl font-bold mb-4 text-white text-center">Formatos de Vídeo Variados</h3>
                  <p className="text-gray-300 leading-relaxed text-center">
                  Vídeos comerciais, vídeos institucionais, vídeos de apresentações e demonstrações de produtos ou serviços, vídeos para redes sociais, vídeos de vendas.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
            >
              <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800 hover:border-red-500 transition-all duration-300 h-full">
                <CardContent className="p-8">
                  <div className="flex items-center justify-center mb-6">
                    <motion.div
                      className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-red-500 to-purple-500 flex items-center justify-center"
                      animate={{
                        rotate: [0, -360],
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }}
                    >
                      <Play className="w-8 h-8 text-white" />
                    </motion.div>
                  </div>
                  <h3 className="text-3xl font-bold mb-4 text-white text-center">Impulsionando Negócios</h3>
                  <p className="text-gray-300 leading-relaxed text-center">
                  Videos impactantes com influencer IA, imagem e som para promover produtos, serviços e marcas, com o objetivo de atrair clientes e gerar negócios.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 relative">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-5xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Como Fazemos a Mágica
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Video,
                title: "Produção Audiovisual",
                description: "Criamos conteúdo áudio visual impactante que prende a atenção desde o primeiro segundo",
                color: "from-purple-500 to-purple-700",
              },
              {
                icon: Users,
                title: "Influencers Estratégicos",
                description: "Conectamos sua marca com influenciadores criados por IA alinhados ao seu público-alvo",
                color: "from-pink-500 to-pink-700",
              },
              {
                icon: TrendingUp,
                title: "Viralização Orgânica",
                description: "Estratégias comprovadas para fazer seu conteúdo explodir nas redes sociais",
                color: "from-orange-500 to-orange-700",
              },
              {
                icon: Target,
                title: "Resultados Reais",
                description: "Métricas que importam: mais cliques, views, engajamento e vendas para sua marca",
                color: "from-red-500 to-red-700",
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800 hover:border-purple-500 transition-all duration-300 h-full">
                  <CardContent className="p-8 text-center">
                    <motion.div
                      className={`w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r ${service.color} flex items-center justify-center`}
                      animate={{
                        rotate: [0, 360],
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }}
                    >
                      <service.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-4 text-white">{service.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Video Carousel */}
      <VideoCarousel />

      {/* Social Media */}
      <section className="py-20 px-4">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Conecte-se Conosco
          </motion.h2>

          <div className="flex justify-center space-x-8">
            {[
              { icon: Instagram, color: "from-purple-500 to-pink-500", href: "https://www.instagram.com/agenciapubli.ia/", label: "Instagram" },
              { icon: Facebook, color: "from-blue-500 to-blue-700", href: "https://www.facebook.com/people/Publi-IA/61578596793795/", label: "Facebook" },
              { icon: MessageCircle, color: "from-green-500 to-green-700", href: "https://wa.me/5521959304891?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os%20da%20Publi.IA", label: "WhatsApp" },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className={`w-16 h-16 rounded-full bg-gradient-to-r ${social.color} flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300`}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.2,
                  rotate: 360,
                }}
                whileTap={{ scale: 0.9 }}
              >
                <social.icon className="w-8 h-8 text-white" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Final CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-orange-600/20">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
          >
            Vamos Viralizar Sua Marca Juntos?
          </motion.h2>

          <motion.p
            className="text-2xl mb-12 text-gray-300"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Não perca mais tempo. Sua próxima campanha viral está a um clique de distância!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              onClick={scrollToContact}
              className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 hover:from-purple-700 hover:via-pink-700 hover:to-orange-700 text-white px-16 py-8 text-2xl rounded-full shadow-2xl hover:shadow-purple-500/25 transition-all duration-300"
            >
              <motion.span
                className="flex items-center gap-4"
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              >
                Começar Agora <ArrowRight className="w-8 h-8" />
              </motion.span>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Contact Form */}
      <ContactForm />

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-full shadow-lg hover:shadow-purple-500/25 transition-all duration-300 z-50"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronUp className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}

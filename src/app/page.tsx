'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  IconButton,
  TextField,
  Alert,
} from '@mui/material';
import { ArrowForward, ArrowBack, Send } from '@mui/icons-material';
import Layout from '../components/Layout/Layout';

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [catalogSlide, setCatalogSlide] = useState(0);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [showAlert, setShowAlert] = useState(false);
  
  const heroImages = [
    {
      url: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80',
      title: 'BLACKSTONE',
      subtitle: 'Vestí tu estilo, creá tu historia'
    },
    {
      url: 'https://images.unsplash.com/photo-1594723343633-e66a5b8967b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80',
      title: 'ELEGANCIA',
      subtitle: 'En cada detalle, en cada momento'
    },
    {
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80',
      title: 'ESTILO',
      subtitle: 'Define tu personalidad única'
    },
    {
      url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80',
      title: 'CALIDAD',
      subtitle: 'Prendas que trascienden el tiempo'
    }
  ];

  const catalogCategories = [
    {
      name: 'Elegancia Urbana',
      description: 'Piezas sofisticadas para el día a día',
      image: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      overlay: 'https://images.unsplash.com/photo-1566479179817-c7b3f6b6c234?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Streetwear Premium',
      description: 'Comodidad y estilo en cada prenda',
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      overlay: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Formal Executive',
      description: 'Perfección en cada detalle corporativo',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      overlay: 'https://images.unsplash.com/photo-1594723343633-e66a5b8967b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Casual Luxury',
      description: 'Relajado pero siempre con clase',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      overlay: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Night Collection',
      description: 'Para momentos especiales e inolvidables',
      image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      overlay: 'https://images.unsplash.com/photo-1506629905607-d81f3ee75a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ];

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  // Auto-advance catalog slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCatalogSlide((prev) => (prev + 1) % catalogCategories.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [catalogCategories.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextCatalogSlide = () => {
    setCatalogSlide((prev) => (prev + 1) % catalogCategories.length);
  };

  const prevCatalogSlide = () => {
    setCatalogSlide((prev) => (prev - 1 + catalogCategories.length) % catalogCategories.length);
  };

  const goToCatalogSlide = (index: number) => {
    setCatalogSlide(index);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, message } = contactForm;
    const subject = `Contacto desde BlackStone - ${name}`;
    const body = `Nombre: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMensaje:%0D%0A${message}`;
    const mailtoLink = `mailto:stonclothes@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    
    window.open(mailtoLink, '_blank');
    setShowAlert(true);
    setContactForm({ name: '', email: '', message: '' });
    
    setTimeout(() => setShowAlert(false), 5000);
  };

  const handleInputChange = (field: string, value: string) => {
    setContactForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Layout fullWidth>
      {/* Hero Carousel - Full Screen */}
      <Box
        id="hero"
        sx={{
          height: '100vh',
          width: '100vw',
          position: 'relative',
          overflow: 'hidden',
          margin: 0,
          padding: 0,
        }}
      >
        {/* Slides */}
        {heroImages.map((image, index) => (
          <Box
            key={index}
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundImage: `url(${image.url})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: index === currentSlide ? 1 : 0,
              transition: 'opacity 1s ease-in-out',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.4)',
              },
            }}
          />
        ))}

        {/* Content */}
        <Container
          maxWidth="lg"
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            color: 'white',
            zIndex: 2,
            width: '100%',
          }}
        >
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.5rem', md: '4rem', lg: '5rem' },
              fontWeight: 300,
              letterSpacing: '0.2em',
              mb: 2,
              textTransform: 'uppercase',
              opacity: 0,
              animation: 'fadeInUp 1s ease forwards',
              animationDelay: '0.5s',
            }}
          >
            {heroImages[currentSlide].title}
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '1.2rem', md: '1.8rem', lg: '2.2rem' },
              fontWeight: 400,
              mb: 6,
              maxWidth: '800px',
              mx: 'auto',
              lineHeight: 1.4,
              opacity: 0,
              animation: 'fadeInUp 1s ease forwards',
              animationDelay: '0.8s',
            }}
          >
            {heroImages[currentSlide].subtitle}
          </Typography>
          <Button
            variant="outlined"
            size="large"
            endIcon={<ArrowForward />}
            sx={{
              color: 'white',
              borderColor: 'white',
              px: 4,
              py: 1.5,
              fontSize: '1.1rem',
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              opacity: 0,
              animation: 'fadeInUp 1s ease forwards',
              animationDelay: '1.1s',
              '&:hover': {
                backgroundColor: 'white',
                color: 'black',
                borderColor: 'white',
              },
            }}
          >
            Explorar Colección
          </Button>
        </Container>

        {/* Navigation Arrows */}
        <IconButton
          onClick={prevSlide}
          sx={{
            position: 'absolute',
            left: { xs: 16, md: 32 },
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            color: 'white',
            backdropFilter: 'blur(10px)',
            zIndex: 10,
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
            },
            width: { xs: 48, md: 56 },
            height: { xs: 48, md: 56 },
          }}
        >
          <ArrowBack />
        </IconButton>

        <IconButton
          onClick={nextSlide}
          sx={{
            position: 'absolute',
            right: { xs: 16, md: 32 },
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            color: 'white',
            backdropFilter: 'blur(10px)',
            zIndex: 10,
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
            },
            width: { xs: 48, md: 56 },
            height: { xs: 48, md: 56 },
          }}
        >
                      <ArrowForward />
        </IconButton>

        {/* Slide Indicators */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 32,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: 2,
            zIndex: 10,
          }}
        >
          {heroImages.map((_, index) => (
            <Box
              key={index}
              onClick={() => goToSlide(index)}
              sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: index === currentSlide ? 'white' : 'rgba(255, 255, 255, 0.5)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: 'white',
                  transform: 'scale(1.2)',
                },
              }}
            />
          ))}
        </Box>

        {/* CSS Animations */}
        <style jsx>{`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </Box>

      {/* About Section */}
      <Box
        id="acerca"
        sx={{
          position: 'relative',
          minHeight: '100vh',
          width: '100vw',
          backgroundColor: 'black',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          margin: 0,
          padding: 0,
        }}
      >
        {/* Background Images with Parallax Effect */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '120%',
            backgroundImage: 'url(https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            opacity: 0.15,
            transform: 'scale(1.1)',
            transition: 'transform 0.5s ease',
            '&:hover': {
              transform: 'scale(1.05)',
            },
          }}
        />

        {/* Floating Elements */}
        <Box
          sx={{
            position: 'absolute',
            top: '15%',
            right: '8%',
            width: { xs: '200px', md: '300px' },
            height: { xs: '300px', md: '400px' },
            borderRadius: '30px',
            overflow: 'hidden',
            transform: 'rotate(-10deg)',
            boxShadow: '0 20px 60px rgba(255,255,255,0.1)',
            border: '2px solid rgba(255,255,255,0.1)',
            transition: 'all 0.6s ease',
            '&:hover': {
              transform: 'rotate(-5deg) scale(1.05)',
              boxShadow: '0 30px 80px rgba(255,255,255,0.15)',
            },
          }}
        >
          <Box
            sx={{
              width: '100%',
              height: '100%',
              backgroundImage: 'url(https://images.unsplash.com/photo-1594723343633-e66a5b8967b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              transition: 'transform 0.6s ease',
              '&:hover': {
                transform: 'scale(1.1)',
              },
            }}
          />
        </Box>

        <Box
          sx={{
            position: 'absolute',
            bottom: '20%',
            right: '15%',
            width: { xs: '150px', md: '200px' },
            height: { xs: '200px', md: '250px' },
            borderRadius: '20px',
            overflow: 'hidden',
            transform: 'rotate(15deg)',
            boxShadow: '0 15px 40px rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.08)',
            transition: 'all 0.6s ease',
            '&:hover': {
              transform: 'rotate(10deg) scale(1.05)',
            },
          }}
        >
          <Box
            sx={{
              width: '100%',
              height: '100%',
              backgroundImage: 'url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        </Box>

        {/* Geometric Decorations */}
        <Box
          sx={{
            position: 'absolute',
            top: '25%',
            left: '70%',
            width: '100px',
            height: '100px',
            border: '2px solid rgba(255,255,255,0.1)',
            borderRadius: '50%',
            animation: 'spin 20s linear infinite',
            '@keyframes spin': {
              '0%': { transform: 'rotate(0deg)' },
              '100%': { transform: 'rotate(360deg)' },
            },
            display: { xs: 'none', md: 'block' },
          }}
        />

        <Box
          sx={{
            position: 'absolute',
            top: '60%',
            left: '75%',
            width: '60px',
            height: '60px',
            backgroundColor: 'rgba(255,255,255,0.05)',
            transform: 'rotate(45deg)',
            animation: 'float 8s ease-in-out infinite',
            '@keyframes float': {
              '0%, 100%': { transform: 'rotate(45deg) translateY(0px)' },
              '50%': { transform: 'rotate(45deg) translateY(-20px)' },
            },
            display: { xs: 'none', md: 'block' },
          }}
        />

        {/* Content */}
        <Container
          maxWidth="lg"
          sx={{
            position: 'relative',
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            minHeight: '100vh',
            py: { xs: 8, md: 0 },
          }}
        >
          <Box
            sx={{
              maxWidth: { xs: '100%', md: '60%' },
              color: 'white',
            }}
          >
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2.5rem', md: '4rem' },
                fontWeight: 300,
                mb: 3,
                lineHeight: 1.1,
                position: 'relative',
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  bottom: '-20px',
                  left: 0,
                  width: '100px',
                  height: '2px',
                  backgroundColor: 'white',
                  opacity: 0.3,
                },
              }}
            >
              Conócenos
            </Typography>

            <Typography
              variant="h6"
              sx={{
                fontWeight: 300,
                mb: 4,
                fontSize: { xs: '1.1rem', md: '1.3rem' },
                opacity: 0.8,
                textTransform: 'uppercase',
                letterSpacing: '0.2em',
                color: 'rgba(255,255,255,0.7)',
              }}
            >
              Vestirse bien es para todos
            </Typography>

            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: '1.1rem', md: '1.2rem' },
                lineHeight: 1.8,
                mb: 6,
                opacity: 0.9,
                maxWidth: '500px',
              }}
            >
              Tu estilo importa, en BlackStone te ayudamos a encontrarlo. 
              Creemos que la moda es una forma de expresión personal, 
              donde cada prenda cuenta una historia única.
            </Typography>

            {/* Stats or Features */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
                gap: 4,
                mb: 6,
              }}
            >
              {[
                { number: '5+', label: 'Años de experiencia' },
                { number: '100%', label: 'Calidad premium' },
                { number: '∞', label: 'Estilo único' },
              ].map((stat, index) => (
                <Box
                  key={index}
                  sx={{
                    textAlign: { xs: 'center', sm: 'left' },
                    p: 3,
                    borderRadius: '15px',
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,0.08)',
                      transform: 'translateY(-5px)',
                    },
                  }}
                >
                  <Typography
                    variant="h3"
                    sx={{
                      fontSize: { xs: '2rem', md: '2.5rem' },
                      fontWeight: 300,
                      mb: 1,
                      color: 'white',
                    }}
                  >
                    {stat.number}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: '0.9rem',
                      opacity: 0.7,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}
                  >
                    {stat.label}
                  </Typography>
                </Box>
              ))}
            </Box>

          </Box>
        </Container>

        {/* Bottom Gradient */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: '200px',
            background: 'linear-gradient(transparent, rgba(0,0,0,0.3))',
            pointerEvents: 'none',
          }}
        />
      </Box>

      {/* Lookbook Section */}
      <Box
        id="catalogo"
        sx={{
          height: '100vh',
          width: '100vw',
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#f8f8f8',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: 0,
          padding: 0,
        }}
      >
        {/* Background Images - Layered Effect */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            display: 'flex',
          }}
        >
          {/* Main Image */}
          <Box
            sx={{
              flex: 1,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {catalogCategories.map((category, index) => (
              <Box
                key={index}
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  backgroundImage: `url(${category.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  opacity: index === catalogSlide ? 1 : 0,
                  transition: 'opacity 1.5s ease-in-out',
                  transform: index === catalogSlide ? 'scale(1)' : 'scale(1.1)',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(45deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.4) 100%)',
                  },
                }}
              />
            ))}
          </Box>

          {/* Overlay Image - Floating Book Effect */}
          <Box
            sx={{
              position: 'absolute',
              top: '10%',
              right: { xs: '5%', md: '8%' },
              width: { xs: '45%', md: '35%' },
              height: '80%',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 30px 60px rgba(0,0,0,0.3)',
              transform: 'rotate(5deg)',
              transition: 'all 1.5s ease-in-out',
              border: '8px solid white',
              '&:hover': {
                transform: 'rotate(0deg) scale(1.05)',
              },
            }}
          >
            {catalogCategories.map((category, index) => (
              <Box
                key={index}
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  backgroundImage: `url(${category.overlay})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  opacity: index === catalogSlide ? 1 : 0,
                  transition: 'opacity 1.5s ease-in-out',
                }}
              />
            ))}
          </Box>
        </Box>

        {/* Content Overlay */}
        <Container
          maxWidth="lg"
          sx={{
            position: 'relative',
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            height: '100%',
          }}
        >
          <Box
            sx={{
              maxWidth: { xs: '100%', md: '50%' },
              color: 'white',
              textAlign: { xs: 'center', md: 'left' },
              px: { xs: 4, md: 0 },
            }}
          >
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2.5rem', md: '4rem' },
                fontWeight: 300,
                mb: 3,
                lineHeight: 1.1,
                opacity: 0,
                animation: 'fadeInUp 1s ease forwards',
                animationDelay: '0.3s',
              }}
            >
              {catalogCategories[catalogSlide].name}
            </Typography>
            
            <Typography
              variant="h6"
              sx={{
                fontSize: { xs: '1.1rem', md: '1.3rem' },
                fontWeight: 300,
                mb: 6,
                                 maxWidth: '400px',
                 lineHeight: 1.6,
                 opacity: 0,
                animation: 'fadeInUp 1s ease forwards',
                animationDelay: '0.6s',
              }}
            >
              {catalogCategories[catalogSlide].description}
            </Typography>

            {/* Category Navigation */}
            <Box
              sx={{
                display: 'flex',
                gap: 2,
                mb: 4,
                flexWrap: 'wrap',
                justifyContent: { xs: 'center', md: 'flex-start' },
                opacity: 0,
                animation: 'fadeInUp 1s ease forwards',
                animationDelay: '0.9s',
              }}
            >
              {catalogCategories.map((_, index) => (
                <Box
                  key={index}
                  onClick={() => goToCatalogSlide(index)}
                  sx={{
                    width: { xs: '40px', md: '50px' },
                    height: '4px',
                    backgroundColor: index === catalogSlide ? 'white' : 'rgba(255,255,255,0.3)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    borderRadius: '2px',
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,0.7)',
                    },
                  }}
                />
              ))}
            </Box>
          </Box>
        </Container>

        {/* Navigation Arrows */}
        <IconButton
          onClick={prevCatalogSlide}
          sx={{
            position: 'absolute',
            left: { xs: 16, md: 32 },
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            color: 'white',
            backdropFilter: 'blur(10px)',
            zIndex: 20,
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
            },
            width: { xs: 48, md: 56 },
            height: { xs: 48, md: 56 },
          }}
        >
          <ArrowBack />
        </IconButton>

        <IconButton
          onClick={nextCatalogSlide}
          sx={{
            position: 'absolute',
            right: { xs: 16, md: 32 },
            top: '50%',
            transform: 'translateY(-50%)',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            color: 'white',
            backdropFilter: 'blur(10px)',
            zIndex: 20,
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
            },
            width: { xs: 48, md: 56 },
            height: { xs: 48, md: 56 },
          }}
        >
          <ArrowForward />
        </IconButton>

        {/* Category Labels */}
        <Box
          sx={{
            position: 'absolute',
            bottom: { xs: 20, md: 40 },
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: 3,
            zIndex: 15,
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          {catalogCategories.map((category, index) => (
            <Box
              key={index}
              onClick={() => goToCatalogSlide(index)}
              sx={{
                px: 3,
                py: 1,
                borderRadius: '20px',
                backgroundColor: index === catalogSlide 
                  ? 'rgba(255,255,255,0.9)' 
                  : 'rgba(255,255,255,0.1)',
                color: index === catalogSlide ? 'black' : 'white',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)',
                fontSize: '0.8rem',
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                '&:hover': {
                  backgroundColor: index === catalogSlide 
                    ? 'rgba(255,255,255,0.95)' 
                    : 'rgba(255,255,255,0.2)',
                },
              }}
            >
              {category.name.split(' ')[0]}
            </Box>
          ))}
        </Box>
      </Box>

      {/* BlackClub Section */}
      <Box
        id="blackclub"
        sx={{
          minHeight: '100vh',
          width: '100vw',
          background: 'linear-gradient(135deg, #1a1a1a 0%, #000000 50%, #2d2d2d 100%)',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          margin: 0,
          padding: 0,
        }}
      >
        {/* Animated Background Elements */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: 0.1,
            backgroundImage: 'url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transform: 'scale(1.1)',
            animation: 'slowZoom 20s ease-in-out infinite alternate',
            '@keyframes slowZoom': {
              '0%': { transform: 'scale(1.1)' },
              '100%': { transform: 'scale(1.2)' },
            },
          }}
        />

        {/* Floating Cards */}
        <Box
          sx={{
            position: 'absolute',
            top: '15%',
            right: '10%',
            width: { xs: '200px', md: '280px' },
            height: { xs: '300px', md: '380px' },
            background: 'linear-gradient(145deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
            borderRadius: '25px',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            p: 4,
            transform: 'rotate(10deg)',
            transition: 'all 0.8s ease',
            animation: 'cardFloat 6s ease-in-out infinite',
            '@keyframes cardFloat': {
              '0%, 100%': { transform: 'rotate(10deg) translateY(0px)' },
              '50%': { transform: 'rotate(10deg) translateY(-20px)' },
            },
            '&:hover': {
              transform: 'rotate(5deg) scale(1.05)',
              background: 'linear-gradient(145deg, rgba(255,255,255,0.15), rgba(255,255,255,0.08))',
            },
          }}
        >
          <Box
            sx={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.1))',
              border: '2px solid rgba(255,255,255,0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 3,
              animation: 'pulse 2s ease-in-out infinite',
              '@keyframes pulse': {
                '0%, 100%': { transform: 'scale(1)' },
                '50%': { transform: 'scale(1.1)' },
              },
            }}
          >
            <Box
              sx={{
                width: '30px',
                height: '30px',
                background: 'linear-gradient(45deg, #C0C0C0, #E8E8E8)',
                clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
                animation: 'rotate 8s linear infinite',
                '@keyframes rotate': {
                  '0%': { transform: 'rotate(0deg)' },
                  '100%': { transform: 'rotate(360deg)' },
                },
              }}
            />
          </Box>
          <Typography
            variant="h6"
            sx={{
              color: 'white',
              textAlign: 'center',
              fontWeight: 500,
              mb: 2,
              fontSize: { xs: '1rem', md: '1.2rem' },
            }}
          >
            MIEMBRO VIP
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: 'rgba(255,255,255,0.7)',
              textAlign: 'center',
              fontSize: '0.9rem',
            }}
          >
            Acceso exclusivo a nuevas colecciones
          </Typography>
        </Box>

        <Box
          sx={{
            position: 'absolute',
            bottom: '20%',
            right: '5%',
            width: { xs: '180px', md: '250px' },
            height: { xs: '220px', md: '300px' },
            background: 'linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))',
            borderRadius: '20px',
            backdropFilter: 'blur(15px)',
            border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            p: 3,
            transform: 'rotate(-8deg)',
            animation: 'cardFloat2 8s ease-in-out infinite',
            '@keyframes cardFloat2': {
              '0%, 100%': { transform: 'rotate(-8deg) translateY(0px)' },
              '50%': { transform: 'rotate(-8deg) translateY(-15px)' },
            },
            '&:hover': {
              transform: 'rotate(-3deg) scale(1.05)',
            },
          }}
        >
          <Box
            sx={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.15), rgba(255,255,255,0.08))',
              border: '1px solid rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 2,
            }}
          >
            <Box
              sx={{
                width: '24px',
                height: '24px',
                background: 'linear-gradient(45deg, #E8E8E8, #C0C0C0)',
                borderRadius: '50%',
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '8px',
                  height: '8px',
                  background: 'white',
                  borderRadius: '50%',
                },
              }}
            />
          </Box>
          <Typography
            variant="h6"
            sx={{
              color: 'white',
              textAlign: 'center',
              fontWeight: 500,
              mb: 1,
              fontSize: { xs: '0.9rem', md: '1rem' },
            }}
          >
            DESCUENTOS ESPECIALES
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: 'rgba(255,255,255,0.7)',
              textAlign: 'center',
              fontSize: '0.8rem',
            }}
          >
            Hasta 30% OFF
          </Typography>
        </Box>

        {/* Geometric Animations */}
        <Box
          sx={{
            position: 'absolute',
            top: '30%',
            left: '5%',
            width: '120px',
            height: '120px',
            border: '2px solid rgba(255,255,255,0.1)',
            borderRadius: '50%',
            animation: 'rotate 15s linear infinite',
            '@keyframes rotate': {
              '0%': { transform: 'rotate(0deg)' },
              '100%': { transform: 'rotate(360deg)' },
            },
            display: { xs: 'none', md: 'block' },
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '60px',
              height: '60px',
              background: 'linear-gradient(45deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
              borderRadius: '50%',
            }}
          />
        </Box>

        {/* Main Content */}
        <Container
          maxWidth="lg"
          sx={{
            position: 'relative',
            zIndex: 10,
            py: { xs: 8, md: 0 },
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: 'center',
              minHeight: '100vh',
              gap: { xs: 6, md: 8 },
            }}
          >
            {/* Left Content */}
            <Box
              sx={{
                flex: 1,
                color: 'white',
                textAlign: { xs: 'center', md: 'left' },
                maxWidth: { xs: '100%', md: '50%' },
              }}
            >
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: '2.5rem', md: '4.5rem' },
                  fontWeight: 200,
                  mb: 3,
                  lineHeight: 1.1,
                  background: 'linear-gradient(135deg, #FFD700, #FFA500, #FF6B6B)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                  animation: 'shimmer 3s ease-in-out infinite',
                  '@keyframes shimmer': {
                    '0%, 100%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                  },
                  backgroundSize: '200% 200%',
                }}
              >
                BLACK
                <Box component="span" sx={{ display: 'block', color: 'white', fontWeight: 300 }}>
                  CLUB
                </Box>
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  fontWeight: 300,
                  mb: 4,
                  fontSize: { xs: '1.1rem', md: '1.3rem' },
                  color: 'rgba(255,255,255,0.8)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.3em',
                }}
              >
                Encontrá tu propio estilo
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  lineHeight: 1.8,
                  mb: 6,
                  color: 'rgba(255,255,255,0.7)',
                  maxWidth: '500px',
                  mx: { xs: 'auto', md: 0 },
                }}
              >
                Únete a una comunidad exclusiva de amantes de la moda. 
                Obtén acceso anticipado a nuestras colecciones, descuentos 
                especiales y eventos privados.
              </Typography>

                             {/* Membership Benefits */}
               <Box
                 sx={{
                   display: 'grid',
                   gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                   gap: 3,
                   mb: 6,
                 }}
               >
                 {[
                   { 
                     icon: (
                       <Box
                         sx={{
                           width: '40px',
                           height: '40px',
                           background: 'linear-gradient(45deg, rgba(255,255,255,0.2), rgba(255,255,255,0.1))',
                           borderRadius: '8px',
                           display: 'flex',
                           alignItems: 'center',
                           justifyContent: 'center',
                           position: 'relative',
                           '&::before': {
                             content: '""',
                             position: 'absolute',
                             width: '20px',
                             height: '16px',
                             background: 'linear-gradient(45deg, #E8E8E8, #C0C0C0)',
                             clipPath: 'polygon(0 0, 100% 0, 85% 100%, 15% 100%)',
                           },
                           '&::after': {
                             content: '""',
                             position: 'absolute',
                             bottom: '8px',
                             width: '12px',
                             height: '8px',
                             background: 'linear-gradient(45deg, #C0C0C0, #A0A0A0)',
                             borderRadius: '2px',
                           },
                         }}
                       />
                     ),
                     title: 'Acceso Anticipado', 
                     desc: 'Nuevas colecciones primero' 
                   },
                   { 
                     icon: (
                       <Box
                         sx={{
                           width: '40px',
                           height: '40px',
                           background: 'linear-gradient(45deg, rgba(255,255,255,0.2), rgba(255,255,255,0.1))',
                           borderRadius: '8px',
                           display: 'flex',
                           alignItems: 'center',
                           justifyContent: 'center',
                           position: 'relative',
                         }}
                       >
                         <Box
                           sx={{
                             width: '20px',
                             height: '20px',
                             background: 'linear-gradient(45deg, #E8E8E8, #C0C0C0)',
                             clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                             transform: 'rotate(180deg)',
                           }}
                         />
                       </Box>
                     ),
                     title: 'Descuentos VIP', 
                     desc: 'Hasta 30% de descuento' 
                   },
                   { 
                     icon: (
                       <Box
                         sx={{
                           width: '40px',
                           height: '40px',
                           background: 'linear-gradient(45deg, rgba(255,255,255,0.2), rgba(255,255,255,0.1))',
                           borderRadius: '8px',
                           display: 'flex',
                           alignItems: 'center',
                           justifyContent: 'center',
                           position: 'relative',
                         }}
                       >
                         <Box
                           sx={{
                             width: '24px',
                             height: '24px',
                             border: '2px solid #E8E8E8',
                             borderRadius: '50%',
                             position: 'relative',
                             '&::before': {
                               content: '""',
                               position: 'absolute',
                               top: '50%',
                               left: '50%',
                               transform: 'translate(-50%, -50%)',
                               width: '8px',
                               height: '8px',
                               background: '#C0C0C0',
                               borderRadius: '50%',
                             },
                           }}
                         />
                       </Box>
                     ),
                     title: 'Eventos Exclusivos', 
                     desc: 'Fashion shows privados' 
                   },
                   { 
                     icon: (
                       <Box
                         sx={{
                           width: '40px',
                           height: '40px',
                           background: 'linear-gradient(45deg, rgba(255,255,255,0.2), rgba(255,255,255,0.1))',
                           borderRadius: '8px',
                           display: 'flex',
                           alignItems: 'center',
                           justifyContent: 'center',
                           position: 'relative',
                         }}
                       >
                         <Box
                           sx={{
                             width: '20px',
                             height: '16px',
                             background: 'linear-gradient(45deg, #E8E8E8, #C0C0C0)',
                             borderRadius: '2px',
                             position: 'relative',
                             '&::before': {
                               content: '""',
                               position: 'absolute',
                               top: '-4px',
                               left: '50%',
                               transform: 'translateX(-50%)',
                               width: '12px',
                               height: '4px',
                               background: '#C0C0C0',
                               borderRadius: '2px 2px 0 0',
                             },
                           }}
                         />
                       </Box>
                     ),
                     title: 'Envío Gratis', 
                     desc: 'En todas tus compras' 
                   },
                 ].map((benefit, index) => (
                   <Box
                     key={index}
                     sx={{
                       p: 3,
                       borderRadius: '15px',
                       background: 'linear-gradient(145deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))',
                       backdropFilter: 'blur(10px)',
                       border: '1px solid rgba(255,255,255,0.08)',
                       transition: 'all 0.3s ease',
                       '&:hover': {
                         transform: 'translateY(-5px)',
                         background: 'linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.04))',
                       },
                     }}
                   >
                     <Box sx={{ mb: 2 }}>
                       {benefit.icon}
                     </Box>
                     <Typography
                       variant="subtitle1"
                       sx={{
                         fontWeight: 500,
                         mb: 1,
                         color: 'white',
                         fontSize: '0.9rem',
                       }}
                     >
                       {benefit.title}
                     </Typography>
                     <Typography
                       variant="body2"
                       sx={{
                         color: 'rgba(255,255,255,0.6)',
                         fontSize: '0.8rem',
                       }}
                     >
                       {benefit.desc}
                     </Typography>
                   </Box>
                 ))}
               </Box>
            </Box>

            {/* Right Visual */}
            <Box
              sx={{
                flex: 1,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
              }}
            >
              <Box
                sx={{
                  width: { xs: '300px', md: '400px' },
                  height: { xs: '300px', md: '400px' },
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, rgba(255,215,0,0.3), rgba(255,165,0,0.2), rgba(255,107,107,0.1))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  animation: 'breathe 4s ease-in-out infinite',
                  '@keyframes breathe': {
                    '0%, 100%': { transform: 'scale(1)' },
                    '50%': { transform: 'scale(1.05)' },
                  },
                }}
              >
                                 <Box
                   sx={{
                     width: '70%',
                     height: '70%',
                     borderRadius: '50%',
                     background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
                     backdropFilter: 'blur(20px)',
                     border: '2px solid rgba(255,255,255,0.2)',
                     display: 'flex',
                     alignItems: 'center',
                     justifyContent: 'center',
                     animation: 'float 6s ease-in-out infinite',
                     '@keyframes float': {
                       '0%, 100%': { transform: 'translateY(0px)' },
                       '50%': { transform: 'translateY(-20px)' },
                     },
                     position: 'relative',
                   }}
                 >
                   <Box
                     sx={{
                       width: { xs: '60px', md: '80px' },
                       height: { xs: '60px', md: '80px' },
                       background: 'linear-gradient(45deg, rgba(255,255,255,0.3), rgba(255,255,255,0.1))',
                       borderRadius: '50%',
                       position: 'relative',
                       animation: 'innerRotate 12s linear infinite',
                       '@keyframes innerRotate': {
                         '0%': { transform: 'rotate(0deg)' },
                         '100%': { transform: 'rotate(360deg)' },
                       },
                       '&::before': {
                         content: '""',
                         position: 'absolute',
                         top: '50%',
                         left: '50%',
                         transform: 'translate(-50%, -50%)',
                         width: '30px',
                         height: '30px',
                         background: 'linear-gradient(45deg, #E8E8E8, #C0C0C0)',
                         clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
                       },
                       '&::after': {
                         content: '""',
                         position: 'absolute',
                         top: '15%',
                         right: '15%',
                         width: '8px',
                         height: '8px',
                         background: 'rgba(255,255,255,0.8)',
                         borderRadius: '50%',
                       },
                     }}
                   />
                 </Box>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Contact Section */}
      <Box
        id="contacto"
        sx={{
          minHeight: '100vh',
          width: '100vw',
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #000000 100%)',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          margin: 0,
          padding: 0,
        }}
      >
        {/* Animated Background */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: 0.08,
            backgroundImage: 'url(https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
          }}
        />

        {/* Floating Geometric Elements */}
        <Box
          sx={{
            position: 'absolute',
            top: '20%',
            left: '10%',
            width: '150px',
            height: '150px',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '50%',
            animation: 'floatSlow 8s ease-in-out infinite',
            '@keyframes floatSlow': {
              '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
              '50%': { transform: 'translateY(-30px) rotate(180deg)' },
            },
            display: { xs: 'none', md: 'block' },
          }}
        />

        <Box
          sx={{
            position: 'absolute',
            bottom: '15%',
            right: '8%',
            width: '100px',
            height: '100px',
            background: 'linear-gradient(45deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))',
            transform: 'rotate(45deg)',
            animation: 'floatReverse 10s ease-in-out infinite',
            '@keyframes floatReverse': {
              '0%, 100%': { transform: 'rotate(45deg) translateY(0px)' },
              '50%': { transform: 'rotate(45deg) translateY(-20px)' },
            },
            display: { xs: 'none', lg: 'block' },
          }}
        />

        {/* Main Content */}
        <Container
          maxWidth="lg"
          sx={{
            position: 'relative',
            zIndex: 10,
            py: { xs: 8, md: 0 },
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', lg: 'row' },
              alignItems: 'center',
              minHeight: '100vh',
              gap: { xs: 8, lg: 12 },
            }}
          >
            {/* Left Side - Contact Info */}
            <Box
              sx={{
                flex: 1,
                color: 'white',
                textAlign: { xs: 'center', lg: 'left' },
                maxWidth: { xs: '100%', lg: '45%' },
              }}
            >
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: '2.5rem', md: '4rem' },
                  fontWeight: 200,
                  mb: 3,
                  lineHeight: 1.1,
                  background: 'linear-gradient(135deg, #ffffff, #e0e0e0, #c0c0c0)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                  animation: 'textShimmer 4s ease-in-out infinite',
                  '@keyframes textShimmer': {
                    '0%, 100%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                  },
                  backgroundSize: '200% 200%',
                }}
              >
                Conectemos
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  fontWeight: 300,
                  mb: 6,
                  fontSize: { xs: '1.1rem', md: '1.3rem' },
                  color: 'rgba(255,255,255,0.8)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.3em',
                }}
              >
                Hablemos de moda
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  lineHeight: 1.8,
                  mb: 8,
                  color: 'rgba(255,255,255,0.7)',
                  maxWidth: '500px',
                  mx: { xs: 'auto', lg: 0 },
                }}
              >
                ¿Tienes una pregunta sobre nuestras colecciones? ¿Quieres ser parte 
                de BlackClub? Estamos aquí para ayudarte a encontrar tu estilo perfecto.
              </Typography>

              {/* Contact Methods */}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                  mb: 6,
                }}
              >
                {[
                  {
                    icon: (
                      <Box
                        sx={{
                          width: '50px',
                          height: '50px',
                          background: 'linear-gradient(45deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
                          borderRadius: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          position: 'relative',
                          '&::before': {
                            content: '""',
                            position: 'absolute',
                            width: '20px',
                            height: '16px',
                            background: 'linear-gradient(45deg, #E8E8E8, #C0C0C0)',
                            borderRadius: '3px',
                          },
                          '&::after': {
                            content: '""',
                            position: 'absolute',
                            width: '16px',
                            height: '1px',
                            background: '#C0C0C0',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                          },
                        }}
                      />
                    ),
                    title: 'Email',
                    value: 'stonclothes@gmail.com',
                    desc: 'Respuesta en 24 horas'
                  },
                  {
                    icon: (
                      <Box
                        sx={{
                          width: '50px',
                          height: '50px',
                          background: 'linear-gradient(45deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
                          borderRadius: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          position: 'relative',
                        }}
                      >
                        <Box
                          sx={{
                            width: '20px',
                            height: '20px',
                            border: '2px solid #E8E8E8',
                            borderRadius: '50%',
                            position: 'relative',
                            '&::before': {
                              content: '""',
                              position: 'absolute',
                              top: '6px',
                              left: '6px',
                              width: '6px',
                              height: '6px',
                              background: '#C0C0C0',
                              borderRadius: '50%',
                            },
                          }}
                        />
                      </Box>
                    ),
                    title: 'Teléfono',
                    value: '0986-379731',
                    desc: 'Lun - Vie, 9AM - 6PM'
                  },
                  {
                    icon: (
                      <Box
                        sx={{
                          width: '50px',
                          height: '50px',
                          background: 'linear-gradient(45deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
                          borderRadius: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          position: 'relative',
                        }}
                      >
                        <Box
                          sx={{
                            width: '18px',
                            height: '22px',
                            background: 'linear-gradient(45deg, #E8E8E8, #C0C0C0)',
                            borderRadius: '9px 9px 0 9px',
                            position: 'relative',
                            '&::before': {
                              content: '""',
                              position: 'absolute',
                              bottom: '-4px',
                              left: '50%',
                              transform: 'translateX(-50%)',
                              width: '4px',
                              height: '4px',
                              background: '#C0C0C0',
                              borderRadius: '50%',
                            },
                          }}
                        />
                      </Box>
                    ),
                    title: 'Ubicación',
                    value: 'Calle 123, Colonia',
                    desc: 'Ciudad, País'
                  },
                ].map((contact, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 3,
                      p: 3,
                      borderRadius: '15px',
                      background: 'linear-gradient(145deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255,255,255,0.05)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateX(10px)',
                        background: 'linear-gradient(145deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))',
                      },
                    }}
                  >
                    {contact.icon}
                    <Box>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontWeight: 500,
                          color: 'white',
                          fontSize: '1rem',
                          mb: 0.5,
                        }}
                      >
                        {contact.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'rgba(255,255,255,0.9)',
                          fontSize: '0.9rem',
                          mb: 0.5,
                        }}
                      >
                        {contact.value}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'rgba(255,255,255,0.5)',
                          fontSize: '0.8rem',
                        }}
                      >
                        {contact.desc}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Right Side - Contact Form */}
            <Box
              sx={{
                flex: 1,
                maxWidth: { xs: '100%', lg: '55%' },
                width: '100%',
              }}
            >
              <Box
                sx={{
                  p: { xs: 4, md: 6 },
                  borderRadius: '25px',
                  background: 'linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  position: 'relative',
                  overflow: 'hidden',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '1px',
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                  },
                }}
              >
                <Typography
                  variant="h4"
                  sx={{
                    fontSize: { xs: '1.5rem', md: '2rem' },
                    fontWeight: 300,
                    mb: 4,
                    color: 'white',
                    textAlign: 'center',
                  }}
                >
                  Envíanos un mensaje
                </Typography>

                {showAlert && (
                  <Alert 
                    severity="success" 
                    sx={{ 
                      mb: 4,
                      backgroundColor: 'rgba(46, 125, 50, 0.1)',
                      color: 'white',
                      border: '1px solid rgba(76, 175, 80, 0.3)',
                      borderRadius: '12px',
                      '& .MuiAlert-icon': { color: '#4caf50' }
                    }}
                  >
                    ¡Mensaje enviado! Se abrirá tu cliente de email.
                  </Alert>
                )}

                <Box component="form" onSubmit={handleContactSubmit} sx={{ width: '100%' }}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <TextField
                      fullWidth
                      label="Nombre completo"
                      value={contactForm.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      required
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '12px',
                          background: 'rgba(255,255,255,0.05)',
                          '& fieldset': { 
                            borderColor: 'rgba(255, 255, 255, 0.2)',
                            borderWidth: '1px',
                          },
                          '&:hover fieldset': { 
                            borderColor: 'rgba(255, 255, 255, 0.4)',
                          },
                          '&.Mui-focused fieldset': { 
                            borderColor: 'rgba(255, 255, 255, 0.8)',
                            borderWidth: '2px',
                          },
                        },
                        '& .MuiInputLabel-root': { 
                          color: 'rgba(255, 255, 255, 0.7)',
                          fontSize: '0.9rem',
                        },
                        '& .MuiInputLabel-root.Mui-focused': { 
                          color: 'rgba(255, 255, 255, 0.9)',
                        },
                        '& .MuiOutlinedInput-input': { 
                          color: 'white',
                          fontSize: '1rem',
                          py: 2,
                        },
                      }}
                    />
                    
                    <TextField
                      fullWidth
                      label="Correo electrónico"
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '12px',
                          background: 'rgba(255,255,255,0.05)',
                          '& fieldset': { 
                            borderColor: 'rgba(255, 255, 255, 0.2)',
                            borderWidth: '1px',
                          },
                          '&:hover fieldset': { 
                            borderColor: 'rgba(255, 255, 255, 0.4)',
                          },
                          '&.Mui-focused fieldset': { 
                            borderColor: 'rgba(255, 255, 255, 0.8)',
                            borderWidth: '2px',
                          },
                        },
                        '& .MuiInputLabel-root': { 
                          color: 'rgba(255, 255, 255, 0.7)',
                          fontSize: '0.9rem',
                        },
                        '& .MuiInputLabel-root.Mui-focused': { 
                          color: 'rgba(255, 255, 255, 0.9)',
                        },
                        '& .MuiOutlinedInput-input': { 
                          color: 'white',
                          fontSize: '1rem',
                          py: 2,
                        },
                      }}
                    />
                    
                    <TextField
                      fullWidth
                      label="Tu mensaje"
                      multiline
                      rows={5}
                      value={contactForm.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      required
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '12px',
                          background: 'rgba(255,255,255,0.05)',
                          '& fieldset': { 
                            borderColor: 'rgba(255, 255, 255, 0.2)',
                            borderWidth: '1px',
                          },
                          '&:hover fieldset': { 
                            borderColor: 'rgba(255, 255, 255, 0.4)',
                          },
                          '&.Mui-focused fieldset': { 
                            borderColor: 'rgba(255, 255, 255, 0.8)',
                            borderWidth: '2px',
                          },
                        },
                        '& .MuiInputLabel-root': { 
                          color: 'rgba(255, 255, 255, 0.7)',
                          fontSize: '0.9rem',
                        },
                        '& .MuiInputLabel-root.Mui-focused': { 
                          color: 'rgba(255, 255, 255, 0.9)',
                        },
                        '& .MuiOutlinedInput-input': { 
                          color: 'white',
                          fontSize: '1rem',
                        },
                      }}
                    />
                    
                    <Button
                      type="submit"
                      variant="outlined"
                      size="large"
                      endIcon={<Send />}
                      sx={{
                        color: 'white',
                        borderColor: 'rgba(255,255,255,0.3)',
                        background: 'linear-gradient(45deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
                        backdropFilter: 'blur(10px)',
                        px: 6,
                        py: 2,
                        fontSize: '1rem',
                        fontWeight: 500,
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        borderRadius: '25px',
                        alignSelf: 'center',
                        minWidth: '200px',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          background: 'linear-gradient(45deg, rgba(255,255,255,0.2), rgba(255,255,255,0.1))',
                          borderColor: 'rgba(255,255,255,0.6)',
                          transform: 'translateY(-2px)',
                          boxShadow: '0 10px 30px rgba(255,255,255,0.1)',
                        },
                      }}
                    >
                      Enviar Mensaje
                    </Button>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>
    </Layout>
  );
} 
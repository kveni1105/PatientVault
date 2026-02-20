import { Link } from 'react-router-dom'

import { IoHeartOutline } from 'react-icons/io5'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Grid from '@mui/material/Grid'
import { useState, useEffect } from 'react'
import { FaHeart } from 'react-icons/fa'
import Slide from '@mui/material/Slide'
import {
  FaHome,
  FaInfoCircle,
  FaStethoscope,
  FaHeartbeat,
  FaUserMd,
  FaCommentDots,
  FaCheckCircle,
  FaPhone
} from 'react-icons/fa'




const PLAYFAIR = '"Playfair Display", serif'
const INTER = '"Inter", sans-serif'
const doctors = [
  {
    id: 'arjun-kumar',
    name: 'Dr. Arjun Kumar',
    specialty: 'Cardiologist',
    experience: '12+ Years Experience',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d',
  },
  {
    id: 'priya-sharma',
    name: 'Dr. Priya Sharma',
    specialty: 'Neurologist',
    experience: '10+ Years Experience',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2',
  },
  {
    id: 'rohan-mehta',
    name: 'Dr. Rohan Mehta',
    specialty: 'Orthopedic Surgeon',
    experience: '15+ Years Experience',
    image: 'https://images.pexels.com/photos/6129049/pexels-photo-6129049.jpeg',
  },
  {
    id: 'ananya-iyer',
    name: 'Dr. Ananya Iyer',
    specialty: 'Pediatrician',
    experience: '9+ Years Experience',
    image: 'https://images.pexels.com/photos/32115911/pexels-photo-32115911.jpeg',
  },
  {
    id: 'vikram-rao',
    name: 'Dr. Vikram Rao',
    specialty: 'General Physician',
    experience: '14+ Years Experience',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7',
  },
  {
    id: 'dharathi-kumar',
    name: 'Dr. Dharathi Kumar',
    specialty: 'Gynecologist',
    experience: '11+ Years Experience',
    image: 'https://images.pexels.com/photos/32115901/pexels-photo-32115901.jpeg',
  },
  {
    id: 'karthik-subramanian',
    name: 'Dr. Karthik Subramanian',
    specialty: 'Nephrologist',
    experience: '13+ Years Experience',
    image: 'https://images.pexels.com/photos/7966285/pexels-photo-7966285.jpeg',
  },
  {
    id: 'meera-nair',
    name: 'Dr. Meera Nair',
    specialty: 'Dermatologist',
    experience: '8+ Years Experience',
    image: 'https://images.pexels.com/photos/7653130/pexels-photo-7653130.jpeg',
  },
]

const testimonials = [
  {
    name: 'Netravati Hajare',
    message:
      'HeartVault made it extremely easy to understand my health condition. The reports and insights helped me take timely action with confidence.',
  },
  {
    name: 'Suresh Kumar',
    message:
      'I was able to track my medical history and share it instantly with my doctor. This platform truly simplifies healthcare.',
  },
  {
    name: 'Anitha Ramesh',
    message:
      'The health calculations and digital records helped my family manage long-term treatment smoothly and safely.',
  },
]

const specialities = [
  {
    title: 'Cardiology',
    description: 'Advanced heart care with modern diagnostic and treatment facilities.',
    image: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd',
  },
  {
    title: 'Neurology',
    description: 'Comprehensive care for brain and nervous system disorders.',
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc',
  },
  {
    title: 'Orthopedics',
    description: 'Expert treatment for bones, joints, and musculoskeletal conditions.',
    image: 'https://images.pexels.com/photos/12149118/pexels-photo-12149118.jpeg',
  },
  {
    title: 'Pediatrics',
    description: 'Compassionate healthcare for infants, children, and adolescents.',
    image: 'https://images.pexels.com/photos/33919292/pexels-photo-33919292.jpeg',
  },
];



const services = [
  {
    title: 'Medical Records',
    description: 'Access your complete health history',
    image:
      'https://i.pinimg.com/736x/2c/76/f1/2c76f1c5b08df31d0561c591e7356367.jpg',
  },
  {
    title: 'Laboratory Services',
    description: 'Advanced diagnostic testing',
    image:
      'https://i.pinimg.com/736x/b2/31/37/b23137028a5a312b05ba218541d06b98.jpg',
  },
  {
    title: 'Patient Care',
    description: 'Personalized treatment plans',
    image:
      'https://i.pinimg.com/1200x/37/63/13/376313d0f4411dca78f84fcb1edba327.jpg',
  },
  {
    title: 'Consultations',
    description: 'Expert medical guidance',
    image:
      'https://i.pinimg.com/736x/39/e8/a4/39e8a463bbae2ce3a5a2daeda368b3a9.jpg',
  },
]
const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3',
    sideImage: 'https://images.unsplash.com/photo-1606206886378-f8b8d52cda78',
    badge: 'Trusted Healthcare Partner Since 1985',
    title1: 'Your Health,',
    title2: 'Our Priority',
    description:
      'Experience comprehensive medical care with our secure digital healthcare platform.',
    stats: [
      { number: 'Ranked No.1', label: 'Among Hospitals in India' },
      { number: '98%', label: 'Patient Satisfaction' },
    ],
    quote:
      'Recognized for Excellence in Orthopedics for 8 Consecutive Years',
  },

  {
    image:
      'https://i.pinimg.com/1200x/df/60/c5/df60c5f578b520558acbe434154514ae.jpg',
    sideImage: 'https://i.pinimg.com/1200x/7a/88/56/7a885696bd5862b1c3dbcdcb8ddf43d8.jpg',
    badge: 'Advanced Multispeciality Care',
    title1: 'Excellence in',
    title2: 'Modern Medicine',
    description:
      'Delivering patient-focused treatment using advanced technology and expert specialists.',
    stats: [
      { number: '150+', label: 'Expert Doctors' },
      { number: '50K+', label: 'Happy Patients' },
    ],
    quote:
      'Compassionate care powered by innovation and experience',
  },

  {
    image: 'https://i.pinimg.com/1200x/1e/f7/6a/1ef76af3851091f0546d33e7002abeeb.jpg',
    sideImage: 'https://i.pinimg.com/1200x/7a/88/56/7a885696bd5862b1c3dbcdcb8ddf43d8.jpg',
    badge: 'Patient-Centric Digital Care',
    title1: 'Smarter Health,',
    title2: 'Better Living',
    description:
      'Track, manage, and understand your health records anytime, anywhere with confidence.',
    stats: [
      { number: '24×7', label: 'Digital Access' },
      { number: '100%', label: 'Secure Records' },
    ],
    quote:
      'Technology that simplifies healthcare for every patient',
  },

  {
    image: 'https://i.pinimg.com/1200x/74/f4/ae/74f4aed2ba776dddae5fd0d654f9e2b8.jpg',
    sideImage: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136',
    badge: 'Trusted by Families Nationwide',
    title1: 'Care You Can',
    title2: 'Trust',
    description:
      'From preventive checkups to advanced treatments, we stand with you at every step.',
    stats: [
      { number: '40+', label: 'Years of Excellence' },
      { number: '2.5L+', label: 'Lives Impacted' },
    ],
    quote:
      'Building healthier communities through trusted medical care',
  },

  {
    image: 'https://i.pinimg.com/736x/5f/84/79/5f8479b32ecd839cd3561e547b728ba7.jpg',
    sideImage: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f',
    badge: 'Expert Care. Human Touch.',
    title1: 'Where',
    title2: 'Healing Begins',
    description:
      'A perfect blend of medical expertise, compassion, and modern infrastructure.',
    stats: [
      { number: '50+', label: 'Specialities' },
      { number: '99%', label: 'Clinical Accuracy' },
    ],
    quote:
      'Because every patient deserves personalized and compassionate care',
  },
]


const features = [
  {
    title: 'State-of-the-Art Facilities',
    description:
      'Our modern facilities provide the perfect environment for healing and wellness, featuring the latest medical technology and comfortable patient spaces.',
    image:
      'https://i.pinimg.com/1200x/cd/e0/61/cde061bc296530bafa0d39f345c630a9.jpg',
    stats: [
      { number: '50K+', label: 'Patients' },
      { number: '150+', label: 'Physicians' },
      { number: '98%', label: 'Satisfaction' },
    ],
  },
  {
    title: 'Expert Medical Team',
    description:
      'Our board-certified physicians bring decades of experience and a commitment to personalized, compassionate care for every patient.',
    image:
      'https://images.unsplash.com/photo-1504813184591-01572f98c85f?auto=format&fit=crop&w=1200&q=80',
    chips: ['Cardiology', 'Neurology', 'Pediatrics', 'Oncology', 'Orthopedics'],
  },
]




function Home() {
const [slide, setSlide] = useState(0)

  const nextSlide = () =>
    setSlide((prev) => (prev + 1) % heroSlides.length)

  const prevSlide = () =>
    setSlide((prev) =>
      prev === 0 ? heroSlides.length - 1 : prev - 1
    )

      const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length)
    }, 1500) // 6.5 seconds

    return () => clearInterval(interval)
  }, [])
  return (
    <Box sx={{ minHeight: '100vh' }}>
      {/* TOP CONTACT BAR (NON-STICKY) */}
{/* TOP CONTACT BAR */}
<Box
  sx={{
    width: '100%',
    bgcolor: '#7C6FA8', // ✅ theme purple
    color: '#fff',
    fontFamily: INTER,
    fontSize: 13,
    px: { xs: 2, md: 6 },
    py: 1, // ✅ slim height
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  }}
>
  <Typography sx={{ fontSize: 13 ,color: '#fff'}}>
    <FaPhone/> 0422 4250000
  </Typography>

  <Typography sx={{ fontSize: 13,color: '#fff' }}>
    ✉ info@healthcare.com
  </Typography>
</Box>


      <Box
  component="header"
  sx={{
    position: 'sticky', // ✅ sticky header
    top: 0,
    zIndex: 9999,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 72,
    px: { xs: 3, sm: 4, md: 6 },
    backgroundColor: '#f6f6f8',
    borderBottom: '1px solid #E0E0E0',
    fontFamily: PLAYFAIR,
  }}
>
  {/* LOGO */}
  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5}}>
    <Box
      sx={{
        width: 46,
        height: 46,
        bgcolor: '#7C6FA8',
        borderRadius: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
      }}
    >
      <IoHeartOutline size={22} />
    </Box>

    <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
      HealthCare
    </Typography>
  </Box>

  {/* NAVIGATION */}
  <Box
  sx={{
    display: { xs: 'none', md: 'flex' },
    gap: 4,
    fontFamily: INTER,
    fontSize: 15,
    ml: 'auto' 
  }}
>
  {[
    { label: 'Home', link: '#hero', icon: <FaHome /> },
    { label: 'About', link: '#about', icon: <FaInfoCircle /> },
    { label: 'Services', link: '#services', icon: <FaStethoscope /> },
    { label: 'Specialities', link: '#specialities', icon: <FaHeartbeat /> },
    { label: 'Doctors', link: '#doctors', icon: <FaUserMd /> },
    { label: 'Feedback', link: '#feedback', icon: <FaCommentDots /> },
    { label: 'Why Us', link: '#why', icon: <FaCheckCircle /> },
  ].map((item) => (
    <Box
      key={item.label}
      component="a"
      href={item.link}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 0.8,
        color: '#333',
        textDecoration: 'none',
        fontWeight: 400,
        '&:hover': {
          color: '#7C6FA8',
        },
        '& svg': {
          fontSize: 14,
        },
      }}
    >
      {item.icon}
      {item.label}
    </Box>
  ))}
</Box>


  {/* CTA */}
  <Button
    component={Link}
    to="/login"
    variant="contained"
    sx={{
      bgcolor: '#7C6FA8',
      fontFamily: INTER,
      px: 3,ml:4,
      '&:hover': { bgcolor: '#6a5aa0' },
    }}
  >
    Sign In
  </Button>
</Box>

      <Box component="main" sx={{ fontFamily: INTER }}>
                <Box
        id="hero"
        sx={{
          position: 'relative',
          minHeight: '100vh',
          overflow: 'hidden',
        }}
      >
        {/* Background */}
        <Box
          key={`bg-${slide}`}
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${heroSlides[slide].image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            animation: 'softPop 0.9s ease-out',
          }}
        />

        {/* Overlay */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background:
              'linear-gradient(90deg, rgb(124, 111, 168,0.9) 0%, rgba(124,111,168,0.65) 65%)',
          }}
        />

        {/* Content */}
        <Grid
          container
          sx={{
            position: 'relative',
            zIndex: 2,
            minHeight: '100vh',
            px: { xs: 3, md: 8 },
            alignItems: 'center',
          }}
        >
          <Grid item xs={12} md={7}>
            <Box sx={{ maxWidth: 760 }}>
              {/* Divider */}
              <Box
                sx={{
                  width: 70,
                  height: 4,
                  bgcolor: '#FFD777',
                  borderRadius: 999,
                  mb: 2,
                }}
              />

              {/* Badge */}
              <Box
                key={`badge-${slide}`}
                sx={{
                  display: 'inline-block',
                  px: 3,
                  py: 1,
                  mb: 3,
                  borderRadius: 999,
                  bgcolor: 'rgba(177, 177, 242, 0.18)',
                  fontFamily: INTER,
                  fontSize: 14,
                  color: '#fff',
                  backdropFilter: 'blur(6px)',
                  animation: 'softPop 0.5s ease-out',
                }}
              >
                {heroSlides[slide].badge}
              </Box>

              {/* BIG TITLE */}
              <Typography
                key={`title-${slide}`}
                sx={{
                  fontFamily: PLAYFAIR,
                  fontSize: { xs: '3.2rem', md: '4.8rem' },
                  fontWeight: 700,
                  color: '#fff',
                  lineHeight: 1.05,
                  mb: 3,
                  letterSpacing: '0.5px',
                  animation: 'softPop 0.6s ease-out',
                }}
              >
                {heroSlides[slide].title1}
                <br />
                {heroSlides[slide].title2}
              </Typography>

              {/* Description */}
              <Typography
                key={`desc-${slide}`}
                sx={{
                  fontFamily: INTER,
                  fontSize: '1.2rem',
                  color: 'rgba(255,255,255,0.95)',
                  mb: 3,
                  maxWidth: 620,
                  animation: 'softPop 0.7s ease-out',
                }}
              >
                {heroSlides[slide].description}
              </Typography>

              {/* TRUST ICON BADGES */}
              <Box
                sx={{
                  display: 'flex',
                  gap: 3,
                  flexWrap: 'wrap',
                  mb: 4,
                }}
              >
                {[
                  { icon: '🛡️', text: 'Secure Records' },
                  { icon: '👨‍⚕️', text: 'Expert Doctors' },
                  { icon: '🏥', text: 'Multi-Speciality Care' },
                ].map((item) => (
                  <Box
                    key={item.text}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      px: 2.2,
                      py: 1,
                      borderRadius: 999,
                      bgcolor: 'rgba(177, 177, 242, 0.18)',
                      color: '#fff',
                      fontFamily: INTER,
                      fontSize: 14,
                      backdropFilter: 'blur(4px)',
                    }}
                  >
                    <span style={{ fontSize: 18 }}>{item.icon}</span>
                    {item.text}
                  </Box>
                ))}
              </Box>

              {/* CTA */}
              <Button
                component={Link}
                to="/login"
                variant="outlined"
                sx={{
                  color: '#fff',
                  borderColor: '#fff',
                  fontFamily: INTER,
                  px: 5,
                  py: 1.6,
                  fontSize: 16,
                  borderRadius: 2,
                  boxShadow: '0 10px 25px rgba(0,0,0,0.25)',
                  '&:hover': {
                    bgcolor: 'rgba(255,255,255,0.15)',
                    borderColor: '#fff',
                  },
                }}
              >
                Get Started →
              </Button>

              {/* STATS */}
              <Box sx={{ display: 'flex', gap: 6, mt: 5 }}>
                {heroSlides[slide].stats.map((item, i) => (
                  <Box key={i}>
                    <Typography sx={{ color: '#FFD777', fontWeight: 700 }}>
                      {item.number}
                    </Typography>
                    <Typography sx={{ color: '#fff', fontSize: 14 }}>
                      {item.label}
                    </Typography>
                    <Typography sx={{ color: '#FFD777', fontSize: 18 }}>
                      ★★★★★
                    </Typography>
                  </Box>
                ))}
              </Box>

              {/* QUOTE */}
              <Typography
                key={`quote-${slide}`}
                sx={{
                  mt: 3,
                  fontStyle: 'italic',
                  fontSize: '1.05rem',
                  color: 'rgba(255,255,255,0.9)',
                  animation: 'softPop 0.8s ease-out',
                }}
              >
                “{heroSlides[slide].quote}”
              </Typography>
            </Box>
          </Grid>
                   {/* RIGHT CIRCULAR IMAGE */}
<Grid
  item
  xs={12}
  md={5}
  sx={{
    display: { xs: 'none', md: 'flex' },
    justifyContent: 'center',
    alignItems: 'center',
  }}
>
  <Box
    sx={{
      width: 420,
      height: 420,
      borderRadius: '50%',
      overflow: 'hidden',
      border: '10px solid rgba(255,255,255,0.25)',
      boxShadow: '0 25px 60px rgba(0,0,0,0.45)',
      animation: 'softPop 0.9s ease-out',
    }}
  >
    <Box
      key={`side-${slide}`}
      component="img"
      src={heroSlides[slide].image}
      alt="Hospital Care"
      sx={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
      }}
    />
  </Box>
</Grid>
        </Grid>
        

        {/* ARROWS */}
        <Box
          onClick={prevSlide}
          sx={{
            position: 'absolute',
            left: 24,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 48,
            height: 48,
            borderRadius: '50%',
            bgcolor: 'rgba(255,255,255,0.25)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            fontSize: 26,
            zIndex: 5,
          }}
        >
          ❮
        </Box>


        <Box
          onClick={nextSlide}
          sx={{
            position: 'absolute',
            right: 24,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 48,
            height: 48,
            borderRadius: '50%',
            bgcolor: 'rgba(255,255,255,0.25)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            fontSize: 26,
            zIndex: 5,
          }}
        >
          ❯
        </Box>
      </Box>

      {/* ================= ANIMATION ================= */}
      <style>
        {`
          @keyframes softPop {
            0% {
              transform: scale(0.96);
              opacity: 0;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
        `}
      </style>



        {/* ABOUT US SECTION */}

<Box
  id="about"
  sx={{
    py: 10,
    px: { xs: 3, md: 6 },
   
  }}
>
  <Box sx={{ maxWidth: 1300, mx: 'auto' }}>
    <Grid container spacing={6} alignItems="stretch">

      {/* LEFT – BIG IMAGE */}
      <Grid item xs={12} md={5} sx={{ display: 'flex' }}>
        <Box sx={{ width: '100%', height: '100%', position: 'relative' }}>
          <Box
            component="img"
            src="https://i.pinimg.com/1200x/5f/56/74/5f5674c09ad659f42853ff3b59e3f94e.jpg"
            alt="HeartVault Digital Healthcare"
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: 2,
              boxShadow: '0 14px 32px rgba(0,0,0,0.18)',
            }}
          />

          {/* Soft overlay for depth */}
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              borderRadius: 2,
              background:
                'linear-gradient(180deg, rgba(0,0,0,0.05), rgba(0,0,0,0.25))',
            }}
          />
        </Box>
      </Grid>

      {/* RIGHT – CONTENT */}
      <Grid item xs={12} md={7}>
        <Typography
          sx={{
            fontFamily: INTER,
            fontWeight: 600,
            color: '#7C6FA8',
            mb: 1,
          }}
        >
          About HeartVault
        </Typography>

        <Typography
          sx={{
            fontFamily: PLAYFAIR,
            fontWeight: 700,
            fontSize: { xs: '2rem', md: '2.6rem' },
            lineHeight: 1.25,
            mb: 2,
          }}
        >
          Empowering Smarter Health Decisions <br />
          Through Digital Intelligence.
        </Typography>

        {/* Trust badges */}
        <Box sx={{ display: 'flex', gap: 3, mb: 3, flexWrap: 'wrap' }}>
          <Typography sx={{ fontFamily: INTER, fontSize: 14, color: '#555' }}>
            🔒 Secure Health Data
          </Typography>
          <Typography sx={{ fontFamily: INTER, fontSize: 14, color: '#555' }}>
            📊 Smart Health Calculations
          </Typography>
          <Typography sx={{ fontFamily: INTER, fontSize: 14, color: '#555' }}>
            ☁️ Cloud Medical Records
          </Typography>
        </Box>

        <Box sx={{ maxWidth: 620 }}>
          <Typography
            sx={{
              fontFamily: INTER,
              fontSize: '1rem',
              lineHeight: 1.9,
              color: '#333',
              mb: 2,
            }}
          >
            HeartVault is a secure digital healthcare platform designed to help
            individuals understand, track, and manage their health more
            effectively. By combining intelligent health calculations, medical
            history storage, and real-time insights, HeartVault transforms
            complex health data into clear and actionable information.
          </Typography>

          <Typography
            sx={{
              fontFamily: INTER,
              fontSize: '1rem',
              lineHeight: 1.9,
              color: '#333',
              mb: 2,
            }}
          >
            The platform enables users to calculate health indicators, monitor
            vital trends, store medical records, and securely share accurate
            information with healthcare providers when needed.
          </Typography>

          <Typography
            sx={{
              fontFamily: INTER,
              fontSize: '1rem',
              lineHeight: 1.9,
              color: '#333',
            }}
          >
            With a strong focus on privacy, usability, and clinical relevance,
            HeartVault supports informed decision-making and proactive
            healthcare — putting control back into the hands of patients.
          </Typography>
        </Box>

        {/* CTA BUTTON */}
        <Button
          component={Link}
          to="/login"
          variant="contained"
          sx={{
            mt: 4,
            bgcolor: '#7C6FA8',
            fontFamily: INTER,
            fontWeight: 500,
            px: 4,
            py: 1.4,
            borderRadius: 2,
            boxShadow: 'none',
            '&:hover': { bgcolor: '#6a5aa0' },
          }}
        >
          Explore Healthcare
        </Button>
      </Grid>
    </Grid>

    {/* ================= VISION & MISSION ================= */}
    <Grid container spacing={4} sx={{ mt: 8 }}>
      {/* VISION */}
      <Grid item xs={12} md={6}>
        <Paper
          elevation={0}
          sx={{
            p: 4,
            height: '100%',
            borderRadius: 3,
             border:'1px solid #7C6FA8',
            boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
          }}
        >
          <Typography
            sx={{
              fontFamily: PLAYFAIR,
              fontWeight: 700,
              fontSize: '1.5rem',
              mb: 2,
            }}
          >
            Our Vision
          </Typography>

          <Typography
            sx={{
              fontFamily: INTER,
              fontSize: '1rem',
              lineHeight: 1.8,
              color: '#444',
            }}
          >
            To create a world where individuals clearly understand their health,
            make informed medical decisions, and actively participate in their
            well-being through intelligent and accessible digital healthcare
            solutions.
          </Typography>
        </Paper>
      </Grid>

      {/* MISSION */}
      <Grid item xs={12} md={6}>
        <Paper
          elevation={0}
          sx={{
            p: 4,
            height: '100%',
            borderRadius: 3,
            border:'1px solid #7C6FA8',
            boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
          }}
        >
          <Typography
            sx={{
              fontFamily: PLAYFAIR,
              fontWeight: 700,
              fontSize: '1.5rem',
              mb: 2,
            }}
          >
            Our Mission
          </Typography>

          <Typography
            sx={{
              fontFamily: INTER,
              fontSize: '1rem',
              lineHeight: 1.8,
              color: '#444',
            }}
          >
            To simplify healthcare by providing secure tools that calculate,
            track, and organize health data — enabling patients and doctors to
            collaborate better, reduce uncertainty, and improve long-term
            health outcomes.
          </Typography>
        </Paper>
      </Grid>
    </Grid>
  </Box>
</Box>





        <Box
          id="services"
          sx={{
            py: 9,
            px: { xs: 3, sm: 4, md: 6 },
            scrollMarginTop: '96px',
            
          }}
        >
          <Box sx={{ maxWidth: 1320, mx: 'auto' }}>
            <Box sx={{ textAlign: 'center', mb: 5 }}>
              <Typography
                component="h2"
                sx={{
                  fontFamily: PLAYFAIR,
                  fontSize: '2.2rem',
                  fontWeight: 700,
                  m: '0 0 8px',
                  color: '#333333',
                }}
              >
                Our Services
              </Typography>
              <Typography sx={{ fontFamily: INTER, color: '#555555', fontWeight: 300, fontSize: '1rem', m: 0 }}>
                Click any service to learn more and access patient portal
              </Typography>
            </Box>
            <Grid container spacing={3} sx={{ mt: 0 }}>
              {services.map((service) => (
                <Grid item key={service.title} xs={12} sm={6} md={3}>
                <Paper
                  component="article"
                  elevation={0}
                  sx={{
                    borderRadius: 4.5,
                    overflow: 'hidden',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    
                  }}
                >
                  <Box
                    sx={{
                      position: 'relative',
                      width: '100%',
                      height: 210,
                      overflow: 'hidden',
                      '&:hover .card-img': {
                        transform: 'scale(1.08)',
                      },
                    }}
                  >
                    <Box
                      component="img"
                      className="card-img"
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.4s ease',
                      }}
                    />
                    <Box
                      sx={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)',
                        pointerEvents: 'none',
                      }}
                    />
                    <Typography
                      component="h3"
                      sx={{
                        position: 'absolute',
                        left: 18,
                        bottom: 16,
                        m: 0,
                        fontFamily: PLAYFAIR,
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        color: '#fff',
                      }}
                    >
                      {service.title}
                    </Typography>
                  </Box>
                  <Box sx={{ p: 2.25, display: 'flex', flexDirection: 'column', gap: 1, bgcolor: '#fff' }}>
                    <Typography sx={{ fontFamily: INTER, fontWeight: 300, color: '#444444', fontSize: '0.95rem', m: 0 }}>
                      {service.description}
                    </Typography>
                    <Box
                      component="a"
                      href="#hero"
                      sx={{
                        fontFamily: INTER,
                        fontWeight: 300,
                        fontSize: '0.95rem',
                        color: '#5D3F87',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 0.5,
                        mt: 0.5,
                        '&:hover': { textDecoration: 'underline' },
                      }}
                    >
                      Learn More →
                    </Box>
                  </Box>
                </Paper>
              </Grid>
            ))}
            </Grid>
          </Box>
        </Box>
        {/* OUR SPECIALITIES */}
<Box
  id="specialities"
  sx={{
    py: 9,
    px: { xs: 3, sm: 4, md: 6 },
  }}
>
  <Box sx={{ maxWidth: 1320, mx: 'auto' }}>
    <Box sx={{ textAlign: 'center', mb: 5 }}>
      <Typography
        component="h2"
        sx={{
          fontFamily: PLAYFAIR,
          fontSize: '2.2rem',
          fontWeight: 700,
          color: '#333',
          mb: 1,
        }}
      >
        Our Specialities
      </Typography>
      <Typography
        sx={{
          fontFamily: INTER,
          fontWeight: 300,
          fontSize: '1rem',
          color: '#555',
        }}
      >
        Dedicated departments delivering specialized medical excellence
      </Typography>
    </Box>

    <Grid container spacing={3}>
      {specialities.map((item) => (
        <Grid item xs={12} sm={6} md={3} key={item.title}>
          <Paper
            elevation={0}
            sx={{
              borderRadius: 4.5,
              overflow: 'hidden',
              boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
              height: '100%',
            }}
          >
           <Box
  sx={{
    position: 'relative',
    width: '100%',
    height: 200,
    overflow: 'hidden',
    '&:hover .card-img': {
      transform: 'scale(1.08)',
    },
  }}
>
  <Box
    component="img"
    className="card-img"
    src={item.image}
    alt={item.title}
    sx={{
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transition: 'transform 0.4s ease',
    }}
  />
</Box>

            <Box sx={{ p: 2.25 }}>
              <Typography
                sx={{
                  fontFamily: PLAYFAIR,
                  fontWeight: 700,
                  fontSize: '1.25rem',
                  color: '#333',
                  mb: 1,
                }}
              >
                {item.title}
              </Typography>

              <Typography
                sx={{
                  fontFamily: INTER,
                  fontWeight: 300,
                  fontSize: '0.95rem',
                  color: '#555',
                }}
              >
                {item.description}
              </Typography>
            </Box>
          </Paper>
        </Grid>
      ))}
    </Grid>
  </Box>
</Box>

{/* ================= OUR DOCTORS ================= */}
<Box
  id="doctors"
  sx={{
    py: 9,
    px: { xs: 3, sm: 4, md: 6 },
   
  }}
>
  <Box sx={{ maxWidth: 1320, mx: 'auto' }}>
    
    {/* Section Header */}
    <Box sx={{ textAlign: 'center', mb: 5 }}>
      <Typography
        component="h2"
        sx={{
          fontFamily: PLAYFAIR,
          fontSize: '2.2rem',
          fontWeight: 700,
          color: '#333',
          mb: 1,
        }}
      >
        Our Doctors
      </Typography>
      <Typography
        sx={{
          fontFamily: INTER,
          fontWeight: 300,
          fontSize: '1rem',
          color: '#555',
        }}
      >
        Meet our experienced and dedicated medical professionals
      </Typography>
    </Box>

    {/* Doctor Cards */}
    <Grid container spacing={3}>
      {doctors.map((doctor) => (
        <Grid item xs={12} sm={6} md={3} key={doctor.name}>
          <Paper
            elevation={0}
            sx={{
              borderRadius: 4,
              overflow: 'hidden',
              textAlign: 'center',
              boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
              height: '100%',
              bgcolor: '#fff',
            }}
          >
            {/* Doctor Image */}
            <Box
  sx={{
    position: 'relative',
    width: '100%',
    height: 260,
    overflow: 'hidden',
   '@media (hover: hover)': {
  '&:hover .card-img': {
    transform: 'scale(1.03)',
  },
},
  }}
>
  <Box
    component="img"
    className="card-img"
    src={doctor.image}
    alt={doctor.name}
    loading="lazy"
    sx={{
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transition: 'transform 0.4s ease',
    }}
  />
</Box>


            {/* Doctor Info */}
            <Box sx={{ p: 2.5 }}>
              <Typography
                sx={{
                  fontFamily: PLAYFAIR,
                  fontWeight: 700,
                  fontSize: '1.25rem',
                  color: '#333',
                }}
              >
                {doctor.name}
              </Typography>

              <Typography
                sx={{
                  fontFamily: INTER,
                  fontWeight: 500,
                  fontSize: '0.95rem',
                  color: '#7C6FA8',
                  mt: 0.5,
                }}
              >
                {doctor.specialty}
              </Typography>

              <Typography
                sx={{
                  fontFamily: INTER,
                  fontWeight: 300,
                  fontSize: '0.9rem',
                  color: '#555',
                  mt: 1,
                }}
              >
                {doctor.experience}
              </Typography>

           <Button
  component={Link}
  to={`/doctor/${doctor.id}`}
  variant="outlined"
  sx={{
    mt: 2,
    fontFamily: INTER,
    fontSize: '0.85rem',
    borderColor: '#7C6FA8',
    color: '#7C6FA8',
    '&:hover': {
      bgcolor: '#7C6FA8',
      color: '#fff',
      borderColor: '#7C6FA8',
    },
  }}
>
  View Profile
</Button>

            </Box>
          </Paper>
        </Grid>
      ))}
    </Grid>
  </Box>
</Box>
   <Box
      sx={{
        py: 10,
        px: { xs: 3, md: 6 },
        
      }}
    >
     <Box
  id="feedback"
  sx={{
    py: 9,
    px: { xs: 3, md: 6 },
  }}
>
  <Box sx={{ maxWidth: 1300, mx: 'auto' }}>

    {/* SECTION HEADER – SAME AS OUR SERVICES */}
    <Box sx={{ textAlign: 'center', mb: 6 }}>
      <Typography
        sx={{
          fontFamily: PLAYFAIR,
          fontSize: '2.2rem',
          fontWeight: 700,
          color: '#333',
          mb: 1,
        }}
      >
        Patient Feedback
      </Typography>

      <Typography
        sx={{
          fontFamily: INTER,
          fontWeight: 300,
          fontSize: '1rem',
          color: '#555',
        }}
      >
        Real experiences shared by our patients
      </Typography>
    </Box>

    {/* CONTENT */}
    <Grid container spacing={6} alignItems="center">

      {/* LEFT IMAGE */}
      <Grid item xs={12} md={6}>
        <Box sx={{ position: 'relative' }}>
          <Box
            component="img"
            src="https://i.pinimg.com/1200x/c7/54/b9/c754b9a3217123916cdc1460dda4e67a.jpg"
            alt="Patients and Doctor"
            sx={{
              width: '100%',
              height: 480,
              objectFit: 'cover',
              borderRadius: 6,
              boxShadow: '0 20px 50px rgba(0,0,0,0.15)',
            }}
          />

          {/* FLOATING BADGE */}
          <Paper
            elevation={0}
            sx={{
              position: 'absolute',
              bottom: 30,
              left: 30,
              px: 3,
              py: 2,
              borderRadius: 4,
              bgcolor: '#fff',
              boxShadow: '0 12px 30px rgba(0,0,0,0.15)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <FaHeart color="#7C6FA8" />
              <Box>
                <Typography sx={{ fontWeight: 700, fontSize: '1.4rem' }}>
                  2.5L+
                </Typography>
                <Typography sx={{ fontSize: 14, color: '#555' }}>
                  Patients Trust Us
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Box>
      </Grid>

      {/* RIGHT – SLIDING TESTIMONIAL */}
      <Grid item xs={12} md={6}>
        <Slide
          direction="left"
          in
          key={index}
          timeout={700}
          mountOnEnter
          unmountOnExit
        >
          <Box>
            <Paper
              elevation={0}
              sx={{
                p: 4,
                borderRadius: 4,
                boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
                position: 'relative',
              }}
            >
              <Typography
                sx={{
                  fontSize: '3rem',
                  position: 'absolute',
                  top: 16,
                  left: 16,
                  color: '#7C6FA8',
                  opacity: 0.2,
                }}
              >
                “
              </Typography>

              <Typography
                sx={{
                  fontFamily: INTER,
                  fontSize: '1.05rem',
                  lineHeight: 1.8,
                  color: '#333',
                }}
              >
                {testimonials[index].message}
              </Typography>
            </Paper>

            <Typography
              sx={{
                mt: 2,
                fontFamily: INTER,
                fontWeight: 600,
              }}
            >
              — {testimonials[index].name}
            </Typography>
          </Box>
        </Slide>

        <Button
          variant="contained"
          sx={{
            mt: 4,
            bgcolor: '#7C6FA8',
            px: 4,
            py: 1.2,
            '&:hover': { bgcolor: '#6a5aa0' },
          }}
        >
          Reviews
        </Button>
      </Grid>

    </Grid>
  </Box></Box>
    </Box>


        <Box
          id="why"
          sx={{
            py: 9,
            px: { xs: 3, sm: 4, md: 6 },
            
          }}
        >
          <Box sx={{ maxWidth: 1320, mx: 'auto' }}>
            <Box sx={{ textAlign: 'center', mb: 5 }}>
              <Typography
                component="h2"
                sx={{
                  fontFamily: PLAYFAIR,
                  fontSize: '2.2rem',
                  fontWeight: 700,
                  m: '0 0 8px',
                  color: '#333333',
                }}
              >
                Why Choose Us
              </Typography>
              <Typography sx={{ fontFamily: INTER, color: '#555555', fontWeight: 300, fontSize: '1rem', mt: 1, mb: 0 }}>
                Discover our commitment to excellence
              </Typography>
            </Box>

            <Grid container spacing={3} sx={{ mt: 0, alignItems: 'stretch' }}>
              {features.map((feature) => (
                <Grid item key={feature.title} xs={12} md={6} sx={{ display: 'flex' }}>
                <Paper
                  component="article"
                  elevation={0}
                  sx={{
                    borderRadius: 4.5,
                    overflow: 'hidden',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    flex: 1,
                    width: '100%',
                    bgcolor: '#fff',
                  }}
                >
                  <Box
                    sx={{
                      position: 'relative',
                      width: '100%',
                      height: 220,
                      overflow: 'hidden',
                      flexShrink: 0,
                      '&:hover .card-img': {
                        transform: 'scale(1.08)',
                      },
                    }}
                  >
                    <Box
                      component="img"
                      className="card-img"
                      src={feature.image}
                      alt={feature.title}
                      loading="lazy"
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.4s ease',
                      }}
                    />
                  </Box>
                  <Box sx={{ p: 2.25, display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
                    <Typography
                      component="h3"
                      sx={{
                        fontFamily: PLAYFAIR,
                        fontSize: '1.5rem',
                        fontWeight: 700,
                        m: '0 0 10px',
                        color: '#333333',
                        lineHeight: 1.3,
                      }}
                    >
                      {feature.title}
                    </Typography>
                    <Typography sx={{ fontFamily: INTER, fontWeight: 300, color: '#555555', fontSize: '0.95rem', m: '0 0 14px', lineHeight: 1.5 }}>
                      {feature.description}
                    </Typography>
                    <Box sx={{ border: 'none', borderTop: '1px solid #E0E0E0', my: 1.5 }} />
                    {feature.stats ? (
                      <Grid container spacing={2} sx={{ mt: 1 }}>
                        {feature.stats.map((stat) => (
                          <Grid item key={stat.label} xs={4}>
                            <Typography sx={{ fontFamily: PLAYFAIR, fontWeight: 700, fontSize: '1.5rem', color: '#333333' }}>
                              {stat.number}
                            </Typography>
                            <Typography sx={{ fontFamily: INTER, fontWeight: 300, color: '#555555', fontSize: 14, mt: 0.25 }}>
                              {stat.label}
                            </Typography>
                          </Grid>
                        ))}
                      </Grid>
                    ) : (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                        {feature.chips?.map((chip) => (
                          <Box
                            key={chip}
                            sx={{
                              fontFamily: INTER,
                              fontWeight: 400,
                              fontSize: '0.85rem',
                              color: '#5D3F87',
                              bgcolor: '#EDE7F6',
                              py: 0.75,
                              px: 1.5,
                              borderRadius: 999,
                            }}
                          >
                            {chip}
                          </Box>
                        ))}
                      </Box>
                    )}
                  </Box>
                </Paper>
              </Grid>
            ))}
            </Grid>
          </Box>
        </Box>
      </Box>

      <Box
        component="footer"
        sx={{
          fontFamily: PLAYFAIR,
          bgcolor: '#EFEFF4',
          mt: 0,
          py: 6,
          px: { xs: 3, sm: 4, md: 6 },
        }}
      >
        <Box sx={{ maxWidth: 1320, mx: 'auto' }}>
          <Grid container spacing={4} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.75 }}>
              <Box
                sx={{
                  width: 52,
                  height: 52,
                  bgcolor: '#8A63B4',
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  flexShrink: 0,
                  '& svg': { fontSize: 26 },
                }}
              >
                <IoHeartOutline />
              </Box>
              <Box sx={{ display: 'grid', gap: 0.5 }}>
                <Typography sx={{ fontFamily: PLAYFAIR, fontWeight: 700, fontSize: 18, color: '#333333' }}>
                  HealthCare
                </Typography>
                <Typography sx={{ fontFamily: PLAYFAIR, fontWeight: 300, fontSize: 14, color: '#555555' }}>
                  Excellence in Medical Care
                </Typography>
                <Typography sx={{ fontFamily: PLAYFAIR, fontWeight: 300, fontSize: 15, color: '#555555', mt: 1 }}>
                  Excellence in medical care for you and your family.
                </Typography>
              </Box>
            </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography sx={{ fontFamily: PLAYFAIR, fontWeight: 700, fontSize: 16, mb: 1.5, color: '#333333' }}>
                Quick Links
              </Typography>
            <Box sx={{ display: 'grid', gap: 1, color: '#555555', fontFamily: PLAYFAIR, fontWeight: 300, fontSize: 15 }}>
              <Box component="a" href="#why" sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>About Us</Box>
              <Box component="a" href="#services" sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>Services</Box>
              <Box component="a" href="#hero" sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>Patient Portal</Box>
              <Box component="a" href="#footer-contact" sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>Contact</Box>
            </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography sx={{ fontFamily: PLAYFAIR, fontWeight: 700, fontSize: 16, mb: 1.5, color: '#333333' }}>
                Patient Resources
              </Typography>
            <Box sx={{ display: 'grid', gap: 1, color: '#555555', fontFamily: PLAYFAIR, fontWeight: 300, fontSize: 15 }}>
              <Link to="/login" style={{ color: 'inherit', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>Sign In</Link>
              <Link to="/login" style={{ color: 'inherit', textDecoration: 'none' }}>Medical Records</Link>
              <Box component="a" href="#hero" sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>Insurance</Box>
              <Box component="a" href="#hero" sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>FAQs</Box>
            </Box>
            </Grid>
            <Grid item xs={12} sm={6} md={3} id="footer-contact">
              <Typography sx={{ fontFamily: PLAYFAIR, fontWeight: 700, fontSize: 16, mb: 1.5, color: '#333333' }}>
                Contact
              </Typography>
            <Box sx={{ display: 'grid', gap: 1, color: '#555555', fontFamily: PLAYFAIR, fontWeight: 300, fontSize: 15 }}>
              <span>123 Medical Plaza</span>
              <span>New York, NY 10001</span>
              <span>(555) 123-4567</span>
              <span>info@healthcare.com</span>
            </Box>
            </Grid>
          </Grid>
          <Typography
            sx={{
              fontFamily: PLAYFAIR,
              fontWeight: 300,
              textAlign: 'center',
              color: '#555555',
              fontSize: 14,
              borderTop: '1px solid #E0E0E0',
              pt: 2,
              mt: 2,
            }}
          >
            © 2024 HealthCare Medical Center. All rights reserved.
          </Typography>
        </Box>
      </Box>
    </Box>
    
  )
}

export default Home
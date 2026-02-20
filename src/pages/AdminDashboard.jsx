import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FaShieldAlt,
  FaFileAlt,
  FaLock,
  FaDatabase,
  FaUsers,
  FaArrowRight,
  FaCheckCircle,
} from 'react-icons/fa'

import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import { keyframes } from '@mui/system'

/* ================= ANIMATIONS ================= */

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`

const imageZoom = keyframes`
  from { transform: scale(1); }
  to { transform: scale(1.05); }
`

/* ================= DATA ================= */

const sections = [
  {
    title: 'Audit Logs',
    desc:
      'Track every system action, login, and sensitive change across the platform. Maintain transparency and compliance.',
    icon: <FaFileAlt />,
    to: '/admin/audit-logs',
    image:
      'https://i.pinimg.com/1200x/54/f4/5f/54f45f30dfba6e5064b65369bfdf3ffa.jpg',
  },
  {
    title: 'Access Control',
    desc:
      'Define permissions, manage roles, and control access to sensitive modules with precision.',
    icon: <FaLock />,
    to: '/admin/access-control',
    image:
      'https://i.pinimg.com/736x/8d/98/40/8d98406b074ca509eb8e28fe07af5f91.jpg',
  },
  {
    title: 'Master Data',
    desc:
      'Centralize ICD codes, medicines, and reference data to ensure consistency across departments.',
    icon: <FaDatabase />,
    to: '/admin/master-data',
    image:
      'https://i.pinimg.com/1200x/bd/12/f3/bd12f326c071dc50db901692ed3858ef.jpg',
  },
  {
    title: 'User Management',
    desc:
      'Create, edit, and manage users across doctors, nurses, and staff with role-based access.',
    icon: <FaUsers />,
    to: '/admin/user-management',
    image:
      'https://i.pinimg.com/736x/98/9f/80/989f80d1cd8ba3a2a9d244c06502f2b7.jpg',
  },
]

/* ================= COMPONENT ================= */

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => setLoading(false), 700)
  }, [])

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: '#f8f9fa',
        }}
      >
        <CircularProgress sx={{ color: '#7C6FA8' }} />
      </Box>
    )
  }

  return (
    <Box sx={{ bgcolor: '#ecebf7', fontFamily: "'Inter', sans-serif" }}>
      {/* ================= HEADER ================= */}
      <Box
        sx={{
          bgcolor: '#fff',
          borderBottom: '1px solid #e5e7eb',
          px: { xs: 3, md: 6 },
          py: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              bgcolor: '#7C6FA8',
              borderRadius: 2,
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 22,
            }}
          >
            <FaShieldAlt />
          </Box>
          <Box>
            <Typography fontWeight={600} fontSize={20}>
              Administration Portal
            </Typography>
            <Typography fontSize={14} color="#6b7280">
              System Management & Security
            </Typography>
          </Box>
        </Box>

        <Button
          component={Link}
          to="/login"
          endIcon={<FaArrowRight />}
          sx={{
            bgcolor: '#7C6FA8',
            color: '#fff',
            px: 3,
            py: 1,
            borderRadius: 2,
            textTransform: 'none',
            '&:hover': { bgcolor: '#7261a7' },
          }}
        >
          Sign Out
        </Button>
      </Box>

      {/* ================= HERO ================= */}
      <Box
        sx={{
          maxWidth: 1200,
          mx: 'auto',
          px: { xs: 3, md: 6 },
          py: 8,
          animation: `${fadeUp} 0.8s ease`,
        }}
      >
        <Typography
          fontSize={{ xs: 32, md: 42 }}
          fontWeight={700}
          lineHeight={1.2}
        >
          Secure & Control <br /> Your Healthcare System
        </Typography>

        <Typography
          mt={2}
          fontSize={16}
          color="#4b5563"
          maxWidth={520}
        >
          A centralized admin panel to monitor activity, manage users,
          control access, and ensure compliance.
        </Typography>

        <Box sx={{ display: 'flex', gap: 3, mt: 3, flexWrap: 'wrap' }}>
          {[
            'Audit & Compliance',
            'Role-based Access',
            'Centralized Control',
          ].map((t) => (
            <Box key={t} sx={{ display: 'flex', gap: 1 }}>
              <FaCheckCircle color="#22c55e" />
              <Typography fontSize={14}>{t}</Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* ================= SECTIONS ================= */}
      {sections.map((s, idx) => {
        const reverse = idx % 2 !== 0
        return (
          <Box
            key={s.title}
            sx={{
              maxWidth: 1200,
              mx: 'auto',
              px: { xs: 3, md: 6 },
              py: 6,
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              gap: 5,
              alignItems: 'center',
              direction: reverse ? 'rtl' : 'ltr',
              animation: `${fadeUp} 0.9s ease`,
            }}
          >
            {/* CONTENT */}
            <Box sx={{ direction: 'ltr' }}>
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: 2,
                  bgcolor: '#e1e0e9',
                  color: '#7C6FA8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 22,
                  mb: 2,
                }}
              >
                {s.icon}
              </Box>

              <Typography fontSize={26} fontWeight={600} mb={1}>
                {s.title}
              </Typography>

              <Typography fontSize={15} color="#4b5563" mb={3}>
                {s.desc}
              </Typography>

              <Button
                component={Link}
                to={s.to}
                endIcon={<FaArrowRight />}
                sx={{
                  bgcolor: '#7C6FA8',
                  color: '#fff',
                  px: 3,
                  py: 1,
                  borderRadius: 2,
                  textTransform: 'none',
                  transition: 'all .25s',
                  '&:hover': {
                    bgcolor: '#6a5c9b',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                Open {s.title}
              </Button>
            </Box>

            {/* IMAGE */}
            <Box
              sx={{
                height: 320,
                borderRadius: 4,
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                '& img': {
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.8s ease',
                },
                '&:hover img': {
                  animation: `${imageZoom} 0.8s forwards`,
                },
              }}
            >
              <img src={s.image} alt={s.title} />
            </Box>
          </Box>
        )
      })}
    </Box>
  )
}

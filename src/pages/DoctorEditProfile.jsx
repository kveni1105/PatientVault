import { useState, useRef } from "react"
import {
  Box,
  Typography,
  Button,
  Avatar,
  TextField
} from "@mui/material"
import { useProfile } from "../context/ProfileContext"

const PURPLE = "#7C6FA8"

export default function DoctorEditProfile() {
  const { profile, setProfile } = useProfile()

  const [form, setForm] = useState(profile)
  const [message, setMessage] = useState("")
  const fileRef = useRef()

  const handleUpload = e => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () =>
      setForm({ ...form, image: reader.result })
    reader.readAsDataURL(file)
  }

  const saveProfile = () => {
    setProfile(form)
    setMessage("✅ Profile updated successfully!")

    setTimeout(() => setMessage(""), 2500)
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f3f1fb", py: 6 }}>

      <Box
        sx={{
          maxWidth: 1100,
          mx: "auto",
          bgcolor: "#fff",
          borderRadius: 5,
          p: { xs: 3, md: 6 },
          boxShadow: "0 25px 60px rgba(124,111,168,.18)"
        }}
      >

        <Typography
          sx={{
            fontSize: 30,
            fontWeight: 700,
            mb: 4
          }}
        >
          Profile Settings
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "320px 1fr" },
            gap: 6
          }}
        >

          {/* LEFT PANEL */}
          <Box
            sx={{
              bgcolor: "#f7f5fd",
              borderRadius: 4,
              p: 4,
              textAlign: "center",
              border: "1px solid #e3ddf5"
            }}
          >
            {form.image && (
              <Avatar
                src={form.image}
                sx={{
                  width: 160,
                  height: 160,
                  mx: "auto",
                  mb: 3,
                  boxShadow: "0 10px 25px rgba(0,0,0,.15)"
                }}
              />
            )}

            <Button
              variant="outlined"
              sx={{
                borderColor: PURPLE,
                color: PURPLE,
                mb: 2
              }}
              onClick={() => fileRef.current.click()}
            >
              Upload Picture
            </Button>

            <input
              hidden
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleUpload}
            />

            <Typography sx={{ fontSize: 13, color: "#777" }}>
              JPG / PNG recommended
            </Typography>
          </Box>

          {/* RIGHT PANEL */}
          <Box sx={{ display: "grid", gap: 2.5 }}>

            <Field
              label="About"
              value={form.about}
              onChange={v => setForm({ ...form, about: v })}
              multiline
              rows={3}
            />

            <Field
              label="Languages"
              value={form.languages}
              onChange={v => setForm({ ...form, languages: v })}
            />

            <Field
              label="Facilities"
              value={form.facilities}
              onChange={v => setForm({ ...form, facilities: v })}
            />

            <Field
              label="Services"
              value={form.services}
              onChange={v => setForm({ ...form, services: v })}
            />

            <Field
              label="OP Schedule"
              value={form.schedule}
              onChange={v => setForm({ ...form, schedule: v })}
            />

            <Box sx={{ pt: 2 }}>
              <Button
                onClick={saveProfile}
                sx={{
                  bgcolor: PURPLE,
                  color: "#fff",
                  px: 6,
                  py: 1.2,
                  fontSize: 16,
                  borderRadius: 2,
                  "&:hover": { bgcolor: "#6a5aa0" }
                }}
              >
                Update Information
              </Button>

              {message && (
                <Typography sx={{ mt: 2, color: "green" }}>
                  {message}
                </Typography>
              )}
            </Box>

          </Box>
        </Box>
      </Box>
    </Box>
  )
}

/* ---------- SMART FIELD ---------- */

function Field({ label, value, onChange, multiline, rows }) {
  if (!value) return null   // hide if empty

  return (
    <TextField
      label={label}
      fullWidth
      multiline={multiline}
      rows={rows}
      defaultValue={value}
      onChange={e => onChange(e.target.value)}
      InputProps={{
        sx: {
          borderRadius: 2,
          bgcolor: "#faf9ff"
        }
      }}
    />
  )
}
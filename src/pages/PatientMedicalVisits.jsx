import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import { IoHeartOutline } from "react-icons/io5";
import { FaSignOutAlt, FaArrowLeft, FaCalendarAlt } from "react-icons/fa";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";

function PatientMedicalVisits() {
  const [patientData, setPatientData] = useState(null);
  const [visits, setVisits] = useState([]);

  /* -----------------------------
     LOAD PATIENT + VISITS DATA
  ----------------------------- */
  useEffect(() => {
    const storedPatient = localStorage.getItem("currentPatient");

    if (storedPatient) {
      const patient = JSON.parse(storedPatient);
      setPatientData(patient);

      const allNotes = JSON.parse(
        localStorage.getItem(`patient_${patient.id}_clinical_notes`) || "[]"
      );

      const medicalVisits = JSON.parse(
        localStorage.getItem(`patient_${patient.id}_visits`) || "[]"
      );

      const allVisits = [];

      allNotes.forEach((note) => {
        allVisits.push({
          id: note.id,
          date: note.date,
          type: "Follow-up",
          description: note.soapNotes?.assessment || "Clinical visit",
          doctor: note.doctor,
        });
      });

      medicalVisits.forEach((visit) => {
        allVisits.push({
          id: visit.id,
          date: visit.date,
          type: visit.type || "Visit",
          description: visit.description || visit.notes || "",
          doctor: visit.doctor || "",
        });
      });

      allVisits.sort((a, b) => new Date(b.date) - new Date(a.date));
      setVisits(allVisits);
    }
  }, []);

  /* -----------------------------
     PATIENT PHOTO DEFAULTS
  ----------------------------- */
  const malePhoto =
    "https://i.pinimg.com/1200x/54/0b/e1/540be130e4972700591831e1a7737b4a.jpg";

  const femalePhoto =
    "https://i.pinimg.com/736x/47/d0/39/47d03980cdfaa72a4fbaeed0351db3bd.jpg";

  const patientPhoto =
    patientData?.gender?.toLowerCase() === "male"
      ? malePhoto
      : femalePhoto;

  /* -----------------------------
     FORMAT DATE
  ----------------------------- */
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  /* -----------------------------
     LOADING STATE
  ----------------------------- */
  if (!patientData) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: "#ecebf7",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography>Loading patient data...</Typography>
      </Box>
    );
  }

  /* -----------------------------
     CALENDAR STYLES
  ----------------------------- */
  const calendarCard = {
    borderRadius: 4,
    p: 3,
    boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
    bgcolor: "rgba(124, 111, 168, 0.08)",
    backgroundImage: "linear-gradient(135deg, #d8d0f3, #e2e4e8)",
  };

  const dateCell = {
    width: 34,
    height: 34,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "0.85rem",
    cursor: "pointer",
    "&:hover": {
      bgcolor: "rgba(124,111,168,0.2)",
    },
  };

  const activeDate = {
    ...dateCell,
    bgcolor: "#7C6FA8",
    color: "#fff",
    fontWeight: 700,
  };

  /* -----------------------------
     MAIN UI
  ----------------------------- */
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#ecebf7" }}>
      {/* ================= HEADER ================= */}
      <Box
        component="header"
        sx={{
          bgcolor: "#fff",
          borderBottom: "1px solid #eee",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: 4,
            py: 1.5,
          }}
        >
          {/* Logo */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                bgcolor: "#7C6FA8",
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: 22,
              }}
            >
              <IoHeartOutline />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize: "1.4rem",
                  fontWeight: 700,
                }}
              >
                HealthCare
              </Typography>

              <Typography sx={{ fontSize: "0.9rem", color: "#666" }}>
                Excellence in Medical Care
              </Typography>
            </Box>
          </Box>

          {/* Sign Out */}
          <Button
            component={Link}
            to="/login"
            startIcon={<FaSignOutAlt />}
            sx={{
              bgcolor: "#7C6FA8",
              color: "#fff",
              borderRadius: 3,
              px: 3,
              textTransform: "none",
              "&:hover": { bgcolor: "#6A5CA0" },
            }}
          >
            Sign out
          </Button>
        </Box>
      </Box>

      {/* ================= PATIENT CARD ================= */}
      <Box
        sx={{
          maxWidth: 1100,
          mx: "auto",
          mt: 3,
          p: 3,
          bgcolor: "#fff",
          borderRadius: 4,
          border:'1px solid #7C6FA8',
          boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
          display: "flex",
          alignItems: "center",
          gap: 3,
        }}
      >
        {/* Avatar */}
        <Box
          component="img"
          src={patientPhoto}
          alt="patient"
          sx={{
            width: 75,
            height: 75,
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />

        {/* Patient Details */}
        <Box sx={{ flex: 1 }}>
          <Typography sx={{ fontWeight: 700, fontSize: "1.3rem" }}>
            {patientData.name}
          </Typography>

          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 1 }}>
            {[
              patientData.mrn,
              `${patientData.age} years`,
              patientData.gender,
              `DOB: ${patientData.dob}`,
            ].map((item, i) => (
              <Box
                key={i}
                sx={{
                  fontFamily: "Playfair Display, serif",
                  fontSize: "0.9rem",
                  color: "#333",
                  fontWeight: 500,
                  bgcolor: "#f0f0f0",
                  px: 1.25,
                  py: 0.5,
                  borderRadius: 2,
                }}
              >
                {item}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* ================= PAGE CONTENT ================= */}
      <Box sx={{ maxWidth: 1200, mx: "auto", px: 4, mt: 4 }}>
        {/* Back */}
        <Button
          component={Link}
          to="/patient/medical-history"
          startIcon={<FaArrowLeft />}
          sx={{ textTransform: "none", color: "#7C6FA8", mb: 3 }}
        >
          Back to Medical History
        </Button>

        {/* Title */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
          <FaCalendarAlt color="#7C6FA8" size={22} />
          <Typography
            sx={{
              fontFamily: '"Playfair Display", serif',
              fontSize: "2rem",
              fontWeight: 700,
            }}
          >
            Medical Visits
          </Typography>
        </Box>

        <Typography sx={{ color: "#666", mb: 4 }}>
          Complete history of doctor visits and consultations
        </Typography>

        {/* ================= LEFT CALENDAR + RIGHT VISITS ================= */}
        <Grid container spacing={4} alignItems="flex-start">
          {/* LEFT SIDE CALENDAR */}
          <Grid item xs={12} md={5}>
            <Paper sx={calendarCard}>
              <Typography
                sx={{
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  mb: 2,
                  fontFamily: '"Playfair Display", serif',
                }}
              >
                February 2026
              </Typography>

              <Grid container columns={7} spacing={1}>
                {/* Week Days */}
                {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((day) => (
                  <Grid item xs={1} key={day}>
                    <Typography fontSize={12} color="#6b7280">
                      {day}
                    </Typography>
                  </Grid>
                ))}

                {/* Dates */}
                {[...Array(28)].map((_, i) => {
                  const dayNumber = i + 1;

                  const hasVisit = visits.some((visit) => {
                    const visitDate = new Date(visit.date);
                    return (
                      visitDate.getFullYear() === 2026 &&
                      visitDate.getMonth() === 1 &&
                      visitDate.getDate() === dayNumber
                    );
                  });

                  return (
                    <Grid item xs={1} key={i}>
                      <Box sx={hasVisit ? activeDate : dateCell}>
                        {dayNumber}
                      </Box>
                    </Grid>
                  );
                })}
              </Grid>
            </Paper>
          </Grid>

          {/* RIGHT SIDE VISITS */}
          <Grid item xs={12} md={7}>
            {visits.length === 0 ? (
              <Paper sx={{ textAlign: "center", py: 5, borderRadius: 3 }}>
                No medical visits recorded yet
              </Paper>
            ) : (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {visits.map((visit) => (
                  <Paper
                    key={visit.id}
                    sx={{
                      bgcolor: "#fff",
                      borderRadius: 3,
                      border:'1px solid #7C6FA8',
                      p: 3,
                      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Box>
                      <Typography sx={{ fontWeight: 700 }}>
                        {visit.type}
                      </Typography>

                      <Typography sx={{ color: "#555" }}>
                        {visit.description}
                      </Typography>

                      {visit.doctor && (
                        <Typography sx={{ fontSize: "0.85rem", color: "#777" }}>
                          Doctor: {visit.doctor}
                        </Typography>
                      )}
                    </Box>

                    <Typography sx={{ fontWeight: 700, color: "#7C6FA8" }}>
                      {formatDate(visit.date)}
                    </Typography>
                  </Paper>
                ))}
              </Box>
            )}
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default PatientMedicalVisits;
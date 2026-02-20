import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { IoHeartOutline } from "react-icons/io5";

import {
  FaHistory,
  FaFlask,
  FaSyringe,
  FaCut,
  FaArrowLeft,
  FaDownload,
  FaSignOutAlt,
} from "react-icons/fa";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";

function PatientMedicalHistory() {
  const [patientData, setPatientData] = useState(null);
  const [healthSnapshot, setHealthSnapshot] = useState(null);
  const [recentActivity, setRecentActivity] = useState([]);

  /* -----------------------------
     LOAD PATIENT DATA
  ----------------------------- */
  useEffect(() => {
    const storedPatient = localStorage.getItem("currentPatient");
    if (storedPatient) {
      const patient = JSON.parse(storedPatient);
      setPatientData(patient);
      fetchHealthData(patient);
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
     FETCH HEALTH DATA
  ----------------------------- */
  const fetchHealthData = (patient) => {
    const clinicalNotes = JSON.parse(
      localStorage.getItem(`patient_${patient.id}_clinical_notes`) || "[]"
    );

    const visits = JSON.parse(
      localStorage.getItem(`patient_${patient.id}_visits`) || "[]"
    );

    const labResults = JSON.parse(
      localStorage.getItem(`patient_${patient.id}_lab_results`) || "[]"
    );

    const immunizations = JSON.parse(
      localStorage.getItem(`patient_${patient.id}_immunizations`) || "[]"
    );

    /* Allergies */
    const allergies = new Set();

    clinicalNotes.forEach((note) => {
      const text = [
        note.soapNotes?.subjective || "",
        note.soapNotes?.objective || "",
        note.soapNotes?.assessment || "",
      ]
        .join(" ")
        .toLowerCase();

      const match = text.match(/allergic to[:\s]+([^.]+)/i);

      if (match && !match[0].includes("no known")) {
        match[1]?.split(/[,;]/).forEach((a) => allergies.add(a.trim()));
      }
    });

    /* Chronic Conditions */
    const conditions = new Set();
    clinicalNotes.forEach((note) => {
      if (note.diagnoses?.length) {
        note.diagnoses.forEach((diag) => conditions.add(diag));
      }
    });

    /* Last Visit */
    let lastVisitDate = "No visits yet";
    const allDates = [...visits.map((v) => v.date)];

    if (allDates.length > 0) {
      allDates.sort((a, b) => new Date(b) - new Date(a));
      lastVisitDate = new Date(allDates[0]).toLocaleDateString();
    }

    setHealthSnapshot({
      bloodGroup: patient.bloodGroup || "O+",
      allergies: allergies.size ? [...allergies].join(", ") : "None",
      chronicConditions: conditions.size ? [...conditions].join(", ") : "None",
      lastVisit: lastVisitDate,
    });

    /* Recent Activity */
    const activities = [];

    labResults.slice(0, 2).forEach((r) =>
      activities.push({
        icon: "🧪",
        text: `Lab Test – ${r.panelName}`,
      })
    );

    visits.slice(0, 2).forEach((v) =>
      activities.push({
        icon: "👨‍⚕️",
        text: `Doctor Visit – ${v.doctor}`,
      })
    );

    immunizations.slice(0, 1).forEach((i) =>
      activities.push({
        icon: "💉",
        text: `Vaccination – ${i.vaccine}`,
      })
    );

    setRecentActivity(activities);
  };

  /* -----------------------------
     DOWNLOAD SUMMARY
  ----------------------------- */
  const downloadMedicalSummary = () => {
    if (!patientData || !healthSnapshot) return;

    const summary = `
MEDICAL SUMMARY REPORT
============================

Patient: ${patientData.name}
MRN: ${patientData.mrn}
Age: ${patientData.age}
Gender: ${patientData.gender}
DOB: ${patientData.dob}

Blood Group: ${healthSnapshot.bloodGroup}
Allergies: ${healthSnapshot.allergies}
Chronic Conditions: ${healthSnapshot.chronicConditions}
Last Visit: ${healthSnapshot.lastVisit}

Generated: ${new Date().toLocaleString()}
`;

    const blob = new Blob([summary], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `Medical_Summary_${patientData.name}.txt`;
    a.click();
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
        {/* Navbar */}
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

          {/* Sign out */}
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

        {/* Details */}
        <Box sx={{ flex: 1 }}>
          <Typography sx={{ fontWeight: 700, fontSize: "1.3rem" }}>
            {patientData.name}
          </Typography>

          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 1 }}>
            {[patientData.mrn, `${patientData.age} years`, patientData.gender, `DOB: ${patientData.dob}`].map(
              (item, i) => (
                <Box
                  key={i}
                  sx={{
                    fontFamily:"playfair display, serif",
                    fontSize: "0.9rem",
                    color:"#333",
                    fontWeight: 500,
                    bgcolor: "#f0f0f0",
                    px: 1.25,
                    py: 0.5,
                    borderRadius: 1.5,
                  }}
                >
                  {item}
                </Box>
              )
            )}
          </Box>
        </Box>
      </Box>

      {/* ================= PAGE CONTENT ================= */}
      <Box sx={{ maxWidth: 1200, mx: "auto", px: 4, mt: 4 }}>
        {/* Back */}
        <Button
          component={Link}
          to="/patient/dashboard"
          startIcon={<FaArrowLeft />}
          sx={{ textTransform: "none", color: "#7C6FA8", mb: 3 }}
        >
          Back to Dashboard
        </Button>

        {/* Title */}
        <Typography
          sx={{
            fontFamily: '"Playfair Display", serif',
            fontSize: "2rem",
            fontWeight: 700,
          }}
        >
          Medical History
        </Typography>

        <Typography sx={{ color: "#666", mb: 4 }}>
          Select a category to view detailed medical records
        </Typography>

        {/* Cards */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: 2,
          }}
        >
          {[
            {
              title: "Medical Visits",
              desc:"View doctor consultations and visit history",
              icon: <FaHistory />,
              link: "/patient/medical-visits",
              bg: "#E6E3F2",
            },
            {
              title: "Laboratory Results",
              desc:"Check blood tests,reports and lab panels",
              icon: <FaFlask />,
              link: "/patient/lab-results",
              bg: "#C3BDE3",
            },
            {
              title: "Immunizations",
              desc: "Track vaccination records and schedules",
              icon: <FaSyringe />,
              link: "/patient/immunizations",
              bg: "#B1A8D6",
            },
            {
              title: "Surgical History",
              desc: "Review past surgeries and procedures",
              icon: <FaCut />,
              link: "/patient/surgical-history",
              bg: "#8F86BF",
            },
].map((card, i) => (
  <Box
    key={i}
    component={Link}
    to={card.link}
    sx={{
      p: 3,
      borderRadius: 3,
      bgcolor: card.bg,
      textDecoration: "none",
      color: "#222",
      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      transition: "0.25s",
      "&:hover": {
        transform: "translateY(-5px)",
      },
    }}
  >
    {/* Icon */}
    <Box sx={{ fontSize: 28, mb: 1 }}>
      {card.icon}
    </Box>

    {/* Title */}
    <Typography sx={{ fontWeight: 700, fontSize: "1rem" }}>
      {card.title}
    </Typography>

    {/* Description */}
    <Typography
      sx={{
        fontSize: "0.85rem",
        mt: 0.5,
        opacity: 0.8,
      }}
    >
      {card.desc}
    </Typography>
  </Box>
))
}
        </Box>

        {/* Snapshot + Activity + Actions */}
        <Grid container spacing={3} sx={{ mt: 4 }}>
          {/* Snapshot */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, borderRadius: 3,border:'1px solid #7C6FA8' }}>
              <Typography sx={{ fontWeight: 700, mb: 2 }}>
                Health Snapshot
              </Typography>
              <Typography>Blood Group: {healthSnapshot?.bloodGroup}</Typography>
              <Typography>Allergies: {healthSnapshot?.allergies}</Typography>
              <Typography>
                Conditions: {healthSnapshot?.chronicConditions}
              </Typography>
              <Typography>Last Visit: {healthSnapshot?.lastVisit}</Typography>
            </Paper>
          </Grid>

          {/* Activity */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, borderRadius: 3,border:'1px solid #7C6FA8' }}>
              <Typography sx={{ fontWeight: 700, mb: 2 }}>
                Recent Activity
              </Typography>
              {recentActivity.length ? (
                recentActivity.map((a, i) => (
                  <Typography key={i}>
                    {a.icon} {a.text}
                  </Typography>
                ))
              ) : (
                <Typography>No recent activity</Typography>
              )}
            </Paper>
          </Grid>

          {/* Quick Action */}
          <Grid item xs={12} md={4}>
            <Paper
              sx={{
                p: 3,
                borderRadius: 3,
                bgcolor: "#B1A8D6",
                color: "#fff",
              }}
            >
              <Typography sx={{ fontWeight: 700, mb: 2 }}>
                Quick Actions
              </Typography>

              <Button
                fullWidth
                startIcon={<FaDownload />}
                onClick={downloadMedicalSummary}
                sx={{
                  bgcolor: "#fff",
                  color: "#6A3597",
                  textTransform: "none",
                  fontWeight: 600,
                }}
              >
                Download Medical Summary
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default PatientMedicalHistory;
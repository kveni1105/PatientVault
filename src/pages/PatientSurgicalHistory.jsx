import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import { IoHeartOutline } from "react-icons/io5";
import { FaSignOutAlt, FaArrowLeft } from "react-icons/fa";
import { GiScalpel } from "react-icons/gi";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import LinearProgress from "@mui/material/LinearProgress";

function PatientSurgicalHistory() {
  const [patientData, setPatientData] = useState(null);
  const [surgeries, setSurgeries] = useState([]);

  /* -----------------------------
     LOAD PATIENT DATA
  ----------------------------- */
  useEffect(() => {
    const storedPatient = localStorage.getItem("currentPatient");

    if (storedPatient) {
      const patient = JSON.parse(storedPatient);
      setPatientData(patient);

      let storedSurgeries = JSON.parse(
        localStorage.getItem(`patient_${patient.id}_surgeries`) || "[]"
      );

      if (storedSurgeries.length === 0) {
        storedSurgeries = [
          {
            procedure: "Appendectomy",
            doctor: "Dr. Robert Johnson",
            facility: "Memorial Hospital",
            notes: "Laparoscopic procedure, no complications",
            date: "2020-03-15",
          },
          {
            procedure: "Wisdom Teeth Extraction",
            doctor: "Dr. Lisa Brown",
            facility: "Dental Center",
            notes: "All four wisdom teeth removed",
            date: "2018-08-05",
          },
          {
            procedure: "Knee Surgery",
            doctor: "Dr. Michael Smith",
            facility: "City Orthopedic Center",
            notes: "ACL repair completed successfully",
            date: "2022-06-10",
          },
        ];

        localStorage.setItem(
          `patient_${patient.id}_surgeries`,
          JSON.stringify(storedSurgeries)
        );
      }

      storedSurgeries.sort((a, b) => new Date(b.date) - new Date(a.date));
      setSurgeries(storedSurgeries);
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
      month: "short",
      day: "numeric",
      year: "numeric",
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
     SUMMARY VALUES
  ----------------------------- */
  const totalSurgeries = surgeries.length;
  const lastSurgeryDate =
    surgeries.length > 0 ? formatDate(surgeries[0].date) : "N/A";

  const goal = 5;
  const progress = Math.min((totalSurgeries / goal) * 100, 100);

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
      <Box
        sx={{
          maxWidth: 1100,
          mx: "auto",
          mt: 3,
          p: 3,
          border:'1px solid #7C6FA8',
          bgcolor: "#fff",
          borderRadius: 4,
          boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
          display: "flex",
          alignItems: "center",
          gap: 3,
        }}
      >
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
                  fontSize: "0.9rem",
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
          sx={{ mb: 3, textTransform: "none", color: "#7C6FA8" }}
        >
          Back to Medical History
        </Button>
         
        {/* Title */}
        <Typography
          sx={{
            fontFamily: '"Playfair Display", serif',
            fontSize: "2.2rem",
            fontWeight: 700,
            mb: 0.5,
          }}
        >
          Surgical History
        </Typography>

        <Typography sx={{ color: "#6c757d", mb: 4 }}>
          Complete history of surgical procedures and operations
        </Typography>

        {/* ================= GRID ================= */}
        <Grid container spacing={4}>
          {/* LEFT SUMMARY */}
          <Grid item xs={12} md={4}>
            <Paper
              sx={{
                p: 4,
                borderRadius: 4,
                backgroundImage:
                  "linear-gradient(135deg, rgba(137, 125, 179, 0.25))",
                boxShadow: "0 8px 22px rgba(124,111,168,0.18)",
              }}
            >
              <Box
                sx={{
                  width: 65,
                  height: 65,
                  borderRadius: "50%",
                  bgcolor: "#7C6FA8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  mb: 2,
                }}
              >
                <GiScalpel size={34} />
              </Box>

              <Typography
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize: "1.4rem",
                  fontWeight: 700,
                  mb: 2,
                }}
              >
                Surgery Summary
              </Typography>

              <Typography sx={{ fontWeight: 700 }}>
                Total Surgeries Recorded
              </Typography>

              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{
                  height: 10,
                  borderRadius: 5,
                  mt: 1,
                  mb: 2,
                  "& .MuiLinearProgress-bar": {
                    bgcolor: "#7C6FA8",
                  },
                }}
              />

              <Typography sx={{ mb: 2 }}>
                {totalSurgeries} surgeries completed
              </Typography>

              <Typography sx={{ fontWeight: 700 }}>
                Most Recent Surgery:
              </Typography>

              <Typography sx={{ color: "#7C6FA8", fontWeight: 700 }}>
                {lastSurgeryDate}
              </Typography>
            </Paper>
          </Grid>

          {/* RIGHT LIST */}
          <Grid item xs={12} md={8}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {surgeries.map((surgery, idx) => (
                <Paper
                  key={idx}
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    bgcolor: "#fff",
                    border:'1px solid #7C6FA8',
                    boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
                    "&:hover": {
                      transform: "translateY(-3px)",
                      boxShadow: "0 6px 16px rgba(124,111,168,0.25)",
                    },
                  }}
                >
                  <Typography sx={{ fontWeight: 700, fontSize: "1.1rem" }}>
                    {surgery.procedure}
                  </Typography>

                  <Typography sx={{ color: "#555" }}>
                    {surgery.doctor} •{" "}
                    <Box component="span" sx={{ color: "#7C6FA8" }}>
                      {surgery.facility}
                    </Box>
                  </Typography>

                  <Typography sx={{ mt: 1, color: "#666" }}>
                    {surgery.notes}
                  </Typography>

                  <Box
                    sx={{
                      mt: 2,
                      display: "inline-block",
                      px: 2,
                      py: 0.6,
                      borderRadius: 3,
                      bgcolor: "rgba(124,111,168,0.85)",
                      color: "#fff",
                      fontWeight: 600,
                      fontSize: "0.85rem",
                    }}
                  >
                    {formatDate(surgery.date)}
                  </Box>
                </Paper>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default PatientSurgicalHistory;
import { useState, useEffect } from "react";
import { IoHeartOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import {jsPDF} from "jspdf";
import TextField from '@mui/material/TextField';
import Drawer from "@mui/material/Drawer";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import {
  FaSignOutAlt,
  FaFileMedical,
  FaHistory,
  FaFlask,
  FaExclamationTriangle,
  FaLink as FaLinkIcon,
  FaHeartbeat,
  FaPhone,
} from "react-icons/fa";

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Grid from "@mui/material/Grid";

/* Patient Default Photos */
const malephoto =
  "https://i.pinimg.com/1200x/54/0b/e1/540be130e4972700591831e1a7737b4a.jpg";

const femalephoto =
  "https://i.pinimg.com/736x/47/d0/39/47d03980cdfaa72a4fbaeed0351db3bd.jpg";

/* ===========================
   SIMPLE LINE CHART COMPONENT
=========================== */
const SimpleLineChart = ({ data, color = "#7C6FA8" }) => {
  if (!data || data.length === 0) {
    return <Box sx={{ p: 2, textAlign: 'center', color: '#6b7280', fontSize: '0.9rem' }}>No data available</Box>;
  }

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const dates = data.map((d) => {
    const date = new Date(d.date);
    return (
      months[date.getMonth()] +
      " " +
      date.getDate().toString().padStart(2, "0")
    );
  });

  const values = data.map((d) => d.value);
  const minValue = Math.min(...values) * 0.9;
  const maxValue = Math.max(...values) * 1.1;
  const range = maxValue - minValue || 1;

  const points = data
    .map((d, i) => {
      const x = (data.length > 1 ? i / (data.length - 1) : 0.5)
* 100;
      const y = 100 - ((d.value - minValue) / range) * 100;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <Box sx={{ width: '100%' }}>
      <svg viewBox="0 0 400 200" style={{ width: '100%', height: '180px',maxWidth:'500px',display:'block',margin:'0 auto'}}>
        <defs>
          <linearGradient
            id={`lineGradient-${color}`}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>

        <g transform="translate(50, 20)">
          {/* Y Axis */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
            const value = minValue + range * ratio;
            const y = 100 - ratio * 100;

            return (
              <g key={i}>
                <line
                  x1="0"
                  y1={y}
                  x2="300"
                  y2={y}
                  stroke="#e5e7eb"
                  strokeWidth="1"
                />
                <text
                  x="-10"
                  y={y + 4}
                  textAnchor="end"
                  fontSize="10"
                  fill="#6b7280"
                >
                  {value.toFixed(0)}
                </text>
              </g>
            );
          })}

          {/* X Axis */}
          {dates.map((date, i) => {
            const x = (i / (dates.length - 1)) * 300;
            return (
              <text
                key={i}
                x={x}
                y="120"
                textAnchor="middle"
                fontSize="10"
                fill="#6b7280"
              >
                {date}
              </text>
            );
          })}

          {/* Area Under Line */}
          <polygon
            points={`0,100 ${points} 300,100`}
            fill={`url(#lineGradient-${color})`}
          />

          {/* Line */}
          <polyline
            points={points}
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data Points */}
          {data.map((d, i) => {
            const x =
  (data.length > 1 ? i / (data.length - 1) : 0.5) * 300;

            const y = 100 - ((d.value - minValue) / range) * 100;
            return <circle key={i} cx={x} cy={y} r="4" fill={color} />;
          })}
        </g>
      </svg>
    </Box>
  );
};

/* ===========================
   MULTI LINE CHART COMPONENT
=========================== */
const MultiLineChart = ({
  data1,
  data2,
  label1,
  label2,
  color1 = "#dc2626",
  color2 = "#3b82f6",
}) => {
  if ((!data1 || data1.length === 0) && (!data2 || data2.length === 0)) {
    return <Box sx={{ p: 2, textAlign: 'center', color: '#6b7280', fontSize: '0.9rem' }}>No data available</Box>;
  }

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const allData = [...(data1 || []), ...(data2 || [])];

  const dates = allData.map((d) => {
    const date = new Date(d.date);
    return (
      months[date.getMonth()] +
      " " +
      date.getDate().toString().padStart(2, "0")
    );
  });

  const allValues = allData.map((d) => d.value);

  const minValue = Math.min(...allValues) * 0.9;
  const maxValue = Math.max(...allValues) * 1.1;
  const range = maxValue - minValue || 1;

  const points1 =
    data1?.map((d, i) => {
      const x = (i / (data1.length - 1)) * 100;
      const y = 100 - ((d.value - minValue) / range) * 100;
      return `${x},${y}`;
    }).join(" ") || "";

  const points2 =
    data2?.map((d, i) => {
      const x = (i / (data2.length - 1)) * 100;
      const y = 100 - ((d.value - minValue) / range) * 100;
      return `${x},${y}`;
    }).join(" ") || "";

  return (
    <Box sx={{ width: '100%' }}>
      
      <svg viewBox="0 0 400 200" style={{ width: '100%', height: '180px',maxWidth:'500px',display:'block',margin:'0 auto'}}>
        <g transform="translate(50, 20)">
          {/* Y Axis */}
          {[0, 0.33, 0.66, 1].map((ratio, i) => {
            const value = minValue + range * ratio;
            const y = 100 - ratio * 100;

            return (
              <g key={i}>
                <line
                  x1="0"
                  y1={y}
                  x2="300"
                  y2={y}
                  stroke="#e5e7eb"
                  strokeWidth="1"
                />
                <text
                  x="-10"
                  y={y + 4}
                  textAnchor="end"
                  fontSize="10"
                  fill="#6b7280"
                >
                  {value.toFixed(0)}
                </text>
              </g>
            );
          })}
          {/* X Axis Labels */}
          {dates.slice(0, 4).map((date, i) => {
            const x = (i / 3) * 300;
            return (
              <text
                key={i}
                x={x}
                y="120"
                textAnchor="middle"
                fontSize="10"
                fill="#6b7280"
              >
                {date}
              </text>
            );
          })}

          {/* Line 1 */}
          {points1 && (
            <polyline
              points={points1}
              fill="none"
              stroke={color1}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Line 2 */}
          {points2 && (
            <polyline
              points={points2}
              fill="none"
              stroke={color2}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Data Points */}
          {data1?.map((d, i) => {
            const x = (i / (data1.length - 1)) * 300;
            const y = 100 - ((d.value - minValue) / range) * 100;
            return (
              <circle key={`1-${i}`} cx={x} cy={y} r="4" fill={color1} />
            );
          })}

          {data2?.map((d, i) => {
            const x = (i / (data2.length - 1)) * 300;
            const y = 100 - ((d.value - minValue) / range) * 100;
            return (
              <circle key={`2-${i}`} cx={x} cy={y} r="4" fill={color2} />
            );
          })}
        </g>
      </svg>

      <Box sx={{ display: 'flex', gap: 2, mt: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Box sx={{ width: 12, height: 12, borderRadius: 0.5, bgcolor: color1 }} />
          <Typography component="span" variant="body2">{label1}</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Box sx={{ width: 12, height: 12, borderRadius: 0.5, bgcolor: color2 }} />
          <Typography component="span" variant="body2">{label2}</Typography>
        </Box>
      </Box>
    </Box>
  );
};

/* ===========================
      PATIENT DASHBOARD
=========================== */
function PatientDashboard() {
  const [patientData, setPatientData] = useState(null);
  const [allergies, setAllergies] = useState([]);
  const [medications, setMedications] = useState([]);
  const [conditions, setConditions] = useState([]);
  const [clinicalNotes, setClinicalNotes] = useState([]);
  const [recentVisits, setRecentVisits] = useState([]);

const [editedName, setEditedName] = useState("");
const [editedPhone, setEditedPhone] = useState("");
const [editedAddress, setEditedAddress] = useState("");
const [drawerOpen, setDrawerOpen] = useState(false);
const [editedPhotoOffset, setEditedPhotoOffset] = useState({ x: 0, y: 0 });
const [isDraggingPhoto, setIsDraggingPhoto] = useState(false);
const [dragStartPoint, setDragStartPoint] = useState({ x: 0, y: 0 });
const [dragStartOffset, setDragStartOffset] = useState({ x: 0, y: 0 });
const [editedPhotoZoom, setEditedPhotoZoom] = useState(1.6);
const PREVIEW_CONTAINER = 180;
const PREVIEW_IMG = Math.round(PREVIEW_CONTAINER * (editedPhotoZoom || 1.6));
const DRAG_BOUND = Math.floor((PREVIEW_IMG - PREVIEW_CONTAINER) / 2);

const downloadVisitingCard = async () => {
  if (!patientData) return;

  const themePrimary = { r: 124, g: 111, b: 168 };
  const themeBorder = { r: 175, g: 164, b: 217 };

  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const name = patientData.name || "";
  const idToShow = patientData.mrn || (patientData.id != null ? String(patientData.id) : "");
  const bloodGroup = patientData.bloodGroup || "O+";
  const ageStr = patientData.age != null ? String(patientData.age) : "";
  const emailStr = patientData.email || "";
  const phoneStr = patientData.phone || "Not provided";
  const genderStr = patientData.gender || "";
  const dobStr = patientData.dob || "";
  const addressStr = patientData.address || "Not provided";

  const makeLogo = (size) => {
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    const rr = (x, y, w, h, r) => {
      const p = new Path2D();
      p.moveTo(x + r, y);
      p.lineTo(x + w - r, y);
      p.quadraticCurveTo(x + w, y, x + w, y + r);
      p.lineTo(x + w, y + h - r);
      p.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      p.lineTo(x + r, y + h);
      p.quadraticCurveTo(x, y + h, x, y + h - r);
      p.lineTo(x, y + r);
      p.quadraticCurveTo(x, y, x + r, y);
      return p;
    };
    ctx.fillStyle = `rgb(${themePrimary.r},${themePrimary.g},${themePrimary.b})`;
    ctx.fill(rr(0, 0, size, size, size * 0.28));
    const s = size;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = Math.max(2, size * 0.12);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    const p = new Path2D();
    p.moveTo(s * 0.5, s * 0.72);
    p.bezierCurveTo(s * 0.2, s * 0.5, s * 0.1, s * 0.28, s * 0.33, s * 0.28);
    p.bezierCurveTo(s * 0.44, s * 0.28, s * 0.5, s * 0.38, s * 0.5, s * 0.45);
    p.bezierCurveTo(s * 0.5, s * 0.38, s * 0.56, s * 0.28, s * 0.67, s * 0.28);
    p.bezierCurveTo(s * 0.9, s * 0.28, s * 0.8, s * 0.5, s * 0.5, s * 0.72);
    ctx.stroke(p);
    return canvas.toDataURL("image/png");
  };
  const logoDataUrl = makeLogo(120);

  const cropToCircle = (dataUrl, size, imgSizePx, offsetX = 0, offsetY = 0) =>
    new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        const w = img.width;
        const h = img.height;
        const cropSize = Math.min(w, h);
        const scale = cropSize / (imgSizePx || PREVIEW_IMG);
        let sx = Math.floor((w - cropSize) / 2 - (offsetX || 0) * scale);
        let sy = Math.floor((h - cropSize) / 2 - (offsetY || 0) * scale);
        if (sx < 0) sx = 0;
        if (sy < 0) sy = 0;
        if (sx > w - cropSize) sx = w - cropSize;
        if (sy > h - cropSize) sy = h - cropSize;
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(img, sx, sy, cropSize, cropSize, 0, 0, size, size);
        resolve(canvas.toDataURL("image/png"));
      };
      img.src = dataUrl;
    });

  doc.setFillColor(230, 230, 235);
  doc.roundedRect(22, 22, 170, 64, 4, 4, "F");
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(20, 20, 170, 64, 4, 4, "F");
  doc.setDrawColor(themeBorder.r, themeBorder.g, themeBorder.b);
  doc.roundedRect(20, 20, 170, 64, 4, 4, "D");

  doc.setFillColor(themePrimary.r, themePrimary.g, themePrimary.b);
  doc.roundedRect(20, 20, 170, 16, 4, 4, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.addImage(logoDataUrl, "PNG", 22.5, 22.2, 9, 9);
  doc.text("HealthCare", 35, 28.5);
  doc.setTextColor(235, 233, 245);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Excellence in Medical Care", 35, 32.8);
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(0.4);
  doc.line(20, 36.5, 190, 36.5);
  doc.setFillColor(247, 246, 252);
  doc.roundedRect(24, 41.5, 162, 40, 2, 2, "F");

  doc.setTextColor(0, 0, 0);

  const photoX = 32;
  const photoY = 54.5;
  const radius = 12.5;
  doc.setDrawColor(190, 190, 200);
  doc.setLineWidth(1.2);
  doc.circle(photoX, photoY, radius + 2.5, "S");
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(3);
  doc.circle(photoX, photoY, radius + 0.8, "S");

  const dataUrl =
    patientData.photo && String(patientData.photo).startsWith("data:image")
      ? patientData.photo
      : null;
  if (dataUrl) {
    try {
      const px = (patientData.photoOffset && Number.isFinite(patientData.photoOffset.x)) ? patientData.photoOffset.x : 0;
      const py = (patientData.photoOffset && Number.isFinite(patientData.photoOffset.y)) ? patientData.photoOffset.y : 0;
      const pz = Number.isFinite(patientData.photoZoom) ? patientData.photoZoom : 1.6;
      const imgPx = Math.round(PREVIEW_CONTAINER * pz);
      const circ = await cropToCircle(dataUrl, 280, imgPx, px, py);
      doc.addImage(circ, "PNG", photoX - radius + 1.5, photoY - radius + 1.5, radius * 2 - 3, radius * 2 - 3);
    } catch {}
  } else {
    const initials = name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((n) => n[0]?.toUpperCase())
      .join("");
    doc.setFontSize(11);
    doc.text(initials || "NA", photoX, photoY + 3, { align: "center" });
  }

  const startXLeft = 54;
  const startXRight = 110;
  let yLeft = 46;
  let yRight = 46;
  doc.setDrawColor(225, 225, 235);
  doc.line(104, 46, 104, 80);
  doc.setFontSize(9);
  doc.setTextColor(90, 90, 95);
  doc.setFont("helvetica", "bold");
  doc.text("Name:", startXLeft, yLeft);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(20, 20, 25);
  doc.text(String(name), startXLeft + 22, yLeft); yLeft += 5;
  doc.setTextColor(90, 90, 95);
  doc.setFont("helvetica", "bold");
  doc.text("ID:", startXLeft, yLeft);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(20, 20, 25);
  doc.text(String(idToShow), startXLeft + 22, yLeft); yLeft += 5;
  doc.setTextColor(90, 90, 95);
  doc.setFont("helvetica", "bold");
  doc.text("Age:", startXLeft, yLeft);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(20, 20, 25);
  doc.text(String(ageStr), startXLeft + 22, yLeft); yLeft += 5;
  doc.setTextColor(90, 90, 95);
  doc.setFont("helvetica", "bold");
  doc.text("Blood:", startXLeft, yLeft);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(20, 20, 25);
  doc.text(String(bloodGroup), startXLeft + 22, yLeft); yLeft += 5;
  doc.setTextColor(90, 90, 95);
  doc.setFont("helvetica", "bold");
  doc.text("Email:", startXRight, yRight);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(20, 20, 25);
  doc.text(String(emailStr), startXRight + 22, yRight); yRight += 5;
  doc.setTextColor(90, 90, 95);
  doc.setFont("helvetica", "bold");
  doc.text("Phone:", startXRight, yRight);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(20, 20, 25);
  doc.text(String(phoneStr), startXRight + 22, yRight); yRight += 5;
  doc.setTextColor(90, 90, 95);
  doc.setFont("helvetica", "bold");
  doc.text("Gender:", startXRight, yRight);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(20, 20, 25);
  doc.text(String(genderStr), startXRight + 22, yRight); yRight += 5;
  doc.setTextColor(90, 90, 95);
  doc.setFont("helvetica", "bold");
  doc.text("DOB:", startXRight, yRight);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(20, 20, 25);
  doc.text(String(dobStr), startXRight + 22, yRight); yRight += 5;
  const yAddr = Math.max(yLeft, yRight) + 5;
  doc.setTextColor(90, 90, 95);
  doc.setFont("helvetica", "bold");
  doc.text("Address:", startXLeft, yAddr);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(20, 20, 25);
  const wrapped = doc.splitTextToSize(String(addressStr), 110);
  doc.text(wrapped, startXLeft + 22, yAddr);

  const chip = (x, y, label) => {
    doc.setFontSize(9);
    doc.setTextColor(124, 111, 168);
    const w = doc.getTextWidth(label) + 6;
    doc.setFillColor(245, 241, 255);
    doc.roundedRect(x, y, w, 6, 1.5, 1.5, "F");
    doc.text(label, x + 3, y + 4.2);
  };
  chip(54, 73, String(idToShow));
  chip(54 + 36 + doc.getTextWidth(String(idToShow)), 73, `Blood ${String(bloodGroup)}`);

  doc.save("VisitingCard.pdf");
};



const handlePhotoUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      const updatedPatient = {
        ...patientData,
        photo: reader.result,
      };

      localStorage.setItem("currentPatient", JSON.stringify(updatedPatient));
      setPatientData(updatedPatient);
    };
    reader.readAsDataURL(file);
  }
};

const handleProfileSave = () => {
  const updatedPatient = {
    ...patientData,
    name: editedName,
    phone: editedPhone,
    address: editedAddress,
    photoOffset: {
      x: editedPhotoOffset?.x || 0,
      y: editedPhotoOffset?.y || 0,
    },
    photoZoom: Number.isFinite(editedPhotoZoom) ? editedPhotoZoom : 1.6,
  };

  localStorage.setItem("currentPatient", JSON.stringify(updatedPatient));
  setPatientData(updatedPatient);
};

  /* ===========================
      LOAD DATA FROM STORAGE
=========================== */
  useEffect(() => {
    const storedPatient = localStorage.getItem("currentPatient");

    if (storedPatient) {
      const patient = JSON.parse(storedPatient);

      const allNotes = JSON.parse(
        localStorage.getItem(`patient_${patient.id}_clinical_notes`) || "[]"
      );

      /* Sort Notes by Date */
      allNotes.sort((a, b) => new Date(b.date) - new Date(a.date));

      /* Extract Allergies, Medications, Conditions */
      const allAllergies = new Set();
      const allMedications = [];
      const allConditions = new Set();
      const visits = [];

      allNotes.forEach((note) => {
        /* Allergy Extraction */
        const allergyText = [
          note.soapNotes?.subjective || "",
          note.soapNotes?.objective || "",
          note.soapNotes?.assessment || "",
        ]
          .join(" ")
          .toLowerCase();

        const allergyPatterns = [
          /allerg(?:y|ies)[:\s]+([^.]+)/i,
          /allergic to[:\s]+([^.]+)/i,
          /no known drug allergies/i,
        ];

        allergyPatterns.forEach((pattern) => {
          const match = allergyText.match(pattern);

          if (match && !match[0].toLowerCase().includes("no known")) {
            match[1]?.split(/[,;]/).forEach((a) => {
              const trimmed = a.trim();
              if (trimmed) allAllergies.add(trimmed);
            });
          }
        });

        /* Allergy Keywords */
        const allergyKeywords = [
          "penicillin",
          "latex",
          "peanuts",
          "shellfish",
          "eggs",
          "milk",
          "aspirin",
          "sulfa",
        ];

        allergyKeywords.forEach((keyword) => {
          if (
            allergyText.includes(keyword) &&
            !allergyText.includes("no known")
          ) {
            allAllergies.add(
              keyword.charAt(0).toUpperCase() + keyword.slice(1)
            );
          }
        });

        /* Medication Extraction */
        if (note.prescriptions && note.prescriptions.length > 0) {
          note.prescriptions.forEach((pres) => {
            if (pres.name && pres.dose && pres.frequency) {
              const medKey = `${pres.name.toLowerCase()}-${pres.dose.toLowerCase()}`;

              const existingIndex = allMedications.findIndex(
                (m) => m.key === medKey
              );

              if (existingIndex === -1) {
                allMedications.push({
                  key: medKey,
                  name: pres.name,
                  dose: pres.dose,
                  frequency: pres.frequency,
                  duration: pres.duration || "",
                  date: note.date,
                });
              } else {
                if (
                  new Date(note.date) >
                  new Date(allMedications[existingIndex].date)
                ) {
                  allMedications[existingIndex] = {
                    key: medKey,
                    name: pres.name,
                    dose: pres.dose,
                    frequency: pres.frequency,
                    duration: pres.duration || "",
                    date: note.date,
                  };
                }
              }
            }
          });
        }

        /* Condition Extraction */
        if (note.diagnoses && note.diagnoses.length > 0) {
          note.diagnoses.forEach((diag) => {
            if (typeof diag === "string") {
              const match = diag.match(/(.+?)\s*\(([^)]+)\)/);

              if (match) {
                const name = match[1].trim();
                const code = match[2].trim();
                allConditions.add(`${name}-${code}`);
              } else {
                allConditions.add(diag);
              }
            } else if (diag.name) {
              const diagKey = `${diag.name}-${diag.code || ""}`;
              allConditions.add(diagKey);
            }
          });
        }

        /* Recent Visit Entry */
        visits.push({
          date: note.date,
          time: note.time,
          type: "Follow-up",
          description: note.soapNotes?.subjective || "Clinical visit",

          doctor: note.doctor,
        });
      });

      /* Format Allergies */
      const finalAllergies = Array.from(allAllergies).map((a) => {
        let severity = "Moderate";
        if (a.toLowerCase().includes("penicillin")) severity = "Severe";
        return { name: a, severity };
      });

      /* Format Conditions */
      const finalConditions = Array.from(allConditions).map((c) => {
        const parts = c.split("-");
        return {
          name: parts[0],
          code: parts[1] || "",
          since: "2018",
        };
      });

      /* Update State */
      setPatientData(patient);
      setClinicalNotes(allNotes);
      setAllergies(finalAllergies);
      setMedications(allMedications);
      setConditions(finalConditions);
      setRecentVisits(visits.slice(0, 3));
    }
  }, []);
  /* ===========================
      PATIENT PHOTO SELECTION
=========================== */

  /* Loading State */
  if (!patientData) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#F8F8F8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography sx={{ fontSize: '1em', color: '#6c757d' }}>Loading patient data...</Typography>
      </Box>
    );
  }

  /* ===========================
      CHART DATA FUNCTIONS
=========================== */
  const getBloodPressureData = () => {
    const bpData = [];

    clinicalNotes.forEach((note) => {
      if (note.soapNotes?.objective) {
        const bpMatch = note.soapNotes.objective.match(
          /BP[:\s]+(\d+)\/(\d+)/i
        );

        if (bpMatch) {
          bpData.push({
            date: note.date,
            systolic: parseInt(bpMatch[1]),
            diastolic: parseInt(bpMatch[2]),
          });
        }
      }
    });

    return {
      systolic: bpData
        .map((d) => ({ date: d.date, value: d.systolic }))
        .sort((a, b) => new Date(a.date) - new Date(b.date)),

      diastolic: bpData
        .map((d) => ({ date: d.date, value: d.diastolic }))
        .sort((a, b) => new Date(a.date) - new Date(b.date)),
    };
  };

  const getWeightData = () => {
    const weightData = [];

    clinicalNotes.forEach((note) => {
      if (note.soapNotes?.objective) {
        const weightMatch =
          note.soapNotes.objective.match(/weight[:\s]+(\d+)/i);

        if (weightMatch) {
          weightData.push({
            date: note.date,
            value: parseInt(weightMatch[1]),
          });
        }
      }
    });

    return weightData.sort((a, b) => new Date(a.date) - new Date(b.date));
  };

  const bpData = getBloodPressureData();
  const weightData = getWeightData();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#ecebf7', fontFamily: "'Inter', 'Roboto', sans-serif" }}>
      <Box component="header" sx={{ bgcolor: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', borderBottom: '1px solid #eee', px: { xs: 2, md: 4 }, py: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ width: 44, height: 44, bgcolor: '#7C6FA8', borderRadius: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 22, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <IoHeartOutline />
          </Box>
          <Box>
            <Typography component="h1" sx={{ fontFamily: "'Inter', sans-serif", fontSize: '1.25rem', fontWeight: 700, color: '#222', m: 0, lineHeight: 1.2 }}>HealthCare</Typography>
            <Typography sx={{ fontFamily: "'Inter', sans-serif", fontSize: '0.875rem', fontWeight: 400, color: '#555', mt: 0.25, m: 0, lineHeight: 1.2 }}>Excellence in Medical Care</Typography>
          </Box>
        </Box>
        <Button component={Link} to="/login" startIcon={<FaSignOutAlt />} sx={{ py: 1, px: 2.25, bgcolor: '#7C6FA8', color: '#fff', borderRadius: 1.5, fontSize: '0.9rem', textTransform: 'none', '&:hover': { bgcolor: '#7C6FA8' }, textDecoration: 'none' }}>Sign out</Button>
      </Box>

      {/* CONTENT */}
      <Box sx={{ width: '100%', maxWidth: 1200, mx: 'auto', py: 0, pt: 3, px: { xs: 2, md: 5 }, fontFamily: "'Inter', sans-serif" }}>
        {/* PATIENT INFO - white strip, badges light gray, Active green */}
        <Box sx={{ bgcolor: '#fff', borderRadius: 2, py: 2.5, px: { xs: 2, md: 4 }, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, boxShadow: '0 1px 3px rgba(0,0,0,0.06)', mb: 3 ,border:'1px solid #7C6FA8'}}>
         <Box
  sx={{
    width: 72,
    height: 72,
    borderRadius: "50%",
    overflow: "hidden",
    flexShrink: 0,
  }}
>
  <Box
    component="img"
src={
  patientData?.photo
    ? patientData.photo
    : patientData?.gender &&
      patientData.gender.toLowerCase() === "male"
    ? malephoto
    : patientData?.gender &&
      patientData.gender.toLowerCase() === "female"
    ? femalephoto
    : ""
}

    alt="Patient"
    sx={{ width: "100%", height: "100%", objectFit: "cover" }}
  />
</Box>

          <Box sx={{ flex: 1, minWidth: 200 }}>
            <Typography component="h2" sx={{ fontFamily: "", fontSize: '1.25rem', fontWeight: 700, color: '#222', m: 0, mb: 1 }}>{patientData.name}</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', gap: 1.5, flexWrap: 'wrap', alignItems: 'center' }}>
              <Box component="span" sx={{ fontSize: '0.9rem',fontFamily:"playfair",color: '#333', fontWeight: 500, bgcolor: '#F0F0F0', py: 0.5, px: 1.25, borderRadius: 1.5 }}>{patientData.mrn}</Box>
              <Box component="span" sx={{ fontSize: '0.9rem',fontFamily:"playfair", color: '#333', fontWeight: 500, bgcolor: '#F0F0F0', py: 0.5, px: 1.25, borderRadius: 1.5 }}>{patientData.age} years</Box>
              <Box component="span" sx={{ fontSize: '0.9rem', fontFamily:"playfair",color: '#333', fontWeight: 500, bgcolor: '#F0F0F0', py: 0.5, px: 1.25, borderRadius: 1.5 }}>{patientData.gender}</Box>
              <Box component="span" sx={{ fontSize: '0.9rem', fontFamily:"playfair",color: '#333', fontWeight: 500, bgcolor: '#F0F0F0', py: 0.5, px: 1.25, borderRadius: 1.5 }}>DOB: {patientData.dob}</Box>
              <Box component="span" sx={{ fontSize: '0.9rem', fontFamily:"playfair",color: '#333', fontWeight: 500, bgcolor: '#F0F0F0', py: 0.5, px: 1.25, borderRadius: 1.5 }}>Blood: {patientData.bloodGroup || "O+"}</Box>
            </Box>
          </Box>
          <Box sx={{ flexShrink: 0, display:'flex', alignItems:'center', gap:1 }}>
            <Box component="span" sx={{ py: 0.5, px: 1.5, borderRadius: 1.5, fontSize: '0.8rem', fontWeight: 600, bgcolor: '#D4EDDA',fontFamily:"playfair", color: '#155724' }}>Active</Box>
            <Button
              type="button"
              size="small"
              variant="outlined"
              onClick={(e)=>{ 
                e.stopPropagation(); 
                setEditedName(patientData.name || ""); 
                setEditedPhone(patientData.phone || ""); 
                setEditedAddress(patientData.address || ""); 
                setEditedPhotoOffset(patientData?.photoOffset || { x: 0, y: 0 });
                setEditedPhotoZoom(Number.isFinite(patientData?.photoZoom) ? patientData.photoZoom : 1.6);
                setDrawerOpen(true); 
              }}
            >
              Edit
            </Button>
            <Button
              type="button"
              size="small"
              variant="outlined"
              onClick={(e)=>{ e.stopPropagation(); downloadVisitingCard(); }}
            >
              Download Visiting Card
            </Button>
          </Box>
        </Box>

        {/* DASHBOARD SECTION */}
        <Box sx={{ mt: 2 }}>
          <Typography component="h3" sx={{ fontFamily: "'Inter', sans-serif", fontSize: '1.75rem', fontWeight: 700, color: '#222', m: 0, mb: 0.5 }}>Patient Dashboard</Typography>
          <Typography sx={{ fontFamily: "'Playfair Display', serif", fontSize: '0.95rem', fontWeight: 600, color: '#222', m: 0, mb: 4 }}>Quick overview of patient's current status</Typography>

          {/* Prescriptions section - per image 3 */}
          <Paper sx={{ bgcolor: '#fff', border:'1px solid #7C6FA8',borderRadius: 2, p: 2.5, mb: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
            <Typography sx={{ fontFamily: "'Inter', sans-serif", fontSize: '1.1rem', fontWeight: 600, color: '#222', m: 0, mb: 1.5 }}>Prescriptions ({medications.length})</Typography>
            {medications.length > 0 ? (
              <Box component="ul" sx={{ m: 0, p: 0, pl: 2.5, listStyle: 'disc' }}>
                {medications.slice(0, 5).map((m, idx) => (
                  <Box component="li" key={idx} sx={{ fontSize: '0.95rem', color: '#333', py: 0.5 }}>{m.name} {m.dose} - {m.frequency}{m.duration ? ` for ${m.duration}` : ''}</Box>
                ))}
              </Box>
            ) : (
              <Typography sx={{ fontSize: '0.95rem', color: '#AAA', m: 0 }}>No prescriptions recorded</Typography>
            )}
          </Paper>
          {/* Profile Information card removed per requirement — controls moved to header */}

<Grid container spacing={3} sx={{ mt: 2 }}>

  {/* ===================== */}
  {/* Row 1 → 3 Cards */}
  {/* ===================== */}

  {/* Allergies */}
  <Grid item xs={12} sm={6} md={4}>
    <Paper
      sx={{
        bgcolor: "#fff",
        borderRadius: 2,
        p: 2.25,
        minHeight: 220,
        display: "flex",
        flexDirection: "column",
        border:'1px solid #7C6FA8',
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
        <FaExclamationTriangle style={{ color: "#E74C3C", fontSize: "1.2em" }} />
        <Typography sx={{ fontSize: "1.1rem", fontWeight: 600 }}>
          Allergies
        </Typography>
      </Box>
      {allergies.length > 0 ? (
        allergies.map((a, idx) => (
          <Box
            key={idx}
            sx={{
              py: 1,
              px: 1.5,
              bgcolor: "#FFF0EC",
              borderRadius: 1.5,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 1,
            }}
          >
            <Typography>{a.name}</Typography>
            <Box
              component="span"
              sx={{
                px: 1.25,
                py: 0.3,
                borderRadius: 1.5,
                fontSize: "0.75rem",
                fontWeight: 600,
                bgcolor: a.severity === "Severe" ? "#FF7F50" : "#FFA07A",
                color: "#fff",
              }}
            >
              {a.severity}
            </Box>
          </Box>
        ))
      ) : (
        <Typography sx={{ color: "#AAA", textAlign: "center", mt: 6 }}>
          No allergies recorded
        </Typography>
      )}
    </Paper>
  </Grid>

  {/* Medications */}
  <Grid item xs={12} sm={6} md={4}>
    <Paper
      sx={{
        bgcolor: "#fff",
        borderRadius: 2,
        p: 2.25,
        minHeight: 220,
        display: "flex",
        border:'1px solid #7C6FA8',
        flexDirection: "column",
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
        <FaLinkIcon style={{ color: "#3498DB", fontSize: "1.2em" }} />
        <Typography sx={{ fontSize: "1.1rem", fontWeight: 600 }}>
          Medications
        </Typography>
      </Box>

      {medications.length > 0 ? (
        medications.map((m, idx) => (
          <Box
            key={idx}
            sx={{
              py: 1,
              px: 1.5,
              bgcolor: "#F7F7F7",
              borderRadius: 1.5,
              mb: 1,
            }}
          >
            <Typography fontWeight={500}>
              {m.name} {m.dose}
            </Typography>
            <Typography sx={{ fontSize: "0.85rem", color: "#666" }}>
              {m.frequency}
            </Typography>
          </Box>
        ))
      ) : (
        <Typography sx={{ color: "#AAA", textAlign: "center", mt: 6 }}>
          No medications recorded
        </Typography>
      )}
    </Paper>
  </Grid>

  {/* Conditions */}
  <Grid item xs={12} sm={6} md={4}>
    <Paper
      sx={{
        bgcolor: "#fff",
        borderRadius: 2,
        p: 2.25,
        minHeight: 220,
        border:'1px solid #7C6FA8',
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
        <FaHeartbeat style={{ color: "#F39C12", fontSize: "1.2em" }} />
        <Typography sx={{ fontSize: "1.1rem", fontWeight: 600 }}>
          Conditions
        </Typography>
      </Box>

      {conditions.length > 0 ? (
        conditions.map((c, idx) => (
          <Box
            key={idx}
            sx={{
              py: 1,
              px: 1.5,
              bgcolor: "#F7F7F7",
              borderRadius: 1.5,
              mb: 1,
            }}
          >
            <Typography fontWeight={500}>{c.name}</Typography>
            <Typography sx={{ fontSize: "0.85rem", color: "#666" }}>
              {c.code} • Since {c.since}
            </Typography>
          </Box>
        ))
      ) : (
        <Typography sx={{ color: "#AAA", textAlign: "center", mt: 6 }}>
          No conditions recorded
        </Typography>
      )}
    </Paper>
  </Grid>

  <Grid item xs={12}>
    <Paper
      sx={{
        bgcolor: "#fff",
        borderRadius: 2,
        border:'1px solid #7C6FA8',
        p: 2.5,
        minHeight: 220,
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
      }}
    >
      <Typography sx={{ fontSize: "1.1rem", fontWeight: 600 }}>
        Blood Pressure Trend
      </Typography>

      <Box sx={{ mt: 1 }}>
        {bpData.systolic.length > 0 ? (
          <MultiLineChart
            data1={bpData.systolic}
            data2={bpData.diastolic}
            label1="Systolic"
            label2="Diastolic"
          />
        ) : (
          <Typography sx={{ textAlign: "center", mt: 8, color: "#6b7280" }}>
            No blood pressure data available
          </Typography>
        )}
      </Box>
    </Paper>
  </Grid>
  <Grid item xs={12}>
    <Paper
      sx={{
        bgcolor: "#fff",
        borderRadius: 2,
        border:'1px solid #7C6FA8',
        p: 2.5,
        minHeight: 220,
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
      }}
    >
      <Typography sx={{ fontSize: "1.1rem", fontWeight: 600 }}>
        Weight Trend
      </Typography>

      <Box sx={{ mt: 1 }}>
        {weightData.length > 0 ? (
          <SimpleLineChart data={weightData} color="#10b981" />
        ) : (
          <Typography sx={{ textAlign: "center", mt: 8, color: "#6b7280" }}>
            No weight data available
          </Typography>
        )}
      </Box>
    </Paper>
  </Grid>
</Grid>

          {/* Recent Visits - per image 2: bullet, date, Follow-up tag, description, doctor */}
          <Paper sx={{ mt: 3, bgcolor: '#fff', borderRadius: 2, border:'1px solid #7C6FA8',p: 2.5, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
            <Typography sx={{ fontFamily: "'Inter', sans-serif", fontSize: '1.1rem', fontWeight: 600, color: '#222', m: 0, mb: 2 }}>Recent Visits</Typography>
            {recentVisits.length > 0 ? (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {recentVisits.map((visit, idx) => (
                 <Box
  key={idx}
  sx={{
    display: "flex",
    alignItems: "flex-start",
    gap: 2,
    pl: 1.5,
  }}
>
 <Typography sx={{ fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', fontWeight: 500, color: '#222', minWidth: 90 }}>{visit.date}</Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                      <Box component="span" sx={{ display: 'inline-block', fontSize: '0.8rem', py: 0.375, px: 1.25, borderRadius: 1.5, bgcolor: '#D4EDDA', color: '#155724', fontWeight: 600, width: 'fit-content' }}>Follow-up</Box>
                      <Typography sx={{ fontFamily: "'Inter', sans-serif", fontSize: '0.95rem', fontWeight: 400, color: '#333', lineHeight: 1.5 }}>{visit.description}</Typography>
                      <Typography sx={{ fontFamily: "'Inter', sans-serif", fontSize: '0.85rem', color: '#666' }}>{visit.doctor}</Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            ) : (
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.95rem', color: '#AAA', py: 2 }}>No recent visits</Box>
            )}
          </Paper>

          {/* Recent Clinical Notes - per image 2: purple doc icon, "X notes" badge */}
          <Paper sx={{ mt: 3, mb: 3, bgcolor: '#fff', border:'1px solid #7C6FA8',borderRadius: 2, p: 2.5, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
                <FaFileMedical style={{ fontSize: '1.2em', color: '#6A3597' }} />
                <Typography sx={{ fontFamily: "'Inter', sans-serif", fontSize: '1.1rem', fontWeight: 600, color: '#222', m: 0 }}>Recent Clinical Notes</Typography>
              </Box>
              <Box component="span" sx={{ py: 0.5, px: 1.5, borderRadius: 1.5,border:'1px solid #7C6FA8', fontSize: '0.8rem', fontWeight: 500, bgcolor: '#7C6FA8', color: '#fff' }}>{clinicalNotes.length} notes</Box>
            </Box>
            {clinicalNotes.length > 0 ? (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                {clinicalNotes.slice(0, 2).map((note, idx) => (
                  <Box key={idx} sx={{ p: 2.5, bgcolor: '#f8f8f8', borderRadius: 2 }}>
                    <Box sx={{ mb: 1.5 }}>
                      <Typography sx={{ fontSize: '1em', fontWeight: 500, color: '#333' }}>{note.date} {note.time} • {note.doctor}</Typography>
                    </Box>
                    {note.diagnoses && note.diagnoses.length > 0 && (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 1.5 }}>
                        {note.diagnoses.map((diag, diagIdx) => (
                          <Box key={diagIdx} component="span" sx={{ py: 0.5, px: 1, bgcolor: '#e9d5ff', color: '#6b21a8', borderRadius: 1.5, fontSize: '0.85em' }}>{typeof diag === 'string' ? diag : `${diag.name} (${diag.code})`}</Box>
                        ))}
                      </Box>
                    )}
                    {note.soapNotes?.subjective && <Box sx={{ fontSize: '0.9em', mt: 1, lineHeight: 1.6 }}><strong>Subjective:</strong> {note.soapNotes.subjective}</Box>}
                    {note.soapNotes?.objective && <Box sx={{ fontSize: '0.9em', mt: 1, lineHeight: 1.6 }}><strong>Objective:</strong> {note.soapNotes.objective}</Box>}
                    {note.soapNotes?.assessment && <Box sx={{ fontSize: '0.9em', mt: 1, lineHeight: 1.6 }}><strong>Assessment:</strong> {note.soapNotes.assessment}</Box>}
                    {note.soapNotes?.plan && <Box sx={{ fontSize: '0.9em', mt: 1, lineHeight: 1.6 }}><strong>Plan:</strong> {note.soapNotes.plan}</Box>}
                    {note.prescriptions && note.prescriptions.length > 0 && (
                      <Box sx={{ mt: 1.5 }}>
                        <strong>Prescriptions ({note.prescriptions.length}):</strong>
                        <Box component="ul" sx={{ m: '8px 0 0 20px', p: 0 }}>
                          {note.prescriptions.map((p, pIdx) => (
                            <Box component="li" key={pIdx} sx={{ my: 0.5, fontSize: '0.9em' }}>{p.name} {p.dose} - {p.frequency} {p.duration ? `for ${p.duration}` : ''}</Box>
                          ))}
                        </Box>
                      </Box>
                    )}
                  </Box>
                ))}
              </Box>
            ) : (
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.95em', color: '#9ca3af', py: 2 }}>No clinical notes available</Box>
            )}
          </Paper>
          {/* ============================= */}
{/* PatientVault Navigation Cards */}
{/* ============================= */}

<Grid container spacing={4} sx={{ width: "100%", mb: 4 }}>

  {/* ✅ Medical History Card */}
  <Grid item xs={12} md={6}>
    <Box
      component={Link}
      to="/patient/medical-history"
      sx={{
        display: "block",
        textDecoration: "none",
        borderRadius: 4,
        overflow: "hidden",
        minHeight: 260,
        p: 4,
        background: "linear-gradient(135deg,#7C6FA8,#AFA4D9)",
        boxShadow: "0 10px 25px rgba(124,111,168,0.25)",
        transition: "all 0.35s ease",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 16px 35px rgba(124,111,168,0.35)",
        },
        position: "relative",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: "-70px",
          right: "-70px",
          width: 200,
          height: 200,
          borderRadius: "50%",
          bgcolor: "rgba(255,255,255,0.15)",
        }}
      />

      <Box
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        <Box
          sx={{
            width: 70,
            height: 70,
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.25)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 2,
          }}
        >
          <FaHistory style={{ fontSize: "2rem", color: "#fff" }} />
        </Box>

        <Typography sx={{ fontSize: "1.8rem", fontWeight: 800, color: "#fff" }}>
          Medical History
        </Typography>

        <Typography sx={{ fontSize: "1rem", color: "rgba(255,255,255,0.9)", mb: 3 }}>
          Complete medical records and timeline
        </Typography>

        <Box
          sx={{
            px: 3,
            py: 1,
            borderRadius: 3,
            bgcolor: "#fff",
            color: "#7C6FA8",
            fontWeight: 700,
          }}
        >
          View Full History →
        </Box>
      </Box>
    </Box>
  </Grid>

  {/* ✅ Lab Results Card */}
  <Grid item xs={12} md={6}>
    <Box
      component={Link}
      to="/patient/lab-results"
      sx={{
        display: "block",
        textDecoration: "none",
        borderRadius: 4,
        overflow: "hidden",
        
        minHeight: 260,
        p: 4,
        background: "#afa4d9",
        transition: "all 0.35s ease",
        "&:hover": {
          transform: "translateY(-6px)",
        },
        position: "relative",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: "-70px",
          left: "-70px",
          width: 200,
          height: 200,
          borderRadius: "50%",
          bgcolor: "rgba(255,255,255,0.15)",
        }}
      />

      <Box
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        <Box
          sx={{
            width: 70,
            height: 70,
            borderRadius: "50%",
            bgcolor: "rgba(255, 255, 255, 0.25)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 2,
          }}
        >
          <FaFlask style={{ fontSize: "2rem", color: "#fff" }} />
        </Box>

        <Typography sx={{ fontSize: "1.8rem", fontWeight: 800, color: "#fff" }}>
          Lab Results
        </Typography>

        <Typography sx={{ fontSize: "1rem", color: "rgba(255,255,255,0.9)", mb: 3 }}>
          Recent laboratory test results and insights
        </Typography>

        <Box
          sx={{
            px: 3,
            py: 1,
            borderRadius: 3,
            bgcolor: "#fff",
            color: "#be61e9",
            fontWeight: 700,
          }}
        >
          View Lab Reports →
        </Box>
      </Box>
    </Box>
  </Grid>
</Grid>

{/* ============================= */}
{/* Emergency Contact */}
{/* ============================= */}

<Paper
  sx={{
    mt: 2,
    mb: 4,
    borderRadius: 3,
    p: 3,
    bgcolor: "#fff",
    border:'1px solid #7C6FA8',
    boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
    borderLeft: "6px solid #7C6FA8",
  }}
>
  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
    <FaPhone style={{ fontSize: "1.3rem", color: "rgb(252, 40, 40,0.8)" }} />
    <Typography sx={{ fontSize: "1.2rem", fontWeight: 700, color: "rgb(252, 40, 40,0.8)" }}>
      Emergency Contact
    </Typography>
  </Box>

  <Typography sx={{ fontWeight: 700 }}>Michael Johnson</Typography>
  <Typography sx={{ color: "#666" }}>Spouse</Typography>

  <Typography
    component="a"
    href="tel:5551234567"
    sx={{
      fontWeight: 600,
      color: "rgb(253, 8, 8,0.8)",
      textDecoration: "none",
      "&:hover": { textDecoration: "underline" },
    }}
  >
    (555) 123-4567
  </Typography>
</Paper>
{/* ============================= */}
{/* Right Side Profile Drawer */}
{/* ============================= */}

<Drawer
  anchor="right"
  open={drawerOpen}
  onClose={() => setDrawerOpen(false)}
>
  <Box sx={{ width: 350, p: 3 }}>

    <Typography variant="h6" sx={{ mb: 3 }}>
      Edit Profile
    </Typography>

    {/* Profile Photo */}
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mb: 3 }}>
      <Box
        sx={{
          width: PREVIEW_CONTAINER,
          height: PREVIEW_CONTAINER,
          borderRadius: "50%",
          overflow: "hidden",
          position: "relative",
          border: "1px solid #e5e7eb",
          mb: 1,
          bgcolor: "#f8fafc",
          cursor: isDraggingPhoto ? "grabbing" : "grab",
        }}
        onMouseDown={(e) => {
          setIsDraggingPhoto(true);
          setDragStartPoint({ x: e.clientX, y: e.clientY });
          setDragStartOffset({ x: editedPhotoOffset?.x || 0, y: editedPhotoOffset?.y || 0 });
        }}
        onMouseMove={(e) => {
          if (!isDraggingPhoto) return;
          const dx = e.clientX - dragStartPoint.x;
          const dy = e.clientY - dragStartPoint.y;
          let nx = dragStartOffset.x + dx;
          let ny = dragStartOffset.y + dy;
          if (nx < -DRAG_BOUND) nx = -DRAG_BOUND;
          if (nx > DRAG_BOUND) nx = DRAG_BOUND;
          if (ny < -DRAG_BOUND) ny = -DRAG_BOUND;
          if (ny > DRAG_BOUND) ny = DRAG_BOUND;
          setEditedPhotoOffset({ x: nx, y: ny });
        }}
        onMouseUp={() => setIsDraggingPhoto(false)}
        onMouseLeave={() => setIsDraggingPhoto(false)}
        onWheel={(e) => {
          e.preventDefault();
          const delta = e.deltaY > 0 ? -0.05 : 0.05;
          setEditedPhotoZoom((z) => {
            let nz = Math.max(1.0, Math.min(2.5, (z || 1.6) + delta));
            return Number(nz.toFixed(2));
          });
        }}
        onTouchStart={(e) => {
          const t = e.touches[0];
          setIsDraggingPhoto(true);
          setDragStartPoint({ x: t.clientX, y: t.clientY });
          setDragStartOffset({ x: editedPhotoOffset?.x || 0, y: editedPhotoOffset?.y || 0 });
        }}
        onTouchMove={(e) => {
          if (!isDraggingPhoto) return;
          const t = e.touches[0];
          const dx = t.clientX - dragStartPoint.x;
          const dy = t.clientY - dragStartPoint.y;
          let nx = dragStartOffset.x + dx;
          let ny = dragStartOffset.y + dy;
          if (nx < -DRAG_BOUND) nx = -DRAG_BOUND;
          if (nx > DRAG_BOUND) nx = DRAG_BOUND;
          if (ny < -DRAG_BOUND) ny = -DRAG_BOUND;
          if (ny > DRAG_BOUND) ny = DRAG_BOUND;
          setEditedPhotoOffset({ x: nx, y: ny });
        }}
        onTouchEnd={() => setIsDraggingPhoto(false)}
      >
        <Box
          component="img"
          src={
            patientData?.photo ||
            (patientData?.gender?.toLowerCase() === "male"
              ? malephoto
              : femalephoto)
          }
          alt="Preview"
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: PREVIEW_IMG,
            height: PREVIEW_IMG,
            transform: `translate(calc(-50% + ${editedPhotoOffset.x || 0}px), calc(-50% + ${editedPhotoOffset.y || 0}px))`,
            objectFit: "cover",
          }}
        />
      </Box>

      <Button
        variant="outlined"
        component="label"
        sx={{ mt: 1 }}
      >
        Upload Photo
        <input
          hidden
          accept="image/*"
          type="file"
          onChange={handlePhotoUpload}
        />
      </Button>
      <Typography sx={{ mt: 1, fontSize: 12, color: "#6b7280" }}>
        Drag to adjust. Use mouse wheel to zoom.
      </Typography>
    </Box>

    <TextField
      fullWidth
      label="Name"
      value={editedName}
      onChange={(e) => setEditedName(e.target.value)}
      sx={{ mb: 2 }}
    />

    <TextField
      fullWidth
      label="Phone"
      value={editedPhone}
      onChange={(e) => setEditedPhone(e.target.value)}
      sx={{ mb: 2 }}
    />

    <TextField
      fullWidth
      label="Address"
      value={editedAddress}
      onChange={(e) => setEditedAddress(e.target.value)}
      sx={{ mb: 2 }}
    />

    <TextField
      fullWidth
      label="Email"
      value={patientData?.email ? String(patientData.email) : ""}
      disabled
      sx={{ mb: 2 }}
    />

    <TextField
      fullWidth
      label="MRN"
      value={patientData?.mrn ? String(patientData.mrn) : ""}
      disabled
      sx={{ mb: 2 }}
    />

    <TextField
      fullWidth
      label="Blood Group"
      value={patientData?.bloodGroup ? String(patientData.bloodGroup) : ""}
      disabled
      sx={{ mb: 2 }}
    />

    <TextField
      fullWidth
      label="Age"
      value={patientData?.age != null ? String(patientData.age) : ""}
      disabled
      sx={{ mb: 2 }}
    />

    <TextField
      fullWidth
      label="Gender"
      value={patientData?.gender ? String(patientData.gender) : ""}
      disabled
      sx={{ mb: 2 }}
    />

    <TextField
      fullWidth
      label="DOB"
      value={patientData?.dob ? String(patientData.dob) : ""}
      disabled
      sx={{ mb: 3 }}
    />

    <Button
      fullWidth
      variant="contained"
      sx={{ bgcolor: "#7C6FA8", mb: 2 }}
      onClick={() => {
        handleProfileSave();
        setDrawerOpen(false);
      }}
    >
      Save Changes
    </Button>

    <Button
      fullWidth
      variant="outlined"
      onClick={() => setDrawerOpen(false)}
    >
      Cancel
    </Button>

  </Box>
</Drawer>
        </Box>
      </Box>
    </Box>
  );
}
export default PatientDashboard;

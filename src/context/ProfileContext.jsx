import { createContext, useContext, useState } from "react"

const ProfileContext = createContext()

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState({
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d",
    about: "Senior cardiologist with expertise in heart care.",
    languages: "Tamil, English",
    facilities: "ECG, Emergency Care, Digital Records",
    services: "Consultation, ECG, Heart Checkup",
    schedule: "Mon-Fri 9AM - 5PM"
  })

  return (
    <ProfileContext.Provider value={{ profile, setProfile }}>
      {children}
    </ProfileContext.Provider>
  )
}

export const useProfile = () => useContext(ProfileContext)
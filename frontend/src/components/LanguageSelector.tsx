import { useState } from "react"

const languages = [
  "English",
  "Hindi",
  "Marathi",
  "Tamil",
  "Telugu",
  "Bengali",
  "Gujarati",
  "Kannada",
  "Malayalam",
  "Punjabi"
]

export default function LanguageSelector() {
  const [lang, setLang] = useState("English")

  return (
    <div className="p-4">
      <label className="block mb-2 font-semibold">Select Language:</label>
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value)}
        className="p-2 border rounded"
      >
        {languages.map((l) => (
          <option key={l} value={l}>{l}</option>
        ))}
      </select>
      <p className="mt-2 text-sm text-gray-600">Current language: {lang}</p>
    </div>
  )
}
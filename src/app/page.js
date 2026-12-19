"use client";

import { useEffect, useRef, useState } from "react";
import { Search, MapPin, Stethoscope, Sun, Moon, X } from "lucide-react";
import ClinicCard from "@/components/ClinicCard";
import { clinics } from "@/data/clinics";

// Unique specialties, built once from the data (English text is the key)
const specialties = Array.from(
  new Map(clinics.map((clinic) => [clinic.specialty.en, clinic.specialty])).entries()
).map(([key, label]) => ({ key, label }));

export default function Home() {
  const [language, setLanguage] = useState("en");
  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState(null);
  const [theme, setTheme] = useState("light");
  const searchRef = useRef(null);
  const isTamil = language === "ta";

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("clinic-theme");
    const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const nextTheme = savedTheme || preferredTheme;
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  }, []);

  // Keeps the page language in sync for screen readers and for the Tamil typography rules in the CSS
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("clinic-theme", nextTheme);
  };

  const clearSearch = () => {
    setQuery("");
    searchRef.current?.focus();
  };

  const clearFilters = () => {
    setQuery("");
    setSpecialty(null);
  };

  const needle = query.trim().toLowerCase();
  const filteredClinics = clinics.filter((clinic) => {
    if (specialty && clinic.specialty.en !== specialty) return false;
    if (!needle) return true;
    const text = [
      clinic.name.en,
      clinic.name.ta,
      clinic.doctor.en,
      clinic.doctor.ta,
      clinic.specialty.en,
      clinic.specialty.ta,
      clinic.address.en,
      clinic.address.ta,
    ].join(" ").toLowerCase();
    return text.includes(needle);
  });

  const count = filteredClinics.length;
  const countLabel = isTamil
    ? `${count} ${count === 1 ? "இடம்" : "இடங்கள்"}`
    : `${count} ${count === 1 ? "location" : "locations"}`;

  return (
    <main>
      {/* <a className="skip-link" href="#directory">
        {isTamil ? "மருத்துவமனைகளுக்குச் செல்" : "Skip to clinics"}
      </a> */}

      <header className="topbar">
        <a className="brand" href="#" aria-label="Clinic finder home">
          <span className="brand-icon"><Stethoscope size={20} aria-hidden="true" /></span>
          <span>Clinic<span>Finder</span></span>
        </a>

        <div className="header-actions">
          <div className="language-switch" role="group" aria-label={isTamil ? "மொழியைத் தேர்ந்தெடுக்கவும்" : "Select language"}>
            <button
              className={language === "en" ? "active" : ""}
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
              lang="en"
              type="button"
            >EN</button>
            <button
              className={language === "ta" ? "active" : ""}
              onClick={() => setLanguage("ta")}
              aria-pressed={language === "ta"}
              lang="ta"
              type="button"
            >தமிழ்</button>
          </div>
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            title={theme === "light" ? "Dark mode" : "Light mode"}
          >
            {theme === "light" ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-inner">
          <p className="eyebrow"><span aria-hidden="true" /> {isTamil ? "உங்கள் அருகில்" : "Care near you"}</p>
          <h1>{isTamil ? "சிறந்த மருத்துவமனையை கண்டறியுங்கள்" : "Find trusted care nearby"}</h1>
          <p className="hero-copy">
            {isTamil
              ? "சென்னையில் நம்பகமான மருத்துவர்கள் மற்றும் மருத்துவமனைகளை ஒரே இடத்தில் பார்க்கவும்."
              : "Browse trusted doctors and clinics across Chennai, all in one place."}
          </p>

          <label className="search-box">
            <Search size={20} aria-hidden="true" />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label={isTamil ? "மருத்துவமனைகளைத் தேடுங்கள்" : "Search clinics"}
              placeholder={
                isTamil
                  ? "மருத்துவமனை, மருத்துவர் அல்லது துறையைத் தேடுங்கள்"
                  : "Search clinic, doctor or specialty"
              }
            />
            {query && (
              <button
                className="search-clear"
                type="button"
                onClick={clearSearch}
                aria-label={isTamil ? "தேடலை அழி" : "Clear search"}
              >
                <X size={16} aria-hidden="true" />
              </button>
            )}
            <span className="location-label"><MapPin size={15} aria-hidden="true" /> Chennai</span>
          </label>
        </div>
      </section>

      <section className="directory" id="directory" tabIndex={-1}>
        <div className="directory-heading">
          <div>
            <p className="section-kicker">{isTamil ? "மருத்துவமனைகள்" : "Local clinics"}</p>
            <h2>{isTamil ? "உங்களுக்கான பராமரிப்பு" : "Clinics near you"}</h2>
          </div>
          <p className="result-count" aria-live="polite">{countLabel}</p>
        </div>

        <div className="filter-bar" role="group" aria-label={isTamil ? "துறை வாரியாக வடிகட்டு" : "Filter by specialty"}>
          <button
            className="chip"
            type="button"
            aria-pressed={specialty === null}
            onClick={() => setSpecialty(null)}
          >
            {isTamil ? "அனைத்தும்" : "All"}
          </button>
          {specialties.map((item) => (
            <button
              key={item.key}
              className="chip"
              type="button"
              aria-pressed={specialty === item.key}
              onClick={() => setSpecialty(specialty === item.key ? null : item.key)}
            >
              {item.label[language]}
            </button>
          ))}
        </div>

        {count > 0 ? (
          <div className="clinic-grid">
            {filteredClinics.map((clinic) => (
              <ClinicCard key={clinic.id} clinic={clinic} language={language} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={26} aria-hidden="true" />
            <h3>{isTamil ? "மருத்துவமனைகள் இல்லை" : "No clinics found"}</h3>
            <p>
              {isTamil
                ? "வேறு பெயர் அல்லது துறையில் தேடிப் பாருங்கள்."
                : "Try a different name or specialty."}
            </p>
            <button type="button" onClick={clearFilters}>
              {isTamil ? "வடிகட்டிகளை அழி" : "Clear filters"}
            </button>
          </div>
        )}
      </section>

      <footer>
        <p>ClinicFinder <span aria-hidden="true">•</span> Chennai</p>
      </footer>
    </main>
  );
}
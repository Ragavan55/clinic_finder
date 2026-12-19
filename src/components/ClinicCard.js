"use client";

import { useEffect, useState } from "react";
import {
  Clock3,
  MapPin,
  Navigation,
  Phone,
  Stethoscope,
  UserRound,
} from "lucide-react";

function toMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function formatTime(time) {
  const [hourText, minute] = time.split(":");
  let hour = Number(hourText);
  const period = hour >= 12 ? "PM" : "AM";
  hour = hour % 12 || 12;
  return `${hour}:${minute} ${period}`;
}

// Jan 1, 2023 was a Sunday, so day index 0..6 maps to Sun..Sat
function weekdayName(dayIndex, locale, width) {
  return new Intl.DateTimeFormat(locale, { weekday: width }).format(
    new Date(2023, 0, 1 + dayIndex)
  );
}

// Works out if the clinic is open, and when it next opens or closes
function getStatus(timings, now = new Date()) {
  const day = now.getDay();
  const current = now.getHours() * 60 + now.getMinutes();
  const hours = timings[day];

  if (hours) {
    const start = toMinutes(hours[0]);
    const end = toMinutes(hours[1]);
    if (current >= start && current < end) {
      return { open: true, today: day, time: hours[1] };
    }
    if (current < start) {
      return { open: false, today: day, time: hours[0], offset: 0, day };
    }
  }

  for (let i = 1; i <= 7; i += 1) {
    const next = (day + i) % 7;
    if (timings[next]) {
      return { open: false, today: day, time: timings[next][0], offset: i, day: next };
    }
  }
  return { open: false, today: day, time: null };
}

function describeStatus(status, isTamil, locale) {
  if (!status) return "";
  if (status.open) {
    const at = formatTime(status.time);
    return isTamil ? `${at} வரை திறந்திருக்கும்` : `Closes at ${at}`;
  }
  if (status.time === null) {
    return isTamil ? "நேர விவரம் இல்லை" : "No upcoming hours";
  }
  const at = formatTime(status.time);
  if (status.offset === 0) {
    return isTamil ? `இன்று ${at} மணிக்கு திறக்கும்` : `Opens today at ${at}`;
  }
  if (status.offset === 1) {
    return isTamil ? `நாளை ${at} மணிக்கு திறக்கும்` : `Opens tomorrow at ${at}`;
  }
  const day = weekdayName(status.day, locale, "long");
  return isTamil ? `${day} ${at} மணிக்கு திறக்கும்` : `Opens ${day} at ${at}`;
}

export default function ClinicCard({ clinic, language }) {
  const [status, setStatus] = useState(null);
  const isTamil = language === "ta";
  const locale = isTamil ? "ta-IN" : "en-IN";

  useEffect(() => {
    const update = () => setStatus(getStatus(clinic.timings));
    update();
    const timer = window.setInterval(update, 60000);
    return () => window.clearInterval(timer);
  }, [clinic.timings]);

  const open = Boolean(status?.open);
  const today = status ? status.today : null;
  const todayHours = today === null ? null : clinic.timings[today];
  const name = clinic.name[language];

  return (
    <article className={`clinic-card accent-${clinic.accent}`}>
      <header className="card-top">
        <div className="clinic-mark" aria-hidden="true">
          <Stethoscope size={20} strokeWidth={2} />
        </div>
        <span className={`status-badge ${open ? "is-open" : "is-closed"}`}>
          <span className="status-dot" aria-hidden="true" />
          {open
            ? isTamil ? "திறந்துள்ளது" : "Open now"
            : isTamil ? "மூடப்பட்டுள்ளது" : "Closed"}
        </span>
      </header>

      <div className="clinic-heading">
        <p className="specialty">{clinic.specialty[language]}</p>
        <h2>{name}</h2>
        <p className="doctor">
          <UserRound size={15} aria-hidden="true" />
          {clinic.doctor[language]}
        </p>
      </div>

      <div className="clinic-details">
        <div className="detail-row">
          <Clock3 size={17} aria-hidden="true" />
          <div>
            <span>{isTamil ? "இன்றைய நேரம்" : "Today's hours"}</span>
            <strong>
              {todayHours
                ? `${formatTime(todayHours[0])} – ${formatTime(todayHours[1])}`
                : isTamil ? "இன்று மூடப்பட்டுள்ளது" : "Not open today"}
            </strong>
            {status && <small>{describeStatus(status, isTamil, locale)}</small>}
          </div>
        </div>

        {/* <ul className="week" aria-label={isTamil ? "வார அட்டவணை" : "Weekly schedule"}>
          {Array.from({ length: 7 }, (_, i) => {
            const isOpenDay = Boolean(clinic.timings[i]);
            const full = weekdayName(i, locale, "long");
            return (
              <li
                key={i}
                className={`${isOpenDay ? "is-on" : "is-off"}${today === i ? " is-today" : ""}`}
                aria-label={`${full}: ${
                  isOpenDay
                    ? isTamil ? "திறந்திருக்கும்" : "open"
                    : isTamil ? "விடுமுறை" : "closed"
                }`}
                title={full}
              >
                {weekdayName(i, locale, "narrow")}
              </li>
            );
          })}
        </ul> */}

        <div className="detail-row">
          <MapPin size={17} aria-hidden="true" />
          <div>
            <span>{isTamil ? "முகவரி" : "Address"}</span>
            <strong>{clinic.address[language]}</strong>
          </div>
        </div>
      </div>

      <div className="card-actions">
        <a
          className="phone-action"
          href={`tel:${clinic.phone}`}
          aria-label={isTamil ? `அழைக்க ${clinic.phone}` : `Call ${name} at ${clinic.phone}`}
        >
          <Phone size={17} aria-hidden="true" />
          <span>{clinic.phone}</span>
        </a>
        <a
          className="map-action"
          href={clinic.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Navigation size={17} aria-hidden="true" />
          {isTamil ? "வரைபடம்" : "Directions"}
        </a>
      </div>
    </article>
  );
}
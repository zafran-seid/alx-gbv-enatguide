import { useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Lock,
  MapPin,
  MessageCircle,
  Send,
  Shield,
  ExternalLink,
} from "./Icons.jsx";

const SEG = ["#24564b", "#b5532f", "#33688a", "#7a5f10"];

/* ---------- Spin wheel (Practice page) ---------- */
export function Wheel({ topics, t, onResult, visited, current }) {
  const [rot, setRot] = useState(0);
  const [busy, setBusy] = useState(false);
  const spins = useRef(0);
  const n = topics.length,
    A = 360 / n;
  const pt = (r, a) => [
    (r * Math.sin((a * Math.PI) / 180)).toFixed(1),
    (-r * Math.cos((a * Math.PI) / 180)).toFixed(1),
  ];

  function spin() {
    if (busy) return;
    let i = Math.floor(Math.random() * n);
    if (i === current) i = (i + 1 + Math.floor(Math.random() * (n - 1))) % n;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    spins.current += 1;
    setBusy(true);
    setRot(spins.current * 1800 + 360 - (i * A + A / 2));
    setTimeout(
      () => {
        setBusy(false);
        onResult(i);
      },
      reduce ? 60 : 3700
    );
  }

  return (
    <div className="wheel-card">
      <div className="wheel-box">
        <span className="wheel-pointer" aria-hidden="true" />
        <svg viewBox="-104 -104 208 208" role="img" aria-label={t.wheelLabel}>
          <g className="wheel-spin" style={{ transform: `rotate(${rot}deg)` }}>
            {topics.map((label, i) => {
              const p1 = pt(100, i * A),
                p2 = pt(100, (i + 1) * A),
                tp = pt(66, i * A + A / 2),
                dot = pt(90, i * A + A / 2),
                mid = i * A + A / 2;
              return (
                <g key={label}>
                  <path
                    d={`M0 0L${p1[0]} ${p1[1]}A100 100 0 0 1 ${p2[0]} ${p2[1]}Z`}
                    fill={SEG[i % SEG.length]}
                    stroke="#fff"
                    strokeWidth="2"
                  />
                  <text
                    transform={`translate(${tp[0]} ${tp[1]}) rotate(${
                      mid - 90 + (mid > 180 ? 180 : 0)
                    })`}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="8.5"
                    fontWeight="800"
                    fill="#fff"
                  >
                    {label}
                  </text>
                  {visited.includes(i) && (
                    <circle cx={dot[0]} cy={dot[1]} r="3.2" fill="#fff" />
                  )}
                </g>
              );
            })}
          </g>
          <circle
            r="15"
            fill="var(--paper)"
            stroke="var(--green)"
            strokeWidth="3"
          />
        </svg>
      </div>
      <button
        className="button button-primary wheel-button"
        onClick={spin}
        disabled={busy}
      >
        {busy ? t.spinning : visited.length ? t.spinAgain : t.spinBtn}
      </button>
      <p className="wheel-meta" aria-live="polite">
        {visited.length} / {n} {t.exploredLbl}
      </p>
    </div>
  );
}

/* ---------- Digital safety check (Learn page) ---------- */
export function DigitalCheck({ t }) {
  const [on, setOn] = useState([]);
  const toggle = (i) =>
    setOn(on.includes(i) ? on.filter((x) => x !== i) : [...on, i]);
  return (
    <section className="digital-section">
      <div className="page-heading">
        <span className="eyebrow">{t.digitalEyebrow}</span>
        <h1>{t.digitalTitle}</h1>
        <p>{t.digitalIntro}</p>
      </div>
      <div className="digital-bar" aria-hidden="true">
        <span
          style={{ width: `${(on.length / t.digitalItems.length) * 100}%` }}
        />
      </div>
      <p className="digital-count">
        {on.length} / {t.digitalItems.length} {t.digitalDone}
      </p>
      <ul className="digital-list">
        {t.digitalItems.map((item, i) => (
          <li key={i}>
            <label className={on.includes(i) ? "is-on" : ""}>
              <input
                type="checkbox"
                checked={on.includes(i)}
                onChange={() => toggle(i)}
              />
              <span className="tick">
                {on.includes(i) && <Check size={14} />}
              </span>
              <span>{item}</span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Ask SAFE STEPS ---------- */
export function AskPage({ t, go }) {
  const [msgs, setMsgs] = useState([{ r: "a", text: t.askHello }]);
  const [q, setQ] = useState("");
  const box = useRef(null);
  const [busy, setBusy] = useState(false);

  function reply(i, text) {
    setMsgs((m) => [...m, { r: "u", text }]);
    setTimeout(() => {
      setMsgs((m) => [
        ...m,
        i >= 0
          ? { r: "a", text: t.askQA[i][1], src: t.askQA[i][2] }
          : { r: "a", text: t.askNoAnswer, link: true },
      ]);
      setTimeout(
        () => box.current && (box.current.scrollTop = box.current.scrollHeight),
        30
      );
    }, 450);
  }
  function submit(e) {
    e.preventDefault();
    const v = q.trim();
    if (!v) return;
    setQ("");
    setMsgs((m) => [...m, { r: "u", text: v }]);
    setBusy(true);
    fetch("/api/ask", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept-Language": document.documentElement.lang || "en",
      },
      body: JSON.stringify({ question: v }),
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data) =>
        setMsgs((m) => [
          ...m,
          { r: "a", text: data.answer, src: data.source, link: data.fallback },
        ])
      )
      .catch(() => {
        const low = v.toLowerCase(),
          i = t.askKeywords.findIndex((ks) =>
            ks.some((k) => low.includes(k.toLowerCase()))
          );
        setMsgs((m) => [
          ...m,
          {
            r: "a",
            text: i >= 0 ? t.askQA[i][1] : t.askNoAnswer,
            src: i >= 0 ? t.askQA[i][2] : undefined,
            link: i < 0,
          },
        ]);
      })
      .finally(() => {
        setBusy(false);
        setTimeout(
          () =>
            box.current && (box.current.scrollTop = box.current.scrollHeight),
          30
        );
      });
  }
  return (
    <section className="page-wrap">
      <div className="page-heading">
        <span className="eyebrow">{t.askEyebrow}</span>
        <h1>{t.askTitle}</h1>
        <p>{t.askIntro}</p>
      </div>
      <div className="ask-card">
        <div className="chat" ref={box} aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={`bubble ${m.r}`}>
              <p>{m.text}</p>
              {m.src && (
                <small>
                  {t.askSourceLbl}: {m.src}
                </small>
              )}
              {m.link && (
                <button className="text-button" onClick={() => go("support")}>
                  {t.askSupportLink}
                  <ArrowRight size={15} />
                </button>
              )}
            </div>
          ))}
        </div>
        <p className="chips-label">{t.askChips}</p>
        <div className="chips">
          {t.askQA.map((x, i) => (
            <button
              key={i}
              className="chip"
              disabled={busy}
              onClick={() => {
                setQ(x[0]);
              }}
            >
              {x[0]}
            </button>
          ))}
        </div>
        <form className="ask-form" onSubmit={submit}>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.askPlaceholder}
            aria-label={t.askPlaceholder}
          />
          <button
            className="button button-primary"
            type="submit"
            disabled={busy}
          >
            <Send size={16} />
            {t.askButton}
          </button>
        </form>
      </div>
    </section>
  );
}

/* ---------- Addis Ababa place search and privacy-safe incident survey ---------- */
const ADDIS_CENTER = { lat: 8.9806, lon: 38.7578 };

export function MapPage({ t }) {
  const [query, setQuery] = useState("");
  const [mapEmbed, setMapEmbed] = useState(
    "https://www.openstreetmap.org/export/embed.html"
  );
  const [places, setPlaces] = useState([]);
  const [selected, setSelected] = useState(null);
  const [busy, setBusy] = useState(false);
  const [searchMessage, setSearchMessage] = useState("");
  const [form, setForm] = useState({ area: "", type: "", period: "" });
  const [previewed, setPreviewed] = useState(false);
  const lastSearch = useRef(0);
  const center = selected
    ? { lat: Number(selected.lat), lon: Number(selected.lon) }
    : ADDIS_CENTER;
  const pad = selected ? 0.006 : 0.1;
  const mapUrl = `${mapEmbed}?bbox=${center.lon - pad}%2C${
    center.lat - pad
  }%2C${center.lon + pad}%2C${center.lat + pad}&layer=mapnik${
    selected ? `&marker=${center.lat}%2C${center.lon}` : ""
  }`;

  async function searchPlace(e) {
    e.preventDefault();
    const term = query.trim();
    if (!term || term.length > 80) return;
    const now = Date.now();
    if (now - lastSearch.current < 1100) {
      setSearchMessage(t.mapSearchError);
      return;
    }
    lastSearch.current = now;
    setBusy(true);
    setSearchMessage("");
    setPlaces([]);
    setSelected(null);
    try {
      let config = {};
      try {
        config = await fetch("/map-config.json", { cache: "no-store" }).then(
          (r) => (r.ok ? r.json() : {})
        );
      } catch {
        /* use the documented OpenStreetMap default */
      }
      if (config.mapEmbed) setMapEmbed(config.mapEmbed);
      const endpoint =
        config.geocoder || "https://nominatim.openstreetmap.org/search";
      const url = new URL(endpoint);
      url.searchParams.set("format", "jsonv2");
      url.searchParams.set("limit", "5");
      url.searchParams.set("countrycodes", "et");
      url.searchParams.set("viewbox", "38.55,9.14,39.02,8.82");
      url.searchParams.set("bounded", "1");
      url.searchParams.set("q", `${term}, Addis Ababa, Ethiopia`);
      const response = await fetch(url, {
        headers: { "Accept-Language": document.documentElement.lang || "en" },
      });
      if (!response.ok) throw new Error("geocoder");
      const found = (await response.json()).filter(
        (item) =>
          Number(item.lat) >= 8.82 &&
          Number(item.lat) <= 9.14 &&
          Number(item.lon) >= 38.55 &&
          Number(item.lon) <= 39.02
      );
      setPlaces(found);
      if (found.length === 1) setSelected(found[0]);
      if (!found.length) setSearchMessage(t.mapSearchEmpty);
    } catch {
      setSearchMessage(t.mapSearchError);
    } finally {
      setBusy(false);
    }
  }

  function previewIncident(e) {
    e.preventDefault();
    setPreviewed(true);
  }

  return (
    <section className="page-wrap">
      <div className="page-heading">
        <span className="eyebrow">{t.mapEyebrow}</span>
        <h1>{t.mapTitle}</h1>
        <p>{t.mapIntro}</p>
      </div>
      <p className="demo-badge">{t.demoLabel}</p>
      <form className="place-search" onSubmit={searchPlace}>
        <label className="sr-only" htmlFor="place-search">
          {t.mapSearchPlaceholder}
        </label>
        <input
          id="place-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          maxLength={80}
          placeholder={t.mapSearchPlaceholder}
        />
        <button
          className="button button-primary"
          type="submit"
          disabled={busy || !query.trim()}
        >
          {busy ? t.mapSearching : t.mapSearchButton}
        </button>
      </form>
      {searchMessage && (
        <p className="map-feedback" role="status">
          {searchMessage}
        </p>
      )}
      {places.length > 1 && (
        <div className="place-results" aria-label={t.mapSelected}>
          {places.map((place) => (
            <button
              key={`${place.place_id}-${place.lat}`}
              onClick={() => setSelected(place)}
            >
              {place.display_name}
            </button>
          ))}
        </div>
      )}
      <div className="map-layout">
        <div className="map-frame">
          <iframe
            title={t.mapTitle}
            src={mapUrl}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <p className="map-note">
            <MapPin size={15} />
            {t.mapDefaultNote}{" "}
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noreferrer"
            >
              {t.mapAttribution}
              <ExternalLink size={12} />
            </a>
          </p>
        </div>
        <aside className="map-detail" aria-live="polite">
          <span className="layer-tag">{t.mapSelected}</span>
          <h2>{selected ? selected.display_name : t.mapTitle}</h2>
          <p>{t.mapNotConnected}</p>
        </aside>
      </div>
      <div className="contrib" id="incident-survey">
        <div className="contrib-form">
          <h2>{t.incidentSurveyTitle}</h2>
          <p className="contrib-warn">
            <Lock size={18} />
            <span>{t.incidentSurveyPrivacy}</span>
          </p>
          <form onSubmit={previewIncident}>
            <label>
              {t.incidentAreaLabel}
              <select
                required
                value={form.area}
                onChange={(e) => setForm({ ...form, area: e.target.value })}
              >
                <option value="" disabled>
                  {t.incidentAreaLabel}
                </option>
                {t.incidentAreaOptions.map((x, i) => (
                  <option key={x} value={i}>
                    {x}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t.incidentTypeLabel}
              <select
                required
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
              >
                <option value="" disabled>
                  {t.incidentTypeLabel}
                </option>
                {t.incidentTypeOptions.map((x, i) => (
                  <option key={x} value={i}>
                    {x}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t.incidentTimeLabel}
              <select
                required
                value={form.period}
                onChange={(e) => setForm({ ...form, period: e.target.value })}
              >
                <option value="" disabled>
                  {t.incidentTimeLabel}
                </option>
                {t.incidentTimeOptions.map((x, i) => (
                  <option key={x} value={i}>
                    {x}
                  </option>
                ))}
              </select>
            </label>
            <button className="button button-primary" type="submit">
              {t.incidentSubmit}
              <ArrowRight size={16} />
            </button>
          </form>
          {previewed && (
            <p className="thanks" role="status">
              <Shield size={16} />
              {t.incidentDemoReceipt}
            </p>
          )}
        </div>
        <div className="contrib-next">
          <h3>{t.mapSelected}</h3>
          <p>{t.mapNotConnected}</p>
          <p className="note">{t.incidentSurveyIntro}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Community education poll and moderated peer-learning guidance ---------- */
export function CommunitySurvey({ t }) {
  const [topic, setTopic] = useState("");
  const [activity, setActivity] = useState("");
  const [submitted, setSubmitted] = useState(false);
  return (
    <section className="community-survey">
      <div className="community-survey-head">
        <span className="eyebrow">{t.communitySurveyTitle}</span>
        <p>{t.communitySurveyIntro}</p>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
      >
        <label>
          {t.communitySurveyQ1}
          <select
            required
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          >
            <option value="" disabled>
              {t.communitySurveyQ1}
            </option>
            {t.communitySurveyTopics.map((x, i) => (
              <option key={x} value={i}>
                {x}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t.communitySurveyQ2}
          <select
            required
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
          >
            <option value="" disabled>
              {t.communitySurveyQ2}
            </option>
            {t.communitySurveyActivities.map((x, i) => (
              <option key={x} value={i}>
                {x}
              </option>
            ))}
          </select>
        </label>
        <button className="button button-primary" type="submit">
          {t.communitySurveySubmit}
          <ArrowRight size={16} />
        </button>
      </form>
      <p className="community-survey-note">
        <Lock size={15} />
        {t.communitySurveyPrivacy}
      </p>
      {submitted && (
        <p className="thanks" role="status">
          {t.communitySurveyThanks}
        </p>
      )}
      <div className="community-insights">
        <h2>{t.communityInsightsTitle}</h2>
        <div className="insight-grid">
          {t.communityInsights.map(([title, body]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Institution dashboard ---------- */
const NEEDS = [74, 68, 41, 33];
const Bar = ({ label, value }) => (
  <div className="bar-row">
    <div>
      <span>{label}</span>
      <b>{value}%</b>
    </div>
    <div className="bar-track">
      <span
        className={value < 40 ? "low" : value < 60 ? "mid" : ""}
        style={{ width: `${value}%` }}
      />
    </div>
  </div>
);

export function InstitutionPage({ t }) {
  const [title, setTitle] = useState(t.instProgDefault);
  const [date, setDate] = useState("");
  const [done, setDone] = useState("");
  return (
    <section className="page-wrap">
      <div className="page-heading">
        <span className="eyebrow">{t.instEyebrow}</span>
        <h1>{t.instTitle}</h1>
        <p>{t.instIntro}</p>
      </div>
      <p className="demo-badge">{t.demoLabel}</p>
      <div className="inst-grid">
        <article className="panel">
          <h2>{t.instNeedsTitle}</h2>
          {t.instNeeds.map((n, i) => (
            <Bar key={n} label={n} value={NEEDS[i]} />
          ))}
          <p className="note">{t.instNeedsNote}</p>
        </article>
        <article className="panel">
          <h2>{t.instRecTitle}</h2>
          <table>
            <thead>
              <tr>
                {t.instRecHead.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.instRecs.map((r) => (
                <tr key={r[0]}>
                  <td>{r[0]}</td>
                  <td>{r[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="note">{t.instRecNote}</p>
        </article>
        <article className="panel">
          <h2>{t.instImpactTitle}</h2>
          <Bar label={t.instBefore} value={45} />
          <Bar label={t.instAfter} value={72} />
          <p className="note">{t.instImpactNote}</p>
        </article>
        <article className="panel">
          <h2>{t.instReqTitle}</h2>
          <table>
            <thead>
              <tr>
                {t.instReqHead.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.instReqs.map((r, i) => (
                <tr key={r[0]}>
                  <td>{r[0]}</td>
                  <td>
                    <span
                      className={`status status-${["mid", "low", "ok"][i]}`}
                    >
                      {r[1]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
      </div>
      <article className="panel schedule">
        <h2>{t.instProgTitle}</h2>
        <div className="schedule-row">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            aria-label={t.instProgTitle}
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            aria-label={t.instProgDate}
          />
          <button
            className="button button-primary"
            onClick={() =>
              setDone(
                t.instProgDone
                  .replace("{title}", title)
                  .replace("{date}", date || t.instNoDate)
              )
            }
          >
            {t.instProgBtn}
          </button>
        </div>
        {done && (
          <p className="thanks" role="status">
            <Shield size={16} />
            {done}
          </p>
        )}
      </article>
    </section>
  );
}

export const moduleIcons = { MessageCircle, MapPin };

import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Intershipbox = ({
  role,
  stipend,
  duration,
  requirements,
  company,
  id,
  companyLogo, // optional prop if you want to show a logo
}) => {
  const navigate = useNavigate();
  const { token } = useContext(AuthContext);

  const [applied, setApplied] = useState(false);
  const [loading, setLoading] = useState(false); // UI-only loading state for Apply action
  const [expanded, setExpanded] = useState(false); // toggle long requirements
  const [error, setError] = useState(null);

  const precheck = async () => {
    try {
      const res = await fetch("http://localhost:4000/intern-apply", {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        method: "POST",
        body: JSON.stringify({ id }),
      });
      const result = await res.json();
      if (result.applied === true) setApplied(true);
    } catch (err) {
      // keep UX resilient — just set error for debugging if needed
      console.error("precheck error", err);
      setError("Unable to verify application state");
    }
  };

  useEffect(() => {
    if (token) precheck();
    else navigate("/intern-login");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, id]);

  const check = async () => {
    if (!token) return navigate("/intern-login");
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("http://localhost:4000/apply", {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        method: "POST",
        body: JSON.stringify({ id }),
      });
      const result = await res.json();

      if (result.cv === false) {
        navigate("/upload-resume");
        alert("Upload resume first");
      }

      if (result.remark) {
        setApplied(true);
      }
    } catch (err) {
      console.error("apply error", err);
      setError("Something went wrong. Try again.");
      alert("Something went wrong. Check console.");
    } finally {
      setLoading(false);
    }
  };

  // Requirements preview helper
  const MAX_PREVIEW = 220;
  const isLong = requirements && requirements.length > MAX_PREVIEW;
  const previewText = isLong && !expanded ? requirements.slice(0, MAX_PREVIEW).trim() + "…" : requirements;

  return (
    <article
      className="group bg-white/6 backdrop-blur-sm border border-white/10 text-white rounded-2xl shadow-md p-6 w-full max-w-3xl mx-auto transition-transform duration-300 hover:-translate-y-1"
      aria-live="polite"
    >
      {/* Header */}
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 w-500px">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-white/8 flex-shrink-0 flex items-center justify-center overflow-hidden border border-white/6">
            {companyLogo ? (
              <img src={companyLogo} alt={`${company} logo`} className="w-full h-full object-cover" />
            ) : (
              // fallback simple building icon
              <svg className="w-8 h-8 text-cyan-300" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M3 21V7a1 1 0 0 1 1-1h5v15H3z" />
                <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M9 21V3h11v18H9z" />
                <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M13 7h4M13 11h4M13 15h4" />
              </svg>
            )}
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-cyan-300">{company}</h2>
            <p className="text-xs text-gray-300 mt-1">Exciting opportunity · {role}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* status badge */}
          <span
            className={`text-xs font-semibold px-3 py-1 rounded-full ${
              applied ? "bg-emerald-400 text-black" : "bg-white/5 text-gray-200"
            }`}
            aria-label={applied ? "You have applied" : "Open for applications"}
            role="status"
          >
            {applied ? "Applied" : "Open"}
          </span>
        </div>
      </header>

      {/* Meta chips */}
      <section className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
        <div className="flex items-center gap-2 bg-white/3 p-2 rounded-lg">
          <svg className="w-4 h-4 text-cyan-300" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M12 2v20M5 7h14" />
          </svg>
          <span className="text-gray-200"><strong className="text-white">Role:</strong> {role}</span>
        </div>

        <div className="flex items-center gap-2 bg-white/3 p-2 rounded-lg">
          <svg className="w-4 h-4 text-cyan-300" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z" />
            <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M5 20c0-4 3-7 7-7s7 3 7 7" />
          </svg>
          <span className="text-gray-200"><strong className="text-white">Stipend:</strong> {stipend}</span>
        </div>

        <div className="flex items-center gap-2 bg-white/3 p-2 rounded-lg">
          <svg className="w-4 h-4 text-cyan-300" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M6 2v6h12V2M6 22h12" />
          </svg>
          <span className="text-gray-200"><strong className="text-white">Duration:</strong> {duration}</span>
        </div>
      </section>

      {/* Requirements */}
      <section className="mt-5">
        <h3 className="text-sm font-medium text-cyan-200 mb-2">Requirements</h3>
        <p className="text-sm text-gray-300 leading-relaxed">
          {previewText}
          {isLong && (
            <button
              onClick={() => setExpanded((s) => !s)}
              className="ml-2 text-xs text-yellow-400 underline hover:text-yellow-300"
              aria-expanded={expanded}
            >
              {expanded ? "Show less" : "Show more"}
            </button>
          )}
        </p>
      </section>

      {/* error message (non-blocking) */}
      {error && <p className="mt-4 text-xs text-red-400">{error}</p>}

      {/* Apply button */}
      <footer className="mt-6">
        <button
          onClick={check}
          disabled={applied || loading}
          aria-disabled={applied || loading}
          aria-pressed={applied}
          className={`w-full flex items-center justify-center gap-3 py-3 rounded-lg font-semibold transition
            ${applied ? "bg-gray-600 text-white cursor-not-allowed" : "bg-cyan-500 hover:bg-cyan-600 text-black"}
            ${loading ? "opacity-90" : "opacity-100"}`}
          title={applied ? "You already applied" : "Apply for this internship"}
        >
          {loading ? (
            <>
              <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Applying…</span>
            </>
          ) : applied ? (
            <>
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span>Applied</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
              </svg>
              <span>Apply Now</span>
            </>
          )}
        </button>
      </footer>
    </article>
  );
};

export default Intershipbox;

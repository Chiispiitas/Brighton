"use strict";
/* ==============================================
     Brighton Live Progress
     Made by: David Santana
============================================== */

(() => {
  const App = window.BrightonApp || {};
  const config = window.BRIGHTON_SITE_CONFIG || {};
  const apiBase = String(config.API_BASE_URL || "").replace(/\/$/, "");
  const intervalMs = Number(config.LIVE_PROGRESS_INTERVAL_MS) || 30000;
  const defaultTouchDelayMs = Number(config.LIVE_PROGRESS_TOUCH_DELAY_MS) || 8000;

  /* ---------------------------------------------- 
  CREATE 
  ---------------------------------------------- */
  function create(options) {
    let timer = null;
    let touchTimer = null;
    const touchDelayMs = Number(options.touchDelayMs) || defaultTouchDelayMs;
    let running = false;
    let lastStatus = "waiting";
    const badge = createBadge();

    function showConnectionStatus() {
      badge.textContent = running && !navigator.onLine ? "Offline" : "";
    }

    /* ---------------------------------------------- 
    START 
    ---------------------------------------------- */
    function start() {
      if (running) return;
      running = true;
      showConnectionStatus();
      send("in_progress");
      timer = window.setInterval(() => send("in_progress"), intervalMs);
    }

    /* ---------------------------------------------- 
    TOUCH 
    ---------------------------------------------- */
    function touch() {
      if (!running || lastStatus === "submitted") return;
      window.clearTimeout(touchTimer);
      touchTimer = window.setTimeout(() => send("in_progress"), touchDelayMs);
    }

    /* ---------------------------------------------- 
    MARK SUBMITTED 
    ---------------------------------------------- */
    async function markSubmitted(extra = {}) {
      lastStatus = "submitted";
      window.clearTimeout(touchTimer);
      window.clearInterval(timer);
      await send("submitted", extra);
      stop();
    }

    /* ---------------------------------------------- 
    STOP 
    ---------------------------------------------- */
    function stop() {
      running = false;
      showConnectionStatus();
      window.clearTimeout(touchTimer);
      window.clearInterval(timer);
    }

    /* ---------------------------------------------- 
    SEND 
    ---------------------------------------------- */
    async function send(status, extra = {}) {
      lastStatus = status;
      if (!apiBase || apiBase.includes("YOUR-WIX")) return;
      if (!navigator.onLine) {
        showConnectionStatus();
        return;
      }

      try {
        const snapshot = typeof options.getProgress === "function" ? options.getProgress() : {};
        const payload = buildPayload(options, snapshot, status, extra);
        const response = await fetch(`${apiBase}/updateProgress`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok || data.success === false) throw new Error(data.error || `HTTP ${response.status}`);
      } catch (error) {
        console.warn("Could not update exam progress", error);
      }
    }

    window.addEventListener("online", () => {
      showConnectionStatus();
      if (running) send(lastStatus === "submitted" ? "submitted" : "in_progress");
    });
    window.addEventListener("offline", showConnectionStatus);
    document.addEventListener("visibilitychange", () => { if (!document.hidden && running) send(lastStatus === "submitted" ? "submitted" : "in_progress"); });

    return { start, touch, markSubmitted, stop };
  }

  /* ---------------------------------------------- 
  BUILD PAYLOAD 
  ---------------------------------------------- */
  function buildPayload(options, snapshot, status, extra) {
    const studentName = String(snapshot.studentName || options.studentName || "").trim();
    const classId = normalizeClassCode(snapshot.classId || options.classId || "");
    const startedAt = snapshot.startedAt || options.startedAt || new Date().toISOString();
    const progressId = snapshot.progressId || makeProgressId(options.examId, classId, studentName, startedAt);
    return {
      progressId,
      examId: options.examId,
      examTitle: options.examTitle || options.examId,
      skill: options.skill || "",
      level: options.level || "",
      studentName,
      classId,
      status,
      startedAt,
      lastSeenAt: new Date().toISOString(),
      currentPart: snapshot.currentPart || "",
      currentQuestion: snapshot.currentQuestion || "",
      answeredCount: Number(snapshot.answeredCount) || 0,
      totalQuestions: Number(snapshot.totalQuestions) || 0,
      progressPercent: Number(snapshot.progressPercent) || 0,
      timeSpentSeconds: Number(snapshot.timeSpentSeconds) || 0,
      answers: snapshot.answers || {},
      answerList: Array.isArray(snapshot.answerList) ? snapshot.answerList : [],
      writingSamples: Array.isArray(snapshot.writingSamples) ? snapshot.writingSamples : [],
      part2SelectedQuestion: snapshot.part2SelectedQuestion || "",
      part2Drafts: Array.isArray(snapshot.part2Drafts) ? snapshot.part2Drafts : [],
      flagged: Array.isArray(snapshot.flagged) ? snapshot.flagged : [],
      notes: snapshot.notes || "",
      submittedAt: extra.submittedAt || "",
      submissionId: extra.submissionId || ""
    };
  }



  /* ---------------------------------------------- 
  NORMALIZE CLASS CODE 
  ---------------------------------------------- */
  function normalizeClassCode(value) {
    return App.normalizeClassCode ? App.normalizeClassCode(value) : String(value || "").trim().toUpperCase();
  }

  /* ---------------------------------------------- 
  MAKE PROGRESS ID 
  ---------------------------------------------- */
  function makeProgressId(examId, classId, studentName, startedAt) {
    const base = `${examId}_${classId}_${studentName}_${startedAt}`;
    return App.makeSlug ? App.makeSlug(base, 120) : base.toLowerCase().replace(/[^a-z0-9]+/g, "_").slice(0, 120);
  }

  /* ---------------------------------------------- 
  CREATE BADGE 
  ---------------------------------------------- */
  function createBadge() {
    let badge = document.querySelector("#connectionStatus");
    if (badge) return badge;
    badge = document.createElement("div");
    badge.id = "connectionStatus";
    badge.className = "connection-status";
    badge.setAttribute("role", "status");
    const right = document.querySelector(".top-header .header-right");
    if (right) right.prepend(badge);
    else document.body.appendChild(badge);
    return badge;
  }

  window.BrightonLiveProgress = { create };
})();

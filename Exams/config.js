"use strict";
/* ==============================================
     Brighton English School
     Made by: David Santana
============================================== */

window.BRIGHTON_SITE_CONFIG = {
  API_BASE_URL: "https://headless-yvtolzojmbe-chiispiitas-140b.wix-site-host.com/api/assessment",
  SCHOOL_NAME: "Brighton English School",
  LIVE_PROGRESS_INTERVAL_MS: 30000,
  LIVE_PROGRESS_TOUCH_DELAY_MS: 8000,
  DASHBOARD_PROGRESS_REFRESH_MS: 20000,
  PROGRESS_STALE_SECONDS: 90,

  FALLBACK_TESTS: [
    {"testId":"brighton-a1-units-1-2-variation-1","title":"A1 Units 1–2 Test · Variation B","level":"A1","unitRange":"1-2","isActive":true,"totalQuestions":40,"maxScore":40,"relativeUrl":"tests/a1-units-1-2-variation-1/index.html","parentTestId":"brighton-a1-units-1-2","variationLabel":"Variation B"},
    {"testId":"brighton-a1-units-1-4-variation-1","title":"A1 Units 1–4 Test · Variation B","level":"A1","unitRange":"1-4","isActive":true,"totalQuestions":80,"maxScore":80,"relativeUrl":"tests/a1-units-1-4-variation-1/index.html","parentTestId":"brighton-a1-units-1-4","variationLabel":"Variation B"},
    {"testId":"brighton-a1-units-5-6-variation-1","title":"A1 Units 5–6 Test · Variation B","level":"A1","unitRange":"5-6","isActive":true,"totalQuestions":40,"maxScore":40,"relativeUrl":"tests/a1-units-5-6-variation-1/index.html","parentTestId":"brighton-a1-units-5-6","variationLabel":"Variation B"},
    {"testId":"brighton-a1-units-5-7-variation-1","title":"A1 Units 5–7 Test · Variation B","level":"A1","unitRange":"5-7","isActive":true,"totalQuestions":80,"maxScore":80,"relativeUrl":"tests/a1-units-5-7-variation-1/index.html","parentTestId":"brighton-a1-units-5-7","variationLabel":"Variation B"},
    {"testId":"brighton-a1-units-9-10-variation-1","title":"A1 Units 9–10 Test · Variation B","level":"A1","unitRange":"9-10","isActive":true,"totalQuestions":40,"maxScore":40,"relativeUrl":"tests/a1-units-9-10-variation-1/index.html","parentTestId":"brighton-a1-units-9-10","variationLabel":"Variation B"},
    {"testId":"brighton-a2-units-1-2-variation-1","title":"A2 Units 1–2 Test · Variation B","level":"A2","unitRange":"1-2","isActive":true,"totalQuestions":40,"maxScore":40,"relativeUrl":"tests/a2-units-1-2-variation-1/index.html","parentTestId":"brighton-a2-units-1-2","variationLabel":"Variation B"},
    {"testId":"brighton-a2-units-1-4-variation-1","title":"A2 Units 1–4 Test · Variation B","level":"A2","unitRange":"1-4","isActive":true,"totalQuestions":80,"maxScore":80,"relativeUrl":"tests/a2-units-1-4-variation-1/index.html","parentTestId":"brighton-a2-units-1-4","variationLabel":"Variation B"},
    {"testId":"brighton-a2-units-5-6-variation-1","title":"A2 Units 5–6 Test · Variation B","level":"A2","unitRange":"5-6","isActive":true,"totalQuestions":40,"maxScore":40,"relativeUrl":"tests/a2-units-5-6-variation-1/index.html","parentTestId":"brighton-a2-units-5-6","variationLabel":"Variation B"},
    {"testId":"brighton-a2-units-5-8-variation-1","title":"A2 Units 5–8 Test · Variation B","level":"A2","unitRange":"5-8","isActive":true,"totalQuestions":80,"maxScore":80,"relativeUrl":"tests/a2-units-5-8-variation-1/index.html","parentTestId":"brighton-a2-units-5-8","variationLabel":"Variation B"},
    {"testId":"brighton-a2-units-9-10-variation-1","title":"A2 Units 9–10 Test · Variation B","level":"A2","unitRange":"9-10","isActive":true,"totalQuestions":40,"maxScore":40,"relativeUrl":"tests/a2-units-9-10-variation-1/index.html","parentTestId":"brighton-a2-units-9-10","variationLabel":"Variation B"},
    {"testId":"brighton-a2-units-9-12-variation-1","title":"A2 Units 9–12 Test · Variation B","level":"A2","unitRange":"9-12","isActive":true,"totalQuestions":80,"maxScore":80,"relativeUrl":"tests/a2-units-9-12-variation-1/index.html","parentTestId":"brighton-a2-units-9-12","variationLabel":"Variation B"},
    {"testId":"brighton-b1-units-1-4-variation-1","title":"B1 Units 1–4 Test · Variation B","level":"B1","unitRange":"1-4","isActive":true,"totalQuestions":80,"maxScore":80,"relativeUrl":"tests/b1-units-1-4-variation-1/index.html","parentTestId":"brighton-b1-units-1-4","variationLabel":"Variation B"},
    {"testId":"brighton-b1-units-5-6-variation-1","title":"B1 Units 5–6 Test · Variation B","level":"B1","unitRange":"5-6","isActive":true,"totalQuestions":40,"maxScore":40,"relativeUrl":"tests/b1-units-5-6-variation-1/index.html","parentTestId":"brighton-b1-units-5-6","variationLabel":"Variation B"},
    {"testId":"brighton-b1-units-5-8-variation-1","title":"B1 Units 5–8 Test · Variation B","level":"B1","unitRange":"5-8","isActive":true,"totalQuestions":80,"maxScore":80,"relativeUrl":"tests/b1-units-5-8-variation-1/index.html","parentTestId":"brighton-b1-units-5-8","variationLabel":"Variation B"},
    {"testId":"brighton-b1-units-9-10-variation-1","title":"B1 Units 9–10 Test · Variation B","level":"B1","unitRange":"9-10","isActive":true,"totalQuestions":40,"maxScore":40,"relativeUrl":"tests/b1-units-9-10-variation-1/index.html","parentTestId":"brighton-b1-units-9-10","variationLabel":"Variation B"},
    {"testId":"brighton-b1-units-9-12-variation-1","title":"B1 Units 9–12 Test · Variation B","level":"B1","unitRange":"9-12","isActive":true,"totalQuestions":80,"maxScore":80,"relativeUrl":"tests/b1-units-9-12-variation-1/index.html","parentTestId":"brighton-b1-units-9-12","variationLabel":"Variation B"},
    {"testId":"brighton-b1plus-units-1-2-variation-1","title":"B1+ Units 1–2 Test · Variation B","level":"B1+","unitRange":"1-2","isActive":true,"totalQuestions":40,"maxScore":40,"relativeUrl":"tests/b1plus-units-1-2-variation-1/index.html","parentTestId":"brighton-b1plus-units-1-2","variationLabel":"Variation B"},
    {"testId":"brighton-b1plus-units-1-4-variation-1","title":"B1+ Units 1–4 Test · Variation B","level":"B1+","unitRange":"1-4","isActive":true,"totalQuestions":80,"maxScore":80,"relativeUrl":"tests/b1plus-units-1-4-variation-1/index.html","parentTestId":"brighton-b1plus-units-1-4","variationLabel":"Variation B"},
    {"testId":"brighton-b1plus-units-5-6-variation-1","title":"B1+ Units 5–6 Test · Variation B","level":"B1+","unitRange":"5-6","isActive":true,"totalQuestions":40,"maxScore":40,"relativeUrl":"tests/b1plus-units-5-6-variation-1/index.html","parentTestId":"brighton-b1plus-units-5-6","variationLabel":"Variation B"},
    {"testId":"brighton-b1plus-units-5-8-variation-1","title":"B1+ Units 5–8 Test · Variation B","level":"B1+","unitRange":"5-8","isActive":true,"totalQuestions":80,"maxScore":80,"relativeUrl":"tests/b1plus-units-5-8-variation-1/index.html","parentTestId":"brighton-b1plus-units-5-8","variationLabel":"Variation B"},
    {"testId":"brighton-b1plus-units-9-10-variation-1","title":"B1+ Units 9–10 Test · Variation B","level":"B1+","unitRange":"9-10","isActive":true,"totalQuestions":40,"maxScore":40,"relativeUrl":"tests/b1plus-units-9-10-variation-1/index.html","parentTestId":"brighton-b1plus-units-9-10","variationLabel":"Variation B"},
    {"testId":"brighton-b1plus-units-9-12-variation-1","title":"B1+ Units 9–12 Test · Variation B","level":"B1+","unitRange":"9-12","isActive":true,"totalQuestions":80,"maxScore":80,"relativeUrl":"tests/b1plus-units-9-12-variation-1/index.html","parentTestId":"brighton-b1plus-units-9-12","variationLabel":"Variation B"},
    {"testId":"brighton-b2-units-1-2-variation-1","title":"B2 Units 1–2 Test · Variation B","level":"B2","unitRange":"1-2","isActive":true,"totalQuestions":40,"maxScore":40,"relativeUrl":"tests/b2-units-1-2-variation-1/index.html","parentTestId":"brighton-b2-units-1-2","variationLabel":"Variation B"},
    {"testId":"brighton-b2-units-1-4-variation-1","title":"B2 Units 1–4 Test · Variation B","level":"B2","unitRange":"1-4","isActive":true,"totalQuestions":70,"maxScore":70,"relativeUrl":"tests/b2-units-1-4-variation-1/index.html","parentTestId":"brighton-b2-units-1-4","variationLabel":"Variation B"},
    {"testId":"brighton-b2-units-5-6-variation-1","title":"B2 Units 5–6 Test · Variation B","level":"B2","unitRange":"5-6","isActive":true,"totalQuestions":40,"maxScore":40,"relativeUrl":"tests/b2-units-5-6-variation-1/index.html","parentTestId":"brighton-b2-units-5-6","variationLabel":"Variation B"},
    {"testId":"brighton-b2-units-5-8-variation-1","title":"B2 Units 5–8 Test · Variation B","level":"B2","unitRange":"5-8","isActive":true,"totalQuestions":70,"maxScore":70,"relativeUrl":"tests/b2-units-5-8-variation-1/index.html","parentTestId":"brighton-b2-units-5-8","variationLabel":"Variation B"},
    {"testId":"brighton-b2-units-9-10-variation-1","title":"B2 Units 9–10 Test · Variation B","level":"B2","unitRange":"9-10","isActive":true,"totalQuestions":40,"maxScore":40,"relativeUrl":"tests/b2-units-9-10-variation-1/index.html","parentTestId":"brighton-b2-units-9-10","variationLabel":"Variation B"},
    {"testId":"brighton-b2-units-9-12-variation-1","title":"B2 Units 9–12 Test · Variation B","level":"B2","unitRange":"9-12","isActive":true,"totalQuestions":70,"maxScore":70,"relativeUrl":"tests/b2-units-9-12-variation-1/index.html","parentTestId":"brighton-b2-units-9-12","variationLabel":"Variation B"},
    {"testId":"brighton-b1-units-1-2-variation-1","title":"B1 Units 1–2 Test · Variation 1","level":"B1","unitRange":"1-2","isActive":true,"totalQuestions":40,"maxScore":40,"relativeUrl":"tests/b1-units-1-2-variation-1/index.html"},
    { testId: "brighton-a1-units-1-2", title: "A1 Units 1–2 Test", level: "A1", unitRange: "1-2", isActive: true, totalQuestions: 40, maxScore: 40, relativeUrl: "tests/a1-units-1-2/index.html" },
    { testId: "brighton-a1-units-1-4", title: "A1 Units 1–4 Test", level: "A1", unitRange: "1-4", isActive: true, totalQuestions: 80, maxScore: 80, relativeUrl: "tests/a1-units-1-4/index.html" },
    { testId: "brighton-a1-units-5-6", title: "A1 Units 5–6 Test", level: "A1", unitRange: "5-6", isActive: true, totalQuestions: 40, maxScore: 40, relativeUrl: "tests/a1-units-5-6/index.html" },
    { testId: "brighton-a1-units-5-7", title: "A1 Units 5–7 Test", level: "A1", unitRange: "5-7", isActive: true, totalQuestions: 80, maxScore: 80, relativeUrl: "tests/a1-units-5-7/index.html" },
    { testId: "brighton-a1-units-9-10", title: "A1 Units 9–10 Test", level: "A1", unitRange: "9-10", isActive: true, totalQuestions: 40, maxScore: 40, relativeUrl: "tests/a1-units-9-10/index.html" },

    { testId: "brighton-a2-units-1-2", title: "A2 Units 1–2 Test", level: "A2", unitRange: "1-2", isActive: true, totalQuestions: 40, maxScore: 40, relativeUrl: "tests/a2-units-1-2/index.html" },
    { testId: "brighton-a2-units-1-4", title: "A2 Units 1–4 Test", level: "A2", unitRange: "1-4", isActive: true, totalQuestions: 80, maxScore: 80, relativeUrl: "tests/a2-units-1-4/index.html" },
    { testId: "brighton-a2-units-5-6", title: "A2 Units 5–6 Test", level: "A2", unitRange: "5-6", isActive: true, totalQuestions: 40, maxScore: 40, relativeUrl: "tests/a2-units-5-6/index.html" },
    { testId: "brighton-a2-units-5-8", title: "A2 Units 5–8 Test", level: "A2", unitRange: "5-8", isActive: true, totalQuestions: 80, maxScore: 80, relativeUrl: "tests/a2-units-5-8/index.html" },
    { testId: "brighton-a2-units-9-10", title: "A2 Units 9–10 Test", level: "A2", unitRange: "9-10", isActive: true, totalQuestions: 40, maxScore: 40, relativeUrl: "tests/a2-units-9-10/index.html" },
    { testId: "brighton-a2-units-9-12", title: "A2 Units 9–12 Test", level: "A2", unitRange: "9-12", isActive: true, totalQuestions: 80, maxScore: 80, relativeUrl: "tests/a2-units-9-12/index.html" },

    { testId: "brighton-b1-units-1-2", title: "B1 Units 1–2 Test", level: "B1", unitRange: "1-2", isActive: true, totalQuestions: 40, maxScore: 40, relativeUrl: "tests/b1-units-1-2/index.html" },
    { testId: "brighton-b1-units-1-4", title: "B1 Units 1–4 Test", level: "B1", unitRange: "1-4", isActive: true, totalQuestions: 80, maxScore: 80, relativeUrl: "tests/b1-units-1-4/index.html" },
    { testId: "brighton-b1-units-5-6", title: "B1 Units 5–6 Test", level: "B1", unitRange: "5-6", isActive: true, totalQuestions: 40, maxScore: 40, relativeUrl: "tests/b1-units-5-6/index.html" },
    { testId: "brighton-b1-units-5-8", title: "B1 Units 5–8 Test", level: "B1", unitRange: "5-8", isActive: true, totalQuestions: 80, maxScore: 80, relativeUrl: "tests/b1-units-5-8/index.html" },
    { testId: "brighton-b1-units-9-10", title: "B1 Units 9–10 Test", level: "B1", unitRange: "9-10", isActive: true, totalQuestions: 40, maxScore: 40, relativeUrl: "tests/b1-units-9-10/index.html" },
    { testId: "brighton-b1-units-9-12", title: "B1 Units 9–12 Test", level: "B1", unitRange: "9-12", isActive: true, totalQuestions: 80, maxScore: 80, relativeUrl: "tests/b1-units-9-12/index.html" },

    { testId: "brighton-b1plus-units-1-2", title: "B1+ Units 1–2 Test", level: "B1+", unitRange: "1-2", isActive: true, totalQuestions: 40, maxScore: 40, relativeUrl: "tests/b1plus-units-1-2/index.html" },
    { testId: "brighton-b1plus-units-1-4", title: "B1+ Units 1–4 Test", level: "B1+", unitRange: "1-4", isActive: true, totalQuestions: 80, maxScore: 80, relativeUrl: "tests/b1plus-units-1-4/index.html" },
    { testId: "brighton-b1plus-units-5-6", title: "B1+ Units 5–6 Test", level: "B1+", unitRange: "5-6", isActive: true, totalQuestions: 40, maxScore: 40, relativeUrl: "tests/b1plus-units-5-6/index.html" },
    { testId: "brighton-b1plus-units-5-8", title: "B1+ Units 5–8 Test", level: "B1+", unitRange: "5-8", isActive: true, totalQuestions: 80, maxScore: 80, relativeUrl: "tests/b1plus-units-5-8/index.html" },
    { testId: "brighton-b1plus-units-9-10", title: "B1+ Units 9–10 Test", level: "B1+", unitRange: "9-10", isActive: true, totalQuestions: 40, maxScore: 40, relativeUrl: "tests/b1plus-units-9-10/index.html" },
    { testId: "brighton-b1plus-units-9-12", title: "B1+ Units 9–12 Test", level: "B1+", unitRange: "9-12", isActive: true, totalQuestions: 80, maxScore: 80, relativeUrl: "tests/b1plus-units-9-12/index.html" },

    { testId: "brighton-b2-units-1-2", title: "B2 Units 1–2 Test", level: "B2", unitRange: "1-2", isActive: true, totalQuestions: 40, maxScore: 40, relativeUrl: "tests/b2-units-1-2/index.html" },
    { testId: "brighton-b2-units-1-4", title: "B2 Units 1–4 Test", level: "B2", unitRange: "1-4", isActive: true, totalQuestions: 70, maxScore: 70, relativeUrl: "tests/b2-units-1-4/index.html" },
    { testId: "brighton-b2-units-5-6", title: "B2 Units 5–6 Test", level: "B2", unitRange: "5-6", isActive: true, totalQuestions: 40, maxScore: 40, relativeUrl: "tests/b2-units-5-6/index.html" },
    { testId: "brighton-b2-units-5-8", title: "B2 Units 5–8 Test", level: "B2", unitRange: "5-8", isActive: true, totalQuestions: 70, maxScore: 70, relativeUrl: "tests/b2-units-5-8/index.html" },
    { testId: "brighton-b2-units-9-10", title: "B2 Units 9–10 Test", level: "B2", unitRange: "9-10", isActive: true, totalQuestions: 40, maxScore: 40, relativeUrl: "tests/b2-units-9-10/index.html" },
    { testId: "brighton-b2-units-9-12", title: "B2 Units 9–12 Test", level: "B2", unitRange: "9-12", isActive: true, totalQuestions: 70, maxScore: 70, relativeUrl: "tests/b2-units-9-12/index.html" }
  ],

  FALLBACK_EXAMS: [
    {"examId":"brighton-b2-first-rue","title":"B2 First — Reading and Use of English","level":"B2","skill":"Reading and Use of English","description":"Paper 1. Seven parts, 52 questions. Allow 75 minutes.","isActive":true,"totalQuestions":52,"maxScore":70,"relativeUrl":"exams/b2-first-rue/index.html","shareUrl":"https://exams.bebrighton.net/Exams/exams/b2-first-rue/","iframeUrl":"https://exams.bebrighton.net/Exams/exams/b2-first-rue/"},
    {"examId":"brighton-b2-first-writing","title":"B2 First — Writing","level":"B2","skill":"Writing","description":"Paper 2. One compulsory essay and one optional task. Allow 80 minutes.","isActive":true,"totalQuestions":4,"maxScore":40,"relativeUrl":"exams/b2-first-writing/index.html","shareUrl":"https://exams.bebrighton.net/Exams/exams/b2-first-writing/","iframeUrl":"https://exams.bebrighton.net/Exams/exams/b2-first-writing/"},
    {"examId":"brighton-b2-first-listening-test6","title":"B2 First — Listening","level":"B2","skill":"Listening","description":"Paper 3. Exam Essentials Practice Tests 1, Test 6. Four parts, 30 questions, with the original book recording.","isActive":true,"totalQuestions":30,"maxScore":30,"shareUrl":"https://exams.bebrighton.net/Exams/exams/b2-first-listening-test6/","iframeUrl":"https://exams.bebrighton.net/Exams/exams/b2-first-listening-test6/","relativeUrl":"exams/b2-first-listening-test6/index.html"},
    {"examId":"brighton-b2-writing-variation-1","title":"B2 Writing Practice","level":"B2","skill":"Writing","description":"B2 First-style variation: practical-skills essay and a choice of article, email or review. Write 140–190 words per answer.","isActive":true,"totalQuestions":4,"maxScore":40,"shareUrl":"https://exams.bebrighton.net/Exams/exams/b2-writing-variation-1/","iframeUrl":"https://exams.bebrighton.net/Exams/exams/b2-writing-variation-1/","relativeUrl":"exams/b2-writing-variation-1/index.html"},
    {"examId": "brighton-b1-reading-final", "title": "Brighton B1 Reading Final Exam", "level": "B1", "skill": "Reading", "description": "Six-part original B1 Reading exam using Personal Best B1 Units 1–8 vocabulary.", "isActive": true, "totalQuestions": 32, "maxScore": 32, "relativeUrl": "exams/b1-reading/index.html"},
    {"examId": "brighton-b1-listening-final", "title": "Brighton B1 Listening Final Exam", "level": "B1", "skill": "Listening", "description": "Four-part original B1 Listening exam with picture choices and a complete repeated recording. Personal Best B1 Units 1–8.", "isActive": true, "totalQuestions": 25, "maxScore": 25, "relativeUrl": "exams/b1-listening/index.html"},
    {"examId": "brighton-b1-writing-final", "title": "Brighton B1 Writing Final Exam", "level": "B1", "skill": "Writing", "description": "B1 picture descriptions, email and story, with suggested AI scores and teacher review. Personal Best B1 Units 1–8.", "isActive": true, "totalQuestions": 4, "maxScore": 30, "relativeUrl": "exams/b1-writing/index.html"},
    {"examId":"brighton-b2-listening-practice-3","title":"B2 Listening Practice","level":"B2","skill":"Listening","description":"Four-part B2 First listening practice based on Cambridge First Practice Tests 1, Test 3.","isActive":true,"totalQuestions":30,"maxScore":30,"relativeUrl":"exams/b2-listening-practice-3/index.html"},
    { examId: "brighton-a1-listening-final", title: "A1 Listening Exam", level: "A1", skill: "Listening", description: "Movers-based Listening final exam.", isActive: true, totalQuestions: 25, maxScore: 25, relativeUrl: "exams/a1-listening/index.html" },
    { examId: "brighton-a1-rw-final", title: "Brighton A1 Reading and Writing Final Exam", level: "A1", skill: "Reading and Writing", description: "Movers-based Reading and Writing final exam.", isActive: true, totalQuestions: 35, maxScore: 39, relativeUrl: "exams/a1-rw/index.html" },
    { examId: "brighton-b2-rue-final", title: "B2 Reading and Use of English Final Exam", level: "B2", skill: "Reading and Use of English", description: "Seven-part B2 First-style Reading and Use of English final exam.", isActive: true, totalQuestions: 52, maxScore: 70, relativeUrl: "exams/b2-rue/index.html" },
    { examId: "brighton-b2-rue-practice-4", title: "B2 Reading and Use of English Practice", level: "B2", skill: "Reading and Use of English", description: "Seven-part B2 First-style Reading and Use of English practice test.", isActive: true, totalQuestions: 52, maxScore: 70, relativeUrl: "exams/b2-rue-practice-4/index.html" },
    { examId: "brighton-a2-rw-final", title: "Brighton A2 Reading and Writing Final Exam", level: "A2", skill: "Reading and Writing", description: "Seven-part A2 Key-style Reading and Writing final exam.", isActive: true, totalQuestions: 32, maxScore: 60, relativeUrl: "exams/a2-rw/index.html" },
    { examId: "brighton-a2-listening-final", title: "Brighton A2 Listening Final Exam", level: "A2", skill: "Listening", description: "Five-part A2 Key-style Listening final exam using one audio file.", isActive: true, totalQuestions: 25, maxScore: 25, relativeUrl: "exams/a2-listening/index.html" },
    { examId: "brighton-b2-listening-final", title: "B2 Listening Final Exam", level: "B2", skill: "Listening", description: "Four-part B2 First-style Listening final exam using one audio file.", isActive: true, totalQuestions: 30, maxScore: 30, relativeUrl: "exams/b2-listening/index.html" },
    { examId: "brighton-b2-writing-final", title: "Brighton B2 Writing Final Exam", level: "B2", skill: "Writing", description: "Two-part B2 First-style Writing final exam with a compulsory essay and one choice task.", isActive: true, totalQuestions: 4, maxScore: 40, relativeUrl: "exams/b2-writing/index.html" },
    { examId: "brighton-b1plus-reading-final", title: "Brighton B1+ Reading Final Exam", level: "B1+", skill: "Reading", description: "Six-part Brighton B1+ Reading final exam.", isActive: true, totalQuestions: 32, maxScore: 32, relativeUrl: "exams/b1plus-reading/index.html" },
    { examId: "brighton-b1plus-listening-final", title: "Brighton B1+ Listening Final Exam", level: "B1+", skill: "Listening", description: "Four-part B1 Preliminary-style Listening final exam.", isActive: true, totalQuestions: 25, maxScore: 25, relativeUrl: "exams/b1plus-listening/index.html" },
    { examId: "brighton-b1plus-writing-final", title: "Brighton B1+ Writing Final Exam", level: "B1+", skill: "Writing", description: "Three-part Brighton Intermediate writing exam with picture descriptions, an email and a story.", isActive: true, totalQuestions: 4, maxScore: 30, relativeUrl: "exams/b1plus-writing/index.html" }
  ]
};

/* ----------------------------------------------
   Student test safety and review controls
   ---------------------------------------------- */
(() => {
  if (!/\/Exams\/tests\/[^/]+\/?(?:index\.html)?$/i.test(window.location.pathname)) return;
  const RETRY_SESSION_KEY = "brighton-test-retry-pending";

  function getTestData() { return window.BRIGHTON_TEST_DATA || null; }

  function lockStudentNavigation() {
    // The Tests menu and Assessment Home are teacher-facing surfaces.
    document.querySelectorAll('.student-form a[href="../../tests.html"]').forEach((link) => link.remove());

    document.querySelectorAll('.test-brand[href="../../tests.html"]').forEach((link) => {
      link.removeAttribute("href");
      link.removeAttribute("aria-label");
      link.setAttribute("tabindex", "-1");
      link.style.cursor = "default";
    });

    // A strict timed attempt must not be restartable from inside the player.
    // This runs after test-player.js has initialized, so removing the button
    // cannot interrupt the player's startup code.
    document.querySelector("#resetBtn")?.remove();
  }

  function removeTeacherLinks(root = document) {
    root.querySelectorAll?.('a[href="../../tests.html"], a[href="../../index.html"]').forEach((link) => {
      if (link.closest(".student-results, .finish-screen")) link.remove();
    });
  }

  function isSubmissionSaved(root) {
    if (root.querySelector?.(".result-save-status.saved")) return true;
    const badge = document.querySelector("#submitStatusBadge");
    return badge?.textContent?.trim().toLowerCase() === "saved";
  }

  function startFreshRetry() {
    const data = getTestData();
    if (!data?.testId) return;
    const name = document.querySelector("#headerStudent")?.textContent?.trim() || document.querySelector("#studentName")?.value?.trim() || "";
    const classId = document.querySelector("#headerClass")?.textContent?.trim() || document.querySelector("#classId")?.value?.trim() || "";
    try {
      sessionStorage.setItem(RETRY_SESSION_KEY, JSON.stringify({ testId: data.testId, path: window.location.pathname, name, classId }));
      localStorage.removeItem(`brighton-test-state-${data.testId}-v1`);
    } catch (error) { console.warn("Could not prepare test retry", error); }
    window.location.reload();
  }

  function installRetryButton(root) {
    const data = getTestData();
    if (!data?.testId || !isSubmissionSaved(root)) return;
    const actions = root.querySelector?.(".results-actions, .finish-actions");
    if (!actions || actions.querySelector("#retryTestBtn")) return;
    const button = document.createElement("button");
    button.id = "retryTestBtn";
    button.type = "button";
    button.className = "primary-btn";
    button.textContent = "Retry test";
    button.addEventListener("click", startFreshRetry);
    actions.appendChild(button);
  }

  function applyStudentReviewControls() {
    document.querySelectorAll(".student-results, .finish-screen").forEach((root) => {
      removeTeacherLinks(root);
      installRetryButton(root);
    });
  }

  function resumeFreshRetry() {
    let pending = null;
    try { pending = JSON.parse(sessionStorage.getItem(RETRY_SESSION_KEY) || "null"); } catch (error) { pending = null; }
    const data = getTestData();
    if (!pending || !data?.testId || pending.testId !== data.testId || pending.path !== window.location.pathname) return;
    try { sessionStorage.removeItem(RETRY_SESSION_KEY); } catch (error) {}
    const nameInput = document.querySelector("#studentName");
    const classInput = document.querySelector("#classId");
    const form = document.querySelector("#studentForm");
    if (!nameInput || !classInput || !form) return;
    nameInput.value = pending.name || "";
    classInput.value = pending.classId || "";
    if (nameInput.value.trim() && classInput.value.trim()) {
      if (typeof form.requestSubmit === "function") form.requestSubmit();
      else form.querySelector('button[type="submit"]')?.click();
    }
  }

  const observer = new MutationObserver(() => {
    lockStudentNavigation();
    applyStudentReviewControls();
  });
  const observeTarget = document.querySelector("#mainContent") || document.body;
  observer.observe(observeTarget, { childList: true, subtree: true });

  window.setTimeout(() => {
    lockStudentNavigation();
    applyStudentReviewControls();
    resumeFreshRetry();
  }, 0);
})();

/* ----------------------------------------------
   Canonical True / False / Not enough information order
   A = True, B = False, C = Not enough information.

   Some legacy tests stored these three semantic choices in a shuffled
   A/B/C order. We keep the underlying data-answer-value untouched so
   their existing grading keys remain compatible, but present them to
   students in the canonical visual order. Each rendered question is
   canonicalized only once to avoid a MutationObserver render loop.
   ---------------------------------------------- */
(() => {
  if (!/\/Exams\/tests\/[^/]+\/?(?:index\.html)?$/i.test(window.location.pathname)) return;

  const CANONICAL = [
    { key: "true", letter: "A", text: "True" },
    { key: "false", letter: "B", text: "False" },
    { key: "not enough information", letter: "C", text: "Not enough information" }
  ];
  const normalize = (value) => String(value || "").trim().toLowerCase().replace(/\s+/g, " ");

  function choiceText(button) {
    const spans = button.querySelectorAll("span");
    return normalize(spans.length > 1 ? spans[spans.length - 1].textContent : button.textContent);
  }

  function canonicalizeQuestion(card) {
    if (card.dataset.tfnCanonicalized === "true") return;

    const grid = card.querySelector(".choice-grid");
    if (!grid) return;

    const buttons = Array.from(grid.querySelectorAll(".choice-button"));
    if (buttons.length !== 3) return;

    const byText = new Map(buttons.map((button) => [choiceText(button), button]));
    if (!CANONICAL.every((item) => byText.has(item.key))) return;

    const orderedButtons = CANONICAL.map((item) => byText.get(item.key));
    CANONICAL.forEach((item, index) => {
      const letter = orderedButtons[index].querySelector(".choice-letter");
      if (letter && letter.textContent !== item.letter) letter.textContent = item.letter;
    });

    const alreadyOrdered = orderedButtons.every((button, index) => grid.children[index] === button);
    if (!alreadyOrdered) grid.append(...orderedButtons);

    card.dataset.tfnCanonicalized = "true";
  }

  function canonicalizeReviewAnswer(answerBox) {
    if (answerBox.dataset.tfnCanonicalized === "true") return;

    const strong = answerBox.querySelector("strong");
    if (!strong) return;

    const text = strong.textContent.trim();
    if (!text || /^no answer$/i.test(text)) return;

    const separator = text.indexOf("·");
    if (separator < 0) return;

    const semantic = normalize(text.slice(separator + 1));
    const item = CANONICAL.find((candidate) => candidate.key === semantic);
    if (!item) return;

    const canonicalText = `${item.letter} · ${item.text}`;
    if (strong.textContent !== canonicalText) strong.textContent = canonicalText;
    answerBox.dataset.tfnCanonicalized = "true";
  }

  function applyCanonicalReadingOrder() {
    document.querySelectorAll(".question-card").forEach(canonicalizeQuestion);
    document.querySelectorAll(".review-answer").forEach(canonicalizeReviewAnswer);
  }

  const target = document.querySelector("#mainContent") || document.body;
  const observer = new MutationObserver(applyCanonicalReadingOrder);
  observer.observe(target, { childList: true, subtree: true });
  window.setTimeout(applyCanonicalReadingOrder, 0);
})();

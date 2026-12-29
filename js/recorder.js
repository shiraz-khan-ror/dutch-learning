/* Darwaza Dutch — voice recorder (App.recorder) for speaking practice.
   MediaRecorder records the learner; where the browser has SpeechRecognition (Chrome, Edge, Safari)
   it also listens in nl-NL so we can show what the computer heard. Everything stays on the device. */
(function () {
  "use strict";
  const App = (window.App = window.App || {});
  const MAX_MS = 60000;

  let media = null;
  let stream = null;
  let chunks = [];
  let recog = null;
  let transcript = "";
  let timer = null;
  let stopResolve = null;

  function supported() {
    return !!(window.navigator && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  }
  function recognitionCtor() {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }
  function canTranscribe() {
    return !!recognitionCtor();
  }
  function isRecording() {
    return !!(media && media.state === "recording");
  }

  function startRecognition() {
    const Ctor = recognitionCtor();
    transcript = "";
    if (!Ctor) return;
    try {
      recog = new Ctor();
      recog.lang = "nl-NL";
      recog.continuous = true;
      recog.interimResults = false;
      recog.onresult = (e) => {
        let text = "";
        for (let i = 0; i < e.results.length; i++) text += e.results[i][0].transcript + " ";
        transcript = text.trim();
      };
      recog.onerror = () => {};
      recog.start();
    } catch (err) {
      recog = null;
    }
  }

  function release() {
    if (timer) clearTimeout(timer);
    timer = null;
    if (stream) stream.getTracks().forEach((tr) => tr.stop());
    stream = null;
  }

  // Resolves when recording has started; rejects when the microphone is blocked or missing.
  function start() {
    if (!supported()) return Promise.reject(new Error("unsupported"));
    if (isRecording()) return Promise.resolve();
    return navigator.mediaDevices.getUserMedia({ audio: true }).then((s) => {
      stream = s;
      chunks = [];
      media = new MediaRecorder(s);
      media.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
      media.onstop = () => {
        const blob = new Blob(chunks, { type: (media && media.mimeType) || "audio/webm" });
        release();
        // Recognition delivers its last result shortly after stop().
        setTimeout(() => {
          const done = stopResolve;
          stopResolve = null;
          if (done) done({ url: URL.createObjectURL(blob), transcript: transcript });
        }, recog ? 600 : 0);
      };
      media.start();
      startRecognition();
      timer = setTimeout(() => { if (isRecording()) stop(); }, MAX_MS);
    });
  }

  // Resolves with { url, transcript } once the recording is ready to play.
  function stop() {
    if (!isRecording()) return Promise.resolve(null);
    return new Promise((resolve) => {
      stopResolve = resolve;
      try { if (recog) recog.stop(); } catch (err) { /* ignore */ }
      media.stop();
    });
  }

  // Stop without keeping the result (leaving a question or the session).
  function cancel() {
    stopResolve = null;
    try { if (recog) recog.abort(); } catch (err) { /* ignore */ }
    recog = null;
    if (isRecording()) {
      media.onstop = () => release();
      media.stop();
    } else {
      release();
    }
  }

  function revoke(url) {
    try { if (url) URL.revokeObjectURL(url); } catch (err) { /* ignore */ }
  }

  App.recorder = { MAX_MS, supported, canTranscribe, isRecording, start, stop, cancel, revoke };
})();

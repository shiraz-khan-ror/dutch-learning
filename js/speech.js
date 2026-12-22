// Dutch text-to-speech (Web Speech API) and subtle sound effects (Web Audio).
(function () {
  const App = (window.App = window.App || {});

  const Speech = {
    supported: typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window,
    voices: [],
    _loaded: false,

    init() {
      if (!this.supported) return;
      const load = () => {
        try {
          const list = window.speechSynthesis.getVoices() || [];
          if (list.length) {
            this.voices = list;
            this._loaded = true;
          }
        } catch (e) { /* ignore */ }
      };
      load();
      try {
        window.speechSynthesis.onvoiceschanged = load;
      } catch (e) { /* ignore */ }
    },

    dutchVoice() {
      const nl = this.voices.filter((v) => /^nl([-_]|$)/i.test(v.lang || ""));
      return (
        nl.find((v) => /^nl[-_]NL$/i.test(v.lang)) ||
        nl.find((v) => /^nl[-_]BE$/i.test(v.lang)) ||
        nl[0] ||
        null
      );
    },

    hasDutch() {
      return !!this.dutchVoice();
    },

    // Speak text in Dutch (default) or another language code.
    speak(text, opts) {
      if (!this.supported || !text) return;
      opts = opts || {};
      try {
        window.speechSynthesis.cancel();
      } catch (e) { /* ignore */ }
      const u = new window.SpeechSynthesisUtterance(String(text));
      const lang = opts.lang || "nl-NL";
      u.lang = lang;
      const rate = opts.rate || (App.store && App.store.settings().rate) || 0.9;
      u.rate = rate;
      u.pitch = 1;
      try {
        let voice = null;
        if (/^nl/i.test(lang)) {
          voice = this.dutchVoice();
        } else {
          voice = this.voices.find((v) => (v.lang || "").toLowerCase().startsWith(lang.toLowerCase().slice(0, 2))) || null;
        }
        if (voice) u.voice = voice;
        window.speechSynthesis.speak(u);
      } catch (e) { /* ignore */ }
    },

    dutch(text, slow) {
      this.speak(text, { lang: "nl-NL", rate: slow ? 0.6 : undefined });
    },

    stop() {
      if (!this.supported) return;
      try { window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    }
  };

  const FX = {
    ctx: null,
    enabled() {
      return !App.store || App.store.settings().sound !== false;
    },
    tone(freq, dur, type, gain, delay) {
      if (!this.enabled()) return;
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        if (!this.ctx) this.ctx = new Ctx();
        if (this.ctx.state === "suspended") this.ctx.resume();
        const t0 = this.ctx.currentTime + (delay || 0);
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = type || "sine";
        osc.frequency.setValueAtTime(freq, t0);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(gain || 0.05, t0 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        osc.connect(g).connect(this.ctx.destination);
        osc.start(t0);
        osc.stop(t0 + dur + 0.03);
      } catch (e) { /* audio not available */ }
    },
    correct() {
      this.tone(660, 0.1, "sine", 0.05, 0);
      this.tone(880, 0.16, "sine", 0.05, 0.09);
    },
    wrong() {
      this.tone(240, 0.18, "triangle", 0.05, 0);
    },
    click() {
      this.tone(520, 0.035, "sine", 0.025, 0);
    },
    win() {
      this.tone(523, 0.12, "sine", 0.05, 0);
      this.tone(659, 0.12, "sine", 0.05, 0.1);
      this.tone(784, 0.22, "sine", 0.05, 0.2);
    }
  };

  App.speech = Speech;
  App.fx = FX;
})();

(function () {
  'use strict';

  const apiScriptPromises = new Map();
  const activeSessions = new WeakMap();
  const activeTestCleanup = new WeakMap();

  function parseJitsiUrl(rawUrl) {
    try {
      const u = new URL(String(rawUrl || 'https://meet.jit.si/ProSkill-Academy-LiveClass').trim());
      const host = u.hostname.toLowerCase();
      const room = u.pathname.replace(/^\/+|\/+$/g, '');
      if (!room) return null;
      if (host === 'meet.jit.si' || host.includes('jitsi') || host.endsWith('.jit.si')) {
        return { domain: u.host, roomName: decodeURIComponent(room) };
      }
      return null;
    } catch (_err) {
      return null;
    }
  }

  function loadJitsiExternalApi(domain) {
    if (window.JitsiMeetExternalAPI) return Promise.resolve(true);
    if (apiScriptPromises.has(domain)) return apiScriptPromises.get(domain);

    const p = new Promise((resolve) => {
      const timer = setTimeout(() => resolve(false), 4000);
      const script = document.createElement('script');
      script.src = `https://${domain}/external_api.js`;
      script.async = true;
      script.onload = () => {
        clearTimeout(timer);
        resolve(Boolean(window.JitsiMeetExternalAPI));
      };
      script.onerror = () => {
        clearTimeout(timer);
        resolve(false);
      };
      document.head.appendChild(script);
    });
    apiScriptPromises.set(domain, p);
    return p;
  }

  function buildEnrichedEmbedUrl(baseUrl, displayName, opts = {}) {
    const cleanBase = String(baseUrl || 'https://meet.jit.si/ProSkill-Academy-LiveClass').trim();
    const parsed = parseJitsiUrl(cleanBase);
    if (!parsed) return cleanBase;

    const qualityRes = Number(opts.qualityRes) === 720 ? 720 : 1080;
    const noiseSuppression = opts.noiseSuppression !== false;
    const safeName = encodeURIComponent(displayName || 'Participant');
    const sep = cleanBase.includes('#') ? '&' : '#';
    const hashParams = [
      `userInfo.displayName="${safeName}"`,
      'config.prejoinPageEnabled=false',
      'config.disableDeepLinking=true',
      `config.resolution=${qualityRes}`,
      'config.disableAP=false',
      'config.disableAEC=false',
      'config.disableAGC=false',
      `config.disableNS=${noiseSuppression ? 'false' : 'true'}`,
      'config.disableHPF=false',
      'config.enableNoisyMicDetection=true',
      'config.channelLastN=4',
      'config.startWithAudioMuted=false',
      'config.startWithVideoMuted=false'
    ];
    return `${cleanBase}${sep}${hashParams.join('&')}`;
  }

  function updateStatusText(statusEl, opts = {}) {
    if (!statusEl) return;
    const q = Number(opts.qualityRes) === 720 ? '720p Smooth HD' : '1080p Full HD';
    const ns = opts.noiseSuppression !== false ? 'AI Voice Noise Filter: ON' : 'AI Voice Noise Filter: OFF';
    statusEl.textContent = `🎙️ Clear Voice (64kbps Opus + Echo Cancel • ${ns}) • 🎥 Video & Screen Share: ${q} (30fps)`;
  }

  function setEmbedHidden(containerEl, hidden) {
    if (!containerEl) return;
    Array.from(containerEl.children).forEach((child) => {
      if (child.classList && child.classList.contains('av-check-overlay')) return;
      child.style.visibility = hidden ? 'hidden' : '';
      child.style.pointerEvents = hidden ? 'none' : '';
    });
  }

  function stopAvCheck(containerEl) {
    if (!containerEl) return;
    const cleanup = activeTestCleanup.get(containerEl);
    if (typeof cleanup === 'function') {
      try { cleanup(); } catch (_e) { /* ignore */ }
      activeTestCleanup.delete(containerEl);
    }
    const existing = containerEl.querySelector('.av-check-overlay');
    if (existing) existing.remove();
    setEmbedHidden(containerEl, false);
  }

  function unmountClassroom(containerEl) {
    if (!containerEl) return;
    stopAvCheck(containerEl);
    const prev = activeSessions.get(containerEl);
    if (prev && prev.api && typeof prev.api.dispose === 'function') {
      try { prev.api.dispose(); } catch (_e) { /* ignore */ }
    }
    activeSessions.delete(containerEl);
    containerEl.innerHTML = '';
  }

  async function mountClassroom(opts = {}) {
    const {
      containerEl,
      fallbackLinkEl,
      baseUrl,
      displayName,
      qualityRes = 1080,
      noiseSuppression = true,
      statusEl
    } = opts;
    if (!containerEl) return;

    unmountClassroom(containerEl);
    const resNum = Number(qualityRes) === 720 ? 720 : 1080;
    const nsEnabled = noiseSuppression !== false;
    const enrichedUrl = buildEnrichedEmbedUrl(baseUrl, displayName, { qualityRes: resNum, noiseSuppression: nsEnabled });
    if (fallbackLinkEl) fallbackLinkEl.href = enrichedUrl;
    updateStatusText(statusEl, { qualityRes: resNum, noiseSuppression: nsEnabled });

    const parsed = parseJitsiUrl(baseUrl);
    if (parsed) {
      const apiReady = await loadJitsiExternalApi(parsed.domain);
      // Guard against modal closing while external_api.js loaded
      if (!containerEl.isConnected) return;
      if (apiReady && window.JitsiMeetExternalAPI) {
        try {
          const mountNode = document.createElement('div');
          mountNode.style.width = '100%';
          mountNode.style.height = '100%';
          const existingOverlay = containerEl.querySelector('.av-check-overlay');
          if (existingOverlay) {
            mountNode.style.visibility = 'hidden';
            mountNode.style.pointerEvents = 'none';
            containerEl.insertBefore(mountNode, existingOverlay);
          } else {
            containerEl.appendChild(mountNode);
          }

          const sessionState = { api: null, baseUrl, displayName, qualityRes: resNum, noiseSuppression: nsEnabled };
          const api = new window.JitsiMeetExternalAPI(parsed.domain, {
            roomName: parsed.roomName,
            width: '100%',
            height: '100%',
            parentNode: mountNode,
            userInfo: { displayName: displayName || 'Participant' },
            configOverwrite: {
              prejoinPageEnabled: false,
              disableDeepLinking: true,
              resolution: resNum,
              constraints: {
                video: {
                  height: { ideal: resNum, max: resNum, min: 480 },
                  width: { ideal: resNum === 1080 ? 1920 : 1280, max: 1920, min: 640 },
                  frameRate: { ideal: 30, max: 30 }
                },
                audio: {
                  echoCancellation: true,
                  noiseSuppression: nsEnabled,
                  autoGainControl: true,
                  channelCount: 1
                }
              },
              disableAP: false,
              disableAEC: false,
              disableAGC: false,
              disableNS: !nsEnabled,
              disableHPF: false,
              disableAudioProcessing: false,
              audioQuality: {
                stereo: false,
                opusMaxAverageBitrate: 64000
              },
              enableNoisyMicDetection: true,
              desktopSharingFrameRate: { min: 15, max: 30 },
              channelLastN: 4,
              startWithAudioMuted: false,
              startWithVideoMuted: false
            },
            interfaceConfigOverwrite: {
              SHOW_JITSI_WATERMARK: false,
              SHOW_WATERMARK_FOR_GUESTS: false
            }
          });

          sessionState.api = api;
          activeSessions.set(containerEl, sessionState);

          api.addEventListeners({
            videoConferenceJoined: () => {
              const latest = activeSessions.get(containerEl) || sessionState;
              try {
                api.executeCommand('setNoiseSuppressionEnabled', { enabled: latest.noiseSuppression });
                api.executeCommand('setVideoQuality', latest.qualityRes);
              } catch (_e) { /* ignore */ }
            }
          });
          return;
        } catch (_apiErr) {
          containerEl.innerHTML = '';
        }
      }
    }

    const iframe = document.createElement('iframe');
    iframe.src = enrichedUrl;
    iframe.setAttribute('allow', 'camera; microphone; display-capture; fullscreen; autoplay');
    iframe.setAttribute('allowfullscreen', '');
    iframe.title = 'Live Online Classroom';
    const existingOverlay = containerEl.querySelector('.av-check-overlay');
    if (existingOverlay) {
      iframe.style.visibility = 'hidden';
      iframe.style.pointerEvents = 'none';
      containerEl.insertBefore(iframe, existingOverlay);
    } else {
      containerEl.appendChild(iframe);
    }
    activeSessions.set(containerEl, { api: null, baseUrl, displayName, qualityRes: resNum, noiseSuppression: nsEnabled });
  }

  function updateLiveQuality(opts = {}) {
    const { containerEl, qualityRes, noiseSuppression, statusEl, fallbackLinkEl } = opts;
    if (!containerEl) return;
    const session = activeSessions.get(containerEl);
    const resNum = Number(qualityRes) === 720 ? 720 : 1080;
    const nsEnabled = noiseSuppression !== false;
    updateStatusText(statusEl, { qualityRes: resNum, noiseSuppression: nsEnabled });

    if (session) {
      session.qualityRes = resNum;
      session.noiseSuppression = nsEnabled;
      if (fallbackLinkEl && session.baseUrl) {
        fallbackLinkEl.href = buildEnrichedEmbedUrl(session.baseUrl, session.displayName, { qualityRes: resNum, noiseSuppression: nsEnabled });
      }
      if (session.api) {
        try {
          session.api.executeCommand('setNoiseSuppressionEnabled', { enabled: nsEnabled });
          session.api.executeCommand('setVideoQuality', resNum);
        } catch (_e) { /* ignore */ }
      }
    }
  }

  function toggleAvTestOverlay(containerEl, opts = {}) {
    if (!containerEl) return;
    if (containerEl.querySelector('.av-check-overlay')) {
      stopAvCheck(containerEl);
      return;
    }

    const isBn = opts.lang === 'bn';
    containerEl.style.position = 'relative';
    setEmbedHidden(containerEl, true);
    const overlay = document.createElement('div');
    overlay.className = 'av-check-overlay';
    overlay.innerHTML = `
      <div class="av-check-card">
        <div class="av-check-head">
          <div>
            <h4>🎙️ ${isBn ? 'ভয়েস, অডিও ও ক্যামেরা ক্লিয়ারিটি টেস্ট' : 'Clear Voice, Audio & HD Video Check'}</h4>
            <p>${isBn ? 'ক্লাস শুরু করার আগে আপনার মাইক (Echo Cancel + Noise Filter) ও HD ক্যামেরা যাচাই করে নিন।' : 'Verify your Microphone (Echo Cancellation + AI Noise Suppression) & HD Camera before speaking.'}</p>
          </div>
          <button type="button" class="btn-danger-sm av-close-btn">${isBn ? '✓ ক্লাসে ফিরুন' : '✓ Return to Class'}</button>
        </div>
        <div class="av-check-grid">
          <div class="av-video-box">
            <video autoplay muted playsinline class="av-preview-video"></video>
            <div class="av-video-badge av-cam-badge">${isBn ? 'ক্যামেরা চালু করতে "Start Test" চাপুন' : 'Click "Start Test" to preview HD Camera'}</div>
          </div>
          <div class="av-controls-box">
            <div class="av-meter-wrap">
              <div class="av-meter-top">
                <span>🎙️ ${isBn ? 'ভয়েস ক্লিয়ারিটি লেভেল' : 'Live Voice Level'}</span>
                <strong class="av-meter-status">${isBn ? 'অপেক্ষমান' : 'Ready'}</strong>
              </div>
              <div class="av-meter-track"><div class="av-meter-fill"></div></div>
            </div>
            <div class="av-dsp-pills">
              <span class="av-dsp-pill">🔇 Echo Cancel: ON</span>
              <span class="av-dsp-pill">🧠 AI Noise Filter: ON</span>
              <span class="av-dsp-pill">📈 Auto Voice Gain: ON</span>
              <span class="av-dsp-pill">🎥 HD 720p/1080p</span>
            </div>
            <div class="av-btn-row">
              <button type="button" class="btn-primary av-start-btn">▶ ${isBn ? 'মাইক ও ক্যামেরা টেস্ট শুরু করুন' : 'Start Mic & Camera Test'}</button>
              <button type="button" class="btn-glass-sm av-loop-btn" disabled>🔊 ${isBn ? 'নিজের গলা শুনুন (OFF)' : 'Hear My Voice (OFF)'}</button>
            </div>
            <p class="av-tip-note">${isBn ? 'টিপস: হেডফোন ব্যবহার করলে এবং ঘরে পাখার আওয়াজ কমালে স্টুডেন্টরা ১০০% পরিষ্কার গলা শুনতে পাবে। "Return to Class" চাপলেই লাইভ ক্লাসে মাইক মুক্ত হয়ে যাবে।' : 'Tip: Use earphones for zero echo. Clicking "Return to Class" automatically frees your mic/cam for Live Class.'}</p>
          </div>
        </div>
      </div>
    `;
    containerEl.appendChild(overlay);

    const videoEl = overlay.querySelector('.av-preview-video');
    const camBadge = overlay.querySelector('.av-cam-badge');
    const meterFill = overlay.querySelector('.av-meter-fill');
    const meterStatus = overlay.querySelector('.av-meter-status');
    const startBtn = overlay.querySelector('.av-start-btn');
    const loopBtn = overlay.querySelector('.av-loop-btn');
    const closeBtn = overlay.querySelector('.av-close-btn');

    let stream = null;
    let audioCtx = null;
    let loopGain = null;
    let loopOn = false;
    let rafId = 0;

    const cleanup = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
        stream = null;
      }
      if (videoEl) videoEl.srcObject = null;
      if (audioCtx && audioCtx.state !== 'closed') {
        audioCtx.close().catch(() => {});
      }
      audioCtx = null;
      loopGain = null;
      loopOn = false;
    };
    activeTestCleanup.set(containerEl, cleanup);

    closeBtn.addEventListener('click', () => stopAvCheck(containerEl));

    loopBtn.addEventListener('click', () => {
      if (!loopGain) return;
      loopOn = !loopOn;
      loopGain.gain.value = loopOn ? 0.85 : 0;
      loopBtn.textContent = loopOn
        ? (isBn ? '🔊 নিজের গলা শুনুন (ON — হেডফোন ব্যবহার করুন)' : '🔊 Hear My Voice (ON — Use Earphones)')
        : (isBn ? '🔊 নিজের গলা শুনুন (OFF)' : '🔊 Hear My Voice (OFF)');
    });

    startBtn.addEventListener('click', async () => {
      cleanup();
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        meterStatus.textContent = isBn ? 'ব্রাউজারে সাপোর্ট নেই' : 'MediaDevices unavailable';
        return;
      }
      startBtn.disabled = true;
      meterStatus.textContent = isBn ? 'চালু হচ্ছে...' : 'Starting...';
      try {
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            audio: {
              echoCancellation: true,
              noiseSuppression: true,
              autoGainControl: true,
              channelCount: 1,
              sampleRate: 48000
            },
            video: { width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 30 } }
          });
        } catch (_vidErr) {
          stream = await navigator.mediaDevices.getUserMedia({
            audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
          });
        }

        const vTrack = stream.getVideoTracks()[0];
        if (vTrack && videoEl) {
          videoEl.srcObject = stream;
          const settings = vTrack.getSettings ? vTrack.getSettings() : {};
          const w = settings.width || 'HD';
          const h = settings.height || 'Video';
          camBadge.textContent = `🎥 Camera Ready (${w}×${h})`;
        } else {
          camBadge.textContent = isBn ? '🎙️ শুধুমাত্র মাইক চালু (ক্যামেরা পাওয়া যায়নি)' : '🎙️ Mic Active (No camera detected)';
        }

        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx && stream.getAudioTracks().length) {
          audioCtx = new AudioCtx();
          const source = audioCtx.createMediaStreamSource(stream);
          const analyser = audioCtx.createAnalyser();
          analyser.fftSize = 256;
          source.connect(analyser);

          loopGain = audioCtx.createGain();
          loopGain.gain.value = 0;
          source.connect(loopGain);
          loopGain.connect(audioCtx.destination);
          loopBtn.disabled = false;

          const dataArr = new Uint8Array(analyser.frequencyBinCount);
          const tick = () => {
            analyser.getByteFrequencyData(dataArr);
            let sum = 0;
            for (let i = 0; i < dataArr.length; i += 1) sum += dataArr[i];
            const pct = Math.min(100, Math.round((sum / dataArr.length) * 1.8));
            meterFill.style.width = `${pct}%`;
            meterStatus.textContent = pct > 12 ? (isBn ? `পরিষ্কার ভয়েস (${pct}%)` : `Clear Voice (${pct}%)`) : (isBn ? 'কথা বলুন...' : 'Speak to test...');
            rafId = requestAnimationFrame(tick);
          };
          tick();
        }
        startBtn.textContent = isBn ? '🔄 টেস্ট রিস্টার্ট করুন' : '🔄 Restart Test';
      } catch (_permErr) {
        meterStatus.textContent = isBn ? 'মাইক পারমিশন দিন' : 'Allow Mic/Cam permission';
        camBadge.textContent = isBn ? 'ব্রাউজার থেকে ক্যামেরা/মাইক Allow করুন' : 'Please allow Mic/Camera permission in browser';
      } finally {
        startBtn.disabled = false;
      }
    });
  }

  window.ProSkillClassroomAV = {
    mountClassroom,
    unmountClassroom,
    updateLiveQuality,
    toggleAvTestOverlay,
    buildEnrichedEmbedUrl
  };
})();
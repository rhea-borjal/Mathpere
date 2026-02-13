/**
 * Background music for games – Web Audio API, soft looped tone. No external file.
 */
(function () {
    'use strict';

    var STORAGE_KEY = 'mathpereBgMusic';
    var isOn = true;
    var ctx = null;
    var gain = null;
    var source = null;
    var buffer = null;
    var toggleBtn = null;

    function loadPref() {
        try {
            var s = localStorage.getItem(STORAGE_KEY);
            isOn = s !== 'off';
        } catch (e) {}
    }

    function savePref() {
        try {
            localStorage.setItem(STORAGE_KEY, isOn ? 'on' : 'off');
        } catch (e) {}
    }

    function getCtx() {
        if (ctx && ctx.state !== 'closed') return ctx;
        ctx = null;
        gain = null;
        buffer = null;
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        ctx = new Ctx();
        gain = ctx.createGain();
        gain.gain.value = 0.08;
        gain.connect(ctx.destination);
        return ctx;
    }

    function makeBuffer() {
        var context = getCtx();
        if (!context) return null;
        var sr = context.sampleRate;
        var len = Math.floor(sr * 2);
        var buf = context.createBuffer(1, len, sr);
        var data = buf.getChannelData(0);
        var f1 = 65.41, f2 = 98, f3 = 130.81;
        for (var i = 0; i < len; i++) {
            var t = i / sr;
            data[i] = (Math.sin(2 * Math.PI * f1 * t) * 0.2 +
                Math.sin(2 * Math.PI * f2 * t) * 0.15 +
                Math.sin(2 * Math.PI * f3 * t) * 0.1) * 0.9;
        }
        return buf;
    }

    function startMusic() {
        if (source) return;
        var context = getCtx();
        if (!context) return;
        if (!buffer) buffer = makeBuffer();
        if (!buffer) return;
        try {
            if (context.state === 'suspended') {
                context.resume();
            }
            source = context.createBufferSource();
            source.buffer = buffer;
            source.loop = true;
            source.connect(gain);
            source.start(0);
        } catch (e) {
            source = null;
            if (context.state === 'suspended') {
                context.resume().then(function () {
                    if (source) return;
                    try {
                        source = context.createBufferSource();
                        source.buffer = buffer;
                        source.loop = true;
                        source.connect(gain);
                        source.start(0);
                    } catch (e2) {
                        source = null;
                    }
                }).catch(function () {});
            }
        }
    }

    function stopMusic() {
        try {
            if (source) {
                source.stop(0);
                source.disconnect();
                source = null;
            }
        } catch (e) {}
    }

    function showToggle() {
        if (toggleBtn) {
            toggleBtn.style.display = '';
            updateLabel();
            return;
        }
        var style = document.createElement('style');
        style.textContent = '.game-music-btn{position:fixed;bottom:20px;right:20px;z-index:9999;padding:10px 16px;border-radius:24px;background:rgba(26,29,40,0.95);border:1px solid rgba(124,108,249,0.4);color:#e2e8f0;font-size:0.9rem;font-weight:600;cursor:pointer;font-family:inherit;}.game-music-btn:hover{transform:scale(1.05);}';
        document.head.appendChild(style);
        toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'game-music-btn';
        toggleBtn.onclick = function () {
            isOn = !isOn;
            savePref();
            updateLabel();
            if (isOn) startMusic();
            else stopMusic();
        };
        document.body.appendChild(toggleBtn);
        updateLabel();
    }

    function updateLabel() {
        if (!toggleBtn) return;
        toggleBtn.textContent = isOn ? '🎵 Music On' : '🔇 Music Off';
        toggleBtn.title = isOn ? 'Click to turn off' : 'Click to turn on';
    }

    function hideToggle() {
        if (toggleBtn) toggleBtn.style.display = 'none';
    }

    function initAutoStart() {
        var done = false;
        function onFirst() {
            if (done) return;
            done = true;
            document.removeEventListener('click', onFirst, true);
            document.removeEventListener('touchstart', onFirst, true);
            document.removeEventListener('keydown', onFirst, true);
            window.gameMusic.start();
        }
        document.addEventListener('click', onFirst, { once: true, capture: true });
        document.addEventListener('touchstart', onFirst, { once: true, capture: true });
        document.addEventListener('keydown', onFirst, { once: true, capture: true });
    }

    window.gameMusic = {
        start: function () {
            loadPref();
            showToggle();
            if (!isOn) return;
            if (!getCtx()) return;
            startMusic();
        },
        stop: function () {
            stopMusic();
            hideToggle();
        },
        toggle: function () {
            if (toggleBtn) toggleBtn.click();
        },
        isOn: function () {
            loadPref();
            return isOn;
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAutoStart);
    } else {
        initAutoStart();
    }
})();

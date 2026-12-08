/**
 * Behance & Portfolio Case Study Studio Engine (Self-Contained Vanilla JS)
 * Embed inside the final <script> block of generated single-file HTML presentations.
 *
 * Required DOM IDs / Attributes:
 * - <input type="file" id="mockup-file-input" accept="image/png,image/jpeg,image/webp,image/svg+xml" style="display:none" />
 * - #btn-download-zip       : Bundles cover + all slices/shots/slides at 2x Retina into one .ZIP
 * - #btn-export-cover       : Exports #behance-cover (if present) at 2x Retina
 * - #btn-toggle-hints       : Highlights all [data-mockup-slot] containers
 * - #btn-toggle-text-edit   : Toggles inline contenteditable copy editing across slides/slices
 * - #btn-reset-edits        : Clears IndexedDB saved images & text edits and reloads clean state
 * - #exporter-status        : Live status readout in floating toolbar
 * - [data-mockup-slot="id"] : Swappable UI screen (default cover) or specimen slot (data-mockup-fit="contain")
 * - [data-trigger-slot="id"]: Optional header button ("↑ Upload Primitives / Icons") triggering a slot
 * - [data-edit-id="id"]     : Stable ID for inline-editable text nodes (auto-derived per section+content if omitted)
 * - [data-export-target="slice-id"][data-export-name="01-hero.png"]: Per-slice Retina PNG export button
 */
(function () {
  const PROJECT_SLUG = document.body.getAttribute('data-project-slug') || 'behance-case-study-v1';
  const DB_NAME = 'BehanceCaseStudyStudioDB';
  const STORE_NAME = 'drafts';

  const fileInput = document.getElementById('mockup-file-input');
  const statusEl = document.getElementById('exporter-status');
  const toggleHintsBtn = document.getElementById('btn-toggle-hints');
  const toggleTextBtn = document.getElementById('btn-toggle-text-edit');
  const resetEditsBtn = document.getElementById('btn-reset-edits');
  const exportCoverBtn = document.getElementById('btn-export-cover');
  const downloadZipBtn = document.getElementById('btn-download-zip');

  let activeSlot = null;
  let textEditMode = false;

  function setStatus(msg) {
    if (statusEl) statusEl.textContent = msg;
  }

  /* -----------------------------------------------------------------------
     1. IndexedDB Lightweight Persistence (Images + Fit + Inline Copy Edits)
     ----------------------------------------------------------------------- */
  function openDB() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) return reject(new Error('IndexedDB unavailable'));
      const req = window.indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = function (e) {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = function (e) { resolve(e.target.result); };
      req.onerror = function () { reject(req.error); };
    });
  }

  async function saveRecord(key, value) {
    try {
      const db = await openDB();
      await new Promise(function (resolve, reject) {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(value, PROJECT_SLUG + '::' + key);
        tx.oncomplete = resolve;
        tx.onerror = function () { reject(tx.error); };
      });
    } catch (_) { /* Non-fatal in private browsing */ }
  }

  async function loadAllProjectRecords() {
    try {
      const db = await openDB();
      return await new Promise(function (resolve, reject) {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const out = {};
        const cursorReq = store.openCursor();
        cursorReq.onsuccess = function (e) {
          const cursor = e.target.result;
          if (cursor) {
            const fullKey = String(cursor.key);
            const prefix = PROJECT_SLUG + '::';
            if (fullKey.indexOf(prefix) === 0) {
              out[fullKey.slice(prefix.length)] = cursor.value;
            }
            cursor.continue();
          } else {
            resolve(out);
          }
        };
        cursorReq.onerror = function () { reject(cursorReq.error); };
      });
    } catch (_) {
      return {};
    }
  }

  async function clearProjectRecords() {
    try {
      const db = await openDB();
      await new Promise(function (resolve, reject) {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const cursorReq = store.openCursor();
        cursorReq.onsuccess = function (e) {
          const cursor = e.target.result;
          if (cursor) {
            if (String(cursor.key).indexOf(PROJECT_SLUG + '::') === 0) {
              cursor.delete();
            }
            cursor.continue();
          } else {
            resolve();
          }
        };
        cursorReq.onerror = function () { reject(cursorReq.error); };
      });
    } catch (_) {}
  }

  /* -----------------------------------------------------------------------
     2. Click / Drag-and-Drop Image Swapping + Contain/Cover Toggle
     ----------------------------------------------------------------------- */
  function renderSlotImage(slot, dataUrl, fitMode) {
    const slotId = slot.getAttribute('data-mockup-slot') || 'asset';
    const currentFit = fitMode || slot.getAttribute('data-mockup-fit') || 'cover';
    slot.setAttribute('data-mockup-fit', currentFit);
    slot.innerHTML = '';

    const img = document.createElement('img');
    img.src = dataUrl;
    img.alt = 'Uploaded Design Asset';
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.maxHeight = currentFit === 'contain' ? '460px' : '100%';
    img.style.objectFit = currentFit;
    img.style.display = 'block';

    const fitBtn = document.createElement('button');
    fitBtn.type = 'button';
    fitBtn.className = 'mockup-fit-btn';
    fitBtn.textContent = 'Fit: ' + currentFit.toUpperCase();
    fitBtn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      const nextFit = img.style.objectFit === 'contain' ? 'cover' : 'contain';
      img.style.objectFit = nextFit;
      img.style.maxHeight = nextFit === 'contain' ? '460px' : '100%';
      slot.setAttribute('data-mockup-fit', nextFit);
      fitBtn.textContent = 'Fit: ' + nextFit.toUpperCase();
      saveRecord('slot::' + slotId, { dataUrl: dataUrl, fit: nextFit });
    });

    const pill = document.createElement('span');
    pill.className = 'mockup-swap-pill';
    pill.textContent = 'Click or drop image to replace';

    slot.appendChild(img);
    slot.appendChild(fitBtn);
    slot.appendChild(pill);
  }

  function readFileAsDataUrl(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function (e) { resolve(e.target.result); };
      reader.onerror = function () { reject(reader.error || new Error('Failed to read image file')); };
      reader.readAsDataURL(file);
    });
  }

  function loadImageFromFile(file) {
    return new Promise(function (resolve, reject) {
      const objectUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(objectUrl);
        resolve(img);
      };
      img.onerror = function () {
        URL.revokeObjectURL(objectUrl);
        reject(new Error('Failed to decode image'));
      };
      img.src = objectUrl;
    });
  }

  async function resizeImageForSlot(slot, file, fit) {
    // Keep vector SVGs untouched so they stay crisp and lightweight
    if (file.type === 'image/svg+xml') {
      return readFileAsDataUrl(file);
    }

    const rect = slot.getBoundingClientRect();
    const slotW = slot.clientWidth || slot.offsetWidth || Math.round(rect.width) || 1400;
    const slotH = slot.clientHeight || slot.offsetHeight || Math.round(rect.height) || 900;
    const targetW = Math.max(1, Math.round(slotW * 2));
    const targetH = Math.max(1, Math.round(slotH * 2));

    let img;
    try {
      img = await loadImageFromFile(file);
    } catch (_) {
      return readFileAsDataUrl(file);
    }

    const imgW = img.naturalWidth || img.width;
    const imgH = img.naturalHeight || img.height;
    if (!imgW || !imgH) {
      return readFileAsDataUrl(file);
    }

    const scale = fit === 'contain'
      ? Math.min(1, targetW / imgW, targetH / imgH)
      : Math.min(1, Math.max(targetW / imgW, targetH / imgH));

    // Do not upscale or re-encode images already within 2x slot dimensions
    if (scale >= 1) {
      return readFileAsDataUrl(file);
    }

    const outW = Math.max(1, Math.round(imgW * scale));
    const outH = Math.max(1, Math.round(imgH * scale));

    try {
      const canvas = document.createElement('canvas');
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext('2d');
      if (!ctx) return readFileAsDataUrl(file);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, outW, outH);

      if (file.type === 'image/jpeg') {
        return canvas.toDataURL('image/jpeg', 0.9);
      }
      if (file.type === 'image/webp') {
        return canvas.toDataURL('image/webp', 0.92);
      }
      return canvas.toDataURL('image/png');
    } catch (_) {
      return readFileAsDataUrl(file);
    }
  }

  async function injectImageIntoSlot(slot, file) {
    if (!slot || !file || !file.type.startsWith('image/')) return;
    const slotId = slot.getAttribute('data-mockup-slot') || 'asset';
    const fit = slot.getAttribute('data-mockup-fit') || 'cover';
    setStatus('Optimizing image for ' + slotId + '...');
    try {
      const dataUrl = await resizeImageForSlot(slot, file, fit);
      renderSlotImage(slot, dataUrl, fit);
      await saveRecord('slot::' + slotId, { dataUrl: dataUrl, fit: fit });
      setStatus('Saved & updated: ' + slotId);
    } catch (err) {
      setStatus('Upload failed: ' + (err && err.message ? err.message : 'Unable to read image'));
    }
  }

  document.querySelectorAll('[data-mockup-slot]').forEach(function (slot) {
    slot.addEventListener('click', function (e) {
      if (textEditMode) return; // Do not hijack clicks while editing text inline
      activeSlot = slot;
      if (fileInput) {
        fileInput.value = '';
        fileInput.click();
      }
    });

    slot.addEventListener('dragover', function (e) {
      e.preventDefault();
      slot.classList.add('drag-over');
    });

    slot.addEventListener('dragleave', function () {
      slot.classList.remove('drag-over');
    });

    slot.addEventListener('drop', function (e) {
      e.preventDefault();
      slot.classList.remove('drag-over');
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) injectImageIntoSlot(slot, file);
    });
  });

  document.querySelectorAll('[data-trigger-slot]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const slotName = btn.getAttribute('data-trigger-slot');
      const targetSlot = document.querySelector('[data-mockup-slot="' + slotName + '"]');
      if (targetSlot && fileInput) {
        activeSlot = targetSlot;
        fileInput.value = '';
        fileInput.click();
      }
    });
  });

  if (fileInput) {
    fileInput.addEventListener('change', function (e) {
      const file = e.target.files && e.target.files[0];
      if (file && activeSlot) injectImageIntoSlot(activeSlot, file);
    });
  }

  /* -----------------------------------------------------------------------
     3. Inline Browser Copy Editing (ContentEditable + Auto-Save)
     ----------------------------------------------------------------------- */
  const editableSelectors = '[data-edit-id], #behance-cover h1, #behance-cover h2, #behance-cover p, .behance-slice h1, .behance-slice h2, .behance-slice h3, .behance-slice p, .behance-slice blockquote, .behance-slice li, .dribbble-shot h1, .dribbble-shot h2, .dribbble-shot p, .deck-slide h1, .deck-slide h2, .deck-slide h3, .deck-slide p';
  const editableNodes = Array.prototype.slice.call(document.querySelectorAll(editableSelectors)).filter(function (el) {
    return !el.closest('[data-mockup-slot]');
  });

  function hashText(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
  }

  function deriveStableEditId(node, usedIds) {
    const explicit = (node.getAttribute('data-edit-id') || '').trim();
    if (explicit && !usedIds[explicit]) {
      return explicit;
    }
    const section = node.closest('#behance-cover, .behance-slice, .dribbble-shot, .deck-slide');
    const sectionId = (section && section.id) ? section.id : 'page';
    const tag = node.tagName.toLowerCase();
    const normalizedText = (node.textContent || '').replace(/\s+/g, ' ').trim();
    const base = explicit || (sectionId + '-' + tag + '-' + hashText(normalizedText));
    if (!usedIds[base]) return base;
    let suffix = 2;
    while (usedIds[base + '-' + suffix]) suffix++;
    return base + '-' + suffix;
  }

  const editableById = Object.create(null);
  editableNodes.forEach(function (node) {
    const editId = deriveStableEditId(node, editableById);
    editableById[editId] = node;
    node.setAttribute('data-edit-id', editId);
    node.addEventListener('blur', function () {
      if (textEditMode) {
        saveRecord('text::' + editId, node.innerHTML);
        setStatus('Auto-saved text edit');
      }
    });
  });

  if (toggleTextBtn) {
    toggleTextBtn.addEventListener('click', function () {
      textEditMode = !textEditMode;
      document.body.classList.toggle('is-editing-text', textEditMode);
      toggleTextBtn.classList.toggle('active-hint', textEditMode);
      editableNodes.forEach(function (node) {
        if (textEditMode) {
          node.setAttribute('contenteditable', 'true');
          node.style.outline = '1px dashed rgba(14, 165, 233, 0.55)';
          node.style.outlineOffset = '4px';
        } else {
          node.removeAttribute('contenteditable');
          node.style.outline = '';
          node.style.outlineOffset = '';
        }
      });
      setStatus(textEditMode ? 'Inline Text Edit ON — click any headline or copy' : 'Inline Text Edit OFF');
    });
  }

  if (toggleHintsBtn) {
    toggleHintsBtn.addEventListener('click', function () {
      const enabled = document.body.classList.toggle('show-edit-hints');
      toggleHintsBtn.classList.toggle('active-hint', enabled);
      setStatus(enabled ? 'Upload hints ON — dashed frames swap PNG/SVG' : 'Upload hints hidden');
    });
  }

  if (resetEditsBtn) {
    resetEditsBtn.addEventListener('click', async function () {
      if (!window.confirm('Reset all uploaded images and inline text edits back to the original generated design?')) return;
      await clearProjectRecords();
      window.location.reload();
    });
  }

  // Restore saved IndexedDB state on startup
  loadAllProjectRecords().then(function (records) {
    let restoredCount = 0;
    Object.keys(records).forEach(function (key) {
      if (key.indexOf('slot::') === 0) {
        const slotId = key.slice(6);
        const slot = document.querySelector('[data-mockup-slot="' + slotId + '"]');
        const payload = records[key];
        if (slot && payload && payload.dataUrl) {
          renderSlotImage(slot, payload.dataUrl, payload.fit);
          restoredCount++;
        }
      } else if (key.indexOf('text::') === 0) {
        const editId = key.slice(6);
        const node = editableById[editId];
        if (node && typeof records[key] === 'string') {
          node.innerHTML = records[key];
          restoredCount++;
        }
      }
    });
    if (restoredCount > 0) {
      setStatus('Restored ' + restoredCount + ' saved studio edit(s)');
    }
  });

  /* -----------------------------------------------------------------------
     4. Zero-Chrome 2x Retina PNG & ZIP Exporter (html-to-image + JSZip)
        Pre-inlines Google Fonts WOFF2 as base64 fontEmbedCSS so file://
        exports never fall back to system Arial or shift line wrapping.
     ----------------------------------------------------------------------- */
  let cachedFontEmbedCSS = null;

  async function buildEmbeddedFontCSS() {
    if (cachedFontEmbedCSS !== null) return cachedFontEmbedCSS;
    const links = Array.prototype.slice.call(
      document.querySelectorAll('link[rel="stylesheet"][href*="fonts.googleapis.com"]')
    );
    if (!links.length) {
      cachedFontEmbedCSS = '';
      return cachedFontEmbedCSS;
    }

    const cssParts = [];
    for (let i = 0; i < links.length; i++) {
      try {
        const res = await fetch(links[i].href, { mode: 'cors' });
        if (!res.ok) continue;
        let cssText = await res.text();
        const urlRegex = /url\((['"]?)(https:\/\/[^)'"]+)\1\)/g;
        const matches = [];
        let m;
        while ((m = urlRegex.exec(cssText)) !== null) {
          matches.push({ full: m[0], url: m[2] });
        }
        const uniqueUrls = Array.from(new Set(matches.map(function (x) { return x.url; })));
        const dataMap = {};
        await Promise.all(uniqueUrls.map(async function (fontUrl) {
          try {
            const fRes = await fetch(fontUrl, { mode: 'cors' });
            if (!fRes.ok) return;
            const blob = await fRes.blob();
            const dataUri = await new Promise(function (resolve, reject) {
              const reader = new FileReader();
              reader.onloadend = function () { resolve(reader.result); };
              reader.onerror = reject;
              reader.readAsDataURL(blob);
            });
            dataMap[fontUrl] = dataUri;
          } catch (_) {}
        }));
        cssText = cssText.replace(urlRegex, function (orig, q, u) {
          return dataMap[u] ? 'url("' + dataMap[u] + '")' : orig;
        });
        cssParts.push(cssText);
      } catch (_) {}
    }
    cachedFontEmbedCSS = cssParts.join('\n');
    return cachedFontEmbedCSS;
  }

  async function captureNodeBlob(node) {
    if (!window.htmlToImage) {
      throw new Error('html-to-image CDN is still loading. Try again in 2 seconds.');
    }
    await document.fonts.ready;
    const fontEmbedCSS = await buildEmbeddedFontCSS();
    const wasHints = document.body.classList.contains('show-edit-hints');
    document.body.classList.remove('show-edit-hints');
    document.body.classList.add('is-exporting');
    editableNodes.forEach(function (n) { n.style.outline = ''; });

    try {
      const opts = {
        pixelRatio: 2,
        width: node.offsetWidth,
        height: node.offsetHeight,
        cacheBust: false,
        filter: function (el) {
          if (!el || !el.classList) return true;
          return !el.classList.contains('mockup-swap-pill') &&
                 !el.classList.contains('mockup-fit-btn') &&
                 !el.classList.contains('specimen-upload-chip') &&
                 !el.classList.contains('slice-export-rail') &&
                 !el.classList.contains('exporter-bar');
        }
      };
      if (fontEmbedCSS) {
        opts.fontEmbedCSS = fontEmbedCSS;
      }
      return await window.htmlToImage.toBlob(node, opts);
    } finally {
      document.body.classList.remove('is-exporting');
      if (wasHints) document.body.classList.add('show-edit-hints');
      if (textEditMode) {
        editableNodes.forEach(function (n) {
          n.style.outline = '1px dashed rgba(14, 165, 233, 0.55)';
        });
      }
    }
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2500);
  }

  if (exportCoverBtn) {
    exportCoverBtn.addEventListener('click', async function () {
      const coverEl = document.getElementById('behance-cover');
      if (!coverEl) return;
      try {
        setStatus('Rendering 2× Cover PNG (1616×1264)...');
        const blob = await captureNodeBlob(coverEl);
        triggerDownload(blob, '00-cover.png');
        setStatus('Exported 00-cover.png');
      } catch (err) {
        setStatus('Export error: ' + err.message);
      }
    });
  }

  document.querySelectorAll('[data-export-target]').forEach(function (btn) {
    btn.addEventListener('click', async function () {
      const targetId = btn.getAttribute('data-export-target');
      const filename = btn.getAttribute('data-export-name') || (targetId + '.png');
      const node = document.getElementById(targetId);
      if (!node) return;
      try {
        const origText = btn.textContent;
        btn.textContent = 'Rendering 2×...';
        setStatus('Rendering ' + filename + '...');
        const blob = await captureNodeBlob(node);
        triggerDownload(blob, filename);
        btn.textContent = origText;
        setStatus('Downloaded ' + filename);
      } catch (err) {
        setStatus('Export error: ' + err.message);
      }
    });
  });

  if (downloadZipBtn) {
    downloadZipBtn.addEventListener('click', async function () {
      if (!window.JSZip) {
        setStatus('JSZip is still loading. Retry in 2 seconds.');
        return;
      }
      const zip = new window.JSZip();
      const items = [];
      const coverEl = document.getElementById('behance-cover');
      if (coverEl) items.push({ el: coverEl, name: '00-cover.png' });

      document.querySelectorAll('[data-export-target]').forEach(function (btn) {
        const id = btn.getAttribute('data-export-target');
        const name = btn.getAttribute('data-export-name') || (id + '.png');
        const el = document.getElementById(id);
        if (el) items.push({ el: el, name: name });
      });

      downloadZipBtn.disabled = true;
      try {
        for (let i = 0; i < items.length; i++) {
          setStatus('Rendering (' + (i + 1) + '/' + items.length + ') ' + items[i].name + '...');
          const blob = await captureNodeBlob(items[i].el);
          zip.file(items[i].name, blob);
        }
        setStatus('Compressing Retina ZIP...');
        const zipBlob = await zip.generateAsync({ type: 'blob' });
        triggerDownload(zipBlob, PROJECT_SLUG + '-retina-export.zip');
        setStatus('Exported ' + items.length + ' Retina PNGs to ZIP!');
      } catch (err) {
        setStatus('ZIP export failed: ' + err.message);
      } finally {
        downloadZipBtn.disabled = false;
      }
    });
  }
})();

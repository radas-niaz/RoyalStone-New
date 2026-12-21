/* ============================================================
   Royal Stone Countertop — Instant Estimate
   Plain vanilla JS. No frameworks. Works offline.
   ============================================================ */

/* ---- Easy-to-edit settings (change these here) ---- */
const PRICE_PER_SQFT = 65;
const TAX_RATE = 0.12;
const MAX_DISCOUNT_PERCENT = 100;
const STAFF_KEY = "staff=1";

/* ---- Constants ---- */
const SQFT_PER_SQIN = 1 / 144;
const CM_PER_IN = 2.54;

/* COMPANY is defined in js/main.js and shared (loaded first). */

const TYPE_LABELS = { straight: 'Straight', l: 'L-shape', u: 'U-shape', backsplash: 'Backsplash' };
const INCHES_PER_CM = 1 / CM_PER_IN;

/* ---- State ---- */
var state = {
  unit: 'in',
  discount: '0',
  stone: '',
  pieces: [],
  nextId: 1
};

var isStaff = location.search.indexOf(STAFF_KEY) !== -1;

/* ---- Small helpers ---- */
function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function fmtMoney(n) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

function fmtSqFt(n) {
  return n.toFixed(2);
}

function sectionsFor(type) {
  if (type === 'l') return ['A', 'B'];
  if (type === 'u') return ['A', 'B', 'C'];
  return ['A'];
}

function newPiece(type) {
  var n = state.nextId++;
  var sections = {};
  sectionsFor(type).forEach(function (letter) {
    sections[letter] = { length: '', second: '' };
  });
  return { id: n, name: 'Piece ' + n, type: type || 'straight', sections: sections };
}

/* ---- Validation & math ---- */
function validateValue(raw) {
  var v = String(raw == null ? '' : raw).trim();
  if (v === '') return { ok: false, error: 'Enter a value' };
  if (/[a-zA-Z]/.test(v)) return { ok: false, error: 'Numbers only' };
  if (/[^0-9.\-]/.test(v)) return { ok: false, error: 'Numbers only' };
  var n = parseFloat(v);
  if (isNaN(n)) return { ok: false, error: 'Enter a number' };
  if (n < 0) return { ok: false, error: "Can't be negative" };
  return { ok: true, value: n };
}

function toInches(raw, unit) {
  var r = validateValue(raw);
  if (!r.ok) return NaN;
  return unit === 'cm' ? r.value * INCHES_PER_CM : r.value;
}

function sectionArea(sec, unit) {
  var lengthIn = toInches(sec.length, unit);
  var secondIn = toInches(sec.second, unit);
  if (isNaN(lengthIn) || isNaN(secondIn)) return null;
  return lengthIn * secondIn * SQFT_PER_SQIN;
}

function pieceArea(piece) {
  var letters = sectionsFor(piece.type);
  var total = 0;
  for (var i = 0; i < letters.length; i++) {
    var a = sectionArea(piece.sections[letters[i]], state.unit);
    if (a === null) return null;
    total += a;
  }
  return total;
}

function validateDiscount(raw) {
  var v = String(raw == null ? '' : raw).trim();
  if (v === '') return { ok: false, error: 'Enter a value' };
  if (/[a-zA-Z]/.test(v)) return { ok: false, error: 'Numbers only' };
  if (/[^0-9.\-]/.test(v)) return { ok: false, error: 'Numbers only' };
  var n = parseFloat(v);
  if (isNaN(n)) return { ok: false, error: 'Enter a number' };
  if (n < 0) return { ok: false, error: "Can't be negative" };
  if (n > MAX_DISCOUNT_PERCENT) return { ok: false, error: 'Max ' + MAX_DISCOUNT_PERCENT + '%' };
  return { ok: true, value: n };
}

function computeEstimate() {
  var pieceLines = state.pieces.map(function (piece) {
    var sqFt = pieceArea(piece);
    var valid = sqFt !== null;
    return {
      piece: piece,
      valid: valid,
      sqFt: valid ? sqFt : null,
      price: valid ? sqFt * PRICE_PER_SQFT : null
    };
  });

  var totalSqFt = 0;
  pieceLines.forEach(function (pl) {
    if (pl.valid) totalSqFt += pl.sqFt;
  });

  var discountPct = 0;
  var discountValid = true;
  if (isStaff) {
    var d = validateDiscount(state.discount);
    discountValid = d.ok;
    discountPct = d.ok ? d.value : 0;
  }

  var subtotal = totalSqFt * PRICE_PER_SQFT;
  var discountAmount = subtotal * (discountPct / 100);
  var discountedSubtotal = subtotal - discountAmount;
  var tax = discountedSubtotal * TAX_RATE;
  var total = discountedSubtotal + tax;

  return {
    pieceLines: pieceLines,
    totalSqFt: totalSqFt,
    subtotal: subtotal,
    discountPct: discountPct,
    discountAmount: discountAmount,
    discountedSubtotal: discountedSubtotal,
    tax: tax,
    total: total,
    discountValid: discountValid
  };
}

/* ---- Mini diagram (per piece) ---- */
function miniDiagram(piece, activeSection) {
  var type = piece.type;
  var rects = [];

  if (type === 'backsplash') {
    rects = [{ l: 'A', x: 24, y: 70, w: 132, h: 40 }];
  } else if (type === 'straight') {
    rects = [{ l: 'A', x: 24, y: 44, w: 132, h: 76 }];
  } else if (type === 'l') {
    rects = [
      { l: 'A', x: 24, y: 30, w: 132, h: 42 },
      { l: 'B', x: 24, y: 72, w: 42, h: 72 }
    ];
  } else if (type === 'u') {
    rects = [
      { l: 'A', x: 24, y: 28, w: 132, h: 38 },
      { l: 'B', x: 24, y: 66, w: 38, h: 78 },
      { l: 'C', x: 118, y: 66, w: 38, h: 78 }
    ];
  }

  var parts = rects.map(function (r) {
    var active = r.l === activeSection;
    var fill = active ? 'rgba(212,175,55,.22)' : 'rgba(255,255,255,.05)';
    var stroke = active ? '#d4af37' : 'rgba(255,255,255,.14)';
    var cx = r.x + r.w / 2;
    var cy = r.y + r.h / 2;
    return '<rect x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="' + (active ? '#d4af37' : '#2d313d') + '" stroke="' + (active ? '#d4af37' : 'rgba(255,255,255,.18)') + '" stroke-width="1"/>' +
      '<text x="' + cx + '" y="' + (cy + 3.6) + '" text-anchor="middle" font-size="11" font-weight="800" fill="' + (active ? '#1a1405' : '#d9d5cc') + '" font-family="Inter, Segoe UI, sans-serif">' + r.l + '</text>';
  });

  return '<svg viewBox="0 0 180 180" role="img" aria-label="' + esc(TYPE_LABELS[type] || 'Piece') + ' diagram">' + parts.join('') + '</svg>';
}

function miniDiagramHint(piece, activeSection) {
  if (!activeSection) return 'Type into a field to highlight its section';
  var letters = sectionsFor(piece.type);
  var i = letters.indexOf(activeSection);
  var label = letters.length > 1 ? ('Section ' + activeSection + ' (' + (i === 0 ? 'full length' : 'side wall') + ')') : 'Section A';
  return 'Highlighting ' + label;
}

/* ---- Piece card HTML ---- */
function sectionLabel(letter, type) {
  if (type === 'backsplash') return 'Section A — Length & Height';
  if (type === 'straight') return 'Section A — Length & Depth';
  if (type === 'l' && letter === 'B') return 'Section B — from end of A';
  if (type === 'l') return 'Section A — full length';
  if (type === 'u' && letter === 'A') return 'Section A — full length';
  return 'Section ' + letter + ' — from end of previous';
}

function pieceCardHTML(piece) {
  var letters = sectionsFor(piece.type);
  var unitLabel = state.unit === 'cm' ? 'cm' : 'in';
  var secondLabel = piece.type === 'backsplash' ? 'Height' : 'Depth';
  var name = esc(piece.name);
  var nameInput = '<input class="piece-name" type="text" value="' + name + '" aria-label="Piece name" maxlength="60">';

  var typeOptions = Object.keys(TYPE_LABELS).map(function (t) {
    return '<option value="' + t + '"' + (piece.type === t ? ' selected' : '') + '>' + TYPE_LABELS[t] + '</option>';
  }).join('');

  var sectionsHTML = letters.map(function (letter) {
    var sec = piece.sections[letter];
    return '<div class="section-group" data-section="' + letter + '">' +
      '<div class="section-label"><span class="dot"></span>' + esc(sectionLabel(letter, piece.type)) + '</div>' +
      '<div class="field-row">' +
        '<div class="field">' +
          '<label for="p-' + piece.id + '-' + letter + '-len">Length (' + unitLabel + ')</label>' +
          '<input class="dim-input" id="p-' + piece.id + '-' + letter + '-len" data-field="length" data-section="' + letter + '" type="text" inputmode="decimal" value="' + esc(sec.length) + '" aria-label="Section ' + letter + ' length in ' + (state.unit === 'cm' ? 'centimetres' : 'inches') + '">' +
          '<p class="field-error" data-error="length" data-section="' + letter + '"></p>' +
        '</div>' +
        '<div class="field">' +
          '<label for="p-' + piece.id + '-' + letter + '-sec">' + secondLabel + ' (' + unitLabel + ')</label>' +
          '<input class="dim-input" id="p-' + piece.id + '-' + letter + '-sec" data-field="second" data-section="' + letter + '" type="text" inputmode="decimal" value="' + esc(sec.second) + '" aria-label="Section ' + letter + ' ' + secondLabel.toLowerCase() + ' in ' + (state.unit === 'cm' ? 'centimetres' : 'inches') + '">' +
          '<p class="field-error" data-error="second" data-section="' + letter + '"></p>' +
        '</div>' +
      '</div>' +
    '</div>';
  }).join('');

  return '<article class="piece-card" data-id="' + piece.id + '">' +
    '<div class="piece-head">' +
      nameInput +
      '<select class="piece-type" aria-label="Piece type">' + typeOptions + '</select>' +
      '<button type="button" class="icon-btn dup-btn" title="Duplicate" aria-label="Duplicate this piece">⧉</button>' +
      '<button type="button" class="icon-btn del-btn" title="Remove" aria-label="Remove this piece">✕</button>' +
      '<span class="piece-sqft" data-piece-sqft></span>' +
    '</div>' +
    '<div class="piece-body">' +
      '<div class="piece-fields">' + sectionsHTML + '</div>' +
      '<div class="piece-diagram" data-diagram>' + miniDiagram(piece, null) +
        '<p class="piece-diagram-hint" data-diagram-hint>Type into a field to highlight its section</p>' +
      '</div>' +
    '</div>' +
  '</article>';
}

/* ---- Render & bind ---- */
function renderPieces() {
  var list = document.getElementById('pieces-list');
  list.innerHTML = state.pieces.map(pieceCardHTML).join('');
  bindPieceEvents();
  updateSummary();
}

function updateDiagram(card) {
  var id = parseInt(card.getAttribute('data-id'), 10);
  var piece = state.pieces.find(function (p) { return p.id === id; });
  if (!piece) return;
  var active = card.getAttribute('data-active-section') || null;
  var diagram = card.querySelector('[data-diagram]');
  if (diagram) {
    var svg = miniDiagram(piece, active);
    diagram.innerHTML = svg + '<p class="piece-diagram-hint" data-diagram-hint>' + esc(miniDiagramHint(piece, active)) + '</p>';
  }
}

function bindPieceEvents() {
  document.querySelectorAll('.piece-card').forEach(function (card) {
    var id = parseInt(card.getAttribute('data-id'), 10);
    var piece = state.pieces.find(function (p) { return p.id === id; });
    if (!piece) return;

    card.querySelector('.piece-name').addEventListener('input', function (e) {
      piece.name = e.target.value;
      updateSummary();
    });

    card.querySelector('.piece-type').addEventListener('change', function (e) {
      var newType = e.target.value;
      var old = piece;
      var letters = sectionsFor(newType);
      var newSections = {};
      // keep values where sensible: A always kept; B/C only when they exist
      letters.forEach(function (letter) {
        var prev = old.sections[letter];
        newSections[letter] = prev ? { length: prev.length, second: prev.second } : { length: '', second: '' };
      });
      old.type = newType;
      old.sections = newSections;
      renderPieces();
      var newCard = document.querySelector('.piece-card[data-id="' + old.id + '"]');
      if (newCard) {
        var sel = newCard.querySelector('.piece-type');
        if (sel) sel.focus();
      }
    });

    card.querySelectorAll('.dim-input').forEach(function (input) {
      input.addEventListener('input', function () {
        var section = input.getAttribute('data-section');
        var field = input.getAttribute('data-field');
        if (!piece.sections[section]) return;
        piece.sections[section][field] = input.value;
        validateFieldInput(input);
        updateSummary();
      });
      input.addEventListener('focusin', function () {
        card.setAttribute('data-active-section', input.getAttribute('data-section'));
        updateDiagram(card);
      });
    });

    card.querySelector('.dup-btn').addEventListener('click', function () {
      var idx = state.pieces.findIndex(function (p) { return p.id === id; });
      var copy = {
        id: state.nextId++,
        name: (piece.name || 'Piece') + ' copy',
        type: piece.type,
        sections: {}
      };
      sectionsFor(copy.type).forEach(function (letter) {
        var prev = piece.sections[letter];
        copy.sections[letter] = prev ? { length: prev.length, second: prev.second } : { length: '', second: '' };
      });
      state.pieces.splice(idx + 1, 0, copy);
      renderPieces();
    });

    card.querySelector('.del-btn').addEventListener('click', function () {
      state.pieces = state.pieces.filter(function (p) { return p.id !== id; });
      renderPieces();
    });
  });
}

function validateFieldInput(input) {
  var raw = input.value;
  var r = validateValue(raw);
  var errorEl = input.closest('.field').querySelector('.field-error');
  if (r.ok) {
    input.classList.remove('invalid');
    if (errorEl) errorEl.textContent = '';
  } else {
    input.classList.add('invalid');
    if (errorEl) errorEl.textContent = r.error;
  }
}

/* ---- Summary ---- */
function updateSummary() {
  var c = computeEstimate();

  // per-piece card sqft label
  state.pieces.forEach(function (piece) {
    var card = document.querySelector('.piece-card[data-id="' + piece.id + '"]');
    if (!card) return;
    var label = card.querySelector('[data-piece-sqft]');
    var line = c.pieceLines.find(function (pl) { return pl.piece.id === piece.id; });
    if (line && line.valid) {
      label.innerHTML = '<strong>' + fmtSqFt(line.sqFt) + ' sq ft</strong>';
    } else {
      label.innerHTML = '<strong>—</strong>';
    }
  });

  // summary piece lines
  var summaryPieces = document.getElementById('summary-pieces');
  if (c.pieceLines.length === 0) {
    summaryPieces.innerHTML = '<p class="summary-note" style="border:0;padding-top:0;margin-top:0;">No pieces yet. Add one below.</p>';
  } else {
    summaryPieces.innerHTML = c.pieceLines.map(function (pl) {
      var name = esc(pl.piece.name || 'Piece');
      if (!pl.valid) {
        return '<div class="sum-piece"><div class="sum-piece-name"><span>' + name + '</span><span class="sum-piece-sqft bad">invalid</span></div>' +
          '<div class="sum-piece-price"><span class="bad">check the fields</span></div></div>';
      }
      return '<div class="sum-piece"><div class="sum-piece-name"><span>' + name + '</span><span class="sum-piece-sqft">' + fmtSqFt(pl.sqFt) + ' sq ft</span></div>' +
        '<div class="sum-piece-price">' + fmtMoney(pl.price) + '</div></div>';
    }).join('');
  }

  document.getElementById('sum-sqft').textContent = fmtSqFt(c.totalSqFt);
  document.getElementById('sum-subtotal').textContent = fmtMoney(c.subtotal);

  var showDiscount = c.discountPct > 0;
  document.getElementById('sum-discount').hidden = !showDiscount;
  document.getElementById('sum-disc-row').hidden = !showDiscount;
  if (showDiscount) {
    document.getElementById('sum-discount-pct').textContent = c.discountPct % 1 === 0 ? c.discountPct.toFixed(0) : String(c.discountPct);
    document.getElementById('sum-discount-amt').textContent = '-' + fmtMoney(c.discountAmount);
    document.getElementById('sum-discounted').textContent = fmtMoney(c.discountedSubtotal);
  }

  document.getElementById('sum-tax').textContent = fmtMoney(c.tax);
  document.getElementById('sum-total').textContent = fmtMoney(c.total);

  buildPrintArea();
}

/* ---- Discount ---- */
function updateDiscountField() {
  var input = document.getElementById('discount-input');
  var errorEl = document.getElementById('discount-error');
  var r = validateDiscount(input.value);
  state.discount = input.value;
  if (r.ok) {
    input.classList.remove('invalid');
    if (errorEl) errorEl.textContent = '';
  } else {
    input.classList.add('invalid');
    if (errorEl) errorEl.textContent = r.error === 'Enter a value' ? 'Enter a value' : r.error;
  }
  updateSummary();
}

/* ---- Quote message ---- */
function buildQuoteMessage() {
  var c = computeEstimate();
  var n = state.pieces.length;
  var lines = ['Estimated countertop quote — ' + n + ' piece' + (n === 1 ? '' : 's')];
  c.pieceLines.forEach(function (pl) {
    var label = pl.piece.name || 'Piece';
    if (pl.valid) {
      lines.push('- ' + label + ' (' + TYPE_LABELS[pl.piece.type] + '): ' + fmtSqFt(pl.sqFt) + ' sq ft — ' + fmtMoney(pl.price));
    } else {
      lines.push('- ' + label + ' (' + TYPE_LABELS[pl.piece.type] + '): invalid — needs review');
    }
  });
  lines.push('Total: ' + fmtSqFt(c.totalSqFt) + ' sq ft');
  lines.push('Subtotal: ' + fmtMoney(c.subtotal));
  if (c.discountPct > 0) {
    lines.push('Discount (' + c.discountPct + '%): -' + fmtMoney(c.discountAmount));
    lines.push('Discounted subtotal: ' + fmtMoney(c.discountedSubtotal));
  }
  lines.push('Tax (12%): ' + fmtMoney(c.tax));
  lines.push('Estimated total: ' + fmtMoney(c.total));
  if (state.stone) lines.push('Stone: ' + state.stone);
  lines.push('Please confirm the price after a template measure.');
  return lines.join('\n');
}

/* ---- Print ---- */
function buildPrintArea() {
  var c = computeEstimate();
  var today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  var pieceRows = c.pieceLines.map(function (pl) {
    var name = esc(pl.piece.name || 'Piece');
    if (!pl.valid) {
      return '<tr><td>' + name + '</td><td class="num">—</td><td class="num">—</td></tr>';
    }
    return '<tr><td>' + name + ' <span style="color:#555">(' + esc(TYPE_LABELS[pl.piece.type]) + ')</span></td><td class="num">' + fmtSqFt(pl.sqFt) + ' sq ft</td><td class="num">' + fmtMoney(pl.price) + '</td></tr>';
  }).join('');

  var discountRows = '';
  if (c.discountPct > 0) {
    discountRows =
      '<div class="pr discount"><span>Discount (' + c.discountPct + '%)</span><span>-' + fmtMoney(c.discountAmount) + '</span></div>' +
      '<div class="pr"><span>Discounted subtotal</span><span>' + fmtMoney(c.discountedSubtotal) + '</span></div>';
  }

  document.getElementById('print-area').innerHTML =
    '<div class="print-head">' +
      '<img src="images/logo/logo.png" alt="' + esc(COMPANY.name) + ' logo">' +
      '<div>' +
        '<h1>' + esc(COMPANY.name) + '</h1>' +
        '<p>' + esc(COMPANY.address) + ' · Phone: ' + esc(COMPANY.phone) + ' · ' + esc(COMPANY.email) + '</p>' +
      '</div>' +
    '</div>' +
    '<h2 class="print-title">Estimated quote</h2>' +
    '<p class="print-date">' + esc(today) + '</p>' +
    '<table class="print-table">' +
      '<thead><tr><th>Piece</th><th style="text-align:right">Area</th><th style="text-align:right">Price</th></tr></thead>' +
      '<tbody>' + (pieceRows || '<tr><td colspan="3">No pieces added.</td></tr>') + '</tbody>' +
    '</table>' +
    '<div class="print-totals">' +
      '<div class="pr"><span>Total sq ft</span><span>' + fmtSqFt(c.totalSqFt) + '</span></div>' +
      '<div class="pr"><span>Subtotal</span><span>' + fmtMoney(c.subtotal) + '</span></div>' +
      discountRows +
      '<div class="pr"><span>Tax (12%)</span><span>' + fmtMoney(c.tax) + '</span></div>' +
      '<div class="pr total"><span>Estimated total</span><span>' + fmtMoney(c.total) + '</span></div>' +
    '</div>' +
    '<p class="print-note">This is an estimate only. Final price is confirmed after a template measure. Stone choice, edges, cutouts and installation may change the price.</p>';
}

/* ---- Stone picker ---- */
function populateStonePicker() {
  var picker = document.getElementById('stone-picker');
  if (!picker) return;
  var names = [];
  if (typeof PRODUCTS !== 'undefined' && Array.isArray(PRODUCTS)) {
    PRODUCTS.forEach(function (p) {
      if (p && p.name) names.push(p.name);
    });
  }
  var options = ['<option value="">Optional — pick a stone</option>'];
  names.forEach(function (n) {
    options.push('<option value="' + esc(n) + '">' + esc(n) + '</option>');
  });
  picker.innerHTML = options.join('');
  picker.addEventListener('change', function () {
    state.stone = picker.value;
  });
}

/* ---- Unit toggle ---- */
function setUnit(unit) {
  if (unit === state.unit) return;
  var factor = unit === 'cm' ? CM_PER_IN : INCHES_PER_CM;
  state.pieces.forEach(function (piece) {
    sectionsFor(piece.type).forEach(function (letter) {
      var sec = piece.sections[letter];
      if (!sec) return;
      if (sec.length !== '' && sec.length != null) {
        var n = parseFloat(sec.length);
        if (!isNaN(n)) {
          var converted = unit === 'cm' ? n * CM_PER_IN : n * INCHES_PER_CM;
          sec.length = (unit === 'cm' ? Math.round(converted * 10) / 10 : Math.round(converted * 100) / 100).toString();
        }
      }
      if (sec.second !== '' && sec.second != null) {
        var m = parseFloat(sec.second);
        if (!isNaN(m)) {
          var c2 = unit === 'cm' ? m * CM_PER_IN : m * INCHES_PER_CM;
          sec.second = (unit === 'cm' ? Math.round(c2 * 10) / 10 : Math.round(c2 * 100) / 100).toString();
        }
      }
    });
  });
  state.unit = unit;
  document.querySelectorAll('.unit-toggle button').forEach(function (b) {
    b.classList.toggle('active', b.getAttribute('data-unit') === unit);
  });
  document.getElementById('unit-note').textContent = unit === 'cm' ? 'Values shown in centimetres — converted to inches in the math.' : 'Prices use square feet.';
  renderPieces();
}

/* ---- Init ---- */
function init() {
  state.pieces = [newPiece('straight')];

  // staff discount
  var discountWrap = document.getElementById('discount-wrap');
  if (isStaff) {
    discountWrap.hidden = false;
    var discountInput = document.getElementById('discount-input');
    discountInput.addEventListener('input', updateDiscountField);
  }

  populateStonePicker();
  renderPieces();

  document.getElementById('add-piece').addEventListener('click', function () {
    state.pieces.push(newPiece('straight'));
    renderPieces();
    var cards = document.querySelectorAll('.piece-card');
    var last = cards[cards.length - 1];
    if (last) {
      last.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      var nameInput = last.querySelector('.piece-name');
      if (nameInput) { nameInput.focus(); nameInput.select(); }
    }
  });

  document.querySelectorAll('.unit-toggle button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setUnit(btn.getAttribute('data-unit'));
    });
  });

  document.getElementById('start-estimate').addEventListener('click', function () {
    document.getElementById('calculator').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.getElementById('request-quote').addEventListener('click', function () {
    var msg = buildQuoteMessage();
    var url = 'contact.html?msg=' + encodeURIComponent(msg);
    if (state.stone) url += '&stone=' + encodeURIComponent(state.stone);
    window.location.href = url;
  });

  document.getElementById('print-estimate').addEventListener('click', function () {
    buildPrintArea();
    window.print();
  });
}

document.addEventListener('DOMContentLoaded', init);

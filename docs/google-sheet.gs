/* Keeps Neer Valam's members, donations and pledges in a private Google Sheet, and sends the emails.
   1. Create a Google Sheet in the Foundation's account. Open Extensions > Apps Script and paste this file.
   2. Project Settings > Script Properties: add SECRET with long random text (30 or more characters).
   3. Run the function named setup once and allow the permissions it asks for.
   4. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
   5. Put the address ending in /exec and the same SECRET in .env.local (see .env.example).
   When you change this file later: Deploy > Manage deployments > Edit > New version.
   Keep the sheet private. It holds phone numbers, addresses and PANs. Do not reorder or rename columns.
   To stop a member card working, change that row's status from active to stopped. */
const TABS = {
  Members: ['member_id', 'token', 'joined', 'status', 'name', 'mobile', 'email', 'role', 'state', 'district', 'water_body', 'note'],
  Donations: ['receipt_no', 'token', 'order_id', 'payment_id', 'status', 'created', 'paid_at', 'amount', 'method', 'purpose', 'donor_type', 'name', 'mobile', 'email', 'address', 'wants_tax', 'pan', 'test'],
  Pledges: ['received', 'name', 'mobile', 'email', 'amount', 'purpose', 'donor_type'],
};

function setup() {
  Object.keys(TABS).forEach(tab);
  MailApp.getRemainingDailyQuota();
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const { secret, action, data, site } = JSON.parse(e.postData.contents);
    const mine = PropertiesService.getScriptProperties().getProperty('SECRET');
    if (!mine || secret !== mine) return reply({ ok: false, error: 'wrong secret' });
    if (!Object.prototype.hasOwnProperty.call(ACTIONS, action)) return reply({ ok: false, error: 'unknown action' });
    lock.waitLock(20000); // one at a time, so two people never get the same number
    return reply(Object.assign({ ok: true }, ACTIONS[action](data, site)));
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: 'script error' });
  } finally {
    lock.releaseLock();
  }
}

const ACTIONS = {
  addMember(d, site) {
    const old = find('Members', 'mobile', d.mobile, last10);
    if (old) {
      if (old.status === 'active') mailCard(old, site);
      return { duplicate: true };
    }
    const now = new Date().toISOString();
    const row = Object.assign({}, d, { member_id: 'NV-' + now.slice(0, 4) + '-' + next('member'), joined: now, status: 'active' });
    add('Members', row);
    mailCard(row, site);
    return { row };
  },
  addPledge(d) {
    add('Pledges', Object.assign({ received: new Date().toISOString() }, d));
    return {};
  },
  startDonation(d) {
    add('Donations', Object.assign({}, d, { status: 'started', created: new Date().toISOString() }));
    return {};
  },
  finishDonation(d, site) {
    const row = find('Donations', 'order_id', d.order_id);
    if (!row || Number(row.amount) !== Number(d.amount)) {
      console.error('Payment does not match a donation: ' + d.payment_id);
      return { row: null };
    }
    if (row.status !== 'started') return { row }; // already done
    const now = new Date();
    const year = taxYear(now);
    const test = row.test === 'yes';
    const done = {
      status: 'paid', payment_id: d.payment_id, method: d.method, paid_at: now.toISOString(),
      receipt_no: (test ? 'TEST/' : 'NVF/') + year + '/' + next((test ? 'test ' : 'receipt ') + year),
    };
    change('Donations', row._row, done);
    Object.assign(row, done);
    mail(row.email, (test ? 'TEST ' : '') + 'Your donation receipt ' + row.receipt_no,
      'Dear ' + row.name + ',\n\nThank you. We have received your donation of Rs ' + row.amount + '.\n\nYour receipt: ' + site + '/receipt/' + row.token +
      (row.wants_tax === 'yes' ? '\n\nThis receipt is not the tax certificate. We will send your Form 114 after the tax year ends.' : ''));
    return { row };
  },
  refundDonation(d) {
    const row = find('Donations', 'payment_id', d.payment_id);
    if (row) change('Donations', row._row, { status: 'refunded' });
    return {};
  },
  getMember: (d) => ({ row: pick(find('Members', 'token', d.token), ['member_id', 'token', 'name', 'role', 'district', 'state', 'joined', 'status']) }),
  getDonation: (d) => ({ row: find('Donations', 'token', d.token) }),
  checkMember(d) {
    const m = find('Members', 'member_id', d.member_id);
    return { row: m && m.status === 'active' ? { joined: m.joined } : null };
  },
};

function tab(name) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(name);
  if (!sheet) {
    sheet = book.insertSheet(name);
    sheet.appendRow(TABS[name]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}
// The leading apostrophe stores everything as text, so nobody can submit a formula.
const safe = (v) => (v === undefined || v === null || v === '' ? '' : "'" + String(v).slice(0, 1000));
function add(name, d) {
  tab(name).appendRow(TABS[name].map((c) => safe(d[c])));
}
function change(name, rowNumber, d) {
  Object.keys(d).forEach((c) => tab(name).getRange(rowNumber, TABS[name].indexOf(c) + 1).setValue(safe(d[c])));
}
function find(name, column, value, clean) {
  const f = clean || String;
  if (!value) return null;
  const rows = tab(name).getDataRange().getValues();
  const at = TABS[name].indexOf(column);
  for (let i = 1; i < rows.length; i++) {
    if (f(rows[i][at]) === f(value)) {
      const out = { _row: i + 1 };
      TABS[name].forEach((c, n) => (out[c] = String(rows[i][n])));
      return out;
    }
  }
  return null;
}
const last10 = (v) => String(v).replace(/\D/g, '').slice(-10);
const pick = (row, keys) => row && keys.reduce((o, k) => ((o[k] = row[k]), o), {});
/** The next number in a series, kept even if rows are deleted. */
function next(series) {
  const props = PropertiesService.getScriptProperties();
  const n = Number(props.getProperty('count ' + series) || 0) + 1;
  props.setProperty('count ' + series, String(n));
  return ('0000' + n).slice(-5);
}
function taxYear(date) {
  const [y, m] = Utilities.formatDate(date, 'Asia/Kolkata', 'yyyy-MM').split('-').map(Number);
  const start = m >= 4 ? y : y - 1;
  return start + '-' + String(start + 1).slice(2);
}
function mailCard(m, site) {
  mail(m.email, 'Your Neer Valam member card', 'Dear ' + m.name + ',\n\nWelcome to Neer Valam Foundation. Your member ID is ' + m.member_id + '.\n\nYour card: ' + site + '/member/' + m.token + '\n\nThis link is private to you.');
}
/** A failed email must never undo a saved record. */
function mail(to, subject, body) {
  if (!to) return;
  try {
    MailApp.sendEmail({ to, subject, body, name: 'Neer Valam Foundation' });
  } catch (err) {
    console.error('Email not sent: ' + err);
  }
}
function reply(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

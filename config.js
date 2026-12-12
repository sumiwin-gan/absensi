// =============================================================
// Tempel URL Web App Google Apps Script di sini
// (Apps Script > Deploy > Manage deployments > URL yang berakhiran /exec)
// =============================================================
window.ABSEN_API = 'https://script.google.com/macros/s/AKfycbxoobTw2jCJumIymsrVmefVXtGXkeMYXArNKvTvqqt9j_HKJwctNkk069TBnK6UmF4/exec';

window.api = async function (action, data) {
  if (!window.ABSEN_API || window.ABSEN_API.indexOf('PASTE') === 0) throw new Error('URL API belum diisi di config.js');
  const res = await fetch(window.ABSEN_API, { method: 'POST', body: JSON.stringify(Object.assign({ action }, data || {})) });
  const j = await res.json();
  if (!j.ok) throw new Error(j.error || 'Terjadi kesalahan');
  return j.data;
};

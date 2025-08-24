
async function loadRoute(routeName) {
  const response = await fetch(`http://localhost:5000/jadual?laluan=${routeName}`);
  const data = await response.json();
  const jadual = data[0];

  let html = `<h2>${jadual.route}</h2>`;
  html += `<p><strong>Hentian:</strong> ${jadual.stops.join(', ')}</p>`;
  html += `<p><strong>Waktu:</strong> ${jadual.times.join(', ')}</p>`;
  html += `<p><strong>Nota:</strong> ${jadual.notes.join(', ')}</p>`;

  document.getElementById('schedule').innerHTML = html;
}

import './explore.css';

const storageKey = 'cu.visited.v1';
const arrivalRadius = 8;

export function createGuide(stops, player, closeMap, toast) {
  const visited = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved)) {
      for (const [name] of stops) if (saved.includes(name)) visited.add(name);
    }
  } catch { /* Private browsing can disable storage. */ }

  let route = [];
  const distance = ([, x, z]) => Math.hypot(x - player.x, z - player.z);

  function start(destinations) {
    route = destinations;
    closeMap();
    toast(`Follow the blue marker to ${route[0][0]}`);
  }

  function decorateMap(list) {
    const header = document.createElement('div');
    header.className = 'explore';
    const status = document.createElement('span');
    const action = document.createElement('button');
    action.type = 'button';
    header.append(status, action);
    list.before(header);
    const column = document.createElement('div');
    header.before(column);
    column.append(header, list);

    const tour = ['Butler Library', 'South Field', 'College Walk', 'Low Plaza']
      .map(name => stops.find(stop => stop[0] === name)).filter(Boolean);
    function refresh() {
      action.textContent = route.length ? 'End walk' : 'Take the quad walk';
      if (route.length) status.textContent = 'To ' + route[0][0];
      else if (visited.size === stops.length) status.textContent = 'All stops visited ✓';
      else status.textContent = `${visited.size} of ${stops.length} visited`;
    }
    refresh();
    action.onclick = () => {
      if (route.length) {
        route = [];
        refresh();
      } else start(tour.slice());
    };

    for (const button of list.querySelectorAll('[data-i]')) {
      const stop = stops[Number(button.dataset.i)];
      if (!stop) continue;
      const row = button.parentElement;
      row.classList.add('walk-stop');
      button.title = 'Teleport to ' + stop[0];
      if (visited.has(stop[0])) {
        button.classList.add('visited');
        button.setAttribute('aria-label', button.title + ', visited');
      }
      const walk = document.createElement('button');
      walk.type = 'button';
      walk.textContent = 'Walk';
      walk.setAttribute('aria-label', 'Walk to ' + stop[0]);
      walk.onclick = () => start([stop]);
      row.append(walk);
    }
  }

  function update(g, yaw, pixelsPerMeter) {
    for (const stop of stops) {
      if (visited.has(stop[0]) || distance(stop) > arrivalRadius) continue;
      visited.add(stop[0]);
      try { localStorage.setItem(storageKey, JSON.stringify([...visited])); } catch {}
    }
    if (!route.length) return;
    if (distance(route[0]) <= arrivalRadius) {
      const [name] = route.shift();
      toast(route.length ? `${name} · Next up, ${route[0][0]}` : `Arrived at ${name}`);
      if (!route.length) return;
    }

    const [, x, z] = route[0];
    const meters = distance(route[0]);
    const bearing = yaw + Math.atan2(x - player.x, player.z - z);
    // Keep the pointer clear of the north badge and the player's red arrow.
    const radius = Math.min(112, Math.max(40, meters * pixelsPerMeter));
    g.save();
    g.setTransform(1, 0, 0, 1, 180, 180);
    g.rotate(bearing);
    g.translate(0, -radius);
    g.fillStyle = '#155487';
    g.strokeStyle = '#fff9e9';
    g.lineWidth = 5;
    g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(0, -20);
    g.lineTo(16, 14);
    g.lineTo(0, 8);
    g.lineTo(-16, 14);
    g.closePath();
    g.stroke();
    g.fill();
    // Shift the readout into a corner when north points down.
    const labelX = Math.cos(yaw) < -.8 ? (Math.sin(yaw) > 0 ? 70 : 290) : 180;
    g.setTransform(1, 0, 0, 1, labelX, 331);
    g.beginPath();
    g.roundRect(-62, -24, 124, 48, 8);
    g.fill();
    g.fillStyle = '#fff9e9';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = 'bold 32px Georgia';
    g.fillText(Math.round(meters) + ' m', 0, 1);
    g.restore();
  }

  return { decorateMap, update, clear: () => { route = []; } };
}

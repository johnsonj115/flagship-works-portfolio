---
tags:
  - Docker
  - Node.js
  - API
  - JavaScript
  - System Administration
---
# System Stats

The stats below are live system metrics from the server hosting this site. Every hour, six new stats are randomly selected and displayed.

## Live Server Status

<div id="stats-grid" class="telemetry-grid">
  <div class="telemetry-card">Loading live telemetry...</div>
</div>

<script>
  async function fetchStats() {
    const grid = document.getElementById('stats-grid');
    if (!grid) return;
    try {
      const response = await fetch('/api/stats');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const stats = await response.json();

      grid.innerHTML = '';

      stats.forEach(stat => {
        const card = document.createElement('div');
        card.className = 'telemetry-card';

        const value = document.createElement('div');
        value.className = 'telemetry-value';
        value.textContent = stat.value;

        const label = document.createElement('div');
        label.className = 'telemetry-label';
        label.textContent = stat.label;

        card.appendChild(value);
        card.appendChild(label);
        grid.appendChild(card);
      });
    } catch (error) {
      console.error('Failed to load stats:', error);
      if (!grid.querySelector('.telemetry-value')) {
        grid.innerHTML = '<div class="telemetry-card">Live telemetry temporarily unavailable.</div>';
      }
    }
  }

  fetchStats();
  setInterval(fetchStats, 5000);
</script>

*[API]: Application Programming Interface

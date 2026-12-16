---
tags:
  - Docker
  - Networking
  - Cybersecurity
---
# Network Security

!!! tip "Summary"
    By self-hosting a network-wide DNS sinkhole (AdGuard) and an active Intrusion Prevention System (CrowdSec), I dramatically improved the browsing experience and security posture for my local network and this portfolio site. 

<div id="security-stats" class="telemetry-grid">
  <div class="telemetry-card telemetry-card--alert">
    <div id="stat-crowdsec" class="telemetry-value">Loading...</div>
    <div class="telemetry-label">Malicious Requests Dropped</div>
  </div>
  <div class="telemetry-card">
    <div id="stat-adguard" class="telemetry-value">Loading...</div>
    <div class="telemetry-label">DNS Requests Blocked</div>
  </div>
</div>

<script>
  async function fetchSecurityStats() {
    try {
      const response = await fetch('/api/security');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      document.getElementById('stat-crowdsec').innerText =
        data.crowdsec_dropped !== null && data.crowdsec_dropped !== undefined
          ? String(data.crowdsec_dropped)
          : 'Unavailable';
      document.getElementById('stat-adguard').innerText =
        data.adguard_blocked_percent !== null && data.adguard_blocked_percent !== undefined
          ? data.adguard_blocked_percent + '%'
          : 'Unavailable';
    } catch (e) {
      console.error('Failed to load stats', e);
      document.getElementById('stat-crowdsec').innerText = 'Unavailable';
      document.getElementById('stat-adguard').innerText = 'Unavailable';
    }
  }
  fetchSecurityStats();
  setInterval(fetchSecurityStats, 60000);
</script>

## System Architecture

This diagram illustrates how this very portfolio is securely served from my local bare-metal server to the public internet using industry-standard proxy and WAF (Web Application Firewall) technologies.

![Diagram illustrating the network security architecture showing how the portfolio is securely served from a local bare-metal server to the public internet using Cloudflare, Caddy, CrowdSec, and AdGuard Home](../assets/diagrams/network-security-dark.svg#only-dark){ .architecture-diagram }
![Diagram illustrating the network security architecture showing how the portfolio is securely served from a local bare-metal server to the public internet using Cloudflare, Caddy, CrowdSec, and AdGuard Home](../assets/diagrams/network-security-light.svg#only-light){ .architecture-diagram }

## The Networking Stack

### Caddy (Reverse Proxy)
Caddy serves as the primary entry point for all web traffic hitting my server. It acts as a lightweight, performant reverse proxy that automatically handles SSL certificate issuance and renewal via Let's Encrypt. By configuring Caddy, I can securely expose individual Docker containers to the web through specific subdomains while keeping the rest of the internal network isolated.

### CrowdSec (Intrusion Prevention System)
CrowdSec works in tandem with Caddy as a collaborative Web Application Firewall (WAF) and Intrusion Prevention System (IPS). It analyzes Caddy's access logs in real-time, detecting and blocking malicious behavior such as port scanning, credential stuffing, and known CVE exploits. CrowdSec shares intelligence with a global community, meaning my server actively blocks IP addresses that have been flagged for attacking other CrowdSec users worldwide.

### AdGuard Home (Network-Wide DNS)
AdGuard Home acts as the primary DNS server for my entire local network (via DHCP assignment from my router). Every time a device tries to resolve a domain name, the request goes through AdGuard. If the domain is found on a massive community-maintained blocklist (tracking telemetry, malware, or ads), the request is intercepted and dropped into a "sinkhole."

**Key Configurations:**

*   **DNS-over-HTTPS (DoH):** Upstream DNS queries are encrypted, preventing ISP snooping.

*   **Local DNS Rewrites:** Configured local domain rewrites to keep internal traffic off the public internet, dramatically reducing latency and external bandwidth usage.

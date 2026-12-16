const express = require('express');
const axios = require('axios');
const app = express();

app.disable('etag');
app.use('/api', (req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
});

const BESZEL_URL = process.env.BESZEL_URL || 'http://beszel:8090';
const BESZEL_EMAIL = process.env.BESZEL_EMAIL || '';
const BESZEL_PASSWORD = process.env.BESZEL_PASSWORD || '';

// The master list of safe stat keys. No IPs, hostnames, or PII.
const SAFE_STATS_POOL = [
    'cpu_usage',
    'cpu_cores',
    'mem_usage',
    'mem_total',
    'uptime',
    'load_1m',
    'load_5m',
    'os_name',
    'disk_usage',
    'docker_containers'
];

let currentSelectedKeys = [];
let beszelToken = null;
let cachedLiveData = null;
let cachedAt = 0;

function rotateStats() {
    // Shuffle and pick 6
    const shuffled = [...SAFE_STATS_POOL].sort(() => 0.5 - Math.random());
    currentSelectedKeys = shuffled.slice(0, 6);
    console.log('Rotated stats selection:', currentSelectedKeys);
}

// Initial selection and setup 1-hour interval
rotateStats();
setInterval(rotateStats, 60 * 60 * 1000);

// Helper to format bytes
function formatBytes(bytes) {
    if (!bytes || bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Helper to format seconds into "Xd HH:MM:SS"
function formatUptime(totalSeconds) {
    const sec = Math.max(0, Math.floor(Number(totalSeconds) || 0));
    const days = Math.floor(sec / 86400);
    const hours = String(Math.floor((sec % 86400) / 3600)).padStart(2, '0');
    const mins = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const secs = String(sec % 60).padStart(2, '0');
    return days > 0 ? `${days} days, ${hours}:${mins}:${secs}` : `${hours}:${mins}:${secs}`;
}

async function getBeszelToken(forceRefresh = false) {
    if (beszelToken && !forceRefresh) return beszelToken;
    const res = await axios.post(
        `${BESZEL_URL}/api/collections/_superusers/auth-with-password`,
        { identity: BESZEL_EMAIL, password: BESZEL_PASSWORD },
        { timeout: 4000 }
    );
    beszelToken = res.data.token;
    return beszelToken;
}

async function fetchBeszelLiveData() {
    const now = Date.now();
    if (cachedLiveData && (now - cachedAt) < 3000) {
        return cachedLiveData;
    }

    const attempt = async (forceAuth) => {
        const token = await getBeszelToken(forceAuth);
        const headers = { Authorization: token };
        const [sysRes, detRes, cntRes] = await Promise.all([
            axios.get(`${BESZEL_URL}/api/collections/systems/records?perPage=5`, { headers, timeout: 4000 }),
            axios.get(`${BESZEL_URL}/api/collections/system_details/records?perPage=5`, { headers, timeout: 4000 }),
            axios.get(`${BESZEL_URL}/api/collections/containers/records?perPage=1&filter=${encodeURIComponent("status~'Up'")}`, { headers, timeout: 4000 }),
        ]);
        return { sys: sysRes.data.items?.[0], det: detRes.data.items?.[0], runningContainers: cntRes.data.totalItems };
    };

    let raw;
    try {
        raw = await attempt(false);
    } catch (err) {
        if (err.response && (err.response.status === 401 || err.response.status === 403)) {
            raw = await attempt(true);
        } else {
            throw err;
        }
    }

    const info = raw.sys?.info || {};
    const det = raw.det || {};
    const la = Array.isArray(info.la) ? info.la : [0, 0];

    cachedLiveData = {
        cpu_usage: { label: 'CPU Usage', value: `${Number(info.cpu || 0).toFixed(1)}%` },
        cpu_cores: { label: 'CPU Cores', value: `${det.cores || 8} Physical / ${det.threads || 16} Logical` },
        mem_usage: { label: 'Memory Usage', value: `${Number(info.mp || 0).toFixed(1)}%` },
        mem_total: { label: 'Total RAM', value: formatBytes(det.memory || 0) },
        uptime: { label: 'Server Uptime', value: formatUptime(info.u) },
        load_1m: { label: 'Load (1m)', value: Number(la[0] || 0).toFixed(2) },
        load_5m: { label: 'Load (5m)', value: Number(la[1] || 0).toFixed(2) },
        os_name: { label: 'OS Platform', value: 'Linux' },
        disk_usage: { label: 'Root Disk Usage', value: `${Number(info.dp || 0).toFixed(1)}%` },
        docker_containers: { label: 'Running Containers', value: raw.runningContainers ?? 'N/A' }
    };
    cachedAt = now;
    return cachedLiveData;
}

app.get('/api/stats', async (req, res) => {
    try {
        const liveData = await fetchBeszelLiveData();
        const result = currentSelectedKeys.map(key => liveData[key]);
        res.json(result);
    } catch (error) {
        console.error('Error fetching from Beszel:', error.message);
        res.status(500).json({ error: 'Failed to fetch live stats' });
    }
});

app.get('/api/security', async (req, res) => {
    try {
        let crowdsecDropped = null;
        try {
            const csResponse = await axios.get('http://crowdsec:9090/metrics', { timeout: 2000 });
            const csData = csResponse.data;
            crowdsecDropped = 0;
            const matches = csData.match(/cs_alerts\{[^}]*\}\s+(\d+(?:\.\d+)?)/g);
            if (matches) {
                for (const match of matches) {
                    const val = parseFloat(match.split(/\s+/)[1]);
                    if (!isNaN(val)) crowdsecDropped += val;
                }
            }
        } catch (e) {
            console.error('Failed to fetch CrowdSec metrics:', e.message);
        }

        let adguardBlockedPercent = null;
        try {
            const agUrl = process.env.ADGUARD_URL || 'http://172.17.0.1:80/control/stats';
            const agAuth = {
                username: process.env.ADGUARD_USERNAME || '',
                password: process.env.ADGUARD_PASSWORD || ''
            };
            const agResponse = await axios.get(agUrl, { timeout: 2000, auth: agAuth });
            if (agResponse.data && agResponse.data.num_dns_queries > 0) {
                const percent = (agResponse.data.num_blocked_filtering / agResponse.data.num_dns_queries) * 100;
                adguardBlockedPercent = percent.toFixed(2);
            } else {
                console.error("AdGuard success but unexpected data structure:", Object.keys(agResponse.data || {}));
            }
        } catch (e) {
            console.error('Failed to fetch AdGuard metrics:', e.message);
        }

        res.json({
            crowdsec_dropped: crowdsecDropped,
            adguard_blocked_percent: adguardBlockedPercent
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch security stats' });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`BFF listening on port ${PORT}`);
});

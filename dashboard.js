document.addEventListener('DOMContentLoaded', () => {
    // 3. Sparkline Charts via Chart.js (Dashboard View)
    const chartTempCanvas = document.getElementById('chart-temp');
    if (chartTempCanvas) {
        const rootStyles = getComputedStyle(document.documentElement);
        const brandColor = rootStyles.getPropertyValue('--brand-color').trim() || '#00D084';
        
        // Smooth random data generator
        const generateData = (count, min, max) => {
            let data = [];
            let prev = (min + max) / 2;
            for (let i = 0; i < count; i++) {
                let change = (Math.random() - 0.5) * ((max - min) * 0.1);
                let val = prev + change;
                if(val < min) val = min;
                if(val > max) val = max;
                data.push(val);
                prev = val;
            }
            return data;
        };

        const commonOptions = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false }, tooltip: { enabled: false } },
            scales: {
                x: { display: false },
                y: { display: false }
            },
            elements: {
                point: { radius: 0 },
                line: { tension: 0.4, borderWidth: 2 }
            },
            interaction: { mode: 'index', intersect: false }
        };

        const createChart = (id, dataPoints) => {
            const ctx = document.getElementById(id);
            if (!ctx) return;
            
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: Array.from({length: dataPoints.length}, (_, i) => i),
                    datasets: [{
                        data: dataPoints,
                        borderColor: brandColor,
                        backgroundColor: 'rgba(0, 208, 132, 0.05)',
                        fill: {
                            target: 'origin',
                            above: 'rgba(0, 208, 132, 0.05)'
                        }
                    }]
                },
                options: commonOptions
            });
        };

        // Draw charts
        setTimeout(() => {
            createChart('chart-temp', generateData(24, 23.5, 24.5));
            createChart('chart-humidity', generateData(24, 60, 70));
            createChart('chart-wtemp', generateData(24, 22.0, 23.0));
            createChart('chart-ph', generateData(24, 6.5, 7.0));
            createChart('chart-ec', generateData(24, 1.2, 1.5));
        }, 100);
    }

    // Sync System Status from localStorage
    const dashPumpBadge = document.getElementById('dash-pump-badge');
    if (dashPumpBadge) {
        const dashPumpIcon = document.getElementById('dash-pump-icon');
        const dashLightBadge = document.getElementById('dash-light-badge');
        const dashLightIcon = document.getElementById('dash-light-icon');
        const dashFanBadge = document.getElementById('dash-fan-badge');
        const dashFanIcon = document.getElementById('dash-fan-icon');

        const pStatus = localStorage.getItem('pumpStatus');
        if (pStatus === 'ON') {
            dashPumpBadge.textContent = 'ON';
            dashPumpBadge.className = 'badge badge-success';
            dashPumpIcon.className = 'status-icon active text-brand';
        } else if (pStatus === 'OFF') {
            dashPumpBadge.textContent = 'OFF';
            dashPumpBadge.className = 'badge badge-neutral';
            dashPumpIcon.className = 'status-icon';
        }

        const lStatus = localStorage.getItem('lightStatus');
        if (lStatus === 'ON') {
            dashLightBadge.textContent = 'ON';
            dashLightBadge.className = 'badge badge-success';
            dashLightIcon.className = 'status-icon active text-warning';
        } else if (lStatus === 'OFF') {
            dashLightBadge.textContent = 'OFF';
            dashLightBadge.className = 'badge badge-neutral';
            dashLightIcon.className = 'status-icon';
        }

        const fStatus = localStorage.getItem('fanStatus');
        if (fStatus === 'ON') {
            dashFanBadge.textContent = 'ON';
            dashFanBadge.className = 'badge badge-success';
            dashFanIcon.className = 'status-icon active text-brand';
        } else if (fStatus === 'OFF') {
            dashFanBadge.textContent = 'OFF';
            dashFanBadge.className = 'badge badge-neutral';
            dashFanIcon.className = 'status-icon';
        }
    }
});

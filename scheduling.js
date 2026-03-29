document.addEventListener('DOMContentLoaded', () => {
    // 2. Scheduling View Logic
    const timeListContainer = document.getElementById('time-list-container');
    if (timeListContainer) {

        // Watering Duration Input Binding
        const durationInputVal = document.getElementById('watering-duration-input');
        const durationText = document.getElementById('watering-duration-text');
        if (durationInputVal && durationText) {
            durationInputVal.addEventListener('input', (e) => {
                const mins = parseFloat(e.target.value) || 0;
                const secs = Math.floor(mins * 60);
                durationText.textContent = `Pump will run for ${mins} minutes (${secs} seconds)`;
            });
        }

        // Alarm-like Time Adding Logic
        const addTimeBtn = document.getElementById('add-time-btn');

        const formatAMPM = (timeStr) => {
            if (!timeStr) return '';
            let [hours, minutes] = timeStr.split(':');
            let h = parseInt(hours, 10);
            const ampm = h >= 12 ? 'PM' : 'AM';
            h = h % 12;
            h = h ? h : 12; // 0 should be 12
            return `${h}:${minutes} ${ampm}`;
        };

        const attachTimeListeners = (item) => {
            const timeInput = item.querySelector('.native-time-input');
            const ampmDisplay = item.querySelector('.time-ampm');
            const removeBtn = item.querySelector('.remove-time-btn');

            if (timeInput && ampmDisplay) {
                timeInput.addEventListener('change', (e) => {
                    ampmDisplay.textContent = formatAMPM(e.target.value);
                });
            }

            if (removeBtn) {
                removeBtn.addEventListener('click', () => {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(-10px)';
                    setTimeout(() => item.remove(), 200);
                });
            }
        };

        // Attach to existing items
        document.querySelectorAll('.time-item').forEach(attachTimeListeners);

        if (addTimeBtn && timeListContainer) {
            addTimeBtn.addEventListener('click', () => {
                const newItem = document.createElement('div');
                newItem.className = 'time-item glass-panel interactive mt-3';
                newItem.style.opacity = '0';
                newItem.style.transform = 'translateY(10px)';
                newItem.style.transition = 'all 0.3s ease';
                
                const now = new Date();
                const hh = String(now.getHours()).padStart(2, '0');
                const mm = String(now.getMinutes()).padStart(2, '0');
                const currentTime = `${hh}:${mm}`;

                newItem.innerHTML = `
                    <div class="time-display">
                        <div class="time-input-container">
                            <input type="time" class="native-time-input" value="${currentTime}">
                        </div>
                        <span class="text-muted ml-4 time-ampm">${formatAMPM(currentTime)}</span>
                    </div>
                    <div class="time-actions">
                        <label class="toggle-switch mr-4">
                            <input type="checkbox" checked>
                            <span class="slider round"></span>
                        </label>
                        <button class="btn-icon text-danger remove-time-btn"><i class="ph ph-trash"></i></button>
                    </div>
                `;

                timeListContainer.appendChild(newItem);
                attachTimeListeners(newItem);

                // trigger admission animation
                requestAnimationFrame(() => {
                    newItem.style.opacity = '1';
                    newItem.style.transform = 'translateY(0)';
                });
            });
        }

        // Countdown Manager
        const nextTimeDisplay = document.getElementById('next-watering-time');
        const nextCountdownDisplay = document.getElementById('next-watering-countdown');

        if (nextTimeDisplay && nextCountdownDisplay) {
            const updateCountdown = () => {
                const now = new Date();
                let nextDate = null;
                
                // Get Fixed Times from DOM
                document.querySelectorAll('.time-item').forEach(item => {
                    const timeInput = item.querySelector('.native-time-input');
                    const toggleSwitch = item.querySelector('.toggle-switch input[type="checkbox"]');
                    
                    if (timeInput && timeInput.value && toggleSwitch && toggleSwitch.checked) {
                        const [hours, mins] = timeInput.value.split(':').map(Number);
                        let scheduledDate = new Date();
                        scheduledDate.setHours(hours, mins, 0, 0);
                        
                        // If this time has already passed today, it means next one is tomorrow
                        if (scheduledDate <= now) {
                            scheduledDate.setDate(scheduledDate.getDate() + 1);
                        }
                        
                        if (!nextDate || scheduledDate < nextDate) {
                            nextDate = scheduledDate;
                        }
                    }
                });

                if (!nextDate) {
                    nextTimeDisplay.textContent = 'No active schedule';
                    nextTimeDisplay.className = 'badge badge-warning';
                    nextCountdownDisplay.textContent = '--h --m --s';
                    return;
                }

                // Format: SUN, MAR 29, 06:00 PM
                const options = { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true };
                nextTimeDisplay.textContent = nextDate.toLocaleString('en-US', options).toUpperCase();
                nextTimeDisplay.className = 'badge badge-neutral';
                
                const diffMs = nextDate - now;
                const h = Math.floor(diffMs / (1000 * 60 * 60));
                const m = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
                const s = Math.floor((diffMs % (1000 * 60)) / 1000);
                
                nextCountdownDisplay.textContent = `${h}h ${m}m ${s}s`;
            };

            // Run right away
            updateCountdown();
            // Start interval to tick every second
            setInterval(updateCountdown, 1000);
        }
    }
});

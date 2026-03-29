document.addEventListener('DOMContentLoaded', () => {
    // Sync state with localStorage
    // Default: pump OFF, light ON, fan OFF
    const defaultState = { pump: 'OFF', light: 'ON', fan: 'OFF' };
    
    // Initialize or read localStorage
    if (!localStorage.getItem('pumpStatus')) localStorage.setItem('pumpStatus', defaultState.pump);
    if (!localStorage.getItem('lightStatus')) localStorage.setItem('lightStatus', defaultState.light);
    if (!localStorage.getItem('fanStatus')) localStorage.setItem('fanStatus', defaultState.fan);

    // 1. Control Toggles (Controls View)
    const pumpOnBtn = document.getElementById('pump-on-btn');
    if (pumpOnBtn) {
        const pumpOffBtn = document.getElementById('pump-off-btn');
        const pumpStatusIndicator = pumpOnBtn.closest('.control-panel').querySelector('.status-indicator');
        const pumpIcon = pumpOnBtn.closest('.control-panel').querySelector('.large-toggle-icon');

        // Initial setup for pump
        if (localStorage.getItem('pumpStatus') === 'ON') {
            pumpOnBtn.classList.remove('btn-neutral'); 
            pumpOnBtn.classList.add('btn-success');
            pumpOffBtn.classList.remove('btn-danger'); 
            pumpOffBtn.classList.add('btn-neutral');
            pumpStatusIndicator.innerHTML = '<div class="dot bg-success"></div> RUNNING';
            pumpStatusIndicator.classList.add('text-success');
            pumpIcon.classList.add('active');
        } else {
            pumpOffBtn.classList.remove('btn-neutral'); 
            pumpOffBtn.classList.add('btn-danger');
            pumpOnBtn.classList.remove('btn-success'); 
            pumpOnBtn.classList.add('btn-neutral');
            pumpStatusIndicator.innerHTML = '<div class="dot bg-neutral"></div> STOPPED';
            pumpStatusIndicator.classList.remove('text-success');
            pumpIcon.classList.remove('active');
        }

        pumpOnBtn.addEventListener('click', () => {
            localStorage.setItem('pumpStatus', 'ON');
            pumpOnBtn.classList.remove('btn-neutral');
            pumpOnBtn.classList.add('btn-success');
            pumpOffBtn.classList.remove('btn-danger');
            pumpOffBtn.classList.add('btn-neutral');
            
            pumpStatusIndicator.innerHTML = '<div class="dot bg-success"></div> RUNNING';
            pumpStatusIndicator.classList.add('text-success');
            pumpIcon.classList.add('active');
        });

        pumpOffBtn.addEventListener('click', () => {
            localStorage.setItem('pumpStatus', 'OFF');
            pumpOffBtn.classList.remove('btn-neutral');
            pumpOffBtn.classList.add('btn-danger');
            pumpOnBtn.classList.remove('btn-success');
            pumpOnBtn.classList.add('btn-neutral');

            pumpStatusIndicator.innerHTML = '<div class="dot bg-neutral"></div> STOPPED';
            pumpStatusIndicator.classList.remove('text-success');
            pumpIcon.classList.remove('active');
        });

        // Light
        const lightToggleBtn = document.getElementById('light-toggle-btn');
        const lightStatusIndicator = lightToggleBtn.closest('.control-panel').querySelector('.status-indicator');
        const lightIcon = lightToggleBtn.closest('.control-panel').querySelector('.large-toggle-icon');
        let lightOn = localStorage.getItem('lightStatus') === 'ON';

        const setLightUI = (isOn) => {
            if (isOn) {
                lightToggleBtn.textContent = 'Turn OFF';
                lightToggleBtn.classList.remove('btn-success');
                lightToggleBtn.classList.add('btn-danger');
                lightStatusIndicator.innerHTML = '<div class="dot bg-success"></div> ON';
                lightStatusIndicator.classList.add('text-success');
                lightIcon.classList.add('active');
                lightIcon.classList.add('text-warning');
            } else {
                lightToggleBtn.textContent = 'Turn ON';
                lightToggleBtn.classList.remove('btn-danger');
                lightToggleBtn.classList.add('btn-success');
                lightStatusIndicator.innerHTML = '<div class="dot bg-neutral"></div> OFF';
                lightStatusIndicator.classList.remove('text-success');
                lightIcon.classList.remove('active');
                lightIcon.classList.remove('text-warning');
            }
        };
        // Run initial UI for Light
        setLightUI(lightOn);

        lightToggleBtn.addEventListener('click', () => {
            lightOn = !lightOn;
            localStorage.setItem('lightStatus', lightOn ? 'ON' : 'OFF');
            setLightUI(lightOn);
        });

        // Fan
        const fanToggleBtn = document.getElementById('fan-toggle-btn');
        const fanStatusIndicator = fanToggleBtn.closest('.control-panel').querySelector('.status-indicator');
        const fanIcon = fanToggleBtn.closest('.control-panel').querySelector('.large-toggle-icon');
        let fanOn = localStorage.getItem('fanStatus') === 'ON';

        const setFanUI = (isOn) => {
            if (isOn) {
                fanToggleBtn.textContent = 'Turn OFF';
                fanToggleBtn.classList.remove('btn-success');
                fanToggleBtn.classList.add('btn-danger');
                fanStatusIndicator.innerHTML = '<div class="dot bg-success"></div> ON';
                fanStatusIndicator.classList.add('text-success');
                fanIcon.classList.add('active');
            } else {
                fanToggleBtn.textContent = 'Turn ON';
                fanToggleBtn.classList.remove('btn-danger');
                fanToggleBtn.classList.add('btn-success');
                fanStatusIndicator.innerHTML = '<div class="dot bg-neutral"></div> OFF';
                fanStatusIndicator.classList.remove('text-success');
                fanIcon.classList.remove('active');
            }
        };
        // Run initial UI for Fan
        setFanUI(fanOn);

        fanToggleBtn.addEventListener('click', () => {
            fanOn = !fanOn;
            localStorage.setItem('fanStatus', fanOn ? 'ON' : 'OFF');
            setFanUI(fanOn);
        });
    }
});

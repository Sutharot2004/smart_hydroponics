document.addEventListener('DOMContentLoaded', () => {
    // 4. Profile View Navigation
    const profileMainView = document.getElementById('profile-main-view');
    const systemStatusView = document.getElementById('system-status-view');
    const systemLogView = document.getElementById('system-log-view');
    
    const menuSystemStatus = document.getElementById('menu-system-status');
    const menuSystemLog = document.getElementById('menu-system-log');
    const btnBackStatus = document.getElementById('btn-back-status');
    const btnBackLog = document.getElementById('btn-back-log');

    if (profileMainView) {
        if (menuSystemStatus && systemStatusView && btnBackStatus) {
            menuSystemStatus.addEventListener('click', () => {
                profileMainView.style.display = 'none';
                systemStatusView.style.display = 'block';
            });
            btnBackStatus.addEventListener('click', () => {
                systemStatusView.style.display = 'none';
                profileMainView.style.display = 'block';
            });
        }

        if (menuSystemLog && systemLogView && btnBackLog) {
            menuSystemLog.addEventListener('click', () => {
                profileMainView.style.display = 'none';
                systemLogView.style.display = 'block';
            });
            btnBackLog.addEventListener('click', () => {
                systemLogView.style.display = 'none';
                profileMainView.style.display = 'block';
            });
        }
    }

    // 5. System Log Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const logItems = document.querySelectorAll('.log-item');

    if (filterBtns.length > 0 && logItems.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => {
                    b.classList.remove('badge-primary', 'active');
                    b.classList.add('badge-neutral');
                    b.style.background = 'transparent';
                    b.style.color = 'var(--text-muted)';
                    b.style.border = '1px solid transparent';
                });
                btn.classList.remove('badge-neutral');
                btn.classList.add('badge-primary', 'active');
                btn.style.background = '';
                btn.style.color = '';
                btn.style.border = 'none';
                
                const filter = btn.getAttribute('data-filter');
                
                logItems.forEach(item => {
                    if (filter === 'all' || item.getAttribute('data-type') === filter) {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }
});

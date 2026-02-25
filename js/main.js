

document.addEventListener('DOMContentLoaded', function() {
    
    window.toggleMobileMenu = function() {
        const mobileMenu = document.getElementById('mobileMenu');
        if (mobileMenu) {
            mobileMenu.classList.toggle('show');
        }
    };


    window.setAccountType = function(type) {
        const freelancerBtn = document.getElementById('freelancerBtn');
        const recruiterBtn = document.getElementById('recruiterBtn');
        const freelancerForm = document.getElementById('freelancerForm');
        const recruiterForm = document.getElementById('recruiterForm');

        if (!freelancerBtn || !recruiterBtn) return;

        if (type === 'freelancer') {
            freelancerBtn.classList.add('active');
            recruiterBtn.classList.remove('active');
            freelancerForm.classList.remove('hidden');
            recruiterForm.classList.add('hidden');
        } else {
            recruiterBtn.classList.add('active');
            freelancerBtn.classList.remove('active');
            recruiterForm.classList.remove('hidden');
            freelancerForm.classList.add('hidden');
        }

        // Update URL without reloading
        const url = new URL(window.location);
        url.searchParams.set('type', type);
        window.history.replaceState({}, '', url);
    };

    // Initialize account type from URL
    const urlParams = new URLSearchParams(window.location.search);
    const accountType = urlParams.get('type');
    if (accountType) {
        setAccountType(accountType);
    }
    document.addEventListener('click', function(e) {
        const mobileMenu = document.getElementById('mobileMenu');
        const menuBtn = document.querySelector('.mobile-menu-btn');
        
        if (mobileMenu && !mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
            mobileMenu.classList.remove('show');
        }
    });

    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;

            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#ef4444';
                } else {
                    field.style.borderColor = '';
                }
            });

            if (!isValid) {
                e.preventDefault();
                alert('Please fill in all required fields.');
            }
        });
    });

    const actionButtons = document.querySelectorAll('.btn-icon');
    actionButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            if (this.disabled) return;
            
            const row = this.closest('tr');
            const statusCell = row ? row.querySelector('.badge') : null;
            
            if (this.classList.contains('green') && statusCell) {
                statusCell.className = 'badge green';
                statusCell.textContent = 'Accepted';
                this.disabled = true;
                this.nextElementSibling.disabled = true;
            } else if (this.classList.contains('red') && statusCell) {
                statusCell.className = 'badge red';
                statusCell.textContent = 'Rejected';
                this.disabled = true;
                this.previousElementSibling.disabled = true;
            }
        });
    });


    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
});
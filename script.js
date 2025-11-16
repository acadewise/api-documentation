document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const code = this.closest('.code-block').querySelector('code').textContent;
            navigator.clipboard.writeText(code);
            this.textContent = 'Copied!';
            setTimeout(() => {
                this.textContent = 'Copy';
            }, 2000);
        });
    });

    document.querySelectorAll('.try-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const path = this.closest('.endpoint-card').querySelector('.path').textContent;
            alert(`Testing ${path}...`);
        });
    });
});

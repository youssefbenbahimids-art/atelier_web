document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('registrationForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            let isValid = true;
            form.querySelectorAll('.is-invalid').forEach(function (el) {
                el.classList.remove('is-invalid');
            });
            const workshop = document.getElementById('workshop_id');
            if (!workshop.value) {
                setInvalid(workshop, 'Please select a workshop.');
                isValid = false;
            }
            const level = document.getElementById('level');
            if (!level.value) {
                setInvalid(level, 'Please select your level.');
                isValid = false;
            }
            const modeRadios = document.querySelectorAll('input[name="mode"]');
            const modeChecked = Array.from(modeRadios).some(function (radio) {
                return radio.checked;
            });
            if (!modeChecked) {
                const modeLabel = document.querySelector('label:has(+ input[name="mode"])');
                if (modeLabel) {
                    const errorDiv = document.createElement('div');
                    errorDiv.className = 'text-danger small mt-1';
                    errorDiv.textContent = 'Please select a mode.';
                    modeLabel.closest('.d-flex')?.after(errorDiv);
                }
                isValid = false;
            } else {
                const existingError = document.querySelector('.d-flex + .text-danger.small');
                if (existingError) {
                    existingError.remove();
                }
            }
            if (!isValid) {
                e.preventDefault();
                const firstError = form.querySelector('.is-invalid');
                if (firstError) {
                    firstError.focus();
                }
            }
        });
        form.querySelectorAll('input, select, textarea').forEach(function (el) {
            el.addEventListener('blur', function () {
                validateField(el);
            });
            el.addEventListener('input', function () {
                if (this.classList.contains('is-invalid')) {
                    validateField(this);
                }
            });
        });
    }
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keyup', filterTable);
    }
    const table = document.getElementById('registrationsTable');
    if (table) {
        updateRecordCount();
    }
});
function setInvalid(element, message) {
    element.classList.add('is-invalid');
    const feedback = element.closest('.col-md-6, .col-12')?.querySelector('.invalid-feedback') ||
                     element.parentElement?.querySelector('.invalid-feedback');
    if (feedback) {
        feedback.textContent = message;
    }
}
function validateField(el) {
    const id = el.id;
    if (id === 'workshop_id') {
        if (!el.value) {
            setInvalid(el, 'Please select a workshop.');
        } else {
            el.classList.remove('is-invalid');
        }
    }
    if (id === 'level') {
        if (!el.value) {
            setInvalid(el, 'Please select your level.');
        } else {
            el.classList.remove('is-invalid');
        }
    }
}
function filterTable() {
    const input = document.getElementById('searchInput');
    const filter = input.value.toLowerCase().trim();
    const table = document.getElementById('registrationsTable');
    const rows = table.querySelectorAll('tbody tr');
    let visibleCount = 0;
    rows.forEach(function (row) {
        if (row.querySelector('td[colspan]')) {
            return;
        }
        const cells = row.querySelectorAll('td');
        let rowText = '';
        cells.forEach(function (cell) {
            rowText += cell.textContent.toLowerCase() + ' ';
        });
        if (filter === '' || rowText.indexOf(filter) > -1) {
            row.style.display = '';
            visibleCount++;
        } else {
            row.style.display = 'none';
        }
    });
    updateRecordCount(visibleCount);
}
function updateRecordCount(visibleCount) {
    const countSpan = document.getElementById('recordCount');
    if (!countSpan) return;
    const table = document.getElementById('registrationsTable');
    if (visibleCount !== undefined) {
        const total = table ? table.querySelectorAll('tbody tr').length : 0;
        countSpan.textContent = 'Showing ' + visibleCount + ' of ' + total + ' registration(s)';
    } else {
        const total = table ? table.querySelectorAll('tbody tr').length : 0;
        countSpan.textContent = 'Total: ' + total + ' registration(s)';
    }
}
function confirmDelete(event, link) {
    event.preventDefault();
    if (confirm('Are you sure you want to delete this registration? This action cannot be undone.')) {
        window.location.href = link.getAttribute('href');
    }
    return false;
}

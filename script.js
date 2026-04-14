function showMainView(viewId) {
    const views = document.querySelectorAll('.main-view');
    views.forEach(function(view) {
        view.style.display = 'none';
    });

    document.getElementById(viewId).style.display = 'block';
}

function showSection(sectionId) {
    const sections = document.querySelectorAll('#site-page .section');
    sections.forEach(function(section) {
        section.style.display = 'none';
    });

    document.getElementById(sectionId).style.display = 'block';
}

document.getElementById('go-home').addEventListener('click', function() {
    showMainView('site-page');
    showSection('home-section');
});

document.getElementById('go-biodata').addEventListener('click', function() {
    showMainView('biodata-page');
});

document.getElementById('home').addEventListener('click', function(event) {
    event.preventDefault();
    showSection('home-section');
});

document.getElementById('about').addEventListener('click', function(event) {
    event.preventDefault();
    showSection('about-section');
});

document.getElementById('contact').addEventListener('click', function(event) {
    event.preventDefault();
    showSection('contact-section');
});

document.getElementById('biodata-form').addEventListener('submit', function(event) {
    event.preventDefault();
    this.reset();
    alert('Biodata berhasil dikirim.');
    showMainView('welcome-page');
});

showMainView('welcome-page');
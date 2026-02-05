function loadHeader(rootPath = '.') {
    // Inyección de icono
    const link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/png';
    link.href = `${rootPath}/favicon.png`;
    document.head.appendChild(link);

    // Definimos el HTML del header
    const headerHTML = `
    <header>
        <a href="${rootPath}/index.html" style="text-decoration: none;">
            <div class="logo">JIMBO</div>
        </a>

        <nav>
            <a href="${rootPath}/index.html">Website</a>
            <a href="${rootPath}/performance.html">Status</a> <div class="dropdown">
                <button id="incidentsBtn" class="dropdown-btn">Incidents ▾</button>
                <div id="incidentsDropdown" class="dropdown-content">
                    <a href="${rootPath}/../incidents/cve/cve.html">CVE Incidents</a>
                    <a href="${rootPath}/../incidents/cve/more.html">More Incidents</a>
                    <a href="${rootPath}/../incidents/cve/report_a_incident.html">Report an Incident</a>
                </div>
            </div>

            <a href="${rootPath}/community.html">Community Alerts</a>
            <a href="${rootPath}/knowledge.html">Knowledge Guide</a>
        </nav>
    </header>
    `;

    // Inyectar el header al principio del body
    document.body.insertAdjacentHTML('afterbegin', headerHTML);

    // Lógica del Dropdown
    const btn = document.getElementById('incidentsBtn');
    const dropdown = document.getElementById('incidentsDropdown');

    if(btn && dropdown) {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); 
            dropdown.classList.toggle('show');
        });

        window.addEventListener('click', (event) => {
            if (!event.target.matches('.dropdown-btn')) {
                if (dropdown.classList.contains('show')) {
                    dropdown.classList.remove('show');
                }
            }
        });
    }
}
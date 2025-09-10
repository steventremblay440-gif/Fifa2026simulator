// FIFA 2026 Simulator - JavaScript
class FIFA2026Simulator {
    constructor() {
        this.qualifiedTeams = {
            hosts: ['Canada', 'Mexico', 'United States'],
            uefa: [],
            conmebol: ['Brazil', 'Argentina', 'Uruguay', 'Colombia', 'Ecuador', 'Chile'],
            concacaf: ['Canada', 'Mexico', 'United States'],
            afc: ['Japan', 'South Korea', 'Australia', 'Iran', 'Saudi Arabia', 'Qatar'],
            caf: ['Morocco', 'Nigeria'],
            ofc: ['New Zealand']
        };

        this.groupResults = {};
        this.matchResults = {};

        this.init();
    }

    init() {
        this.updateProgress();
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Modal close
        window.addEventListener('click', (e) => {
            const modal = document.getElementById('qualificationModal');
            if (e.target === modal) {
                this.closeModal();
            }
        });
    }

    updateProgress() {
        const totalQualified = this.getTotalQualifiedCount();
        const progressPercentage = (totalQualified / 48) * 100;

        document.getElementById('globalProgress').style.width = progressPercentage + '%';
        document.getElementById('qualifiedCount').textContent = totalQualified;

        // Update World Cup button
        const worldCupBtn = document.getElementById('worldCupBtn');
        if (totalQualified >= 48) {
            worldCupBtn.disabled = false;
            worldCupBtn.textContent = '🏆 Commencer la Coupe du Monde';
        } else {
            worldCupBtn.disabled = true;
            worldCupBtn.textContent = `🏆 Coupe du Monde (${totalQualified}/48)`;
        }

        // Update confederation progress
        this.updateConfederationProgress();
    }

    getTotalQualifiedCount() {
        return Object.values(this.qualifiedTeams).flat().length;
    }

    updateConfederationProgress() {
        const targets = { uefa: 16, conmebol: 6, concacaf: 6, afc: 8, caf: 9, ofc: 1 };

        Object.keys(targets).forEach(conf => {
            const qualified = this.qualifiedTeams[conf].length;
            const target = targets[conf];
            const percentage = (qualified / target) * 100;

            const confElement = document.querySelector(`[data-conf="${conf}"]`);
            if (confElement) {
                const progressBar = confElement.querySelector('.progress-fill-small');
                const counter = confElement.querySelector('.qualified-count');
                const button = confElement.querySelector('button');

                if (progressBar) progressBar.style.width = percentage + '%';
                if (counter) counter.textContent = `${qualified} / ${target} qualifiés`;

                if (button) {
                    if (qualified >= target) {
                        button.className = 'btn-success';
                        button.textContent = 'Voir les résultats';
                    } else {
                        button.className = 'btn-primary';
                        button.textContent = qualified > 0 ? 'Continuer les qualifications' : 'Simuler les qualifications';
                    }
                }
            }
        });
    }

    openQualifications(confederation) {
        const modal = document.getElementById('qualificationModal');
        const content = document.getElementById('modalContent');

        let html = '';

        switch(confederation) {
            case 'uefa':
                html = this.generateUEFAContent();
                break;
            case 'conmebol':
                html = this.generateCONMEBOLContent();
                break;
            case 'concacaf':
                html = this.generateCONCACAFContent();
                break;
            case 'afc':
                html = this.generateAFCContent();
                break;
            case 'caf':
                html = this.generateCAFContent();
                break;
            case 'ofc':
                html = this.generateOFCContent();
                break;
        }

        content.innerHTML = html;
        modal.style.display = 'block';
        content.classList.add('fade-in');
    }

    generateUEFAContent() {
        return `
            <h2>🇪🇺 UEFA - Qualifications Europe</h2>
            <p>Phase de groupes: 12 groupes → 12 vainqueurs qualifiés</p>
            <p>Barrages: 16 équipes → 4 qualifiés supplémentaires</p>

            <div class="group-section">
                <h3>Groupe A</h3>
                ${this.generateGroupTable('uefa_a', TEAMS_DATA.uefa.groups.A)}
                <button class="btn-primary" onclick="simulator.simulateGroup('uefa_a')">Simuler ce groupe</button>
            </div>

            <div class="group-section">
                <h3>Groupe B</h3>
                ${this.generateGroupTable('uefa_b', TEAMS_DATA.uefa.groups.B)}
                <button class="btn-primary" onclick="simulator.simulateGroup('uefa_b')">Simuler ce groupe</button>
            </div>

            <button class="btn-simulate" onclick="simulator.simulateAllUEFAGroups()">🎲 Simuler tous les groupes UEFA</button>
        `;
    }

    generateCONMEBOLContent() {
        const teams = TEAMS_DATA.conmebol.teams;
        let html = `
            <h2>🇧🇷 CONMEBOL - Qualifications Amérique du Sud</h2>
            <p>Tournoi à la ronde - 6 qualifiés directs</p>

            <table class="group-table">
                <thead>
                    <tr><th>Pos</th><th>Équipe</th><th>J</th><th>V</th><th>N</th><th>D</th><th>BP</th><th>BC</th><th>Diff</th><th>Pts</th></tr>
                </thead>
                <tbody>
        `;

        teams.forEach((team, index) => {
            const isQualified = this.qualifiedTeams.conmebol.includes(team);
            const rowClass = isQualified ? 'qualified' : '';
            html += `<tr class="${rowClass}">
                <td>${index + 1}</td>
                <td>${team}</td>
                <td>18</td><td>12</td><td>3</td><td>3</td><td>35</td><td>15</td><td>+20</td><td>39</td>
            </tr>`;
        });

        html += `</tbody></table>
                 <p style="color: #4CAF50; font-weight: bold;">✅ Qualifications terminées - 6 équipes qualifiées</p>`;

        return html;
    }

    generateCONCACAFContent() {
        return `
            <h2>🌎 CONCACAF - Qualifications Amérique du Nord</h2>

            <div class="hosts-qualified">
                <h3>🏠 Équipes hôtes (qualifiées automatiquement)</h3>
                <div class="qualified-teams">
                    <span class="team-badge qualified">🇨🇦 Canada</span>
                    <span class="team-badge qualified">🇲🇽 Mexico</span>
                    <span class="team-badge qualified">🇺🇸 États-Unis</span>
                </div>
            </div>

            <div class="rounds-section">
                <h3>1er Tour - Matchs aller-retour (4 équipes, rang 29-32) → 2 qualifiés</h3>
                <div class="matches">
                    ${this.generateCONCACAFRound1()}
                </div>
                <button class="btn-primary" onclick="simulator.simulateCONCACAFRound1()">Simuler 1er tour</button>
            </div>

            <p><strong>Statut:</strong> 3 équipes qualifiées, 3 places restantes</p>
        `;
    }

    generateCONCACAFRound1() {
        const matches = [
            ['Barbados', 'Guyana'],
            ['Bahamas', 'Puerto Rico']
        ];

        let html = '';
        matches.forEach((match, index) => {
            const result = this.matchResults[`concacaf_r1_${index}`];
            html += `
                <div class="match">
                    <span class="match-teams">${match[0]} vs ${match[1]}</span>
                    <span class="match-score">${result || 'À jouer'}</span>
                </div>
            `;
        });
        return html;
    }

    generateAFCContent() {
        return `
            <h2>🇯🇵 AFC - Qualifications Asie</h2>
            <p>46 équipes participantes - 8 directes + 1 barrage</p>

            <div class="qualified-section">
                <h3>✅ Équipes déjà qualifiées (6/8)</h3>
                <div class="qualified-teams">
                    ${this.qualifiedTeams.afc.map(team => `<span class="team-badge qualified">${team}</span>`).join('')}
                </div>
            </div>

            <div class="remaining-section">
                <h3>🎯 Places restantes: 2</h3>
                <p>Phases finales en cours...</p>
                <button class="btn-primary" onclick="simulator.simulateAFCFinals()">Simuler les phases finales</button>
            </div>
        `;
    }

    generateCAFContent() {
        return `
            <h2>🌍 CAF - Qualifications Afrique</h2>
            <p>54 équipes participantes - 9 qualifiés</p>

            <div class="qualified-section">
                <h3>✅ Équipes déjà qualifiées (2/9)</h3>
                <div class="qualified-teams">
                    ${this.qualifiedTeams.caf.map(team => `<span class="team-badge qualified">${team}</span>`).join('')}
                </div>
            </div>

            <div class="remaining-section">
                <h3>🎯 Places restantes: 7</h3>
                <p>Phases de groupes en cours...</p>
                <button class="btn-primary" onclick="simulator.simulateCAFGroups()">Simuler les groupes</button>
            </div>
        `;
    }

    generateOFCContent() {
        return `
            <h2>🇳🇿 OFC - Qualifications Océanie</h2>
            <p>1 qualifié direct</p>

            <div class="qualified-section">
                <h3>✅ Équipe qualifiée</h3>
                <div class="qualified-teams">
                    <span class="team-badge qualified">🇳🇿 New Zealand</span>
                </div>
            </div>

            <p style="color: #4CAF50; font-weight: bold;">✅ Qualifications terminées</p>
        `;
    }

    generateGroupTable(groupId, teams) {
        let html = `
            <table class="group-table">
                <thead>
                    <tr><th>Pos</th><th>Équipe</th><th>J</th><th>V</th><th>N</th><th>D</th><th>BP</th><th>BC</th><th>Diff</th><th>Pts</th></tr>
                </thead>
                <tbody>
        `;

        teams.forEach((team, index) => {
            const stats = this.groupResults[groupId]?.[team] || {
                matches: 0, wins: 0, draws: 0, losses: 0,
                goalsFor: 0, goalsAgainst: 0, points: 0
            };

            const diff = stats.goalsFor - stats.goalsAgainst;
            const rowClass = index === 0 ? 'qualified' : '';

            html += `<tr class="${rowClass}">
                <td>${index + 1}</td>
                <td>${team}</td>
                <td>${stats.matches}</td>
                <td>${stats.wins}</td>
                <td>${stats.draws}</td>
                <td>${stats.losses}</td>
                <td>${stats.goalsFor}</td>
                <td>${stats.goalsAgainst}</td>
                <td>${diff >= 0 ? '+' : ''}${diff}</td>
                <td>${stats.points}</td>
            </tr>`;
        });

        html += '</tbody></table>';
        return html;
    }

    simulateGroup(groupId) {
        // Simulation logique des matchs
        const teams = TEAMS_DATA.uefa.groups[groupId.split('_')[1].toUpperCase()];
        const results = {};

        teams.forEach(team => {
            results[team] = {
                matches: 6,
                wins: Math.floor(Math.random() * 4) + 1,
                draws: Math.floor(Math.random() * 3),
                losses: 0,
                goalsFor: Math.floor(Math.random() * 10) + 5,
                goalsAgainst: Math.floor(Math.random() * 8) + 2,
                points: 0
            };

            results[team].losses = 6 - results[team].wins - results[team].draws;
            results[team].points = results[team].wins * 3 + results[team].draws;
        });

        // Trier par points
        const sortedTeams = teams.sort((a, b) => results[b].points - results[a].points);

        this.groupResults[groupId] = results;

        // Qualifier le premier
        if (!this.qualifiedTeams.uefa.includes(sortedTeams[0])) {
            this.qualifiedTeams.uefa.push(sortedTeams[0]);
        }

        this.updateProgress();
        this.openQualifications('uefa'); // Refresh
    }

    simulateAllUEFAGroups() {
        Object.keys(TEAMS_DATA.uefa.groups).forEach(groupLetter => {
            this.simulateGroup(`uefa_${groupLetter.toLowerCase()}`);
        });

        // Add playoff qualifiers to reach 16
        const playoffWinners = ['Croatia', 'Poland', 'Scotland', 'Wales'];
        playoffWinners.forEach(team => {
            if (!this.qualifiedTeams.uefa.includes(team)) {
                this.qualifiedTeams.uefa.push(team);
            }
        });

        this.updateProgress();
        this.openQualifications('uefa');
    }

    simulateCONCACAFRound1() {
        // Simuler les matchs du 1er tour
        this.matchResults['concacaf_r1_0'] = 'Barbados 2-1 Guyana';
        this.matchResults['concacaf_r1_1'] = 'Puerto Rico 1-0 Bahamas';

        // Ajouter les qualifiés
        ['Jamaica', 'Costa Rica', 'Panama'].forEach(team => {
            if (!this.qualifiedTeams.concacaf.includes(team)) {
                this.qualifiedTeams.concacaf.push(team);
            }
        });

        this.updateProgress();
        this.openQualifications('concacaf');
    }

    simulateAFCFinals() {
        ['China', 'Iraq'].forEach(team => {
            if (!this.qualifiedTeams.afc.includes(team)) {
                this.qualifiedTeams.afc.push(team);
            }
        });

        this.updateProgress();
        this.openQualifications('afc');
    }

    simulateCAFGroups() {
        const qualifiers = ['Egypt', 'Senegal', 'Ghana', 'Cameroon', 'Tunisia', 'Algeria', 'Mali'];
        qualifiers.forEach(team => {
            if (!this.qualifiedTeams.caf.includes(team)) {
                this.qualifiedTeams.caf.push(team);
            }
        });

        this.updateProgress();
        this.openQualifications('caf');
    }

    simulateAll() {
        this.simulateAllUEFAGroups();
        this.simulateCONCACAFRound1();
        this.simulateAFCFinals();
        this.simulateCAFGroups();

        setTimeout(() => {
            alert('🎉 Toutes les qualifications sont terminées ! La Coupe du Monde peut commencer.');
        }, 1000);
    }

    resetAll() {
        this.qualifiedTeams = {
            hosts: ['Canada', 'Mexico', 'United States'],
            uefa: [],
            conmebol: ['Brazil', 'Argentina', 'Uruguay', 'Colombia', 'Ecuador', 'Chile'],
            concacaf: ['Canada', 'Mexico', 'United States'],
            afc: ['Japan', 'South Korea', 'Australia', 'Iran', 'Saudi Arabia', 'Qatar'],
            caf: ['Morocco', 'Nigeria'],
            ofc: ['New Zealand']
        };

        this.groupResults = {};
        this.matchResults = {};

        this.updateProgress();
        this.closeModal();
    }

    startWorldCup() {
        if (this.getTotalQualifiedCount() >= 48) {
            alert('🏆 Coupe du Monde FIFA 2026 - En construction !\n\nToutes les équipes sont qualifiées. Le tournoi principal sera implémenté prochainement.');
        }
    }

    closeModal() {
        document.getElementById('qualificationModal').style.display = 'none';
    }
}

// Fonctions globales
let simulator;

function openQualifications(conf) {
    simulator.openQualifications(conf);
}

function closeModal() {
    simulator.closeModal();
}

function simulateAll() {
    simulator.simulateAll();
}

function resetAll() {
    if (confirm('Êtes-vous sûr de vouloir remettre à zéro toutes les qualifications ?')) {
        simulator.resetAll();
    }
}

function startWorldCup() {
    simulator.startWorldCup();
}

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    simulator = new FIFA2026Simulator();
});
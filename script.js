// Main JavaScript functionality for East Africa Tech Solutions

// Solutions data - All 16 solutions
const solutions = [
    {
        id: 1,
        title: "Regional Business Connectivity Platform",
        category: "infrastructure",
        problem: "East African businesses face severe fragmentation with $1.8B annual trade loss due to geographical boundaries and inefficient matching systems.",
        technologies: ["React.js", "Node.js", "TensorFlow AI", "Blockchain", "AWS"],
        funding: 3500000,
        revenue: 45000000,
        profit: 18000000,
        roi: 168,
        period: "3.5 years"
    },
    {
        id: 2,
        title: "Cross-Border Currency Exchange",
        category: "finance",
        problem: "Businesses face 15-25% currency exchange losses with 3-7 day clearance times, hampering $12B informal cross-border trade.",
        technologies: ["Blockchain", "Java Spring Boot", "React Native", "Banking APIs"],
        funding: 5000000,
        revenue: 60000000,
        profit: 25000000,
        roi: 243,
        period: "4 years"
    },
    {
        id: 3,
        title: "Regional Employment Platform",
        category: "infrastructure",
        problem: "40% youth unemployment despite 5M job seekers and 800K vacant positions annually, costing $3.2B in lost productivity.",
        technologies: ["Vue.js", "Python Django", "AI Matching", "PostgreSQL"],
        funding: 2800000,
        revenue: 35000000,
        profit: 14000000,
        roi: 200,
        period: "3 years"
    },
    {
        id: 4,
        title: "Real Estate Digital Platform",
        category: "infrastructure",
        problem: "$15B property market suffers from information asymmetry with 60% of properties traded informally and opaque pricing.",
        technologies: ["Blockchain", "React 3D", "AI Valuation", "Smart Contracts"],
        funding: 4200000,
        revenue: 50000000,
        profit: 20000000,
        roi: 168,
        period: "4 years"
    },
    {
        id: 5,
        title: "E-commerce Logistics Platform",
        category: "infrastructure",
        problem: "$800M annual e-commerce revenue loss due to delivery failures, payment issues, and cross-border delivery challenges.",
        technologies: ["React Native", "Microservices", "AI Optimization", "Blockchain"],
        funding: 6500000,
        revenue: 85000000,
        profit: 32000000,
        roi: 492,
        period: "3.5 years"
    },
    {
        id: 6,
        title: "Smart City Infrastructure",
        category: "infrastructure",
        problem: "Traffic congestion costs Nairobi $1B annually with rapid urbanization and inadequate smart infrastructure management.",
        technologies: ["IoT Sensors", "AI Analytics", "Scala Akka", "Edge Computing"],
        funding: 15000000,
        revenue: 120000000,
        profit: 45000000,
        roi: 300,
        period: "5 years"
    },
    {
        id: 7,
        title: "Agricultural Supply Chain",
        category: "agriculture",
        problem: "40% post-harvest losses valued at $4B annually, with farmers receiving only 20-30% of final consumer prices.",
        technologies: ["Blockchain", "IoT Sensors", "AI Forecasting", "Mobile USSD"],
        funding: 4800000,
        revenue: 55000000,
        profit: 22000000,
        roi: 168,
        period: "4 years"
    },
    {
        id: 8,
        title: "Healthcare Access Platform",
        category: "infrastructure",
        problem: "Rural areas have 1 doctor per 50,000 people, with $2.5B annual productivity loss from preventable diseases.",
        technologies: ["Flutter", "Python FastAPI", "AI Diagnostics", "Blockchain EHR"],
        funding: 3500000,
        revenue: 40000000,
        profit: 16000000,
        roi: 266,
        period: "4 years"
    },
    {
        id: 9,
        title: "Digital Financial Inclusion",
        category: "finance",
        problem: "60% of adults remain unbanked despite mobile penetration, creating a $50B credit gap for SMEs and individuals.",
        technologies: ["AI Credit Scoring", "Blockchain", "Java Spring Boot", "React Native"],
        funding: 8000000,
        revenue: 75000000,
        profit: 30000000,
        roi: 375,
        period: "4 years"
    },
    {
        id: 10,
        title: "Renewable Energy Solutions",
        category: "energy",
        problem: "150M East Africans lack reliable electricity, businesses lose $3B annually to outages, with energy costs up to $0.30/kWh.",
        technologies: ["IoT", "Blockchain", "AI Forecasting", "Python Django"],
        funding: 12000000,
        revenue: 65000000,
        profit: 25000000,
        roi: 480,
        period: "5 years"
    },
    {
        id: 11,
        title: "Education Technology Platform",
        category: "infrastructure",
        problem: "40% of children don't complete primary school with severe quality disparities and digital literacy below 15%.",
        technologies: ["AI Learning", "React Interactive", "Node.js", "AR/VR"],
        funding: 2500000,
        revenue: 30000000,
        profit: 12000000,
        roi: 220,
        period: "3 years"
    },
    {
        id: 12,
        title: "Tourism Integration Platform",
        category: "infrastructure",
        problem: "$12B tourism industry suffers from fragmentation with 60% of bookings through international platforms capturing most value.",
        technologies: ["Vue.js", "AI Recommendations", "Blockchain", "AR/VR"],
        funding: 3200000,
        revenue: 45000000,
        profit: 18000000,
        roi: 300,
        period: "3.5 years"
    },
    {
        id: 13,
        title: "Manufacturing Digitalization",
        category: "infrastructure",
        problem: "Manufacturers face 30% higher production costs due to inefficient supply chains and limited regional market access.",
        technologies: ["Industrial IoT", "AI Quality Control", "Blockchain", "Java Microservices"],
        funding: 5000000,
        revenue: 40000000,
        profit: 16000000,
        roi: 320,
        period: "4 years"
    },
    {
        id: 14,
        title: "Water Resource Management",
        category: "infrastructure",
        problem: "40% of population lacks clean water, urban systems lose 45% through leakage, and irrigation wastes 60% of water.",
        technologies: ["IoT Monitoring", "AI Leak Detection", "Python", "GIS Analysis"],
        funding: 4500000,
        revenue: 35000000,
        profit: 14000000,
        roi: 311,
        period: "4.5 years"
    },
    {
        id: 15,
        title: "Digital Government Services",
        category: "infrastructure",
        problem: "Citizens waste 50M hours annually queuing for services with only 15% available online, costing $2B in corruption.",
        technologies: ["Blockchain Identity", "AI Chatbots", "Microservices", "Progressive Web Apps"],
        funding: 6000000,
        revenue: 55000000,
        profit: 22000000,
        roi: 367,
        period: "4 years"
    },
    {
        id: 16,
        title: "Bio-Energy Solutions",
        category: "energy",
        problem: "Agricultural waste and organic materials not utilized for energy, missing clean energy production opportunities.",
        technologies: ["IoT Monitoring", "Biogas Systems", "AI Optimization", "Mobile Management"],
        funding: 8000000,
        revenue: 40000000,
        profit: 15000000,
        roi: 350,
        period: "4 years"
    }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadSolutions('all');
    loadInvestmentTable();
    initializeAnimations();
    
    console.log('East Africa Tech Solutions platform loaded successfully');
    console.log(`Total solutions loaded: ${solutions.length}`);
});

// Load solutions based on filter
function loadSolutions(category) {
    const grid = document.getElementById('solutionsGrid');
    grid.innerHTML = '';
    
    const filteredSolutions = category === 'all' 
        ? solutions 
        : solutions.filter(s => s.category === category);
    
    filteredSolutions.forEach((solution, index) => {
        const solutionCard = createSolutionCard(solution, index);
        grid.appendChild(solutionCard);
    });
    
    // Update solutions count
    updateSolutionsCount(filteredSolutions.length, category);
}

// Update solutions count display
function updateSolutionsCount(count, category) {
    const title = document.querySelector('.section-title');
    const subtitle = document.querySelector('.section-subtitle');
    
    if (category === 'all') {
        subtitle.textContent = `Showing all ${count} transformative solutions for East Africa`;
    } else {
        subtitle.textContent = `Showing ${count} ${category} solutions`;
    }
}

// Create solution card HTML
function createSolutionCard(solution, index) {
    const card = document.createElement('div');
    card.className = 'col-lg-6 mb-4 solution-card';
    card.style.animationDelay = `${index * 0.1}s`;
    
    card.innerHTML = `
        <div class="card border-0 shadow-lg h-100">
            <div class="card-header bg-warning text-dark">
                <div class="d-flex align-items-center">
                    <span class="solution-number">${solution.id}</span>
                    <h5 class="mb-0 ms-3">${solution.title}</h5>
                </div>
            </div>
            <div class="card-body">
                <div class="problem-section mb-3">
                    <h6 class="text-danger mb-2">Problem:</h6>
                    <p class="small mb-0">${solution.problem}</p>
                </div>
                <div class="solution-section mb-3">
                    <h6 class="text-success mb-2">Technologies:</h6>
                    <div class="d-flex flex-wrap gap-1">
                        ${solution.technologies.map(tech => 
                            `<span class="badge bg-primary">${tech}</span>`
                        ).join('')}
                    </div>
                </div>
                <div class="business-section">
                    <h6 class="text-primary mb-2">Investment Profile:</h6>
                    <div class="row text-center">
                        <div class="col-4">
                            <small class="text-muted">Funding</small>
                            <div class="fw-bold">$${(solution.funding / 1000000).toFixed(1)}M</div>
                        </div>
                        <div class="col-4">
                            <small class="text-muted">5-Yr Profit</small>
                            <div class="fw-bold">$${(solution.profit / 1000000).toFixed(1)}M</div>
                        </div>
                        <div class="col-4">
                            <small class="text-muted">ROI</small>
                            <div class="fw-bold">${solution.roi}%</div>
                        </div>
                    </div>
                    <div class="text-center mt-2">
                        <small class="text-muted">Payback: ${solution.period}</small>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

// Filter solutions
function filterSolutions(category) {
    loadSolutions(category);
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

// Load investment table
function loadInvestmentTable() {
    const table = document.getElementById('investmentTable');
    table.innerHTML = '';
    
    solutions.forEach(solution => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${solution.title}</td>
            <td>$${(solution.funding / 1000000).toFixed(1)}M</td>
            <td>$${(solution.revenue / 1000000).toFixed(1)}M</td>
            <td>${solution.roi}%</td>
        `;
        table.appendChild(row);
    });
    
    // Add total row
    const totalRow = document.createElement('tr');
    totalRow.className = 'table-warning fw-bold';
    const totalFunding = solutions.reduce((sum, s) => sum + s.funding, 0);
    const totalRevenue = solutions.reduce((sum, s) => sum + s.revenue, 0);
    const totalProfit = solutions.reduce((sum, s) => sum + s.profit, 0);
    const avgROI = solutions.reduce((sum, s) => sum + s.roi, 0) / solutions.length;
    
    totalRow.innerHTML = `
        <td>TOTAL (${solutions.length} solutions)</td>
        <td>$${(totalFunding / 1000000).toFixed(1)}M</td>
        <td>$${(totalRevenue / 1000000).toFixed(1)}M</td>
        <td>${avgROI.toFixed(0)}%</td>
    `;
    table.appendChild(totalRow);
    
    // Update statistics
    updateStatistics(totalFunding, totalRevenue, totalProfit, avgROI);
}

// Update statistics display
function updateStatistics(totalFunding, totalRevenue, totalProfit, avgROI) {
    // Update the stats section numbers
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length >= 4) {
        statNumbers[0].textContent = solutions.length; // Solutions count
        statNumbers[1].textContent = `$${(totalFunding / 1000000).toFixed(1)}M`; // Investment
        statNumbers[2].textContent = `${avgROI.toFixed(0)}%`; // Average ROI
        // Jobs created remains the same as it's estimated
    }
}

// ROI Calculator
function calculateROI() {
    const investment = parseFloat(document.getElementById('investmentAmount').value) || 0;
    const solutionType = document.getElementById('solutionSelect').value;
    
    let roiMultiplier;
    let solutionName;
    
    switch(solutionType) {
        case 'ecommerce':
            roiMultiplier = 4.92; // 492% ROI
            solutionName = "E-commerce Platform";
            break;
        case 'renewable':
            roiMultiplier = 4.80; // 480% ROI
            solutionName = "Renewable Energy";
            break;
        case 'finance':
            roiMultiplier = 3.75; // 375% ROI
            solutionName = "Digital Finance";
            break;
        case 'agriculture':
            roiMultiplier = 1.68; // 168% ROI
            solutionName = "Agri-Tech";
            break;
        default:
            roiMultiplier = 3.92; // Average 392% ROI
            solutionName = "Average Portfolio";
    }
    
    const returns = investment * roiMultiplier;
    const profit = returns - investment;
    const roiPercentage = ((roiMultiplier - 1) * 100).toFixed(0);
    
    document.getElementById('roiResult').innerHTML = `
        <div class="alert alert-success">
            <h6>${solutionName} - Investment Projection</h6>
            <p class="mb-1"><strong>Initial Investment:</strong> $${investment.toLocaleString()}</p>
            <p class="mb-1"><strong>5-Year Returns:</strong> $${returns.toLocaleString()}</p>
            <p class="mb-1"><strong>Net Profit:</strong> $${profit.toLocaleString()}</p>
            <p class="mb-0"><strong>ROI:</strong> ${roiPercentage}% over 5 years</p>
            <hr>
            <small class="text-muted">Based on historical projections and market analysis</small>
        </div>
    `;
}

// Download PDF functionality
function downloadPDF() {
    const totalFunding = solutions.reduce((sum, s) => sum + s.funding, 0);
    const totalRevenue = solutions.reduce((sum, s) => sum + s.revenue, 0);
    const avgROI = solutions.reduce((sum, s) => sum + s.roi, 0) / solutions.length;
    
    alert(`Comprehensive Report Ready!\n\nTotal Solutions: ${solutions.length}\nTotal Investment: $${(totalFunding/1000000).toFixed(1)}M\n5-Year Revenue: $${(totalRevenue/1000000).toFixed(1)}M\nAverage ROI: ${avgROI.toFixed(0)}%\n\nIn a full implementation, this would download a detailed PDF business plan.`);
}

// Scroll to solutions
function scrollToSolutions() {
    document.getElementById('solutions').scrollIntoView({
        behavior: 'smooth'
    });
}

// Initialize animations
function initializeAnimations() {
    // Add smooth scrolling to all navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.solution-card, .stat-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Export data functionality
function exportSolutionsData() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(solutions, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "east-africa-16-solutions-data.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    
    alert('16 Solutions data exported successfully!');
}

// Search functionality
function searchSolutions() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filteredSolutions = solutions.filter(solution => 
        solution.title.toLowerCase().includes(searchTerm) ||
        solution.problem.toLowerCase().includes(searchTerm) ||
        solution.technologies.some(tech => tech.toLowerCase().includes(searchTerm))
    );
    
    loadSolutionsFromArray(filteredSolutions);
}

// Load solutions from filtered array
function loadSolutionsFromArray(filteredArray) {
    const grid = document.getElementById('solutionsGrid');
    grid.innerHTML = '';
    
    if (filteredArray.length === 0) {
        grid.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-search fa-3x text-muted mb-3"></i>
                <h4 class="text-muted">No solutions found</h4>
                <p class="text-muted">Try different search terms or browse all solutions</p>
            </div>
        `;
        return;
    }
    
    filteredArray.forEach((solution, index) => {
        const solutionCard = createSolutionCard(solution, index);
        grid.appendChild(solutionCard);
    });
    
    updateSolutionsCount(filteredArray.length, 'search');
}
document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    initHeroAnimation();
    initImpactChart();
    initScrollytelling();
    initAnimations();
});

function initHeroAnimation() {
    gsap.to('.hero-image', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });

    gsap.from('.hero-title', {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: 'power4.out',
        delay: 0.5
    });

    gsap.from('.hero-subtitle', {
        y: 50,
        opacity: 0,
        duration: 1.5,
        ease: 'power4.out',
        delay: 0.8
    });
}

function initImpactChart() {
    const ctx = document.getElementById('impactChart').getContext('2d');
    
    // Gradient for the chart
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(254, 197, 36, 0.5)'); // Gold
    gradient.addColorStop(1, 'rgba(14, 34, 64, 0.1)'); // Navy

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
            datasets: [{
                label: 'PER (Player Efficiency Rating)',
                data: [21.5, 24.4, 26.3, 24.9, 31.3, 32.8, 31.5, 31.0, 32.0], // Mock data trending up
                borderColor: '#FEC524',
                backgroundColor: gradient,
                borderWidth: 3,
                pointBackgroundColor: '#fff',
                pointBorderColor: '#FEC524',
                pointRadius: 4,
                pointHoverRadius: 6,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(14, 34, 64, 0.9)',
                    titleColor: '#FEC524',
                    bodyColor: '#fff',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1
                }
            },
            scales: {
                y: {
                    grid: {
                        color: 'rgba(255,255,255,0.05)'
                    },
                    ticks: {
                        color: '#a0a0a0'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#a0a0a0'
                    }
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            }
        }
    });
}

let passingChart;

function initScrollytelling() {
    const ctx = document.getElementById('passingChart').getContext('2d');
    
    passingChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Scoring', 'Rebounding', 'Defense', 'Passing', 'Vision', 'Efficiency'],
            datasets: [{
                label: 'Jokic Stats',
                data: [60, 80, 60, 40, 50, 60], // Initial state (Early career/Traditional Center)
                backgroundColor: 'rgba(254, 197, 36, 0.2)',
                borderColor: '#FEC524',
                pointBackgroundColor: '#FEC524',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#FEC524'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    pointLabels: {
                        color: '#fff',
                        font: {
                            size: 12,
                            family: 'Oswald'
                        }
                    },
                    ticks: {
                        display: false,
                        backdropColor: 'transparent'
                    },
                    suggestedMin: 0,
                    suggestedMax: 100
                }
            },
            plugins: {
                legend: { display: false }
            },
            animation: {
                duration: 1000,
                easing: 'easeOutQuart'
            }
        }
    });

    // ScrollTrigger for steps
    const steps = document.querySelectorAll('.step');
    
    steps.forEach((step, index) => {
        ScrollTrigger.create({
            trigger: step,
            start: 'top center',
            end: 'bottom center',
            onEnter: () => updatePassingChart(index + 1),
            onEnterBack: () => updatePassingChart(index + 1),
            toggleClass: 'active'
        });
    });
}

function updatePassingChart(state) {
    if (!passingChart) return;

    let newData;
    
    switch(state) {
        case 1: // Traditional Center / Early
            newData = [70, 85, 65, 50, 50, 70];
            break;
        case 2: // Elite Vision / Playmaking
            newData = [75, 85, 65, 95, 98, 75];
            break;
        case 3: // Complete Package / MVP
            newData = [98, 95, 75, 98, 99, 99];
            break;
        default:
            newData = [60, 80, 60, 40, 50, 60];
    }

    passingChart.data.datasets[0].data = newData;
    passingChart.update();
}

function initAnimations() {
    // Fade in elements as they scroll into view
    const fadeElements = document.querySelectorAll('.narrative-section p, .stat-item, .player-card');
    
    fadeElements.forEach(el => {
        gsap.from(el, {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        });
    });
}

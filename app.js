// Mock Data for TV Ratings
const ratingsData = [
    { id: 1, title: "눈물의 여왕", channel: "tvN", rating: 24.8, category: "drama", prevRating: 20.7, posterInfo: "gradient-1" },
    { id: 2, title: "나 혼자 산다", channel: "MBC", rating: 9.5, category: "variety", prevRating: 7.8, posterInfo: "gradient-2" },
    { id: 3, title: "수사반장 1958", channel: "MBC", rating: 10.8, category: "drama", prevRating: 10.1, posterInfo: "gradient-3" },
    { id: 4, title: "유 퀴즈 온 더 블럭", channel: "tvN", rating: 6.8, category: "variety", prevRating: 6.1, posterInfo: "gradient-4" },
    { id: 5, title: "미운 우리 새끼", channel: "SBS", rating: 11.2, category: "variety", prevRating: 12.1, posterInfo: "gradient-5" },
    { id: 6, title: "선재 업고 튀어", channel: "tvN", rating: 5.8, category: "drama", prevRating: 4.5, posterInfo: "gradient-6" },
    { id: 7, title: "KBS 9시 뉴스", channel: "KBS", rating: 6.5, category: "news", prevRating: 6.5, posterInfo: "gradient-7" },
    { id: 8, title: "런닝맨", channel: "SBS", rating: 4.2, category: "variety", prevRating: 4.0, posterInfo: "gradient-8" },
    { id: 9, title: "최강야구", channel: "JTBC", rating: 3.8, category: "variety", prevRating: 3.1, posterInfo: "gradient-9" },
    { id: 10, title: "그것이 알고싶다", channel: "SBS", rating: 4.5, category: "news", prevRating: 4.2, posterInfo: "gradient-10" }
];

// Abstract Gradient Backgrounds for trendy cards
const gradients = {
    "gradient-1": "linear-gradient(135deg, #1f4037 0%, #99f2c8 100%)",
    "gradient-2": "linear-gradient(135deg, #7F00FF 0%, #E100FF 100%)",
    "gradient-3": "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
    "gradient-4": "linear-gradient(135deg, #FF416C 0%, #FF4B2B 100%)",
    "gradient-5": "linear-gradient(135deg, #c31432 0%, #240b36 100%)",
    "gradient-6": "linear-gradient(135deg, #4776E6 0%, #8E54E9 100%)",
    "gradient-7": "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
    "gradient-8": "linear-gradient(135deg, #f12711 0%, #f5af19 100%)",
    "gradient-9": "linear-gradient(135deg, #642B73 0%, #C6426E 100%)",
    "gradient-10": "linear-gradient(135deg, #00B4DB 0%, #0083B0 100%)",
}

document.addEventListener('DOMContentLoaded', () => {

    const rankingsList = document.getElementById('rankingsList');
    const tabs = document.querySelectorAll('.tab');
    
    // Sort logic and Render
    function renderList(filter) {
        let filtered = ratingsData;
        if(filter !== 'all') {
            filtered = ratingsData.filter(item => item.category === filter);
        }
        
        filtered.sort((a,b) => b.rating - a.rating);
        
        rankingsList.innerHTML = '';
        
        filtered.forEach((item, index) => {
            const trendDiff = (item.rating - item.prevRating).toFixed(1);
            let trendIcon = '';
            let trendClass = '';
            
            if(trendDiff > 0) {
                trendIcon = '▲';
                trendClass = 'trend-up';
            } else if(trendDiff < 0) {
                trendIcon = '▼';
                trendClass = 'trend-down';
            } else {
                trendIcon = '-';
                trendClass = 'trend-same';
            }

            const channelBadgeClass = item.channel.replace(/\d+/g, '');

            const el = document.createElement('div');
            el.className = 'rank-item';
            el.innerHTML = `
                <div class="rank-number">${index + 1}</div>
                <div class="rank-info">
                    <div class="rank-title">
                        ${item.title} <span class="badge ${channelBadgeClass}">${item.channel}</span>
                    </div>
                    <div class="rank-meta">주간 최고 시청률 | 지난주 대비 ${Math.abs(trendDiff)}% ${trendDiff > 0 ? '상승' : trendDiff < 0 ? '하락' : '유지'}</div>
                </div>
                <div class="rank-rating">
                    <div class="rating-value">${item.rating.toFixed(1)}%</div>
                    <div class="rating-trend ${trendClass}">${trendIcon} ${Math.abs(trendDiff)}%</div>
                </div>
            `;
            
            // Add a small staggered animation delay
            el.style.animation = \`slideUp 0.5s ease-out \${index * 0.05}s both\`;
            rankingsList.appendChild(el);
        });
    }

    // Initial render
    renderList('all');

    // Tabs functionality
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            tabs.forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            renderList(e.target.dataset.filter);
        });
    });

    // Render trendy cards (top 4 growing shows)
    const trendyCards = document.getElementById('trendyCards');
    const sortedByTrend = [...ratingsData].sort((a,b) => (b.rating - b.prevRating) - (a.rating - a.prevRating));
    const trendyData = sortedByTrend.slice(0, 4);
    
    trendyData.forEach((item, i) => {
        const trendDiff = (item.rating - item.prevRating).toFixed(1);
        const card = document.createElement('div');
        const channelBadgeClass = item.channel.replace(/\d+/g, '');
        
        card.className = 'card';
        card.style.background = gradients[item.posterInfo] || '#333';
        card.style.animation = \`slideUp 0.8s ease-out \${i * 0.15}s both\`;
        
        card.innerHTML = `
            <div class="card-overlay">
                <div class="badge \${channelBadgeClass}" style="align-self: flex-start; margin-bottom: 12px;">\${item.channel}</div>
                <div class="card-title">\${item.title}</div>
                <div class="card-rating">
                    <span>최고 시청률 \${item.rating}%</span>
                    <span style="color:#00FF66; font-size: 0.9rem; margin-left: 8px;">▲ \${trendDiff}% 향상</span>
                </div>
            </div>
        `;
        trendyCards.appendChild(card);
    });
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50) {
            navbar.style.background = 'rgba(5, 5, 10, 0.9)';
            navbar.style.padding = '15px 50px';
        } else {
            navbar.style.background = 'rgba(5, 5, 10, 0.6)';
            navbar.style.padding = '20px 50px';
        }
    });
});

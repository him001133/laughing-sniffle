// Main JavaScript file for ModernHub

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Load blog posts on homepage
    loadBlogPosts();
    
    // Initialize calculators if on tools page
    initCalculators();
});

// Sample blog posts data
const blogPosts = [
    {
        id: 1,
        title: "10 Personal Finance Tips for 2024",
        excerpt: "Learn how to manage your money better with these proven strategies...",
        category: "Finance",
        date: "May 15, 2024",
        readTime: "5 min read",
        icon: "💰"
    },
    {
        id: 2,
        title: "Best Investment Strategies for Beginners",
        excerpt: "Starting your investment journey? Here's everything you need to know...",
        category: "Investing",
        date: "May 12, 2024",
        readTime: "7 min read",
        icon: "📈"
    },
    {
        id: 3,
        title: "Top 10 Movies of 2024 So Far",
        excerpt: "Check out our curated list of the best films released this year...",
        category: "Entertainment",
        date: "May 10, 2024",
        readTime: "6 min read",
        icon: "🎬"
    },
    {
        id: 4,
        title: "How to Start a Successful Blog in 2024",
        excerpt: "A comprehensive guide to launching and growing your blog...",
        category: "Technology",
        date: "May 8, 2024",
        readTime: "8 min read",
        icon: "💻"
    },
    {
        id: 5,
        title: "Understanding Cryptocurrency Basics",
        excerpt: "Demystifying crypto: what you need to know before investing...",
        category: "Finance",
        date: "May 5, 2024",
        readTime: "6 min read",
        icon: "₿"
    },
    {
        id: 6,
        title: "Home Workout Routines That Actually Work",
        excerpt: "Stay fit without leaving home with these effective exercises...",
        category: "Health",
        date: "May 3, 2024",
        readTime: "5 min read",
        icon: "💪"
    }
];

// Load blog posts on homepage
function loadBlogPosts() {
    const blogPostsContainer = document.getElementById('blogPosts');
    if (!blogPostsContainer) return;

    const recentPosts = blogPosts.slice(0, 3);
    
    blogPostsContainer.innerHTML = recentPosts.map(post => `
        <article class="post-card">
            <div class="post-image">${post.icon}</div>
            <div class="post-content">
                <span class="post-category">${post.category}</span>
                <h3 class="post-title">${post.title}</h3>
                <p class="post-excerpt">${post.excerpt}</p>
                <div class="post-meta">
                    <span>${post.date}</span>
                    <span>${post.readTime}</span>
                </div>
            </div>
        </article>
    `).join('');
}

// Calculator Functions
function initCalculators() {
    const calculatorTabs = document.querySelectorAll('.calculator-tab');
    const calculatorForms = document.querySelectorAll('.calculator-form');

    calculatorTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetForm = this.dataset.form;
            
            calculatorTabs.forEach(t => t.classList.remove('active'));
            calculatorForms.forEach(f => f.classList.remove('active'));
            
            this.classList.add('active');
            document.getElementById(targetForm).classList.add('active');
        });
    });
}

// Loan Calculator
function calculateLoan() {
    const principal = parseFloat(document.getElementById('loanAmount').value);
    const rate = parseFloat(document.getElementById('loanRate').value) / 100 / 12;
    const years = parseInt(document.getElementById('loanYears').value);
    const months = years * 12;

    if (isNaN(principal) || isNaN(rate) || isNaN(years)) {
        alert('Please fill in all fields');
        return;
    }

    const monthlyPayment = (principal * rate * Math.pow(1 + rate, months)) / 
                          (Math.pow(1 + rate, months) - 1);
    const totalPayment = monthlyPayment * months;
    const totalInterest = totalPayment - principal;

    document.getElementById('loanResult').innerHTML = `
        <h3>Monthly Payment</h3>
        <div class="result-value">$${monthlyPayment.toFixed(2)}</div>
        <p style="margin-top: 1rem; color: #6b7280;">
            Total Payment: $${totalPayment.toFixed(2)} | 
            Total Interest: $${totalInterest.toFixed(2)}
        </p>
    `;
}

// Investment Calculator
function calculateInvestment() {
    const principal = parseFloat(document.getElementById('investAmount').value);
    const rate = parseFloat(document.getElementById('investRate').value) / 100;
    const years = parseInt(document.getElementById('investYears').value);
    const contribution = parseFloat(document.getElementById('monthlyContribution').value) || 0;

    if (isNaN(principal) || isNaN(rate) || isNaN(years)) {
        alert('Please fill in all fields');
        return;
    }

    let futureValue = principal;
    for (let i = 0; i < years * 12; i++) {
        futureValue = futureValue * (1 + rate / 12) + contribution;
    }

    const totalContributed = principal + (contribution * years * 12);
    const totalInterest = futureValue - totalContributed;

    document.getElementById('investResult').innerHTML = `
        <h3>Future Value</h3>
        <div class="result-value">$${futureValue.toFixed(2)}</div>
        <p style="margin-top: 1rem; color: #6b7280;">
            Total Contributed: $${totalContributed.toFixed(2)} | 
            Interest Earned: $${totalInterest.toFixed(2)}
        </p>
    `;
}

// Savings Calculator
function calculateSavings() {
    const current = parseFloat(document.getElementById('currentSavings').value);
    const monthly = parseFloat(document.getElementById('monthlySavings').value);
    const rate = parseFloat(document.getElementById('savingsRate').value) / 100;
    const years = parseInt(document.getElementById('savingsYears').value);
    const goal = parseFloat(document.getElementById('savingsGoal').value);

    if (isNaN(current) || isNaN(monthly) || isNaN(rate) || isNaN(years)) {
        alert('Please fill in all fields');
        return;
    }

    let futureValue = current;
    for (let i = 0; i < years * 12; i++) {
        futureValue = futureValue * (1 + rate / 12) + monthly;
    }

    const totalSaved = current + (monthly * years * 12);
    const interestEarned = futureValue - totalSaved;
    const goalProgress = goal ? ((futureValue / goal) * 100).toFixed(1) : 0;

    document.getElementById('savingsResult').innerHTML = `
        <h3>Future Savings</h3>
        <div class="result-value">$${futureValue.toFixed(2)}</div>
        <p style="margin-top: 1rem; color: #6b7280;">
            Total Saved: $${totalSaved.toFixed(2)} | 
            Interest: $${interestEarned.toFixed(2)}
        </p>
        ${goal ? `<p style="color: #4f46e5; margin-top: 0.5rem;">Goal Progress: ${goalProgress}%</p>` : ''}
    `;
}

// Filter blog posts by category
function filterBlogs(category) {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    const filteredPosts = category === 'all' 
        ? blogPosts 
        : blogPosts.filter(post => post.category.toLowerCase() === category.toLowerCase());

    const blogGrid = document.getElementById('blogGrid');
    if (blogGrid) {
        blogGrid.innerHTML = filteredPosts.map(post => `
            <article class="post-card">
                <div class="post-image">${post.icon}</div>
                <div class="post-content">
                    <span class="post-category">${post.category}</span>
                    <h3 class="post-title">${post.title}</h3>
                    <p class="post-excerpt">${post.excerpt}</p>
                    <div class="post-meta">
                        <span>${post.date}</span>
                        <span>${post.readTime}</span>
                    </div>
                </div>
            </article>
        `).join('');
    }
}

// Ad placeholder for Google AdSense
function loadAdSense() {
    // Replace this with actual AdSense code when you get approved
    console.log('AdSense loading...');
    // Example: 
    // (adsbygoogle = window.adsbygoogle || []).push({});
}

// Affiliate link tracking (example)
function trackAffiliateClick(linkId, productName) {
    // You can integrate with affiliate networks here
    console.log(`Affiliate click tracked: ${productName} (${linkId})`);
    
    // Example: Send to Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', 'affiliate_click', {
            'event_category': 'engagement',
            'event_label': productName,
            'value': linkId
        });
    }
}

// Newsletter subscription (placeholder)
function subscribeNewsletter(email) {
    // Integrate with email service provider (Mailchimp, ConvertKit, etc.)
    console.log('Newsletter subscription:', email);
    alert('Thank you for subscribing! (This is a demo)');
    return false;
}

// Smooth scroll for anchor links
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

// Lazy loading for images (performance optimization)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

console.log('ModernHub initialized successfully! 🚀');
{
  id: 101,
  title: "Top 10 Places to Visit in Chandigarh 🌳",
  excerpt: "Discover the City Beautiful: from Rock Garden to Sukhna Lake, with travel tips & budget-friendly stays.",
  category: "Travel",
  date: "May 2026",
  readTime: "6 min read",
  icon: "🏙️",
  link: "#chandigarh-guide" // Optional: link to full article section or external post
}
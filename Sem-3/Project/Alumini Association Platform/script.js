// Data Storage
class AlumniDatabase {
    constructor() {
        this.alumni = [];
        this.events = [];
        this.jobs = [];
        this.currentUser = null;
        this.init();
    }

    async init() {
        // Load sample data or fetch from your API
        await this.loadSampleData();
        this.loadCurrentUser();
        this.updateStats();
    }

    async loadSampleData() {
        // Sample alumni data - Replace with your actual data
        this.alumni = [
            {
                id: 1,
                name: "John Doe",
                email: "john@example.com",
                avatar: "https://ui-avatars.com/api/?name=John+Doe&background=4F46E5&color=fff",
                batch: "2018",
                degree: "Computer Science",
                company: "Google",
                position: "Senior Software Engineer",
                location: "San Francisco, CA",
                skills: ["JavaScript", "React", "Node.js", "AWS"],
                joined: "2024-01-15"
            },
            {
                id: 2,
                name: "Jane Smith",
                email: "jane@example.com",
                avatar: "https://ui-avatars.com/api/?name=Jane+Smith&background=10B981&color=fff",
                batch: "2019",
                degree: "Business Administration",
                company: "Microsoft",
                position: "Product Manager",
                location: "Seattle, WA",
                skills: ["Product Strategy", "Agile", "Market Research"],
                joined: "2024-01-10"
            },
            {
                id: 3,
                name: "Robert Johnson",
                email: "robert@example.com",
                avatar: "https://ui-avatars.com/api/?name=Robert+Johnson&background=EF4444&color=fff",
                batch: "2017",
                degree: "Electrical Engineering",
                company: "Tesla",
                position: "Lead Engineer",
                location: "Austin, TX",
                skills: ["Embedded Systems", "PCB Design", "Python"],
                joined: "2024-01-05"
            },
            {
                id: 4,
                name: "Sarah Williams",
                email: "sarah@example.com",
                avatar: "https://ui-avatars.com/api/?name=Sarah+Williams&background=8B5CF6&color=fff",
                batch: "2020",
                degree: "Data Science",
                company: "Amazon",
                position: "Data Scientist",
                location: "New York, NY",
                skills: ["Python", "Machine Learning", "SQL", "Tableau"],
                joined: "2024-01-02"
            },
            {
                id: 5,
                name: "Michael Brown",
                email: "michael@example.com",
                avatar: "https://ui-avatars.com/api/?name=Michael+Brown&background=F59E0B&color=fff",
                batch: "2016",
                degree: "Mechanical Engineering",
                company: "SpaceX",
                position: "Senior Engineer",
                location: "Los Angeles, CA",
                skills: ["CAD", "Simulation", "Project Management"],
                joined: "2023-12-28"
            }
        ];

        // Sample events data
        this.events = [
            {
                id: 1,
                title: "Annual Alumni Meet 2024",
                date: "2024-03-15",
                time: "18:00",
                location: "University Campus",
                type: "Networking",
                description: "Annual gathering of alumni from all batches",
                attendees: 150
            },
            {
                id: 2,
                title: "Career Guidance Webinar",
                date: "2024-02-20",
                time: "15:00",
                location: "Online",
                type: "Webinar",
                description: "Career insights from industry leaders",
                attendees: 75
            },
            {
                id: 3,
                title: "Startup Pitch Competition",
                date: "2024-04-10",
                time: "10:00",
                location: "Tech Park",
                type: "Competition",
                description: "Alumni startup showcase and funding opportunities",
                attendees: 50
            }
        ];

        // Sample jobs data
        this.jobs = [
            {
                id: 1,
                title: "Senior Frontend Developer",
                company: "Google",
                location: "Remote",
                type: "Full-time",
                postedBy: "John Doe",
                postedDate: "2024-01-10",
                description: "Looking for experienced React developer",
                requirements: ["5+ years experience", "React", "TypeScript"]
            },
            {
                id: 2,
                title: "Data Science Intern",
                company: "Amazon",
                location: "Seattle, WA",
                type: "Internship",
                postedBy: "Sarah Williams",
                postedDate: "2024-01-12",
                description: "Summer internship for Data Science students",
                requirements: ["Python", "Machine Learning", "Statistics"]
            }
        ];
    }

    loadCurrentUser() {
        // In real app, get from localStorage or session
        this.currentUser = {
            id: 100,
            name: "Your Name",
            email: "you@example.com",
            avatar: "https://ui-avatars.com/api/?name=Your+Name&background=4F46E5&color=fff",
            batch: "2020",
            degree: "Your Degree",
            company: "Your Company",
            position: "Your Position",
            location: "Your Location",
            skills: ["Your Skills"]
        };
    }

    updateStats() {
        document.getElementById('alumni-count').textContent = `${this.alumni.length}+`;
        document.getElementById('job-count').textContent = `${this.jobs.length}+`;
        document.getElementById('event-count').textContent = `${this.events.length}+`;
    }

    // Search alumni by various criteria
    searchAlumni(query, filters = {}) {
        return this.alumni.filter(alumni => {
            const searchStr = query.toLowerCase();
            const matchesSearch = 
                alumni.name.toLowerCase().includes(searchStr) ||
                alumni.company.toLowerCase().includes(searchStr) ||
                alumni.position.toLowerCase().includes(searchStr) ||
                alumni.skills.some(skill => skill.toLowerCase().includes(searchStr)) ||
                alumni.batch.includes(searchStr) ||
                alumni.degree.toLowerCase().includes(searchStr);

            const matchesFilters = 
                (!filters.batch || alumni.batch === filters.batch) &&
                (!filters.company || alumni.company.toLowerCase().includes(filters.company.toLowerCase())) &&
                (!filters.location || alumni.location.toLowerCase().includes(filters.location.toLowerCase()));

            return matchesSearch && matchesFilters;
        });
    }

    // Get upcoming events
    getUpcomingEvents(limit = 3) {
        const today = new Date().toISOString().split('T')[0];
        return this.events
            .filter(event => event.date >= today)
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .slice(0, limit);
    }

    // Get recent alumni
    getRecentAlumni(limit = 4) {
        return this.alumni
            .sort((a, b) => new Date(b.joined) - new Date(a.joined))
            .slice(0, limit);
    }

    // Get jobs
    getJobs(filters = {}) {
        return this.jobs.filter(job => {
            const matchesFilters = 
                (!filters.type || job.type === filters.type) &&
                (!filters.location || job.location.toLowerCase().includes(filters.location.toLowerCase()));

            return matchesFilters;
        });
    }
}

// UI Components
class AlumniUI {
    constructor(database) {
        this.db = database;
        this.initEventListeners();
    }

    initEventListeners() {
        // Search functionality
        const searchInput = document.getElementById('search-alumni');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.displayAlumni(this.db.searchAlumni(e.target.value));
            });
        }

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const filter = e.target.dataset.filter;
                this.applyFilter(filter);
            });
        });

        // Mobile menu toggle
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', () => {
                document.querySelector('.nav-links').classList.toggle('show');
            });
        }

        // Modal handling
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', () => {
                btn.closest('.modal').classList.remove('active');
            });
        });

        // Form submissions
        document.querySelectorAll('form').forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmit(form);
            });
        });
    }

    // Display alumni cards
    displayAlumni(alumniList, containerId = 'alumni-container') {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (alumniList.length === 0) {
            container.innerHTML = '<div class="no-results"><p>No alumni found. Try a different search.</p></div>';
            return;
        }

        container.innerHTML = alumniList.map(alumni => `
            <div class="alumni-card">
                <div class="alumni-header">
                    <img src="${alumni.avatar}" alt="${alumni.name}" class="alumni-avatar">
                    <h3>${alumni.name}</h3>
                    <p class="batch">Batch of ${alumni.batch} • ${alumni.degree}</p>
                </div>
                <div class="alumni-body">
                    <div class="alumni-info">
                        <h4>${alumni.position}</h4>
                        <p class="company">${alumni.company}</p>
                        <p class="location"><i class="fas fa-map-marker-alt"></i> ${alumni.location}</p>
                    </div>
                    <div class="alumni-skills">
                        ${alumni.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                    <button class="btn btn-secondary btn-sm mt-1 connect-btn" data-id="${alumni.id}">
                        <i class="fas fa-user-plus"></i> Connect
                    </button>
                </div>
            </div>
        `).join('');

        // Add event listeners to connect buttons
        container.querySelectorAll('.connect-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const alumniId = e.target.closest('.connect-btn').dataset.id;
                this.sendConnectionRequest(alumniId);
            });
        });
    }

    // Display events
    displayEvents(eventsList, containerId = 'events-container') {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = eventsList.map(event => {
            const eventDate = new Date(event.date);
            const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
            
            return `
                <div class="event-card">
                    <div class="event-date">
                        <div class="day">${eventDate.getDate()}</div>
                        <div class="month">${monthNames[eventDate.getMonth()]}</div>
                    </div>
                    <div class="event-content">
                        <h3>${event.title}</h3>
                        <div class="event-meta">
                            <span><i class="fas fa-clock"></i> ${event.time}</span>
                            <span><i class="fas fa-map-marker-alt"></i> ${event.location}</span>
                        </div>
                        <p class="event-description">${event.description}</p>
                        <div class="event-footer">
                            <span class="badge">${event.type}</span>
                            <span><i class="fas fa-users"></i> ${event.attendees} attending</span>
                        </div>
                        <button class="btn btn-primary btn-sm mt-1 rsvp-btn" data-id="${event.id}">
                            <i class="fas fa-calendar-check"></i> RSVP
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        // Add event listeners to RSVP buttons
        container.querySelectorAll('.rsvp-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const eventId = e.target.closest('.rsvp-btn').dataset.id;
                this.rsvpToEvent(eventId);
            });
        });
    }

    // Display jobs
    displayJobs(jobsList, containerId = 'jobs-container') {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = jobsList.map(job => `
            <div class="job-card">
                <div class="job-header">
                    <h3>${job.title}</h3>
                    <span class="job-type">${job.type}</span>
                </div>
                <div class="job-body">
                    <div class="job-info">
                        <p><i class="fas fa-building"></i> ${job.company}</p>
                        <p><i class="fas fa-map-marker-alt"></i> ${job.location}</p>
                        <p><i class="fas fa-user"></i> Posted by: ${job.postedBy}</p>
                        <p><i class="fas fa-calendar"></i> ${job.postedDate}</p>
                    </div>
                    <p class="job-description">${job.description}</p>
                    <div class="job-requirements">
                        <h4>Requirements:</h4>
                        <ul>
                            ${job.requirements.map(req => `<li>${req}</li>`).join('')}
                        </ul>
                    </div>
                    <button class="btn btn-primary apply-btn" data-id="${job.id}">
                        <i class="fas fa-paper-plane"></i> Apply Now
                    </button>
                </div>
            </div>
        `).join('');

        // Add event listeners to apply buttons
        container.querySelectorAll('.apply-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const jobId = e.target.closest('.apply-btn').dataset.id;
                this.applyForJob(jobId);
            });
        });
    }

    // Display user profile
    displayUserProfile(user) {
        const profileContainer = document.getElementById('profile-container');
        if (!profileContainer) return;

        profileContainer.innerHTML = `
            <div class="profile-header">
                <img src="${user.avatar}" alt="${user.name}" class="profile-avatar">
                <div class="profile-info">
                    <h1>${user.name}</h1>
                    <p class="profile-title">${user.position} at ${user.company}</p>
                    <p class="profile-batch">Batch of ${user.batch} • ${user.degree}</p>
                    <p class="profile-location"><i class="fas fa-map-marker-alt"></i> ${user.location}</p>
                </div>
                <button class="btn btn-primary edit-profile-btn">
                    <i class="fas fa-edit"></i> Edit Profile
                </button>
            </div>
            <div class="profile-details">
                <div class="detail-section">
                    <h3><i class="fas fa-briefcase"></i> Professional Experience</h3>
                    <div class="experience-item">
                        <h4>${user.position}</h4>
                        <p class="company">${user.company}</p>
                        <p class="duration">${user.location}</p>
                    </div>
                </div>
                <div class="detail-section">
                    <h3><i class="fas fa-graduation-cap"></i> Education</h3>
                    <div class="education-item">
                        <h4>${user.degree}</h4>
                        <p class="institution">University Name</p>
                        <p class="duration">Batch of ${user.batch}</p>
                    </div>
                </div>
                <div class="detail-section">
                    <h3><i class="fas fa-star"></i> Skills</h3>
                    <div class="skills-list">
                        ${user.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    // Send connection request
    sendConnectionRequest(alumniId) {
        const alumni = this.db.alumni.find(a => a.id == alumniId);
        if (alumni) {
            this.showToast(`Connection request sent to ${alumni.name}`);
            // In real app, would send to backend
            console.log(`Connection request to ${alumni.name}`);
        }
    }

    // RSVP to event
    rsvpToEvent(eventId) {
        const event = this.db.events.find(e => e.id == eventId);
        if (event) {
            this.showToast(`You have RSVP'd to ${event.title}`);
            // In real app, would send to backend
            console.log(`RSVP to ${event.title}`);
        }
    }

    // Apply for job
    applyForJob(jobId) {
        const job = this.db.jobs.find(j => j.id == jobId);
        if (job) {
            this.showToast(`Application submitted for ${job.title} at ${job.company}`);
            // In real app, would send to backend
            console.log(`Applied for ${job.title}`);
        }
    }

    // Apply filter
    applyFilter(filter) {
        // Filter logic here
        console.log(`Applying filter: ${filter}`);
    }

    // Handle form submission
    handleFormSubmit(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        console.log('Form submitted:', data);
        this.showToast('Form submitted successfully!');
        
        // Reset form
        form.reset();
    }

    // Show toast notification
    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }

    // Initialize dashboard
    initDashboard() {
        if (document.getElementById('dashboard-stats')) {
            this.displayDashboardStats();
            this.displayRecentActivity();
            this.displayUpcomingEvents();
        }
    }

    // Display dashboard statistics
    displayDashboardStats() {
        const statsContainer = document.getElementById('dashboard-stats');
        if (!statsContainer) return;

        const connections = 45;
        const eventsAttended = 8;
        const jobsApplied = 3;
        const messages = 12;

        statsContainer.innerHTML = `
            <div class="stat-card">
                <i class="fas fa-users"></i>
                <h3>${connections}</h3>
                <p>Connections</p>
            </div>
            <div class="stat-card">
                <i class="fas fa-calendar-check"></i>
                <h3>${eventsAttended}</h3>
                <p>Events Attended</p>
            </div>
            <div class="stat-card">
                <i class="fas fa-briefcase"></i>
                <h3>${jobsApplied}</h3>
                <p>Jobs Applied</p>
            </div>
            <div class="stat-card">
                <i class="fas fa-envelope"></i>
                <h3>${messages}</h3>
                <p>Messages</p>
            </div>
        `;
    }

    // Display recent activity
    displayRecentActivity() {
        const activityContainer = document.getElementById('recent-activity');
        if (!activityContainer) return;

        const activities = [
            { type: 'connection', text: 'Connected with John Doe', time: '2 hours ago' },
            { type: 'event', text: 'RSVP\'d to Annual Alumni Meet', time: '1 day ago' },
            { type: 'job', text: 'Applied for Senior Developer position', time: '3 days ago' },
            { type: 'profile', text: 'Updated your profile', time: '1 week ago' }
        ];

        activityContainer.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <i class="fas fa-${this.getActivityIcon(activity.type)}"></i>
                <div class="activity-content">
                    <p>${activity.text}</p>
                    <small>${activity.time}</small>
                </div>
            </div>
        `).join('');
    }

    getActivityIcon(type) {
        const icons = {
            connection: 'user-plus',
            event: 'calendar-check',
            job: 'briefcase',
            profile: 'user-edit'
        };
        return icons[type] || 'bell';
    }

    // Display upcoming events in dashboard
    displayUpcomingEvents() {
        const eventsContainer = document.getElementById('dashboard-events');
        if (!eventsContainer) return;

        const upcomingEvents = this.db.getUpcomingEvents(3);
        eventsContainer.innerHTML = upcomingEvents.map(event => `
            <div class="event-item">
                <div class="event-date-small">
                    <span class="day">${new Date(event.date).getDate()}</span>
                    <span class="month">${new Date(event.date).toLocaleString('default', { month: 'short' })}</span>
                </div>
                <div class="event-details">
                    <h4>${event.title}</h4>
                    <p><i class="fas fa-clock"></i> ${event.time} • <i class="fas fa-map-marker-alt"></i> ${event.location}</p>
                </div>
            </div>
        `).join('');
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    const db = new AlumniDatabase();
    const ui = new AlumniUI(db);

    // Load data based on current page
    const currentPage = window.location.pathname.split('/').pop();
    
    switch(currentPage) {
        case 'index.html':
        case '':
            // Display recent alumni on home page
            ui.displayAlumni(db.getRecentAlumni(4), 'recent-alumni');
            ui.displayEvents(db.getUpcomingEvents(3), 'upcoming-events');
            break;
            
        case 'directory.html':
            // Display all alumni on directory page
            ui.displayAlumni(db.alumni, 'alumni-container');
            break;
            
        case 'events.html':
            // Display all events
            ui.displayEvents(db.events, 'events-container');
            break;
            
        case 'jobs.html':
            // Display all jobs
            ui.displayJobs(db.jobs, 'jobs-container');
            break;
            
        case 'dashboard.html':
            // Initialize dashboard
            ui.initDashboard();
            break;
            
        case 'profile.html':
            // Display user profile
            ui.displayUserProfile(db.currentUser);
            break;
            
        case 'admin.html':
            // Initialize admin panel
            ui.initAdminPanel();
            break;
    }

    // Add CSS for no-results
    const style = document.createElement('style');
    style.textContent = `
        .no-results {
            text-align: center;
            padding: 3rem;
            color: var(--gray);
        }
        
        .badge {
            background: var(--gray-light);
            color: var(--dark);
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 500;
        }
        
        .btn-sm {
            padding: 8px 16px;
            font-size: 0.9rem;
        }
        
        .event-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 1rem;
            padding-top: 1rem;
            border-top: 1px solid var(--gray-light);
        }
        
        .job-card {
            background: var(--white);
            border-radius: var(--radius);
            padding: 1.5rem;
            margin-bottom: 1.5rem;
            box-shadow: var(--shadow);
        }
        
        .job-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
        }
        
        .job-type {
            background: var(--secondary);
            color: white;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 0.8rem;
        }
        
        .activity-item {
            display: flex;
            align-items: center;
            gap: 1rem;
            padding: 1rem;
            border-bottom: 1px solid var(--gray-light);
        }
        
        .activity-item:last-child {
            border-bottom: none;
        }
        
        .activity-item i {
            color: var(--primary);
            font-size: 1.2rem;
        }
        
        .event-item {
            display: flex;
            align-items: center;
            gap: 1rem;
            padding: 1rem;
            border-bottom: 1px solid var(--gray-light);
        }
        
        .event-date-small {
            background: var(--primary);
            color: white;
            width: 50px;
            height: 50px;
            border-radius: var(--radius);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
        }
        
        .event-date-small .day {
            font-size: 1.2rem;
            font-weight: bold;
        }
        
        .event-date-small .month {
            font-size: 0.8rem;
        }
        
        @media (max-width: 768px) {
            .nav-links.show {
                display: flex;
                flex-direction: column;
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: var(--white);
                padding: 1rem;
                box-shadow: var(--shadow);
            }
        }
    `;
    document.head.appendChild(style);
});
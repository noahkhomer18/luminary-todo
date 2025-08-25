// Todo List Application
class TodoApp {
    constructor() {
        this.tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        this.currentFilter = 'all';
        this.currentSort = 'date';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderTasks();
        this.updateStats();
        this.addSampleTasks();
        this.setupScrollAnimations();
    }

    setupEventListeners() {
        // Task input
        document.getElementById('submitTask').addEventListener('click', () => this.addTask());
        document.getElementById('taskInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });

        // Modal
        document.getElementById('addTaskBtn').addEventListener('click', () => this.openModal());
        document.getElementById('fab').addEventListener('click', () => this.openModal());
        document.getElementById('modalOverlay').addEventListener('click', (e) => {
            if (e.target.id === 'modalOverlay') this.closeModal();
        });
        document.getElementById('modalClose').addEventListener('click', () => this.closeModal());
        document.getElementById('modalCancel').addEventListener('click', () => this.closeModal());
        document.getElementById('modalSubmit').addEventListener('click', () => this.addTaskFromModal());

        // Filters
        document.querySelectorAll('.filter-tab').forEach(tab => {
            tab.addEventListener('click', (e) => this.setFilter(e.target.dataset.filter));
        });

        // Sort
        document.getElementById('sortSelect').addEventListener('change', (e) => {
            this.setSort(e.target.value);
        });

        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());
    }

    addSampleTasks() {
        if (this.tasks.length === 0) {
            const sampleTasks = [
                {
                    id: Date.now() + 1,
                    title: 'Welcome to Luminary Todo! ✨',
                    priority: 'high',
                    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
                    completed: false,
                    notes: 'This is your first task. Click the checkbox to mark it complete!',
                    createdAt: new Date().toISOString()
                },
                {
                    id: Date.now() + 2,
                    title: 'Explore the amazing features 🚀',
                    priority: 'medium',
                    dueDate: new Date(Date.now() + 172800000).toISOString().split('T')[0],
                    completed: false,
                    notes: 'Try adding new tasks, filtering, and sorting!',
                    createdAt: new Date().toISOString()
                },
                {
                    id: Date.now() + 3,
                    title: 'Customize your experience 🎨',
                    priority: 'low',
                    dueDate: new Date(Date.now() + 259200000).toISOString().split('T')[0],
                    completed: false,
                    notes: 'The app adapts to your preferences automatically.',
                    createdAt: new Date().toISOString()
                }
            ];
            this.tasks = sampleTasks;
            this.saveTasks();
        }
    }

    addTask() {
        const input = document.getElementById('taskInput');
        const priority = document.getElementById('prioritySelect').value;
        const dueDate = document.getElementById('dueDate').value;
        
        if (input.value.trim()) {
            const task = {
                id: Date.now(),
                title: input.value.trim(),
                priority: priority,
                dueDate: dueDate || null,
                completed: false,
                notes: '',
                createdAt: new Date().toISOString()
            };
            
            // Add task to beginning of array
            this.tasks.unshift(task);
            
            // Save to localStorage
            this.saveTasks();
            
            // Ensure we're showing all tasks when adding new ones
            this.currentFilter = 'all';
            this.updateFilterTabs();
            
            // Force click the "All" filter tab to ensure it's visually active
            const allTab = document.querySelector('[data-filter="all"]');
            if (allTab) {
                allTab.click();
                console.log('Programmatically clicked All filter tab');
            }
            
            // Force immediate re-render
            this.renderTasks();
            this.updateStats();
            
            // Force a second render after a short delay to ensure DOM is updated
            setTimeout(() => {
                this.renderTasks();
                this.updateStats();
            }, 50);
            
            // Force a third render after longer delay to ensure everything is updated
            setTimeout(() => {
                console.log('Final render check - Tasks in array:', this.tasks.length);
                console.log('Current filter:', this.currentFilter);
                this.renderTasks();
                this.updateStats();
            }, 200);
            
            // Clear inputs
            input.value = '';
            document.getElementById('dueDate').value = '';
            
            // Add animation to the new task
            setTimeout(() => {
                this.animateNewTask();
                this.scrollToNewTask();
                this.verifyTaskAdded(task.id);
                this.debugFilterState();
            }, 100);
            
            // Debug log
            console.log('Task added:', task);
            console.log('Total tasks:', this.tasks.length);
        }
    }

    addTaskFromModal() {
        const title = document.getElementById('modalTaskInput').value;
        const priority = document.getElementById('modalPriority').value;
        const dueDate = document.getElementById('modalDueDate').value;
        const notes = document.getElementById('modalNotes').value;
        
        if (title.trim()) {
            const task = {
                id: Date.now(),
                title: title.trim(),
                priority: priority,
                dueDate: dueDate || null,
                completed: false,
                notes: notes.trim(),
                createdAt: new Date().toISOString()
            };
            
            // Add task to beginning of array
            this.tasks.unshift(task);
            
            // Save to localStorage
            this.saveTasks();
            
            // Ensure we're showing all tasks when adding new ones
            this.currentFilter = 'all';
            this.updateFilterTabs();
            
            // Force click the "All" filter tab to ensure it's visually active
            const allTab = document.querySelector('[data-filter="all"]');
            if (allTab) {
                allTab.click();
                console.log('Programmatically clicked All filter tab');
            }
            
            // Force immediate re-render
            this.renderTasks();
            this.updateStats();
            
            // Force a second render after a short delay to ensure DOM is updated
            setTimeout(() => {
                this.renderTasks();
                this.updateStats();
            }, 50);
            
            // Force a third render after longer delay to ensure everything is updated
            setTimeout(() => {
                console.log('Final render check - Tasks in array:', this.tasks.length);
                console.log('Current filter:', this.currentFilter);
                this.renderTasks();
                this.updateStats();
            }, 200);
            
            // Close modal
            this.closeModal();
            
            // Clear modal inputs
            document.getElementById('modalTaskInput').value = '';
            document.getElementById('modalPriority').value = 'medium';
            document.getElementById('modalDueDate').value = '';
            document.getElementById('modalNotes').value = '';
            
            // Add animation to the new task
            setTimeout(() => {
                this.animateNewTask();
                this.scrollToNewTask();
                this.verifyTaskAdded(task.id);
                this.debugFilterState();
            }, 100);
            
            // Debug log
            console.log('Task added from modal:', task);
            console.log('Total tasks:', this.tasks.length);
        }
    }

    animateNewTask() {
        const firstTask = document.querySelector('.task-item');
        if (firstTask) {
            // Reset animation
            firstTask.style.animation = 'none';
            firstTask.offsetHeight; // Trigger reflow
            
            // Apply bounce animation
            firstTask.style.animation = 'bounceIn 0.6s ease-out';
            
            // Add a subtle highlight effect
            firstTask.style.boxShadow = '0 0 20px rgba(99, 102, 241, 0.3)';
            setTimeout(() => {
                firstTask.style.boxShadow = '';
            }, 2000);
        }
    }

    scrollToNewTask() {
        const firstTask = document.querySelector('.task-item');
        if (firstTask) {
            firstTask.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start',
                inline: 'nearest'
            });
        }
    }

    verifyTaskAdded(taskId) {
        const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
        if (taskElement) {
            console.log(`✅ Task ${taskId} found in DOM`);
            return true;
        } else {
            console.error(`❌ Task ${taskId} NOT found in DOM`);
            console.log('Available task elements:', document.querySelectorAll('.task-item'));
            return false;
        }
    }

    debugFilterState() {
        console.log('=== FILTER DEBUG INFO ===');
        console.log('Current filter:', this.currentFilter);
        console.log('Total tasks in array:', this.tasks.length);
        console.log('Filter tabs:', document.querySelectorAll('.filter-tab'));
        document.querySelectorAll('.filter-tab').forEach(tab => {
            console.log(`Tab ${tab.dataset.filter}: active=${tab.classList.contains('active')}`);
        });
        console.log('Filtered tasks:', this.getFilteredAndSortedTasks());
        console.log('========================');
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.renderTasks();
            this.updateStats();
        }
    }

    deleteTask(id) {
        const taskElement = document.querySelector(`[data-task-id="${id}"]`);
        if (taskElement) {
            taskElement.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                this.tasks = this.tasks.filter(t => t.id !== id);
                this.saveTasks();
                this.renderTasks();
                this.updateStats();
            }, 300);
        }
    }

    setFilter(filter) {
        this.currentFilter = filter;
        this.updateFilterTabs();
        this.renderTasks();
    }

    updateFilterTabs() {
        console.log('Updating filter tabs to:', this.currentFilter);
        document.querySelectorAll('.filter-tab').forEach(tab => {
            const isActive = tab.dataset.filter === this.currentFilter;
            tab.classList.toggle('active', isActive);
            console.log(`Filter tab ${tab.dataset.filter}: ${isActive ? 'active' : 'inactive'}`);
        });
    }

    setSort(sort) {
        this.currentSort = sort;
        this.renderTasks();
    }

    getFilteredAndSortedTasks() {
        let filteredTasks = [...this.tasks];
        
        // Apply filter
        switch (this.currentFilter) {
            case 'pending':
                filteredTasks = filteredTasks.filter(t => !t.completed);
                break;
            case 'completed':
                filteredTasks = filteredTasks.filter(t => t.completed);
                break;
            case 'high':
                filteredTasks = filteredTasks.filter(t => t.priority === 'high');
                break;
        }
        
        // Apply sort
        switch (this.currentSort) {
            case 'date':
                filteredTasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                break;
            case 'priority':
                const priorityOrder = { high: 3, medium: 2, low: 1 };
                filteredTasks.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
                break;
            case 'name':
                filteredTasks.sort((a, b) => a.title.localeCompare(b.title));
                break;
        }
        
        return filteredTasks;
    }

    renderTasks() {
        const container = document.getElementById('tasksContainer');
        
        if (!container) {
            console.error('tasksContainer not found!');
            return;
        }
        
        const tasks = this.getFilteredAndSortedTasks();
        
        console.log('Rendering tasks:', tasks);
        console.log('Current filter:', this.currentFilter);
        console.log('Current sort:', this.currentSort);
        console.log('Container found:', container);
        console.log('Container innerHTML before:', container.innerHTML);
        
        if (tasks.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">
                        <i class="fas fa-clipboard-list"></i>
                    </div>
                    <h3>No tasks found</h3>
                    <p>${this.currentFilter === 'all' ? 'Start by adding your first task!' : 'No tasks match your current filter.'}</p>
                </div>
            `;
            console.log('Empty state rendered');
            return;
        }
        
        const taskHTML = tasks.map(task => this.createTaskHTML(task)).join('');
        console.log('Generated HTML:', taskHTML);
        
        container.innerHTML = taskHTML;
        console.log('Container innerHTML after:', container.innerHTML);
        
        // Add event listeners to new task elements
        tasks.forEach(task => {
            const taskElement = document.querySelector(`[data-task-id="${task.id}"]`);
            if (taskElement) {
                const completeBtn = taskElement.querySelector('.complete-btn');
                const deleteBtn = taskElement.querySelector('.delete-btn');
                
                if (completeBtn) {
                    completeBtn.addEventListener('click', () => this.toggleTask(task.id));
                }
                if (deleteBtn) {
                    deleteBtn.addEventListener('click', () => this.deleteTask(task.id));
                }
            }
        });
        
        console.log('Tasks rendered successfully');
        console.log('Total task elements in DOM:', document.querySelectorAll('.task-item').length);
    }

    createTaskHTML(task) {
        const dueDate = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date';
        const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;
        
        return `
            <div class="task-item ${task.completed ? 'completed' : ''}" data-task-id="${task.id}">
                <div class="task-header">
                    <div class="task-content">
                        <h3>${task.title}</h3>
                        ${task.notes ? `<p class="task-notes">${task.notes}</p>` : ''}
                    </div>
                    <div class="task-actions">
                        <button class="task-action-btn complete-btn ${task.completed ? 'complete' : ''}" title="${task.completed ? 'Mark incomplete' : 'Mark complete'}">
                            <i class="fas fa-${task.completed ? 'undo' : 'check'}"></i>
                        </button>
                        <button class="task-action-btn delete-btn" title="Delete task">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="task-meta">
                    <span class="priority-badge ${task.priority}">${task.priority}</span>
                    <span class="due-date-badge ${isOverdue ? 'overdue' : ''}">
                        <i class="fas fa-calendar"></i>
                        ${dueDate}
                        ${isOverdue ? ' (Overdue)' : ''}
                    </span>
                </div>
            </div>
        `;
    }

    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const pending = total - completed;
        
        document.getElementById('totalTasks').textContent = total;
        document.getElementById('completedTasks').textContent = completed;
        document.getElementById('pendingTasks').textContent = pending;
        
        // Animate stats
        this.animateStats();
    }

    animateStats() {
        const statNumbers = document.querySelectorAll('.stat-content h3');
        statNumbers.forEach(stat => {
            stat.style.animation = 'pulse 0.6s ease-out';
            setTimeout(() => {
                stat.style.animation = '';
            }, 600);
        });
    }

    openModal() {
        document.getElementById('modalOverlay').style.display = 'flex';
        document.getElementById('modalTaskInput').focus();
        
        // Set default due date to tomorrow
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        document.getElementById('modalDueDate').value = tomorrow.toISOString().split('T')[0];
    }

    closeModal() {
        document.getElementById('modalOverlay').style.display = 'none';
    }

    toggleTheme() {
        const body = document.body;
        const themeToggle = document.getElementById('themeToggle');
        const icon = themeToggle.querySelector('i');
        
        if (body.classList.contains('light-theme')) {
            body.classList.remove('light-theme');
            icon.className = 'fas fa-sun';
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.add('light-theme');
            icon.className = 'fas fa-moon';
            localStorage.setItem('theme', 'light');
        }
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe all animated elements
        document.querySelectorAll('.task-item, .stat-card, .filter-section').forEach(el => {
            observer.observe(el);
        });
    }

    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TodoApp();
    
    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes bounceIn {
            0% {
                opacity: 0;
                transform: scale(0.3) translateY(-50px);
            }
            50% {
                opacity: 1;
                transform: scale(1.05) translateY(0);
            }
            70% {
                transform: scale(0.9);
            }
            100% {
                opacity: 1;
                transform: scale(1) translateY(0);
            }
        }
        
        @keyframes slideInFromTop {
            0% {
                opacity: 0;
                transform: translateY(-20px);
            }
            100% {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes slideOutRight {
            to {
                opacity: 0;
                transform: translateX(100px);
            }
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
        
        .empty-state {
            text-align: center;
            padding: 3rem 1rem;
            color: var(--text-secondary);
        }
        
        .empty-icon {
            font-size: 4rem;
            margin-bottom: 1rem;
            opacity: 0.5;
        }
        
        .empty-state h3 {
            margin-bottom: 0.5rem;
            color: var(--text-primary);
        }
        
        .task-notes {
            color: var(--text-secondary);
            font-size: 0.9rem;
            font-style: italic;
            margin-top: 0.5rem;
        }
        
        .overdue {
            color: var(--accent-danger) !important;
        }
        
        /* Light theme styles */
        body.light-theme {
            --bg-primary: #ffffff;
            --bg-secondary: #f8fafc;
            --bg-tertiary: #f1f5f9;
            --bg-card: #ffffff;
            --bg-input: #f8fafc;
            --bg-modal: #ffffff;
            --text-primary: #1e293b;
            --text-secondary: #64748b;
            --text-muted: #94a3b8;
            --border-primary: #e2e8f0;
            --border-secondary: #cbd5e1;
        }
        
        body.light-theme .header {
            background: linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-tertiary) 100%);
        }
        
        body.light-theme .task-input-container,
        body.light-theme .stat-card,
        body.light-theme .task-item,
        body.light-theme .modal {
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }
    `;
    document.head.appendChild(style);
    
    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        document.querySelector('#themeToggle i').className = 'fas fa-moon';
    }
});

// Add smooth scrolling for better UX
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scroll to top when clicking logo
    document.querySelector('.logo').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + N to add new task
        if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
            e.preventDefault();
            document.getElementById('addTaskBtn').click();
        }
        
        // Escape to close modal
        if (e.key === 'Escape') {
            const modal = document.getElementById('modalOverlay');
            if (modal.style.display === 'flex') {
                modal.style.display = 'none';
            }
        }
    });
    
    // Add loading animation
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease-in-out';
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });
});

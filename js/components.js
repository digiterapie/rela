// UI Components for Rela - Rodinný Management System

// Component: Header
function renderHeader(title = null, showMenu = true, showNotifications = true) {
    const user = window.mockData.dashboard.members[0]; // Current user (Jana)
    const unreadNotifications = window.mockData.notifications.filter(n => !n.isRead).length;

    return `
        <div class="header">
            <div class="header-logo">Rela</div>
            ${title ? `<div class="header-name">${title}</div>` : ''}
            <div class="header-profile">
                ${user ? `
                    <div class="header-avatar" style="background: ${user.color}">
                        ${user.avatar}
                    </div>
                    <span class="header-name">${user.name}</span>
                ` : ''}
            </div>
            ${showMenu ? `
                <button class="header-menu" onclick="showMenu()">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                    ${showNotifications && unreadNotifications > 0 ? `<span class="notification-badge"></span>` : ''}
                </button>
            ` : ''}
        </div>
    `;
}

// Component: AI Overview Card
function renderAIOverviewCard() {
    const message = window.mockData.aiOverviewMessages[0];

    return `
        <div class="ai-overview-card">
            <div class="ai-overview-header">
                <div class="ai-overview-title">AI Přehled</div>
                <svg class="ai-overview-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                    <path d="M2 17l10 5 10-5"></path>
                    <path d="M2 12l10 5 10-5"></path>
                </svg>
            </div>
            <div class="ai-overview-content">${message}</div>
        </div>
    `;
}

// Component: Mini Calendar Widget
function renderMiniCalendar() {
    const today = new Date(window.mockData.currentDate);
    const year = today.getFullYear();
    const month = today.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const monthNames = ['Leden', 'Únor', 'Březen', 'Duben', 'Květen', 'Červen',
                       'Červenec', 'Srpen', 'Září', 'Říjen', 'Listopad', 'Prosinec'];
    const weekdays = ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'];

    let calendarHTML = `
        <div class="mini-calendar-card">
            <div class="calendar-header">
                <div class="calendar-title">${monthNames[month]} ${year}</div>
                <div class="calendar-nav">
                    <button onclick="navigateMonth(-1)">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="15 18 9 12 15 6"></polyline>
                        </svg>
                    </button>
                    <button onclick="navigateMonth(1)">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="calendar-weekdays">
                ${weekdays.map(day => `<div class="calendar-weekday">${day}</div>`).join('')}
            </div>
            <div class="calendar-days">
    `;

    // Add empty cells for days before the first day of the month
    const adjustedStartDay = startingDayOfWeek === 0 ? 6 : startingDayOfWeek - 1;
    for (let i = 0; i < adjustedStartDay; i++) {
        const prevMonthDay = new Date(year, month, -adjustedStartDay + i + 1).getDate();
        calendarHTML += `<button class="calendar-day other-month">${prevMonthDay}</button>`;
    }

    // Add days of the current month
    for (let day = 1; day <= daysInMonth; day++) {
        const currentDate = new Date(year, month, day);
        const dateString = currentDate.toISOString().split('T')[0];
        const isToday = day === today.getDate() && month === today.getMonth();

        // Check if this day has events
        const hasEvent = window.mockData.calendar.events.some(e =>
            e.start.startsWith(dateString)
        ) || window.mockData.calendar.task_deadlines.some(t =>
            t.start === dateString
        );

        const classes = ['calendar-day'];
        if (isToday) classes.push('today');
        if (hasEvent) classes.push('has-event');

        calendarHTML += `<button class="${classes.join(' ')}" onclick="viewDayDetail('${dateString}')">${day}</button>`;
    }

    calendarHTML += `
            </div>
        </div>
    `;

    return calendarHTML;
}

// Component: Quick Tasks Preview
function renderQuickTasks() {
    const tasks = window.mockData.dashboard.pending_tasks
        .filter(t => t.status !== 'completed')
        .slice(0, 3);

    return `
        <div class="quick-tasks-card">
            <div class="quick-tasks-header">
                <div class="quick-tasks-title">Nadcházející úkoly</div>
                <button class="view-all-link" onclick="navigateTo('tasks')">Zobrazit vše</button>
            </div>
            ${tasks.map(task => renderTaskItem(task)).join('')}
        </div>
    `;
}

// Component: Task Item
function renderTaskItem(task, showSwipe = false) {
    const isCompleted = task.status === 'completed';

    return `
        <div class="task-item ${showSwipe ? 'swipeable' : ''}" data-task-id="${task.id}" onclick="viewTaskDetail('${task.id}')">
            <div class="task-checkbox ${isCompleted ? 'checked' : ''}" onclick="event.stopPropagation(); toggleTaskStatus('${task.id}')">
                ${isCompleted ? `
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                ` : ''}
            </div>
            <div class="task-info">
                <div class="task-title">${task.title}</div>
                <div class="task-meta">
                    <span class="task-category ${task.category}">${getCategoryLabel(task.category)}</span>
                    <span class="task-priority ${task.priority}"></span>
                    <div class="task-assignee">
                        <div class="task-assignee-avatar" style="background: ${task.assigned_to_color}">
                            ${task.assigned_to_name.charAt(0)}
                        </div>
                        <span>${task.assigned_to_name}</span>
                    </div>
                    <span>${formatDueDate(task.due_date)}</span>
                </div>
            </div>
        </div>
    `;
}

// Component: Dashboard Screen
function renderDashboard() {
    return `
        ${renderHeader()}
        <div class="dashboard">
            ${renderAIOverviewCard()}
            ${renderMiniCalendar()}
            ${renderQuickTasks()}
        </div>
    `;
}

// Component: Calendar View
function renderCalendarView() {
    const events = window.mockData.calendar.events;
    const tasks = window.mockData.calendar.task_deadlines;

    // Group events by date
    const eventsByDate = {};

    events.forEach(event => {
        const date = new Date(event.start).toISOString().split('T')[0];
        if (!eventsByDate[date]) eventsByDate[date] = [];
        eventsByDate[date].push({...event, isEvent: true});
    });

    tasks.forEach(task => {
        const date = task.start;
        if (!eventsByDate[date]) eventsByDate[date] = [];
        eventsByDate[date].push({...task, isEvent: false});
    });

    // Sort dates
    const sortedDates = Object.keys(eventsByDate).sort();

    return `
        ${renderHeader('Kalendář')}
        <div class="calendar-view" style="padding: 16px;">
            <div style="margin-bottom: 24px;">
                ${renderMiniCalendar()}
            </div>

            <div class="events-list">
                <h3 style="font-size: 18px; font-weight: 600; margin-bottom: 16px; color: var(--gray-900);">
                    Nadcházející události
                </h3>
                ${sortedDates.map(date => `
                    <div class="date-group" style="margin-bottom: 24px;">
                        <div style="font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 12px;">
                            ${formatDateHeader(date)}
                        </div>
                        ${eventsByDate[date].map(item =>
                            item.isEvent ? renderEventItem(item) : renderTaskDeadlineItem(item)
                        ).join('')}
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Component: Event Item
function renderEventItem(event) {
    const startTime = new Date(event.start).toLocaleTimeString('cs-CZ', { hour: '2-digit', minute: '2-digit' });
    const endTime = new Date(event.end).toLocaleTimeString('cs-CZ', { hour: '2-digit', minute: '2-digit' });

    return `
        <div class="event-item" onclick="viewEventDetail('${event.id}')" style="
            background: white;
            border-left: 4px solid ${event.backgroundColor};
            border-radius: 8px;
            padding: 12px;
            margin-bottom: 8px;
            box-shadow: 0 1px 2px rgba(0,0,0,0.05);
            cursor: pointer;
            transition: transform 0.15s ease;
        " onmouseover="this.style.transform='translateX(4px)'" onmouseout="this.style.transform='translateX(0)'">
            <div style="font-size: 15px; font-weight: 600; color: var(--gray-900); margin-bottom: 4px;">
                ${event.title}
            </div>
            <div style="font-size: 13px; color: var(--gray-600); display: flex; align-items: center; gap: 12px;">
                <span>⏰ ${startTime} - ${endTime}</span>
                <span>📍 ${getEventTypeLabel(event.type)}</span>
            </div>
        </div>
    `;
}

// Component: Task Deadline Item
function renderTaskDeadlineItem(task) {
    return `
        <div class="task-deadline-item" onclick="viewTaskDetail('${task.id}')" style="
            background: white;
            border-left: 4px solid ${task.backgroundColor};
            border-radius: 8px;
            padding: 12px;
            margin-bottom: 8px;
            box-shadow: 0 1px 2px rgba(0,0,0,0.05);
            cursor: pointer;
            transition: transform 0.15s ease;
        " onmouseover="this.style.transform='translateX(4px)'" onmouseout="this.style.transform='translateX(0)'">
            <div style="font-size: 15px; font-weight: 600; color: var(--gray-900); margin-bottom: 4px;">
                ✓ ${task.title}
            </div>
            <div style="font-size: 13px; color: var(--gray-600);">
                Priorita: ${task.priority === 'high' ? '🔴 Vysoká' : task.priority === 'medium' ? '🟡 Střední' : '🟢 Nízká'}
            </div>
        </div>
    `;
}

// Component: Tasks View
function renderTasksView() {
    const tasks = window.mockData.dashboard.pending_tasks;
    const todoTasks = tasks.filter(t => t.status === 'todo');
    const inProgressTasks = tasks.filter(t => t.status === 'in_progress');
    const completedTasks = tasks.filter(t => t.status === 'completed');

    return `
        ${renderHeader('Úkoly')}
        <div class="tasks-view" style="padding: 16px;">
            <div class="task-filters" style="display: flex; gap: 8px; margin-bottom: 24px; overflow-x: auto;">
                <button class="filter-btn active" data-filter="all" onclick="filterTasks('all')" style="
                    padding: 8px 16px;
                    border-radius: 20px;
                    background: var(--primary-dark);
                    color: white;
                    font-size: 14px;
                    font-weight: 500;
                    white-space: nowrap;
                ">Vše (${tasks.length})</button>
                <button class="filter-btn" data-filter="todo" onclick="filterTasks('todo')" style="
                    padding: 8px 16px;
                    border-radius: 20px;
                    background: var(--gray-100);
                    color: var(--gray-700);
                    font-size: 14px;
                    font-weight: 500;
                    white-space: nowrap;
                ">K dokončení (${todoTasks.length})</button>
                <button class="filter-btn" data-filter="in_progress" onclick="filterTasks('in_progress')" style="
                    padding: 8px 16px;
                    border-radius: 20px;
                    background: var(--gray-100);
                    color: var(--gray-700);
                    font-size: 14px;
                    font-weight: 500;
                    white-space: nowrap;
                ">Probíhající (${inProgressTasks.length})</button>
            </div>

            <div class="tasks-list">
                ${tasks.filter(t => t.status !== 'completed').map(task => renderTaskItem(task, true)).join('')}
            </div>

            ${completedTasks.length > 0 ? `
                <div class="completed-section" style="margin-top: 24px;">
                    <h3 style="font-size: 16px; font-weight: 600; color: var(--gray-600); margin-bottom: 12px;">
                        Dokončené (${completedTasks.length})
                    </h3>
                    ${completedTasks.map(task => renderTaskItem(task)).join('')}
                </div>
            ` : ''}
        </div>
    `;
}

// Component: Task Detail
function renderTaskDetail(taskId) {
    const task = window.mockData.dashboard.pending_tasks.find(t => t.id === taskId);
    if (!task) return '<div>Task not found</div>';

    return `
        ${renderHeader('Detail úkolu')}
        <div class="task-detail" style="padding: 16px;">
            <button onclick="navigateTo('tasks')" style="
                display: flex;
                align-items: center;
                gap: 8px;
                color: var(--primary-light);
                font-weight: 500;
                margin-bottom: 16px;
            ">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
                Zpět na úkoly
            </button>

            <div style="background: white; border-radius: 12px; padding: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                <div style="display: flex; align-items: start; justify-content: space-between; margin-bottom: 16px;">
                    <h2 style="font-size: 20px; font-weight: 600; color: var(--gray-900); flex: 1;">
                        ${task.title}
                    </h2>
                    <span class="task-priority ${task.priority}" style="
                        width: 12px;
                        height: 12px;
                        border-radius: 50%;
                        flex-shrink: 0;
                        margin-top: 6px;
                    "></span>
                </div>

                <div style="display: flex; flex-direction: column; gap: 16px; margin-bottom: 24px;">
                    <div>
                        <div style="font-size: 12px; font-weight: 600; color: var(--gray-500); text-transform: uppercase; margin-bottom: 4px;">
                            Kategorie
                        </div>
                        <span class="task-category ${task.category}" style="display: inline-block;">
                            ${getCategoryLabel(task.category)}
                        </span>
                    </div>

                    <div>
                        <div style="font-size: 12px; font-weight: 600; color: var(--gray-500); text-transform: uppercase; margin-bottom: 4px;">
                            Termín
                        </div>
                        <div style="font-size: 15px; color: var(--gray-900);">
                            ${formatDueDate(task.due_date)}
                        </div>
                    </div>

                    <div>
                        <div style="font-size: 12px; font-weight: 600; color: var(--gray-500); text-transform: uppercase; margin-bottom: 4px;">
                            Přiřazeno
                        </div>
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <div class="task-assignee-avatar" style="
                                width: 32px;
                                height: 32px;
                                background: ${task.assigned_to_color};
                                border-radius: 50%;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                color: white;
                                font-weight: 600;
                                font-size: 14px;
                            ">
                                ${task.assigned_to_name.charAt(0)}
                            </div>
                            <span style="font-size: 15px; color: var(--gray-900); font-weight: 500;">
                                ${task.assigned_to_name}
                            </span>
                        </div>
                    </div>

                    ${task.description ? `
                        <div>
                            <div style="font-size: 12px; font-weight: 600; color: var(--gray-500); text-transform: uppercase; margin-bottom: 4px;">
                                Popis
                            </div>
                            <div style="font-size: 15px; color: var(--gray-700); line-height: 1.5;">
                                ${task.description}
                            </div>
                        </div>
                    ` : ''}

                    <div>
                        <div style="font-size: 12px; font-weight: 600; color: var(--gray-500); text-transform: uppercase; margin-bottom: 4px;">
                            Stav
                        </div>
                        <div style="font-size: 15px; color: var(--gray-900);">
                            ${getStatusLabel(task.status)}
                        </div>
                    </div>
                </div>

                <div style="display: flex; gap: 8px;">
                    ${task.status !== 'completed' ? `
                        <button onclick="updateTaskStatusAndRefresh('${task.id}', 'completed')" style="
                            flex: 1;
                            padding: 12px;
                            background: var(--primary-light);
                            color: white;
                            border-radius: 8px;
                            font-weight: 600;
                            font-size: 15px;
                        ">
                            Označit jako hotovo
                        </button>
                    ` : `
                        <button onclick="updateTaskStatusAndRefresh('${task.id}', 'todo')" style="
                            flex: 1;
                            padding: 12px;
                            background: var(--gray-200);
                            color: var(--gray-700);
                            border-radius: 8px;
                            font-weight: 600;
                            font-size: 15px;
                        ">
                            Označit jako nedokončeno
                        </button>
                    `}
                </div>
            </div>
        </div>
    `;
}

// Helper functions
function getCategoryLabel(categoryId) {
    const category = window.mockData.taskCategories.find(c => c.id === categoryId);
    return category ? category.label : categoryId;
}

function getEventTypeLabel(typeId) {
    const type = window.mockData.eventTypes.find(t => t.id === typeId);
    return type ? type.label : typeId;
}

function getStatusLabel(status) {
    const labels = {
        'todo': '📋 K dokončení',
        'in_progress': '⏳ Probíhá',
        'completed': '✅ Dokončeno'
    };
    return labels[status] || status;
}

function formatDueDate(dateString) {
    const date = new Date(dateString);
    const today = new Date(window.mockData.currentDate);
    const diffTime = date - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Dnes';
    if (diffDays === 1) return 'Zítra';
    if (diffDays === -1) return 'Včera';
    if (diffDays > 1 && diffDays <= 7) return `Za ${diffDays} dní`;
    if (diffDays < -1) return `Před ${Math.abs(diffDays)} dny`;

    return date.toLocaleDateString('cs-CZ', { day: 'numeric', month: 'long' });
}

function formatDateHeader(dateString) {
    const date = new Date(dateString);
    const today = new Date(window.mockData.currentDate);

    if (date.toDateString() === today.toDateString()) {
        return '📅 Dnes - ' + date.toLocaleDateString('cs-CZ', { day: 'numeric', month: 'long', year: 'numeric' });
    }

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    if (date.toDateString() === tomorrow.toDateString()) {
        return '📅 Zítra - ' + date.toLocaleDateString('cs-CZ', { day: 'numeric', month: 'long', year: 'numeric' });
    }

    return '📅 ' + date.toLocaleDateString('cs-CZ', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

// Export components
window.components = {
    renderHeader,
    renderDashboard,
    renderCalendarView,
    renderTasksView,
    renderTaskDetail
};

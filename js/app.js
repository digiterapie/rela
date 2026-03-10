// Main Application Logic for Rela - Rodinný Management System

// Global State
const appState = {
    currentView: 'dashboard',
    currentUser: null,
    isLoading: false,
    calendarMonth: new Date(window.mockData.currentDate).getMonth(),
    calendarYear: new Date(window.mockData.currentDate).getFullYear()
};

// Initialize App
document.addEventListener('DOMContentLoaded', async () => {
    console.log('🚀 Rela App Initializing...');

    // Load initial data
    await loadInitialData();

    // Render initial view
    renderView('dashboard');

    // Setup event listeners
    setupEventListeners();

    console.log('✅ Rela App Ready!');
});

// Load Initial Data
async function loadInitialData() {
    showLoading(true);

    try {
        const result = await window.rpcFunctions.loadDashboard();

        if (result.success) {
            // Data is already in mockData, so we're good
            appState.currentUser = window.mockData.dashboard.members[0];
            console.log('✅ Dashboard loaded');
        } else {
            showToast('Chyba při načítání dat', 'error');
        }
    } catch (error) {
        console.error('Error loading data:', error);
        showToast('Chyba při načítání dat', 'error');
    } finally {
        showLoading(false);
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Bottom Navigation
    document.querySelectorAll('.nav-pill').forEach(pill => {
        pill.addEventListener('click', (e) => {
            const view = e.currentTarget.dataset.view;
            navigateTo(view);
        });
    });

    // FAB Button
    document.getElementById('fab-button').addEventListener('click', toggleFABMenu);

    // FAB Overlay
    document.querySelector('.fab-overlay')?.addEventListener('click', toggleFABMenu);

    // FAB Options
    document.querySelectorAll('.fab-option').forEach(option => {
        option.addEventListener('click', (e) => {
            const action = e.currentTarget.dataset.action;
            handleFABAction(action);
        });
    });

    // Pull to refresh
    let touchStartY = 0;
    let isPulling = false;

    const content = document.getElementById('content');

    content.addEventListener('touchstart', (e) => {
        if (content.scrollTop === 0) {
            touchStartY = e.touches[0].clientY;
            isPulling = true;
        }
    });

    content.addEventListener('touchmove', (e) => {
        if (isPulling) {
            const touchY = e.touches[0].clientY;
            const pullDistance = touchY - touchStartY;

            if (pullDistance > 100) {
                isPulling = false;
                refreshCurrentView();
            }
        }
    });

    content.addEventListener('touchend', () => {
        isPulling = false;
    });
}

// Navigation
function navigateTo(view) {
    appState.currentView = view;

    // Update nav pills
    document.querySelectorAll('.nav-pill').forEach(pill => {
        pill.classList.remove('active');
        if (pill.dataset.view === view) {
            pill.classList.add('active');
        }
    });

    // Render view
    renderView(view);

    // Close FAB menu if open
    const fabMenu = document.getElementById('fab-menu');
    if (fabMenu.style.display === 'block') {
        toggleFABMenu();
    }
}

// Render View
function renderView(view) {
    const content = document.getElementById('content');

    // Add fade animation
    content.classList.add('fade-enter');

    switch (view) {
        case 'dashboard':
            content.innerHTML = window.components.renderDashboard();
            break;
        case 'events':
            content.innerHTML = window.components.renderCalendarView();
            break;
        case 'tasks':
            content.innerHTML = window.components.renderTasksView();
            break;
        case 'notifications':
            content.innerHTML = renderNotifications();
            break;
        default:
            content.innerHTML = window.components.renderDashboard();
    }

    // Scroll to top
    content.scrollTop = 0;

    // Remove animation class
    setTimeout(() => {
        content.classList.remove('fade-enter');
    }, 300);
}

// FAB Menu Toggle
function toggleFABMenu() {
    const fabMenu = document.getElementById('fab-menu');
    const isVisible = fabMenu.style.display === 'block';

    if (isVisible) {
        fabMenu.style.display = 'none';
    } else {
        fabMenu.style.display = 'block';
    }
}

// Handle FAB Actions
function handleFABAction(action) {
    toggleFABMenu();

    switch (action) {
        case 'create-task':
            showCreateTaskForm();
            break;
        case 'create-event':
            showCreateEventForm();
            break;
        case 'swap-request':
            showSwapRequestForm();
            break;
    }
}

// Show Create Task Form
function showCreateTaskForm() {
    const content = document.getElementById('content');

    content.innerHTML = `
        ${window.components.renderHeader('Nový úkol')}
        <div class="create-form" style="padding: 16px;">
            <button onclick="navigateTo('dashboard')" style="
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
                Zrušit
            </button>

            <form id="task-form" onsubmit="submitTaskForm(event)" style="display: flex; flex-direction: column; gap: 20px;">
                <div class="form-group">
                    <label style="display: block; font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 8px;">
                        Název úkolu *
                    </label>
                    <input type="text" name="title" required style="
                        width: 100%;
                        padding: 12px;
                        border: 2px solid var(--gray-200);
                        border-radius: 8px;
                        font-size: 15px;
                        transition: border-color 0.15s;
                    " placeholder="např. Koupit nové boty">
                </div>

                <div class="form-group">
                    <label style="display: block; font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 8px;">
                        Kategorie *
                    </label>
                    <select name="category" required style="
                        width: 100%;
                        padding: 12px;
                        border: 2px solid var(--gray-200);
                        border-radius: 8px;
                        font-size: 15px;
                    ">
                        ${window.mockData.taskCategories.map(cat => `
                            <option value="${cat.id}">${cat.icon} ${cat.label}</option>
                        `).join('')}
                    </select>
                </div>

                <div class="form-group">
                    <label style="display: block; font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 8px;">
                        Přiřadit *
                    </label>
                    <select name="assigned_to" required style="
                        width: 100%;
                        padding: 12px;
                        border: 2px solid var(--gray-200);
                        border-radius: 8px;
                        font-size: 15px;
                    ">
                        ${window.mockData.dashboard.members.map(member => `
                            <option value="${member.id}">${member.name} (${member.role})</option>
                        `).join('')}
                    </select>
                </div>

                <div class="form-group">
                    <label style="display: block; font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 8px;">
                        Termín *
                    </label>
                    <input type="date" name="due_date" required style="
                        width: 100%;
                        padding: 12px;
                        border: 2px solid var(--gray-200);
                        border-radius: 8px;
                        font-size: 15px;
                    " min="${new Date().toISOString().split('T')[0]}">
                </div>

                <div class="form-group">
                    <label style="display: block; font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 8px;">
                        Priorita *
                    </label>
                    <div style="display: flex; gap: 8px;">
                        ${window.mockData.priorityLevels.map((priority, index) => `
                            <button type="button" class="priority-btn" data-priority="${priority.id}"
                                    ${index === 1 ? 'data-selected="true"' : ''}
                                    onclick="selectPriority('${priority.id}')" style="
                                flex: 1;
                                padding: 12px;
                                border: 2px solid ${index === 1 ? priority.color : 'var(--gray-200)'};
                                background: ${index === 1 ? priority.color + '20' : 'white'};
                                color: ${index === 1 ? priority.color : 'var(--gray-700)'};
                                border-radius: 8px;
                                font-weight: 600;
                                font-size: 14px;
                                transition: all 0.15s;
                            ">
                                ${priority.label}
                            </button>
                        `).join('')}
                    </div>
                    <input type="hidden" name="priority" value="medium">
                </div>

                <div class="form-group">
                    <label style="display: block; font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 8px;">
                        Popis (volitelné)
                    </label>
                    <textarea name="description" rows="4" style="
                        width: 100%;
                        padding: 12px;
                        border: 2px solid var(--gray-200);
                        border-radius: 8px;
                        font-size: 15px;
                        resize: vertical;
                    " placeholder="Přidejte podrobnosti..."></textarea>
                </div>

                <button type="submit" style="
                    width: 100%;
                    padding: 16px;
                    background: linear-gradient(135deg, var(--primary-light), var(--primary-dark));
                    color: white;
                    border-radius: 8px;
                    font-weight: 600;
                    font-size: 16px;
                    margin-top: 8px;
                ">
                    Vytvořit úkol
                </button>
            </form>
        </div>
    `;
}

// Show Create Event Form
function showCreateEventForm() {
    const content = document.getElementById('content');

    content.innerHTML = `
        ${window.components.renderHeader('Nová událost')}
        <div class="create-form" style="padding: 16px;">
            <button onclick="navigateTo('dashboard')" style="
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
                Zrušit
            </button>

            <form id="event-form" onsubmit="submitEventForm(event)" style="display: flex; flex-direction: column; gap: 20px;">
                <div class="form-group">
                    <label style="display: block; font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 8px;">
                        Název události *
                    </label>
                    <input type="text" name="title" required style="
                        width: 100%;
                        padding: 12px;
                        border: 2px solid var(--gray-200);
                        border-radius: 8px;
                        font-size: 15px;
                    " placeholder="např. Návštěva lékaře">
                </div>

                <div class="form-group">
                    <label style="display: block; font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 8px;">
                        Typ události *
                    </label>
                    <select name="event_type" required style="
                        width: 100%;
                        padding: 12px;
                        border: 2px solid var(--gray-200);
                        border-radius: 8px;
                        font-size: 15px;
                    ">
                        ${window.mockData.eventTypes.map(type => `
                            <option value="${type.id}">${type.icon} ${type.label}</option>
                        `).join('')}
                    </select>
                </div>

                <div class="form-group">
                    <label style="display: block; font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 8px;">
                        Datum *
                    </label>
                    <input type="date" name="date" required style="
                        width: 100%;
                        padding: 12px;
                        border: 2px solid var(--gray-200);
                        border-radius: 8px;
                        font-size: 15px;
                    " min="${new Date().toISOString().split('T')[0]}">
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <div class="form-group">
                        <label style="display: block; font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 8px;">
                            Začátek *
                        </label>
                        <input type="time" name="start_time" required style="
                            width: 100%;
                            padding: 12px;
                            border: 2px solid var(--gray-200);
                            border-radius: 8px;
                            font-size: 15px;
                        ">
                    </div>

                    <div class="form-group">
                        <label style="display: block; font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 8px;">
                            Konec *
                        </label>
                        <input type="time" name="end_time" required style="
                            width: 100%;
                            padding: 12px;
                            border: 2px solid var(--gray-200);
                            border-radius: 8px;
                            font-size: 15px;
                        ">
                    </div>
                </div>

                <div class="form-group">
                    <label style="display: block; font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 8px;">
                        Místo (volitelné)
                    </label>
                    <input type="text" name="location" style="
                        width: 100%;
                        padding: 12px;
                        border: 2px solid var(--gray-200);
                        border-radius: 8px;
                        font-size: 15px;
                    " placeholder="např. Poliklinika Na Homolce">
                </div>

                <div class="form-group">
                    <label style="display: block; font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 8px;">
                        Zodpovědná osoba *
                    </label>
                    <select name="assigned_to" required style="
                        width: 100%;
                        padding: 12px;
                        border: 2px solid var(--gray-200);
                        border-radius: 8px;
                        font-size: 15px;
                    ">
                        ${window.mockData.dashboard.members.map(member => `
                            <option value="${member.id}">${member.name}</option>
                        `).join('')}
                    </select>
                </div>

                <div class="form-group">
                    <label style="display: block; font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 8px;">
                        Popis (volitelné)
                    </label>
                    <textarea name="description" rows="3" style="
                        width: 100%;
                        padding: 12px;
                        border: 2px solid var(--gray-200);
                        border-radius: 8px;
                        font-size: 15px;
                        resize: vertical;
                    " placeholder="Přidejte podrobnosti..."></textarea>
                </div>

                <button type="submit" style="
                    width: 100%;
                    padding: 16px;
                    background: linear-gradient(135deg, var(--primary-light), var(--primary-dark));
                    color: white;
                    border-radius: 8px;
                    font-weight: 600;
                    font-size: 16px;
                    margin-top: 8px;
                ">
                    Vytvořit událost
                </button>
            </form>
        </div>
    `;
}

// Show Swap Request Form
function showSwapRequestForm() {
    const content = document.getElementById('content');

    content.innerHTML = `
        ${window.components.renderHeader('Žádost o výměnu')}
        <div class="create-form" style="padding: 16px;">
            <button onclick="navigateTo('dashboard')" style="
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
                Zrušit
            </button>

            <div style="background: var(--primary-light); color: white; padding: 16px; border-radius: 8px; margin-bottom: 20px;">
                <div style="font-weight: 600; margin-bottom: 4px;">💡 Tip</div>
                <div style="font-size: 14px; opacity: 0.95;">
                    Požádejte druhého rodiče o výměnu termínu střídavé péče. Po schválení se automaticky aktualizuje kalendář.
                </div>
            </div>

            <form id="swap-form" onsubmit="submitSwapForm(event)" style="display: flex; flex-direction: column; gap: 20px;">
                <div class="form-group">
                    <label style="display: block; font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 8px;">
                        Původní den *
                    </label>
                    <input type="date" name="original_date" required style="
                        width: 100%;
                        padding: 12px;
                        border: 2px solid var(--gray-200);
                        border-radius: 8px;
                        font-size: 15px;
                    " min="${new Date().toISOString().split('T')[0]}">
                </div>

                <div style="display: flex; justify-content: center; align-items: center; padding: 8px;">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--primary-light)" stroke-width="2">
                        <polyline points="17 1 21 5 17 9"></polyline>
                        <path d="M3 11V9a4 4 0 0 1 4-4h14"></path>
                        <polyline points="7 23 3 19 7 15"></polyline>
                        <path d="M21 13v2a4 4 0 0 1-4 4H3"></path>
                    </svg>
                </div>

                <div class="form-group">
                    <label style="display: block; font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 8px;">
                        Nový den *
                    </label>
                    <input type="date" name="new_date" required style="
                        width: 100%;
                        padding: 12px;
                        border: 2px solid var(--gray-200);
                        border-radius: 8px;
                        font-size: 15px;
                    " min="${new Date().toISOString().split('T')[0]}">
                </div>

                <div class="form-group">
                    <label style="display: block; font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 8px;">
                        Důvod *
                    </label>
                    <textarea name="reason" required rows="4" style="
                        width: 100%;
                        padding: 12px;
                        border: 2px solid var(--gray-200);
                        border-radius: 8px;
                        font-size: 15px;
                        resize: vertical;
                    " placeholder="Prosím uveďte důvod výměny..."></textarea>
                </div>

                <button type="submit" style="
                    width: 100%;
                    padding: 16px;
                    background: linear-gradient(135deg, var(--primary-light), var(--primary-dark));
                    color: white;
                    border-radius: 8px;
                    font-weight: 600;
                    font-size: 16px;
                    margin-top: 8px;
                ">
                    Odeslat žádost
                </button>
            </form>
        </div>
    `;
}

// Render Notifications
function renderNotifications() {
    const notifications = window.mockData.notifications;
    const unread = notifications.filter(n => !n.isRead);
    const read = notifications.filter(n => n.isRead);

    return `
        ${window.components.renderHeader('Notifikace')}
        <div class="notifications-view" style="padding: 16px;">
            ${unread.length > 0 ? `
                <div class="notifications-section" style="margin-bottom: 24px;">
                    <h3 style="font-size: 16px; font-weight: 600; color: var(--gray-900); margin-bottom: 12px;">
                        Nepřečtené (${unread.length})
                    </h3>
                    ${unread.map(notif => renderNotification(notif)).join('')}
                </div>
            ` : ''}

            ${read.length > 0 ? `
                <div class="notifications-section">
                    <h3 style="font-size: 16px; font-weight: 600; color: var(--gray-600); margin-bottom: 12px;">
                        Přečtené (${read.length})
                    </h3>
                    ${read.map(notif => renderNotification(notif)).join('')}
                </div>
            ` : ''}

            ${notifications.length === 0 ? `
                <div style="text-align: center; padding: 40px 20px; color: var(--gray-500);">
                    <div style="font-size: 48px; margin-bottom: 16px;">🔔</div>
                    <div style="font-size: 18px; font-weight: 600; margin-bottom: 8px;">
                        Žádné notifikace
                    </div>
                    <div style="font-size: 14px;">
                        Všechny notifikace se zobrazí zde
                    </div>
                </div>
            ` : ''}
        </div>
    `;
}

// Render Notification
function renderNotification(notif) {
    const timestamp = new Date(notif.timestamp).toLocaleString('cs-CZ', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
    });

    const icons = {
        'task_assigned': '✓',
        'swap_request': '🔄',
        'event_reminder': '⏰',
        'task_completed': '✅'
    };

    return `
        <div class="notification-item" onclick="handleNotificationClick('${notif.id}')" style="
            background: ${notif.isRead ? 'white' : 'var(--gray-50)'};
            border-left: 4px solid ${notif.actionRequired ? 'var(--alert)' : 'var(--primary-light)'};
            border-radius: 8px;
            padding: 16px;
            margin-bottom: 8px;
            cursor: pointer;
            transition: transform 0.15s;
        " onmouseover="this.style.transform='translateX(4px)'" onmouseout="this.style.transform='translateX(0)'">
            <div style="display: flex; align-items: start; gap: 12px;">
                <div style="font-size: 24px; flex-shrink: 0;">
                    ${icons[notif.type] || '📬'}
                </div>
                <div style="flex: 1;">
                    <div style="font-size: 15px; font-weight: 600; color: var(--gray-900); margin-bottom: 4px;">
                        ${notif.title}
                    </div>
                    <div style="font-size: 14px; color: var(--gray-700); margin-bottom: 8px;">
                        ${notif.message}
                    </div>
                    <div style="font-size: 12px; color: var(--gray-500);">
                        ${timestamp}
                    </div>
                    ${notif.actionRequired ? `
                        <button onclick="event.stopPropagation(); handleApproval('${notif.relatedId}')" style="
                            margin-top: 12px;
                            padding: 8px 16px;
                            background: var(--primary-light);
                            color: white;
                            border-radius: 6px;
                            font-size: 14px;
                            font-weight: 600;
                        ">
                            Zobrazit žádost
                        </button>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
}

// Form Submissions
async function submitTaskForm(event) {
    event.preventDefault();
    showLoading(true);

    const formData = new FormData(event.target);
    const taskData = {
        title: formData.get('title'),
        description: formData.get('description'),
        due_date: formData.get('due_date'),
        priority: formData.get('priority'),
        category: formData.get('category'),
        assigned_to: formData.get('assigned_to'),
        created_by: appState.currentUser.id
    };

    try {
        const result = await window.rpcFunctions.createTask(taskData);

        if (result.success) {
            showToast('✅ Úkol byl úspěšně vytvořen', 'success');
            setTimeout(() => navigateTo('tasks'), 1000);
        } else {
            showToast('❌ ' + result.error, 'error');
        }
    } catch (error) {
        console.error('Error creating task:', error);
        showToast('❌ Chyba při vytváření úkolu', 'error');
    } finally {
        showLoading(false);
    }
}

async function submitEventForm(event) {
    event.preventDefault();
    showLoading(true);

    const formData = new FormData(event.target);
    const date = formData.get('date');
    const startTime = formData.get('start_time');
    const endTime = formData.get('end_time');

    const eventData = {
        title: formData.get('title'),
        description: formData.get('description'),
        start_time: `${date}T${startTime}:00Z`,
        end_time: `${date}T${endTime}:00Z`,
        event_type: formData.get('event_type'),
        location: formData.get('location'),
        assigned_to: formData.get('assigned_to'),
        created_by: appState.currentUser.id
    };

    try {
        const result = await window.rpcFunctions.createEvent(eventData);

        if (result.success) {
            showToast('✅ Událost byla úspěšně vytvořena', 'success');
            setTimeout(() => navigateTo('events'), 1000);
        } else {
            showToast('❌ ' + result.error, 'error');
        }
    } catch (error) {
        console.error('Error creating event:', error);
        showToast('❌ Chyba při vytváření události', 'error');
    } finally {
        showLoading(false);
    }
}

async function submitSwapForm(event) {
    event.preventDefault();
    showLoading(true);

    const formData = new FormData(event.target);
    const swapData = {
        requester_id: appState.currentUser.id,
        original_date: formData.get('original_date'),
        new_date: formData.get('new_date'),
        reason: formData.get('reason')
    };

    try {
        const result = await window.rpcFunctions.createSwapRequest(swapData);

        if (result.success) {
            showToast('✅ Žádost o výměnu byla odeslána', 'success');
            setTimeout(() => navigateTo('dashboard'), 1000);
        } else {
            showToast('❌ ' + result.error, 'error');
        }
    } catch (error) {
        console.error('Error creating swap request:', error);
        showToast('❌ Chyba při vytváření žádosti', 'error');
    } finally {
        showLoading(false);
    }
}

// Task Actions
async function toggleTaskStatus(taskId) {
    const task = window.mockData.dashboard.pending_tasks.find(t => t.id === taskId);
    if (!task) return;

    const newStatus = task.status === 'completed' ? 'todo' : 'completed';

    showLoading(true);

    try {
        const result = await window.rpcFunctions.updateTaskStatus(taskId, newStatus, appState.currentUser.id);

        if (result.success) {
            // Refresh current view
            renderView(appState.currentView);
            showToast(newStatus === 'completed' ? '✅ Úkol dokončen' : '📋 Úkol obnoven', 'success');
        } else {
            showToast('❌ ' + result.error, 'error');
        }
    } catch (error) {
        console.error('Error updating task:', error);
        showToast('❌ Chyba při aktualizaci úkolu', 'error');
    } finally {
        showLoading(false);
    }
}

async function updateTaskStatusAndRefresh(taskId, newStatus) {
    showLoading(true);

    try {
        const result = await window.rpcFunctions.updateTaskStatus(taskId, newStatus, appState.currentUser.id);

        if (result.success) {
            showToast('✅ Stav úkolu byl aktualizován', 'success');
            setTimeout(() => viewTaskDetail(taskId), 500);
        } else {
            showToast('❌ ' + result.error, 'error');
        }
    } catch (error) {
        console.error('Error updating task:', error);
        showToast('❌ Chyba při aktualizaci úkolu', 'error');
    } finally {
        showLoading(false);
    }
}

// View Details
function viewTaskDetail(taskId) {
    const content = document.getElementById('content');
    content.innerHTML = window.components.renderTaskDetail(taskId);
}

function viewEventDetail(eventId) {
    showToast('Detail události - coming soon', 'success');
}

function viewDayDetail(dateString) {
    showToast(`Detail dne ${dateString} - coming soon`, 'success');
}

// Task Filters
function filterTasks(filter) {
    const tasks = window.mockData.dashboard.pending_tasks;
    let filteredTasks = tasks;

    if (filter !== 'all') {
        filteredTasks = tasks.filter(t => t.status === filter);
    }

    // Update filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        btn.style.background = 'var(--gray-100)';
        btn.style.color = 'var(--gray-700)';

        if (btn.dataset.filter === filter) {
            btn.classList.add('active');
            btn.style.background = 'var(--primary-dark)';
            btn.style.color = 'white';
        }
    });

    // Re-render filtered tasks (simplified for now)
    showToast(`Filtr: ${filter}`, 'success');
}

// Priority Selection
function selectPriority(priority) {
    document.querySelectorAll('.priority-btn').forEach(btn => {
        btn.removeAttribute('data-selected');
        btn.style.border = '2px solid var(--gray-200)';
        btn.style.background = 'white';
        btn.style.color = 'var(--gray-700)';

        if (btn.dataset.priority === priority) {
            btn.setAttribute('data-selected', 'true');
            const color = window.mockData.priorityLevels.find(p => p.id === priority).color;
            btn.style.border = `2px solid ${color}`;
            btn.style.background = `${color}20`;
            btn.style.color = color;
        }
    });

    // Update hidden input
    const form = document.querySelector('form');
    if (form) {
        const priorityInput = form.querySelector('input[name="priority"]');
        if (priorityInput) {
            priorityInput.value = priority;
        }
    }
}

// Calendar Navigation
function navigateMonth(direction) {
    appState.calendarMonth += direction;

    if (appState.calendarMonth > 11) {
        appState.calendarMonth = 0;
        appState.calendarYear++;
    } else if (appState.calendarMonth < 0) {
        appState.calendarMonth = 11;
        appState.calendarYear--;
    }

    // Re-render current view
    renderView(appState.currentView);
}

// Notification Actions
function handleNotificationClick(notifId) {
    const notif = window.mockData.notifications.find(n => n.id === notifId);
    if (!notif) return;

    // Mark as read
    notif.isRead = true;

    // Handle action
    if (notif.type === 'swap_request') {
        handleApproval(notif.relatedId);
    } else if (notif.type === 'task_assigned') {
        viewTaskDetail(notif.relatedId);
    }
}

function handleApproval(swapId) {
    const swap = window.mockData.swapRequests.find(s => s.id === swapId);
    if (!swap) return;

    const content = document.getElementById('content');

    content.innerHTML = `
        ${window.components.renderHeader('Žádost o výměnu')}
        <div style="padding: 16px;">
            <button onclick="navigateTo('notifications')" style="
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
                Zpět na notifikace
            </button>

            <div style="background: white; border-radius: 12px; padding: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                <div style="text-align: center; margin-bottom: 24px;">
                    <div style="font-size: 48px; margin-bottom: 12px;">🔄</div>
                    <h2 style="font-size: 20px; font-weight: 600; color: var(--gray-900);">
                        Žádost o výměnu dne
                    </h2>
                </div>

                <div style="background: var(--gray-50); border-radius: 8px; padding: 16px; margin-bottom: 20px;">
                    <div style="font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 8px;">
                        Od koho:
                    </div>
                    <div style="font-size: 16px; color: var(--gray-900); margin-bottom: 16px;">
                        ${swap.requester_name}
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr auto 1fr; gap: 12px; align-items: center; margin-bottom: 16px;">
                        <div style="text-align: center;">
                            <div style="font-size: 12px; font-weight: 600; color: var(--gray-500); margin-bottom: 4px;">
                                Původní den
                            </div>
                            <div style="font-size: 16px; font-weight: 600; color: var(--gray-900);">
                                ${new Date(swap.original_date).toLocaleDateString('cs-CZ', { day: 'numeric', month: 'short' })}
                            </div>
                        </div>

                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary-light)" stroke-width="2">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>

                        <div style="text-align: center;">
                            <div style="font-size: 12px; font-weight: 600; color: var(--gray-500); margin-bottom: 4px;">
                                Nový den
                            </div>
                            <div style="font-size: 16px; font-weight: 600; color: var(--primary-light);">
                                ${new Date(swap.new_date).toLocaleDateString('cs-CZ', { day: 'numeric', month: 'short' })}
                            </div>
                        </div>
                    </div>

                    <div style="font-size: 14px; font-weight: 600; color: var(--gray-700); margin-bottom: 8px;">
                        Důvod:
                    </div>
                    <div style="font-size: 15px; color: var(--gray-900); line-height: 1.5;">
                        ${swap.reason}
                    </div>
                </div>

                ${swap.status === 'pending' ? `
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                        <button onclick="rejectSwap('${swap.id}')" style="
                            padding: 14px;
                            background: var(--gray-100);
                            color: var(--gray-700);
                            border-radius: 8px;
                            font-weight: 600;
                            font-size: 15px;
                        ">
                            ❌ Zamítnout
                        </button>
                        <button onclick="approveSwap('${swap.id}')" style="
                            padding: 14px;
                            background: linear-gradient(135deg, var(--primary-light), var(--primary-dark));
                            color: white;
                            border-radius: 8px;
                            font-weight: 600;
                            font-size: 15px;
                        ">
                            ✅ Schválit
                        </button>
                    </div>
                ` : `
                    <div style="text-align: center; padding: 16px; background: ${swap.status === 'approved' ? 'var(--success)' : 'var(--alert)'}20; border-radius: 8px;">
                        <div style="font-size: 18px; font-weight: 600; color: ${swap.status === 'approved' ? 'var(--primary-dark)' : 'var(--alert)'};">
                            ${swap.status === 'approved' ? '✅ Schváleno' : '❌ Zamítnuto'}
                        </div>
                    </div>
                `}
            </div>
        </div>
    `;
}

async function approveSwap(swapId) {
    showLoading(true);

    try {
        const result = await window.rpcFunctions.approveSwapRequest(swapId, appState.currentUser.id);

        if (result.success) {
            showToast('✅ Žádost byla schválena', 'success');
            setTimeout(() => navigateTo('notifications'), 1000);
        } else {
            showToast('❌ ' + result.error, 'error');
        }
    } catch (error) {
        console.error('Error approving swap:', error);
        showToast('❌ Chyba při schvalování', 'error');
    } finally {
        showLoading(false);
    }
}

async function rejectSwap(swapId) {
    const reason = prompt('Prosím uveďte důvod zamítnutí:');
    if (!reason) return;

    showLoading(true);

    try {
        const result = await window.rpcFunctions.rejectSwapRequest(swapId, reason, appState.currentUser.id);

        if (result.success) {
            showToast('❌ Žádost byla zamítnuta', 'success');
            setTimeout(() => navigateTo('notifications'), 1000);
        } else {
            showToast('❌ ' + result.error, 'error');
        }
    } catch (error) {
        console.error('Error rejecting swap:', error);
        showToast('❌ Chyba při zamítání', 'error');
    } finally {
        showLoading(false);
    }
}

// Menu
function showMenu() {
    navigateTo('notifications');
}

// UI Helpers
function showLoading(show) {
    const loading = document.getElementById('loading');
    loading.style.display = show ? 'flex' : 'none';
    appState.isLoading = show;
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function refreshCurrentView() {
    showLoading(true);
    setTimeout(() => {
        renderView(appState.currentView);
        showToast('🔄 Aktualizováno', 'success');
        showLoading(false);
    }, 500);
}

// Export global functions
window.navigateTo = navigateTo;
window.viewTaskDetail = viewTaskDetail;
window.viewEventDetail = viewEventDetail;
window.viewDayDetail = viewDayDetail;
window.toggleTaskStatus = toggleTaskStatus;
window.updateTaskStatusAndRefresh = updateTaskStatusAndRefresh;
window.filterTasks = filterTasks;
window.selectPriority = selectPriority;
window.navigateMonth = navigateMonth;
window.submitTaskForm = submitTaskForm;
window.submitEventForm = submitEventForm;
window.submitSwapForm = submitSwapForm;
window.handleNotificationClick = handleNotificationClick;
window.handleApproval = handleApproval;
window.approveSwap = approveSwap;
window.rejectSwap = rejectSwap;
window.showMenu = showMenu;

// Mock RPC Functions for Rela - Rodinný Management System
// Simulates Supabase RPC calls with realistic delays

// Utility function to simulate network delay
function simulateDelay(min = 200, max = 500) {
    const delay = Math.random() * (max - min) + min;
    return new Promise(resolve => setTimeout(resolve, delay));
}

// Generate unique ID
function generateId(prefix = 'id') {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// 1. Get Workspace Dashboard
// Mock: supabase.rpc('get_workspace_dashboard', {workspace_uuid})
async function loadDashboard(workspaceId = 'ws-001') {
    await simulateDelay();

    try {
        // Return the mock dashboard data
        return {
            success: true,
            data: window.mockData.dashboard
        };
    } catch (error) {
        return {
            success: false,
            error: 'Nepodařilo se načíst dashboard'
        };
    }
}

// 2. Create Task with Logging
// Mock: supabase.rpc('create_task_with_log', {...})
async function createTask(taskData) {
    await simulateDelay();

    try {
        const newTask = {
            id: generateId('t'),
            title: taskData.title,
            description: taskData.description || '',
            due_date: taskData.due_date,
            priority: taskData.priority || 'medium',
            category: taskData.category,
            assigned_to: taskData.assigned_to,
            assigned_to_name: getMemberName(taskData.assigned_to),
            assigned_to_color: getMemberColor(taskData.assigned_to),
            status: 'todo',
            created_at: new Date().toISOString(),
            created_by: taskData.created_by || 'm-001'
        };

        // Add to mock data
        window.mockData.dashboard.pending_tasks.unshift(newTask);

        // Add to activity log
        window.mockData.dashboard.recent_activity.unshift({
            id: generateId('a'),
            action: 'created_task',
            description: `Vytvořen úkol: ${newTask.title}`,
            created_at: new Date().toISOString(),
            member_id: newTask.created_by,
            member_name: getMemberName(newTask.created_by)
        });

        return {
            success: true,
            data: newTask
        };
    } catch (error) {
        return {
            success: false,
            error: 'Nepodařilo se vytvořit úkol'
        };
    }
}

// 3. Update Task Status
// Mock: supabase.rpc('update_task_status', {...})
async function updateTaskStatus(taskId, newStatus, updatedById = 'm-001') {
    await simulateDelay(150, 300);

    try {
        const task = window.mockData.dashboard.pending_tasks.find(t => t.id === taskId);

        if (!task) {
            throw new Error('Task not found');
        }

        const oldStatus = task.status;
        task.status = newStatus;
        task.updated_at = new Date().toISOString();
        task.updated_by = updatedById;

        // Add to activity log
        window.mockData.dashboard.recent_activity.unshift({
            id: generateId('a'),
            action: 'updated_task_status',
            description: `Změna stavu úkolu "${task.title}": ${oldStatus} → ${newStatus}`,
            created_at: new Date().toISOString(),
            member_id: updatedById,
            member_name: getMemberName(updatedById)
        });

        return {
            success: true,
            data: {
                task_id: taskId,
                old_status: oldStatus,
                new_status: newStatus
            }
        };
    } catch (error) {
        return {
            success: false,
            error: 'Nepodařilo se aktualizovat stav úkolu'
        };
    }
}

// 4. Create Event with Participants
// Mock: supabase.rpc('create_event_with_participants', {...})
async function createEvent(eventData) {
    await simulateDelay();

    try {
        const newEvent = {
            id: generateId('e'),
            title: eventData.title,
            description: eventData.description || '',
            start_time: eventData.start_time,
            end_time: eventData.end_time,
            event_type: eventData.event_type,
            location: eventData.location || '',
            assigned_to: eventData.assigned_to,
            assigned_to_name: getMemberName(eventData.assigned_to),
            participants: eventData.participants || [eventData.assigned_to],
            created_at: new Date().toISOString(),
            created_by: eventData.created_by || 'm-001'
        };

        // Add to mock data
        window.mockData.dashboard.upcoming_events.push(newEvent);

        // Add to calendar data
        window.mockData.calendar.events.push({
            id: newEvent.id,
            title: newEvent.title,
            start: newEvent.start_time,
            end: newEvent.end_time,
            allDay: false,
            type: newEvent.event_type,
            backgroundColor: getEventTypeColor(newEvent.event_type),
            assignedTo: {
                id: newEvent.assigned_to,
                name: newEvent.assigned_to_name,
                color: getMemberColor(newEvent.assigned_to)
            }
        });

        // Add to activity log
        window.mockData.dashboard.recent_activity.unshift({
            id: generateId('a'),
            action: 'created_event',
            description: `Vytvořena událost: ${newEvent.title}`,
            created_at: new Date().toISOString(),
            member_id: newEvent.created_by,
            member_name: getMemberName(newEvent.created_by)
        });

        return {
            success: true,
            data: newEvent
        };
    } catch (error) {
        return {
            success: false,
            error: 'Nepodařilo se vytvořit událost'
        };
    }
}

// 5. Get Calendar Data
// Mock: supabase.rpc('get_calendar_data', {...})
async function getCalendarData(startDate, endDate, workspaceId = 'ws-001') {
    await simulateDelay();

    try {
        // Filter events and tasks by date range
        const events = window.mockData.calendar.events.filter(event => {
            const eventDate = new Date(event.start);
            return eventDate >= new Date(startDate) && eventDate <= new Date(endDate);
        });

        const taskDeadlines = window.mockData.calendar.task_deadlines.filter(task => {
            const taskDate = new Date(task.start);
            return taskDate >= new Date(startDate) && taskDate <= new Date(endDate);
        });

        return {
            success: true,
            data: {
                events,
                task_deadlines: taskDeadlines
            }
        };
    } catch (error) {
        return {
            success: false,
            error: 'Nepodařilo se načíst kalendářní data'
        };
    }
}

// 6. Get Member Tasks
// Mock: supabase.rpc('get_member_tasks', {...})
async function getMemberTasks(memberId, statusFilter = null) {
    await simulateDelay();

    try {
        const member = window.mockData.dashboard.members.find(m => m.id === memberId);

        if (!member) {
            throw new Error('Member not found');
        }

        let tasks = window.mockData.dashboard.pending_tasks.filter(
            t => t.assigned_to === memberId
        );

        if (statusFilter) {
            tasks = tasks.filter(t => t.status === statusFilter);
        }

        return {
            success: true,
            data: {
                member_info: member,
                tasks: tasks
            }
        };
    } catch (error) {
        return {
            success: false,
            error: 'Nepodařilo se načíst úkoly člena'
        };
    }
}

// 7. Add Note to Resource
// Mock: supabase.rpc('add_note_to_resource', {...})
async function addNote(resourceType, resourceId, noteContent, authorId = 'm-001') {
    await simulateDelay(150, 300);

    try {
        const newNote = {
            id: generateId('note'),
            resource_type: resourceType,
            resource_id: resourceId,
            content: noteContent,
            author_id: authorId,
            author_name: getMemberName(authorId),
            created_at: new Date().toISOString()
        };

        // In a real app, this would be stored with the resource
        // For now, we just simulate success

        return {
            success: true,
            data: newNote
        };
    } catch (error) {
        return {
            success: false,
            error: 'Nepodařilo se přidat poznámku'
        };
    }
}

// 8. Search Workspace
// Mock: supabase.rpc('search_workspace', {...})
async function searchWorkspace(searchTerm, workspaceId = 'ws-001') {
    await simulateDelay(300, 600);

    try {
        const term = searchTerm.toLowerCase();

        // Search tasks
        const tasks = window.mockData.dashboard.pending_tasks.filter(task =>
            task.title.toLowerCase().includes(term) ||
            (task.description && task.description.toLowerCase().includes(term))
        );

        // Search events
        const events = window.mockData.dashboard.upcoming_events.filter(event =>
            event.title.toLowerCase().includes(term) ||
            (event.description && event.description.toLowerCase().includes(term)) ||
            (event.location && event.location.toLowerCase().includes(term))
        );

        // Search activity (notes)
        const activities = window.mockData.dashboard.recent_activity.filter(activity =>
            activity.description.toLowerCase().includes(term)
        );

        return {
            success: true,
            data: {
                tasks,
                events,
                activities,
                totalResults: tasks.length + events.length + activities.length
            }
        };
    } catch (error) {
        return {
            success: false,
            error: 'Nepodařilo se vyhledat'
        };
    }
}

// Helper functions
function getMemberName(memberId) {
    const member = window.mockData.dashboard.members.find(m => m.id === memberId);
    return member ? member.name : 'Unknown';
}

function getMemberColor(memberId) {
    const member = window.mockData.dashboard.members.find(m => m.id === memberId);
    return member ? member.color : '#6B7280';
}

function getEventTypeColor(eventType) {
    const type = window.mockData.eventTypes.find(t => t.id === eventType);
    return type ? type.color : '#00375A';
}

// Swap Request Functions
async function createSwapRequest(swapData) {
    await simulateDelay();

    try {
        const newSwap = {
            id: generateId('swap'),
            requester_id: swapData.requester_id,
            requester_name: getMemberName(swapData.requester_id),
            original_date: swapData.original_date,
            new_date: swapData.new_date,
            reason: swapData.reason,
            status: 'pending',
            created_at: new Date().toISOString()
        };

        window.mockData.swapRequests.unshift(newSwap);

        // Create notification
        window.mockData.notifications.unshift({
            id: generateId('n'),
            type: 'swap_request',
            title: 'Žádost o výměnu',
            message: `${newSwap.requester_name} žádá o výměnu ${formatDate(swapData.original_date)} za ${formatDate(swapData.new_date)}`,
            timestamp: new Date().toISOString(),
            isRead: false,
            actionRequired: true,
            relatedId: newSwap.id
        });

        return {
            success: true,
            data: newSwap
        };
    } catch (error) {
        return {
            success: false,
            error: 'Nepodařilo se vytvořit žádost o výměnu'
        };
    }
}

async function approveSwapRequest(swapId, approverId = 'm-001') {
    await simulateDelay();

    try {
        const swap = window.mockData.swapRequests.find(s => s.id === swapId);

        if (!swap) {
            throw new Error('Swap request not found');
        }

        swap.status = 'approved';
        swap.resolved_at = new Date().toISOString();
        swap.resolved_by = approverId;

        return {
            success: true,
            data: swap
        };
    } catch (error) {
        return {
            success: false,
            error: 'Nepodařilo se schválit žádost'
        };
    }
}

async function rejectSwapRequest(swapId, reason, approverId = 'm-001') {
    await simulateDelay();

    try {
        const swap = window.mockData.swapRequests.find(s => s.id === swapId);

        if (!swap) {
            throw new Error('Swap request not found');
        }

        swap.status = 'rejected';
        swap.resolved_at = new Date().toISOString();
        swap.resolved_by = approverId;
        swap.rejection_reason = reason;

        return {
            success: true,
            data: swap
        };
    } catch (error) {
        return {
            success: false,
            error: 'Nepodařilo se zamítnout žádost'
        };
    }
}

// Utility: Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('cs-CZ', { day: 'numeric', month: 'numeric' });
}

// Export all RPC functions
window.rpcFunctions = {
    loadDashboard,
    createTask,
    updateTaskStatus,
    createEvent,
    getCalendarData,
    getMemberTasks,
    addNote,
    searchWorkspace,
    createSwapRequest,
    approveSwapRequest,
    rejectSwapRequest
};

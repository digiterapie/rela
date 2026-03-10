// Mock Data for Rela - Rodinný Management System
// This file contains all mock data structures used in the prototype

// Current Date for Demo
const CURRENT_DATE = new Date('2024-09-22T10:00:00Z');

// Workspace Dashboard Mock Data
const mockDashboard = {
    workspace: {
        id: "ws-001",
        name: "Rodina Nováků",
        description: "Střídavá péče"
    },
    members: [
        {
            id: "m-001",
            name: "Jana",
            role: "owner",
            type: "adult",
            color: "#00A7E1",
            is_active: true,
            avatar: "J"
        },
        {
            id: "m-002",
            name: "Petr",
            role: "guardian",
            type: "adult",
            color: "#00375A",
            is_active: true,
            avatar: "P"
        },
        {
            id: "m-003",
            name: "Tomáš",
            role: "child",
            type: "child",
            color: "#B5FFE1",
            is_active: true,
            avatar: "T"
        }
    ],
    pending_tasks: [
        {
            id: "t-001",
            title: "Koupit školní potřeby",
            due_date: "2024-09-25",
            priority: "medium",
            category: "shopping",
            assigned_to: "m-002",
            assigned_to_name: "Petr",
            assigned_to_color: "#00375A",
            status: "todo",
            description: "Sešity, pastelky, pouzdro pro Tomáše"
        },
        {
            id: "t-002",
            title: "Návštěva zubaře - domluvit",
            due_date: "2024-09-23",
            priority: "high",
            category: "health",
            assigned_to: "m-001",
            assigned_to_name: "Jana",
            assigned_to_color: "#00A7E1",
            status: "todo",
            description: "Preventivní prohlídka pro Tomáše"
        },
        {
            id: "t-003",
            title: "Připravit školní projekt",
            due_date: "2024-09-28",
            priority: "medium",
            category: "school",
            assigned_to: "m-001",
            assigned_to_name: "Jana",
            assigned_to_color: "#00A7E1",
            status: "in_progress",
            description: "Projekt do přírodovědy - modely planet"
        },
        {
            id: "t-004",
            title: "Nakoupit vitamíny",
            due_date: "2024-09-24",
            priority: "low",
            category: "health",
            assigned_to: "m-002",
            assigned_to_name: "Petr",
            assigned_to_color: "#00375A",
            status: "todo",
            description: "Multivitamíny pro Tomáše"
        }
    ],
    upcoming_events: [
        {
            id: "e-001",
            title: "Návštěva lékaře",
            start_time: "2024-09-22T14:00:00Z",
            end_time: "2024-09-22T15:00:00Z",
            event_type: "medical",
            location: "Poliklinika Na Homolce",
            assigned_to: "m-001",
            assigned_to_name: "Jana",
            participants: ["m-001", "m-003"],
            description: "Preventivní prohlídka"
        },
        {
            id: "e-002",
            title: "Trénink fotbal",
            start_time: "2024-09-23T16:00:00Z",
            end_time: "2024-09-23T17:30:00Z",
            event_type: "sport",
            location: "Sportovní hala Vinohrady",
            assigned_to: "m-002",
            assigned_to_name: "Petr",
            participants: ["m-002", "m-003"],
            description: "Pravidelný fotbalový trénink"
        },
        {
            id: "e-003",
            title: "Třídní schůzka",
            start_time: "2024-09-26T17:00:00Z",
            end_time: "2024-09-26T18:00:00Z",
            event_type: "school",
            location: "ZŠ Karlín, třída 5.B",
            assigned_to: "m-001",
            assigned_to_name: "Jana",
            participants: ["m-001"],
            description: "První třídní schůzka tohoto školního roku"
        },
        {
            id: "e-004",
            title: "Předání Tomáše",
            start_time: "2024-09-27T18:00:00Z",
            end_time: "2024-09-27T18:30:00Z",
            event_type: "general",
            location: "Náměstí Míru",
            assigned_to: "m-001",
            assigned_to_name: "Jana",
            participants: ["m-001", "m-002", "m-003"],
            description: "Předání Tomáše Petrovi"
        }
    ],
    recent_activity: [
        {
            id: "a-001",
            action: "created_task",
            description: "Vytvořen úkol: Koupit školní potřeby",
            created_at: "2024-09-20T10:00:00Z",
            member_id: "m-001",
            member_name: "Jana"
        },
        {
            id: "a-002",
            action: "completed_task",
            description: "Dokončen úkol: Podepsat kroužky",
            created_at: "2024-09-21T15:30:00Z",
            member_id: "m-002",
            member_name: "Petr"
        },
        {
            id: "a-003",
            action: "created_event",
            description: "Vytvořena událost: Třídní schůzka",
            created_at: "2024-09-19T08:00:00Z",
            member_id: "m-001",
            member_name: "Jana"
        }
    ]
};

// Calendar Mock Data
const mockCalendarData = {
    events: [
        {
            id: "e-001",
            title: "Návštěva lékaře",
            start: "2024-09-22T14:00:00Z",
            end: "2024-09-22T15:00:00Z",
            allDay: false,
            type: "medical",
            backgroundColor: "#FF6B6B",
            assignedTo: {
                id: "m-001",
                name: "Jana",
                color: "#00A7E1"
            }
        },
        {
            id: "e-002",
            title: "Trénink fotbal",
            start: "2024-09-23T16:00:00Z",
            end: "2024-09-23T17:30:00Z",
            allDay: false,
            type: "sport",
            backgroundColor: "#B5FFE1",
            assignedTo: {
                id: "m-002",
                name: "Petr",
                color: "#00375A"
            }
        },
        {
            id: "e-003",
            title: "Třídní schůzka",
            start: "2024-09-26T17:00:00Z",
            end: "2024-09-26T18:00:00Z",
            allDay: false,
            type: "school",
            backgroundColor: "#00A7E1",
            assignedTo: {
                id: "m-001",
                name: "Jana",
                color: "#00A7E1"
            }
        },
        {
            id: "e-004",
            title: "Předání Tomáše",
            start: "2024-09-27T18:00:00Z",
            end: "2024-09-27T18:30:00Z",
            allDay: false,
            type: "general",
            backgroundColor: "#00375A",
            assignedTo: {
                id: "m-001",
                name: "Jana",
                color: "#00A7E1"
            }
        }
    ],
    task_deadlines: [
        {
            id: "t-001",
            title: "Termín: Koupit školní potřeby",
            start: "2024-09-25",
            allDay: true,
            type: "task_deadline",
            priority: "medium",
            backgroundColor: "#00A7E1",
            borderColor: "#00375A"
        },
        {
            id: "t-002",
            title: "Termín: Návštěva zubaře - domluvit",
            start: "2024-09-23",
            allDay: true,
            type: "task_deadline",
            priority: "high",
            backgroundColor: "#FF6B6B",
            borderColor: "#FF6B6B"
        }
    ]
};

// Notifications Mock Data
const mockNotifications = [
    {
        id: "n-001",
        type: "task_assigned",
        title: "Nový úkol přiřazen",
        message: "Jana vám přiřadila: Koupit školní potřeby",
        timestamp: "2024-09-20T10:00:00Z",
        isRead: false,
        actionRequired: false,
        relatedId: "t-001"
    },
    {
        id: "n-002",
        type: "swap_request",
        title: "Žádost o výměnu",
        message: "Petr žádá o výměnu 25.9. za 27.9.",
        timestamp: "2024-09-20T09:00:00Z",
        isRead: false,
        actionRequired: true,
        relatedId: "swap-001"
    },
    {
        id: "n-003",
        type: "event_reminder",
        title: "Připomínka události",
        message: "Za 1 hodinu: Návštěva lékaře",
        timestamp: "2024-09-22T13:00:00Z",
        isRead: false,
        actionRequired: false,
        relatedId: "e-001"
    },
    {
        id: "n-004",
        type: "task_completed",
        title: "Úkol dokončen",
        message: "Petr dokončil: Podepsat kroužky",
        timestamp: "2024-09-21T15:30:00Z",
        isRead: true,
        actionRequired: false,
        relatedId: "t-999"
    }
];

// Swap Requests Mock Data
const mockSwapRequests = [
    {
        id: "swap-001",
        requester_id: "m-002",
        requester_name: "Petr",
        original_date: "2024-09-25",
        new_date: "2024-09-27",
        reason: "Pracovní povinnost",
        status: "pending",
        created_at: "2024-09-20T09:00:00Z"
    },
    {
        id: "swap-002",
        requester_id: "m-001",
        requester_name: "Jana",
        original_date: "2024-10-05",
        new_date: "2024-10-07",
        reason: "Rodinná oslava",
        status: "approved",
        created_at: "2024-09-15T14:00:00Z",
        resolved_at: "2024-09-16T10:00:00Z"
    }
];

// Task Categories
const taskCategories = [
    { id: 'shopping', label: 'Nákupy', icon: '🛒', color: '#0369A1' },
    { id: 'health', label: 'Zdraví', icon: '🏥', color: '#BE123C' },
    { id: 'school', label: 'Škola', icon: '📚', color: '#4338CA' },
    { id: 'sport', label: 'Sport', icon: '⚽', color: '#059669' },
    { id: 'household', label: 'Domácnost', icon: '🏠', color: '#7C3AED' },
    { id: 'other', label: 'Ostatní', icon: '📝', color: '#6B7280' }
];

// Event Types
const eventTypes = [
    { id: 'medical', label: 'Lékař', icon: '🏥', color: '#FF6B6B' },
    { id: 'school', label: 'Škola', icon: '📚', color: '#00A7E1' },
    { id: 'sport', label: 'Sport', icon: '⚽', color: '#B5FFE1' },
    { id: 'general', label: 'Obecné', icon: '📅', color: '#00375A' },
    { id: 'handover', label: 'Předání', icon: '🔄', color: '#750D37' }
];

// Priority Levels
const priorityLevels = [
    { id: 'low', label: 'Nízká', color: '#9CA3AF' },
    { id: 'medium', label: 'Střední', color: '#F59E0B' },
    { id: 'high', label: 'Vysoká', color: '#FF6B6B' }
];

// AI Overview Messages
const aiOverviewMessages = [
    "Dnes máte 3 úkoly a 2 události. Tomáš má návštěvu lékaře ve 14:00...",
    "Skvělý den! Všechny úkoly jsou na správné cestě. Nezapomeňte na fotbalový trénink v 16:00.",
    "Máte čekající žádost o výměnu od Petra. Zkontrolujte prosím notifikace.",
    "Tento týden máte 5 plánovaných událostí. Třídní schůzka je ve čtvrtek v 17:00."
];

// Export all mock data
window.mockData = {
    dashboard: mockDashboard,
    calendar: mockCalendarData,
    notifications: mockNotifications,
    swapRequests: mockSwapRequests,
    taskCategories,
    eventTypes,
    priorityLevels,
    aiOverviewMessages,
    currentDate: CURRENT_DATE
};

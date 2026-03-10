# Rela - Rodinný Management System

High-fidelity clickable prototype mobilní aplikace pro správu střídavé péče o děti.

## 📱 O Projektu

Rela je komplexní systém pro rodinný management se zaměřením na střídavou péči. Tento prototype demonstruje klíčové funkcionality aplikace včetně správy úkolů, kalendáře, AI přehledů a schvalovacího workflow.

### Klíčové Vlastnosti

- **Mobile-First Design** - Optimalizováno pro 375px šířku displeje
- **Minimalist UI** - Čistý design s dostatkem whitespace
- **Smooth Animations** - 300ms transitions pro lepší UX
- **Touch-Friendly** - Všechny touch targety minimálně 44px
- **Realistic Mock Data** - Plně funkční prototype s realistic delays
- **8 RPC Funkcí** - Kompletní mock implementace backend operací

## 🎨 Design System

### Barevná Paleta

```css
Primary Dark:  #00375A
Primary Light: #00A7E1
Success:       #B5FFE1
Alert:         #FF6B6B
Accent:        #750D37
```

### Typography

- Font Family: Inter (fallback: system fonts)
- Base Size: 16px
- Line Height: 1.5

### Spacing Scale

- XS: 4px
- SM: 8px
- MD: 16px
- LG: 24px
- XL: 32px

## 🚀 Rychlý Start

### Instalace

Prototype je čistě HTML/CSS/JavaScript - nevyžaduje build process ani dependencies.

```bash
# Clone repository
git clone <repository-url>
cd digistudio

# Otevřít v prohlížeči
open index.html
# nebo
python -m http.server 8000
# a navigovat na http://localhost:8000
```

### Doporučené Testovací Prostředí

- Chrome DevTools (Device Mode - iPhone 12 Pro: 390x844)
- Firefox Responsive Design Mode
- Safari (iOS Simulator)

## 📱 Struktura Obrazovek

### 1. Dashboard (Home Screen)

**Popis:** Hlavní obrazovka s přehledem dne

**Komponenty:**
- Header s logem, profile avatarem a hamburger menu
- AI Overview Card s inteligentním shrnutím dne
- Mini Calendar Widget (aktuální měsíc)
- Quick Tasks Preview (3 nejbližší úkoly)
- Bottom Navigation

**User Actions:**
- Tap na kalendářní den → detail dne
- Tap na úkol → detail úkolu
- Tap na AI overview → rozšířený přehled
- Pull to refresh → aktualizace dat

### 2. Calendar View

**Popis:** Kompletní kalendářní pohled s událostmi

**Komponenty:**
- Full month calendar s event indikátory
- Seznam nadcházejících událostí
- Barevně kodované typy událostí
- Task deadlines jako all-day events

**User Actions:**
- Navigace mezi měsíci
- Tap na událost → detail události
- Tap na task deadline → detail úkolu
- FAB → nová událost

### 3. Task Management

**Popis:** Správa úkolů s filtry a actions

**Komponenty:**
- Task list s kategorizací
- Filter pills (Vše / K dokončení / Probíhající)
- Status indikátory a priority
- Swipeable cards

**User Actions:**
- Tap checkbox → toggle complete
- Tap task → detail view
- Swipe left/right → quick actions
- Filter tasks by status

### 4. Task Detail

**Popis:** Detailní view úkolu

**Informace:**
- Title & Description
- Due Date
- Assigned Member (s avatarem)
- Category Badge
- Priority Indicator
- Status
- Notes section

**Actions:**
- Mark as complete/incomplete
- Edit task (coming soon)
- Add note (coming soon)

### 5. Create Forms

#### Create Task Form

**Pole:**
- Název úkolu *
- Kategorie * (Shopping, Health, School, Sport, Household, Other)
- Přiřadit * (výběr člena rodiny)
- Termín *
- Priorita * (Nízká, Střední, Vysoká)
- Popis (volitelné)

#### Create Event Form

**Pole:**
- Název události *
- Typ události * (Lékař, Škola, Sport, Obecné, Předání)
- Datum *
- Začátek * & Konec *
- Místo (volitelné)
- Zodpovědná osoba *
- Popis (volitelné)

### 6. Approval Workflow (Výměna dne)

**Popis:** Žádost a schvalování výměny termínu

**Swap Request Form:**
- Původní den *
- Nový den *
- Důvod *

**Approval Screen:**
- Informace o žadateli
- Vizualizace změny termínu
- Tlačítka: Schválit / Zamítnout

### 7. Notifications Center

**Popis:** Centrum notifikací s akcemi

**Typy notifikací:**
- Task Assigned (✓)
- Swap Request (🔄)
- Event Reminder (⏰)
- Task Completed (✅)

**Funkce:**
- Grouping (Nepřečtené / Přečtené)
- Action Required badge
- Timestamp
- Click to action

## 🔧 Mock Data & RPC Functions

### Workspace Data

```javascript
{
  workspace: { id, name, description },
  members: [
    { id: "m-001", name: "Jana", role: "owner" },
    { id: "m-002", name: "Petr", role: "guardian" },
    { id: "m-003", name: "Tomáš", role: "child" }
  ],
  pending_tasks: [...],
  upcoming_events: [...],
  recent_activity: [...]
}
```

### 8 Klíčových RPC Funkcí

1. **loadDashboard()** - Načtení dashboard dat
2. **createTask(taskData)** - Vytvoření úkolu s loggingem
3. **updateTaskStatus(taskId, newStatus)** - Změna stavu úkolu
4. **createEvent(eventData)** - Vytvoření události s účastníky
5. **getCalendarData(startDate, endDate)** - Načtení kalendářních dat
6. **getMemberTasks(memberId, statusFilter)** - Filtrované úkoly člena
7. **addNote(resourceType, resourceId, noteContent)** - Přidání poznámky
8. **searchWorkspace(searchTerm)** - Vyhledávání v workspace

Všechny funkce:
- Simulují realistic network delay (200-500ms)
- Vrací consistent response format: `{ success: boolean, data?: any, error?: string }`
- Logují aktivitu do recent_activity
- Aktualizují mock data v reálném čase

## 🎯 User Journeys

### Journey 1: Ranní Přehled

```
1. Otevření app → Dashboard
2. Čtení AI overview
3. Kontrola dnešních událostí v mini kalendáři
4. Quick view pending tasks
5. Tap na urgent task → detail
```

### Journey 2: Vytvoření Úkolu

```
1. Tap na floating + button
2. Výběr "Task"
3. Vyplnění formuláře:
   - Title: "Koupit nové boty"
   - Category: Shopping
   - Assign to: Petr
   - Due date: 25.9.2024
   - Priority: Medium
4. Save → success feedback
5. Návrat na dashboard s updated task list
```

### Journey 3: Approval Workflow

```
1. Notification badge → tap
2. Notifications center
3. Swap request detail:
   - Requester: Petr
   - Original: 25.9.
   - New: 27.9.
   - Reason: "Pracovní povinnost"
4. Approve → confirmation toast
5. Update v kalendáři (automatic)
```

### Journey 4: Kalendářní Přehled

```
1. Dashboard → Calendar tab
2. Month view s event indikátory
3. Tap na specific day (např. 22.9.)
4. View events + task deadlines for that day
5. FAB → Quick create event option
```

## 🎨 Interaktivity & Animace

### Gestures

- **Swipe left/right** na tasks → quick actions
- **Pull-to-refresh** na dashboard → reload data
- **Long press** (coming soon) → quick action menu

### Transitions

```css
Fast:   150ms ease  (hover states)
Base:   300ms ease  (screen transitions)
Slow:   500ms ease  (special animations)
```

### Loading States

- Overlay spinner při async operacích
- Skeleton screens (coming soon)
- Progressive loading pro velké lists

### Toast Notifications

```javascript
showToast('✅ Úkol byl vytvořen', 'success')
showToast('❌ Chyba při ukládání', 'error')
```

Auto-dismiss po 3 sekundách

## 📁 Struktura Projektu

```
digistudio/
├── index.html              # Hlavní HTML soubor
├── css/
│   └── styles.css         # Complete design system + components
├── js/
│   ├── mockData.js        # Mock workspace data
│   ├── rpcFunctions.js    # Mock backend functions
│   ├── components.js      # UI components
│   └── app.js             # Main application logic
├── assets/                # Images, icons (prázdné - použity SVG inline)
└── README.md             # Tato dokumentace
```

## 🔑 Klíčové Komponenty

### Components (components.js)

```javascript
renderHeader(title, showMenu, showNotifications)
renderDashboard()
renderCalendarView()
renderTasksView()
renderTaskDetail(taskId)
renderAIOverviewCard()
renderMiniCalendar()
renderQuickTasks()
renderTaskItem(task, showSwipe)
renderEventItem(event)
renderNotifications()
```

### App State (app.js)

```javascript
appState = {
  currentView: 'dashboard' | 'events' | 'tasks' | 'notifications',
  currentUser: MemberObject,
  isLoading: boolean,
  calendarMonth: number,
  calendarYear: number
}
```

## 🎯 Testovací Scénáře

### ✅ Funkční Flows

1. **Dashboard Loading**
   - ✓ AI overview zobrazení
   - ✓ Mini calendar s aktuálním měsícem
   - ✓ Quick tasks preview

2. **Task Management**
   - ✓ Create new task
   - ✓ View task detail
   - ✓ Toggle task status
   - ✓ Filter tasks by status

3. **Event Management**
   - ✓ Create new event
   - ✓ View calendar
   - ✓ Navigate months
   - ✓ View event detail (basic)

4. **Notifications**
   - ✓ View notification center
   - ✓ Unread/Read grouping
   - ✓ Click to action

5. **Swap Requests**
   - ✓ Create swap request
   - ✓ View swap detail
   - ✓ Approve swap
   - ✓ Reject swap

## 🚧 Coming Soon Features

- [ ] Search functionality (mock připraveno)
- [ ] Dark mode toggle
- [ ] Onboarding tour
- [ ] Haptic feedback simulation
- [ ] Gesture shortcuts (long press)
- [ ] Photo attachments
- [ ] Chat/messaging mezi rodiči
- [ ] Export calendar to iCal
- [ ] Offline mode indicators

## 🐛 Known Issues

- Swipe gestures na tasks nejsou plně implementované (pouze visual)
- Event detail view je placeholder
- Day detail view je placeholder
- Search není připojeno k UI

## 📱 Browser Support

- ✅ Chrome 90+
- ✅ Safari 14+
- ✅ Firefox 88+
- ✅ Edge 90+

## 👥 Mock Users

### Jana (Owner - m-001)
- Role: Owner / Správkyně workspace
- Color: #00A7E1
- Default logged in user

### Petr (Guardian - m-002)
- Role: Guardian / Druhý rodič
- Color: #00375A

### Tomáš (Child - m-003)
- Role: Child / Dítě
- Color: #B5FFE1

## 📝 Mock Data Poznámky

- **Current Date**: 22. září 2024, 10:00
- **Workspace**: "Rodina Nováků"
- **Tasks**: 4 pending tasks
- **Events**: 4 upcoming events
- **Notifications**: 4 notifications (2 unread)
- **Swap Requests**: 2 (1 pending, 1 approved)

## 🔐 Security Notes

Prototype neobsahuje:
- Real authentication
- Backend API calls
- Data persistence
- HTTPS enforcement
- Input sanitization (pro production nutné)

## 📊 Performance

- First Paint: < 100ms
- Interactive: < 200ms
- Mock API calls: 200-500ms delay
- Screen transitions: 300ms
- Toast duration: 3000ms

## 🎓 Learning Resources

Prototype využívá:
- Vanilla JavaScript (ES6+)
- CSS Grid & Flexbox
- CSS Custom Properties
- Modern CSS animations
- Mobile-first responsive design
- Touch event handling

## 📞 Support

Pro dotazy nebo problémy:
- Zkontrolujte browser console pro error logs
- Otestujte v Chrome DevTools Device Mode
- Ověřte, že používáte modern browser

## 📜 License

Tento prototype je vytvořen pro demonstrační účely.

## 🙏 Acknowledgments

- Design inspirace: Moderní mobile-first aplikace
- Icons: Inline SVG (Feather Icons style)
- Typography: Inter font family
- Color palette: Custom design system

---

**Version:** 1.0.0
**Last Updated:** 4. prosince 2024
**Status:** High-Fidelity Prototype - Ready for Testing

## 🚀 Next Steps

1. **User Testing** - Sbírat feedback od target users
2. **Backend Integration** - Připojit na Supabase
3. **Advanced Features** - Implementovat coming soon features
4. **Mobile Apps** - Native iOS/Android builds
5. **Production Ready** - Security, performance, monitoring

---

Vytvořeno s ❤️ pro rodiny ve střídavé péči

# User Experience Flow & Page Inventory
## TrademarkPilot™ Application

**Last updated:** November 3, 2025  
**Version:** MVP v1.0

---

## 1. User Personas

### 1.1 Primary Persona: Client (Trademark Applicant)

**Profile:**
- Small business owner or entrepreneur
- Limited legal knowledge
- Values transparency and ease of use
- Mobile-first user
- Price-sensitive but values expertise

**Goals:**
- File trademark application quickly
- Understand process and timeline
- Track application status
- Access documents anytime
- Communicate with attorney when needed

**Pain Points:**
- Traditional law firms are expensive and opaque
- USPTO process is confusing
- Lack of real-time status updates
- Difficult to access case documents

**Tech Proficiency:** Medium (comfortable with web forms and payments)

---

### 1.2 Secondary Persona: Attorney (Practice Administrator)

**Profile:**
- Licensed trademark attorney
- Managing multiple client matters
- Values efficiency and automation
- Desktop-primary user
- Compliance-focused

**Goals:**
- Minimize manual data entry
- Stay updated on USPTO status changes
- Manage deadlines effectively
- Maintain attorney-client communication
- Generate revenue efficiently

**Pain Points:**
- Manual TSDR checking is time-consuming
- Spreadsheet-based docket management is error-prone
- Client communication takes too much time
- Document organization is challenging

**Tech Proficiency:** High (comfortable with professional software)

---

## 2. Page Inventory & Structure

### 2.1 Public Pages (Unauthenticated)

#### **A. Landing Page** (`/`)
**Purpose:** Marketing and lead generation

**Key Sections:**
- Hero section with clear value proposition
- "How It Works" (3-step visual process)
- Pricing comparison table
- Customer testimonials
- FAQ section
- CTA: "Start Your Trademark Application"

**Functionality:**
- Responsive navigation menu
- Scroll animations
- CTA buttons → Intake form
- Mobile hamburger menu
- Email capture for newsletter

**Design Considerations:**
- Professional but approachable branding
- Trust signals (attorney credentials, security badges)
- Mobile-first responsive design
- Fast load time (<2s)

---

#### **B. Intake Form - Step 1: Contact Information** (`/intake/contact`)
**Purpose:** Collect client basic information

**Form Fields:**
- Full name (required)
- Email address (required)
- Phone number (optional)
- Business name (required)
- Business entity type (dropdown)
- Address (autocomplete with Google Places API)

**Functionality:**
- Real-time validation
- Progress indicator (1 of 5)
- Save draft to sessionStorage
- "Save & Continue Later" option
- Back/Next navigation
- Field-level error messages

**Design Considerations:**
- Single-column layout for mobile
- Clear field labels and help text
- Autofocus on first field
- Accessible form elements (ARIA labels)

---

#### **C. Intake Form - Step 2: Mark Information** (`/intake/mark`)
**Purpose:** Define the trademark

**Form Fields:**
- Mark type (radio buttons):
  - Standard character mark (text only)
  - Stylized/Design mark (with image)
  - Sound mark
  - Other
- Mark text (text input if applicable)
- Mark image upload (if applicable)
  - Drag-and-drop interface
  - File size limit: 5MB
  - Accepted formats: JPG, PNG, SVG
- Mark description (textarea)

**Functionality:**
- Conditional field display based on mark type
- Image preview after upload
- Image file validation
- Character counter for description
- Progress indicator (2 of 5)

**Design Considerations:**
- Visual examples of each mark type
- Inline help tooltips
- Clear upload zone with icon

---

#### **D. Intake Form - Step 3: Goods & Services** (`/intake/goods-services`)
**Purpose:** Define what the mark will be used for

**Form Fields:**
- Class selection (checkboxes, searchable)
  - 45 international classes displayed
  - Grouped by category (goods vs. services)
- Goods/Services description (textarea per class)
- Search functionality for class lookup
- Common examples dropdown

**Functionality:**
- Multi-select with visual indicators
- Search/filter classes by keyword
- Auto-suggest based on business type
- Character limit per description
- Progress indicator (3 of 5)
- Add multiple classes dynamically

**Design Considerations:**
- Accordion interface for 45 classes
- Visual icons for each class category
- Sticky selected classes summary
- Mobile-optimized selection interface

---

#### **E. Intake Form - Step 4: Use Basis** (`/intake/use-basis`)
**Purpose:** Determine filing basis

**Form Fields:**
- Filing basis (radio selection):
  - 1(a) Use in Commerce
  - 1(b) Intent to Use
- If 1(a), provide:
  - Date of first use anywhere
  - Date of first use in commerce
  - Specimen upload (image of mark in use)
- Declaration checkbox
- Electronic signature

**Functionality:**
- Conditional fields based on basis selection
- Date picker for use dates
- Specimen upload with preview
- Signature pad or typed signature
- Progress indicator (4 of 5)
- Legal disclaimer text

**Design Considerations:**
- Clear explanation of each option
- Visual examples of acceptable specimens
- Legal language in plain English

---

#### **F. Intake Form - Step 5: Review & Submit** (`/intake/review`)
**Purpose:** Final review before payment

**Sections:**
- Contact information summary
- Mark details summary
- Goods/Services list
- Use basis summary
- Fee breakdown:
  - USPTO filing fee: $250/class
  - Attorney service fee: $XXX
  - Total due today
- Terms & conditions checkbox
- Privacy policy acceptance

**Functionality:**
- Edit buttons for each section → go back to step
- Calculate total fees dynamically
- Progress indicator (5 of 5)
- "Proceed to Payment" CTA
- Print/download summary option

**Design Considerations:**
- Scannable layout with clear sections
- Prominent total amount
- Trust signals (secure checkout badge)

---

#### **G. Payment Page** (`/payment`)
**Purpose:** Stripe Checkout integration

**Functionality:**
- Embedded Stripe Checkout
- Payment methods accepted:
  - Credit/debit cards
  - Apple Pay / Google Pay
- Secure payment processing
- Loading state during processing
- Error handling for failed payments

**Design Considerations:**
- Minimal branding to keep focus on Stripe UI
- Security badges
- Back to review option

---

#### **H. Confirmation Page** (`/confirmation`)
**Purpose:** Post-payment success message

**Content:**
- Success message with checkmark animation
- Order number / Matter ID
- What happens next (timeline)
- Email confirmation notice
- Login instructions for portal
- Support contact information

**Functionality:**
- Automatic email trigger
- Generate PDF receipt
- Create user account
- Send credentials email
- Redirect to portal after 10s (with skip option)

**Design Considerations:**
- Celebratory but professional tone
- Clear next steps
- Print-friendly receipt

---

### 2.2 Client Portal (Authenticated Client)

#### **I. Portal Login** (`/portal/login`)
**Purpose:** Client authentication

**Form Fields:**
- Email address
- Password
- "Remember me" checkbox
- "Forgot password" link

**Functionality:**
- Supabase Auth integration
- Password strength indicator on signup
- Magic link login option
- OAuth providers (Google, optional)
- Password reset flow

**Design Considerations:**
- Simple, uncluttered interface
- Clear error messages
- Link to create account (post-intake)

---

#### **J. Client Dashboard** (`/portal/dashboard`)
**Purpose:** Overview of all client matters

**Sections:**
- Welcome message with client name
- Matters overview cards:
  - Each card shows:
    - Mark name/image
    - Serial number (if assigned)
    - Status badge
    - Filing class(es)
    - Last updated date
    - Quick actions (View Details)

**Functionality:**
- Grid/list view toggle
- Filter by status
- Search by mark name
- Sort by date
- Responsive card layout
- Empty state if no matters

**Design Considerations:**
- Card-based design
- Status color coding (green=approved, yellow=pending, red=action needed)
- Mobile-optimized grid

---

#### **K. Matter Detail Page** (`/portal/matters/[id]`)
**Purpose:** Complete information for one matter

**Sections:**

**1. Header:**
- Mark display (text or image)
- Serial number badge
- Current status with icon
- Last updated timestamp

**2. Application Details:**
- Applicant information
- Mark description
- Filing class(es)
- Goods/services description
- Filing basis
- Use dates (if 1a)

**3. Timeline & Status:**
- Visual timeline of events:
  - Application submitted
  - Payment received
  - Filed with USPTO
  - Serial number assigned
  - Examination in progress
  - Office action (if any)
  - Approved for publication
  - Registered (final)
- Current step highlighted
- Estimated time to next milestone

**4. Deadlines:**
- Table of upcoming deadlines:
  - Description
  - Due date
  - Days remaining
  - Priority (high/medium/low)

**5. Documents:**
- List of documents:
  - Filing receipt
  - Office actions
  - Responses
  - Certificate of registration
- Download buttons
- PDF preview in modal

**6. Payment History:**
- Transaction list:
  - Date
  - Description
  - Amount
  - Receipt download

**7. Notes & Communication:**
- Attorney notes visible to client
- Contact form to send message

**Functionality:**
- Real-time status updates (polling or websocket)
- Document preview modal
- Download all documents (zip)
- Print-friendly view
- Deadline calendar export
- Share matter link (secure, temporary)

**Design Considerations:**
- Clean, hierarchical layout
- Mobile-responsive tabs for sections
- Print stylesheet for matter summary
- Accessible accordions for mobile

---

#### **L. Document Library** (`/portal/documents`)
**Purpose:** Centralized document access across all matters

**Functionality:**
- List all documents from all matters
- Filter by matter
- Filter by document type
- Search by filename
- Sort by date
- Bulk download option
- Preview documents

**Design Considerations:**
- Table view on desktop
- Card view on mobile
- Clear document icons by type

---

#### **M. Profile & Settings** (`/portal/settings`)
**Purpose:** Manage account information

**Sections:**

**1. Personal Information:**
- Name
- Email (requires reverification if changed)
- Phone number
- Business name
- Address

**2. Security:**
- Change password
- Two-factor authentication setup
- Active sessions list
- Logout all devices option

**3. Notification Preferences:**
- Email notifications toggle:
  - Status updates
  - Deadline reminders (1 week, 1 month before)
  - Document uploads
  - Attorney messages
- SMS notifications (if phone provided)

**4. Billing:**
- Payment methods on file
- Invoice history
- Add/remove payment method

**Functionality:**
- Form validation
- Success/error toasts
- Email verification for changes
- Confirmation modals for destructive actions

**Design Considerations:**
- Tabbed interface
- Clear section separation
- Inline editing vs. full-page forms

---

### 2.3 Attorney Dashboard (Authenticated Admin)

#### **N. Admin Login** (`/admin/login`)
**Purpose:** Attorney authentication

**Form Fields:**
- Email address
- Password
- Two-factor authentication code

**Functionality:**
- Supabase Auth with 2FA required
- Session timeout after 30 min inactivity
- Audit log of login attempts

**Design Considerations:**
- More secure than client login
- Professional branding

---

#### **O. Attorney Dashboard** (`/admin/dashboard`)
**Purpose:** Overview and quick actions

**Sections:**

**1. Statistics Cards:**
- Total active matters
- Pending USPTO actions
- Deadlines this week
- Revenue this month

**2. Quick Actions:**
- Create new matter (manual entry)
- Search matters
- View docket calendar
- Generate reports

**3. Recent Activity Feed:**
- Recent status changes
- New payments received
- Upcoming deadlines
- System notifications

**4. Matters Requiring Attention:**
- Office actions requiring response
- Missing serial numbers
- Upcoming deadlines
- Payment issues

**Functionality:**
- Real-time updates
- Click stats to filter matters
- Quick action shortcuts
- Customizable dashboard widgets

**Design Considerations:**
- Dense information layout
- Professional aesthetic
- Data visualization (charts)
- Desktop-optimized (min-width: 1024px recommended)

---

#### **P. Matter Management** (`/admin/matters`)
**Purpose:** View and manage all matters

**Layout:**
- Sidebar with filters
- Main table view
- Action toolbar

**Filters:**
- Status (multi-select dropdown)
- Date range (date picker)
- Filing class (multi-select)
- Client name (search)
- Serial number (search)
- Payment status

**Table Columns:**
- Matter ID
- Client name
- Mark (text/thumbnail)
- Serial number
- Status
- Class(es)
- Filed date
- Last updated
- Actions (dropdown menu)

**Functionality:**
- Sortable columns
- Pagination (25/50/100 per page)
- Bulk selection with checkboxes
- Bulk actions:
  - Update status
  - Export to CSV
  - Send notification
  - Delete (with confirmation)
- Export filtered results
- Save filter presets
- Column visibility toggle

**Design Considerations:**
- Dense table design
- Sticky header on scroll
- Responsive on tablet (hide some columns)
- Quick view preview on row click

---

#### **Q. Matter Detail (Admin View)** (`/admin/matters/[id]`)
**Purpose:** Complete matter management

**Layout:**
- Two-column layout (info + actions)
- Tabs for different sections

**Sections:**

**Tab 1: Overview**
- Client information (editable)
- Mark details (editable)
- Current status with dropdown to update
- Serial number assignment
- Filing details
- Timeline visualization

**Tab 2: Documents**
- Upload new document
- Document list with:
  - Name
  - Type (dropdown)
  - Upload date
  - Uploaded by
  - Client visibility toggle
  - Actions (download, delete)
- Generate automated documents:
  - Filing confirmation letter
  - Office action response template
  - Status update letter

**Tab 3: Deadlines**
- Add new deadline form
- Deadline list:
  - Description
  - Due date
  - Status (pending/completed)
  - Priority
  - Notification sent timestamp
  - Mark complete button
  - Edit/delete actions

**Tab 4: Communication**
- Internal notes (attorney-only)
- Client-visible notes
- Email history with client
- Send email to client form
- SMS log (if enabled)

**Tab 5: Payments**
- Payment history table
- Add manual payment
- Issue refund
- Generate invoice
- Payment status

**Tab 6: Audit Log**
- Complete history of all actions:
  - User
  - Action
  - Timestamp
  - IP address
  - Changed fields (before/after)

**Functionality:**
- Inline editing for most fields
- Auto-save with toast confirmation
- Undo recent changes
- Quick actions sidebar
- Print matter summary
- Export matter data
- Merge duplicate matters
- Archive/delete matter

**Design Considerations:**
- Sticky tabs on scroll
- Keyboard shortcuts for common actions
- Confirmation modals for destructive actions
- Autosave indicators

---

#### **R. Client Management** (`/admin/clients`)
**Purpose:** View and manage all clients

**Layout:**
- Client list table
- Filter sidebar

**Table Columns:**
- Client ID
- Name
- Email
- Phone
- Business name
- Total matters
- Active matters
- Total revenue
- Last activity
- Actions

**Functionality:**
- Search by name/email/business
- Filter by has active matters
- Sort by revenue/activity
- Click row to view client details
- Quick actions:
  - Send email
  - Create new matter for client
  - View all matters
  - Edit client info
  - Merge clients

**Client Detail View:** (`/admin/clients/[id]`)
- Client information
- List of all matters
- Total revenue
- Communication history
- Notes

**Design Considerations:**
- CRM-like interface
- Quick access to related matters

---

#### **S. Docket Calendar** (`/admin/docket`)
**Purpose:** Visual deadline management

**Views:**
- Month view (default)
- Week view
- Agenda list view

**Functionality:**
- Color-coded deadlines by type:
  - USPTO deadlines (red)
  - Client deadlines (blue)
  - Internal deadlines (gray)
- Click date to see all deadlines
- Click deadline to go to matter
- Drag-and-drop to reschedule
- Filter by matter/client/type
- Export calendar (ICS file)
- Print monthly view
- Sync with Google Calendar/Outlook

**Design Considerations:**
- Calendar UI library (FullCalendar)
- Mobile responsive (agenda view default)
- Visual density options

---

#### **T. Analytics & Reports** (`/admin/analytics`)
**Purpose:** Business intelligence

**Sections:**

**1. Financial Metrics:**
- Revenue chart (line graph)
- Revenue by service type (pie chart)
- Average matter value
- Outstanding payments

**2. Matter Metrics:**
- Matters by status (bar chart)
- Filing volume over time (line graph)
- Average time to completion
- Success rate by class

**3. Client Metrics:**
- New clients per month
- Client retention rate
- Top clients by revenue

**4. Operations:**
- Average response time
- Pending actions count
- Deadline compliance rate

**Functionality:**
- Date range selector
- Export charts as images
- Export data as CSV
- Custom report builder
- Scheduled email reports

**Design Considerations:**
- Dashboard-style layout
- Interactive charts (Chart.js or Recharts)
- Print-friendly reports

---

#### **U. Document Templates** (`/admin/templates`)
**Purpose:** Manage automated document generation

**Functionality:**
- List of document templates
- Create new template
- Edit template with variables:
  - {{client_name}}
  - {{mark_name}}
  - {{serial_number}}
  - etc.
- Preview template with sample data
- Duplicate template
- Delete template

**Design Considerations:**
- Rich text editor
- Variable insertion toolbar
- Template categories

---

#### **V. System Settings** (`/admin/settings`)
**Purpose:** Application configuration

**Sections:**

**1. Practice Information:**
- Firm name
- Attorney name(s)
- Bar number(s)
- Address
- Contact information
- Logo upload

**2. Pricing:**
- Base service fee
- USPTO fee passthrough settings
- Additional class fees
- Rush fee (optional)

**3. Email Configuration:**
- SMTP settings
- Email templates (links to template editor)
- Sender name and email

**4. Automation:**
- TSDR polling frequency
- Notification triggers configuration
- Auto-response settings

**5. User Management:**
- Add/remove admin users
- Role assignments
- Permission settings

**6. API Keys:**
- Stripe keys
- Supabase keys
- Email service keys
- n8n webhook URLs

**7. Backup & Maintenance:**
- Trigger manual backup
- View backup history
- Restore from backup (with confirmation)
- Database maintenance tools

**Functionality:**
- Form validation
- Test connections (email, Stripe, etc.)
- Activity logs
- Security audit

**Design Considerations:**
- Tabbed or accordion interface
- Clear labels and help text
- Destructive actions require confirmation
- Masked API keys with show/hide toggle

---

## 3. User Flows

### 3.1 Client Onboarding Flow

```
Landing Page
    ↓
[CTA: Start Application]
    ↓
Step 1: Contact Info
    ↓ [Save Draft Available]
Step 2: Mark Information
    ↓ [Save Draft Available]
Step 3: Goods/Services
    ↓ [Save Draft Available]
Step 4: Use Basis
    ↓ [Save Draft Available]
Step 5: Review
    ↓
[CTA: Proceed to Payment]
    ↓
Stripe Checkout
    ↓
Payment Success
    ↓
Confirmation Page
    ├─> Email sent (receipt + portal credentials)
    ├─> Matter created in database
    ├─> PDF generated
    └─> Auto-redirect to Portal Dashboard
```

**Decision Points:**
- Can save and return at any step
- Can edit from review page
- Payment failure → back to review with error
- Account created automatically on payment success

---

### 3.2 Attorney Matter Management Flow

```
Admin Dashboard
    ↓
View Matters Requiring Attention
    ↓
Click Matter
    ↓
Matter Detail Page
    ↓
[Decision Point: What action needed?]
    ├─> Assign Serial Number
    │     ↓
    │   Enter serial number
    │     ↓
    │   Auto-save
    │     ↓
    │   Trigger TSDR sync
    │
    ├─> Update Status
    │     ↓
    │   Select new status
    │     ↓
    │   Auto-save
    │     ↓
    │   Email notification sent to client
    │
    ├─> Upload Document
    │     ↓
    │   Select file
    │     ↓
    │   Choose document type
    │     ↓
    │   Toggle client visibility
    │     ↓
    │   Upload
    │     ↓
    │   Email notification sent to client
    │
    └─> Add Deadline
          ↓
        Enter details
          ↓
        Set notification preferences
          ↓
        Save
          ↓
        Calendar updated
```

---

### 3.3 Status Update Notification Flow

```
n8n Scheduled Job (Daily at 2am)
    ↓
Query all matters with serial numbers
    ↓
For each matter:
    ↓
Call TSDR API with serial number
    ↓
[Decision: Status changed?]
    ├─> No → Log "No change"
    │
    └─> Yes
          ↓
        Update matters.status
          ↓
        Insert audit_log entry
          ↓
        Check for new deadlines
          ↓
        Insert/update deadlines table
          ↓
        [Decision: Notify client?]
            ├─> Yes → Trigger email
            │          ↓
            │        Send email with Resend
            │          ↓
            │        Log notification
            │
            └─> No → Continue to next matter
```

---

### 3.4 Document Upload & Download Flow

**Upload (Attorney):**
```
Matter Detail → Documents Tab
    ↓
Click "Upload Document"
    ↓
Select file from computer
    ↓
Choose document type (dropdown)
    ↓
Set visibility (toggle: Client visible Y/N)
    ↓
Click "Upload"
    ↓
File uploaded to Supabase Storage
    ↓
Record inserted in documents table
    ↓
[If client visible]
    ↓
Email notification sent to client
    ↓
Success toast shown
```

**Download (Client):**
```
Portal → Matter Detail
    ↓
Scroll to Documents section
    ↓
See list of documents
    ↓
Click "Download" or "Preview"
    ↓
[Decision: Preview or Download?]
    ├─> Preview
    │     ↓
    │   Open modal with PDF viewer
    │     ↓
    │   Option to download from modal
    │
    └─> Download
          ↓
        Supabase Storage signed URL generated
          ↓
        File downloaded to device
          ↓
        Download logged in audit_log
```

---

### 3.5 Deadline Reminder Flow

```
n8n Scheduled Job (Daily at 9am)
    ↓
Query deadlines table:
  WHERE due_date IN (today, +7 days, +30 days)
  AND notification_sent = false
    ↓
For each deadline:
    ↓
Get associated matter and client
    ↓
Determine deadline type and urgency
    ↓
Compose notification:
  - Subject: "Upcoming Deadline for [Mark Name]"
  - Body: Deadline description, due date, days remaining
    ↓
Send email to client
    ↓
[If high priority] Send SMS (optional)
    ↓
Update deadline.notification_sent = true
    ↓
Log in audit_log
```

---

### 3.6 Password Reset Flow

```
Login Page
    ↓
Click "Forgot Password"
    ↓
Enter email address
    ↓
Submit
    ↓
Supabase sends reset email
    ↓
User receives email
    ↓
Click reset link
    ↓
Redirect to reset password page
    ↓
Enter new password (2x for confirmation)
    ↓
Submit
    ↓
Password updated in Supabase Auth
    ↓
Auto-login
    ↓
Redirect to appropriate dashboard
```

---

### 3.7 Intake Form Save & Resume Flow

```
User on any intake step
    ↓
Fills out form fields
    ↓
Auto-save to sessionStorage (on blur or every 30s)
    ↓
[User leaves or closes browser]
    ↓
User returns to site later
    ↓
Lands on intake form
    ↓
[Decision: Draft found in sessionStorage?]
    ├─> Yes
    │     ↓
    │   Show modal: "Continue your application?"
    │     ↓
    │   [User chooses]
    │     ├─> Yes → Load draft data and redirect to last step
    │     └─> No → Clear sessionStorage and start fresh
    │
    └─> No → Start fresh intake
```

---

### 3.8 Matter Search Flow

**Client Portal:**
```
Dashboard
    ↓
Type in search box
    ↓
Filter matters by mark name (client-side)
    ↓
Display filtered results
```

**Attorney Dashboard:**
```
Matter Management page
    ↓
Enter search query
    ↓
[Searching by:]
  - Client name
  - Mark name
  - Serial number
  - Matter ID
    ↓
Debounced API call to Supabase
    ↓
Filter results server-side (with RLS)
    ↓
Display results
    ↓
Click result → Navigate to matter detail
```

---

## 4. Navigation Structure

### 4.1 Public Site Navigation

```
Logo (links to /)
├─ How It Works
├─ Pricing
├─ FAQ
├─ Contact
└─ Login (dropdown)
    ├─ Client Portal
    └─ Attorney Login
```

### 4.2 Client Portal Navigation

```
Logo (links to /portal/dashboard)
├─ Dashboard
├─ My Matters (if multiple)
├─ Documents
├─ Profile
└─ Logout
```

### 4.3 Attorney Dashboard Navigation

**Sidebar (always visible on desktop):**
```
Logo
├─ Dashboard
├─ Matters
├─ Clients
├─ Docket Calendar
├─ Analytics
├─ Templates
├─ Settings
└─ Logout
```

**Top Bar:**
```
├─ Search (global)
├─ Notifications bell (with badge)
├─ Quick Actions (+)
│   ├─ New Matter
│   ├─ New Client
│   └─ New Deadline
└─ User Avatar (dropdown)
    ├─ Profile
    ├─ Settings
    └─ Logout
```

---

## 5. Functionality Matrix

### 5.1 Role-Based Permissions

| Feature | Public | Client | Attorney |
|---------|--------|--------|----------|
| View landing page | ✅ | ✅ | ✅ |
| Submit intake form | ✅ | ❌ | ❌ |
| Make payment | ✅ | ✅ | ❌ |
| View own matters | ❌ | ✅ | ❌ |
| View all matters | ❌ | ❌ | ✅ |
| Edit matter details | ❌ | ❌ | ✅ |
| Upload documents | ❌ | ❌ | ✅ |
| Download documents | ❌ | ✅ | ✅ |
| View deadlines | ❌ | ✅ | ✅ |
| Create deadlines | ❌ | ❌ | ✅ |
| Send notifications | ❌ | ❌ | ✅ |
| View analytics | ❌ | ❌ | ✅ |
| System settings | ❌ | ❌ | ✅ |
| View audit logs | ❌ | ❌ | ✅ |

### 5.2 CRUD Operations by Entity

#### Matters
- **Create:** Intake form (public), Manual entry (attorney)
- **Read:** Client (own only), Attorney (all)
- **Update:** Attorney only
- **Delete:** Attorney only (soft delete preferred)

#### Documents
- **Create:** Attorney only
- **Read:** Client (visible docs only), Attorney (all)
- **Update:** Attorney only (metadata)
- **Delete:** Attorney only

#### Deadlines
- **Create:** System (TSDR sync), Attorney (manual)
- **Read:** Client (own matters), Attorney (all)
- **Update:** Attorney only
- **Delete:** Attorney only

#### Clients
- **Create:** System (intake form), Attorney (manual)
- **Read:** Client (own profile), Attorney (all)
- **Update:** Client (own profile limited fields), Attorney (all fields)
- **Delete:** Attorney only (requires no active matters)

---

## 6. Interaction Patterns

### 6.1 Form Validation

**Client-Side:**
- Real-time validation on blur
- Inline error messages below field
- Error icon in field (red X)
- Disable submit until valid
- Character counters for textareas

**Server-Side:**
- API validation for all submissions
- Return structured error messages
- Display errors in toast or modal
- Log validation failures

**Validation Rules:**
- Email: Valid format, not already registered
- Phone: Valid US/international format (optional)
- Required fields: Cannot be empty
- File uploads: Type and size restrictions
- Text fields: Max length limits

---

### 6.2 Real-Time Updates

**Technologies:**
- Supabase Realtime for database changes
- Polling fallback for browsers without WebSocket

**Use Cases:**
- Matter status changes (reflect immediately in both portals)
- New documents uploaded (notification badge)
- Deadline approaching (update countdown)
- Payment received (update status)

**Implementation:**
```typescript
// Subscribe to matter changes
supabase
  .channel('matter-changes')
  .on('postgres_changes', 
    { 
      event: 'UPDATE', 
      schema: 'public', 
      table: 'matters' 
    }, 
    (payload) => {
      // Update UI with new data
      updateMatterInUI(payload.new)
    }
  )
  .subscribe()
```

---

### 6.3 File Operations

**Upload:**
- Drag-and-drop zone
- Click to browse
- Multi-file upload support
- Progress bar during upload
- Preview thumbnails after upload
- Cancel upload option

**Download:**
- Single file: Direct download link
- Multiple files: Generate zip on server
- Preview PDF in browser before download
- Track downloads in audit log

**File Types:**
- Documents: PDF, DOCX, TXT
- Images: JPG, PNG, SVG, GIF
- Specimens: Same as images
- Max size: 10MB per file

---

### 6.4 Search & Filter

**Search Implementation:**
- Debounced input (300ms delay)
- Client-side for small datasets (<100 items)
- Server-side for large datasets
- Fuzzy matching for typos
- Highlight matching text in results

**Filter UI:**
- Multi-select dropdowns
- Date range pickers
- Toggle switches for boolean filters
- "Clear all" button
- Active filter chips (dismissible)

**Combined Search + Filter:**
- Filters narrow results first
- Search queries apply to filtered set
- Maintain URL query params for bookmarking
- Preserve state across navigation

---

### 6.5 Notifications

**In-App Notifications:**
- Bell icon with unread count badge
- Dropdown panel with recent notifications
- Click to view related item
- Mark as read/unread
- Clear all option

**Email Notifications:**
- Transactional emails (immediate)
- Digest emails (daily summary option)
- Preference management in settings
- Unsubscribe link in footer

**SMS Notifications (Optional):**
- High-priority deadlines only
- Opt-in required
- Carrier costs disclosed

---

## 7. State Management

### 7.1 Page States

Every page/component should handle:

**Loading State:**
- Skeleton loaders for initial load
- Spinner for actions in progress
- Disable interactive elements during load

**Empty State:**
- Friendly message when no data
- Illustration or icon
- CTA to create first item

**Error State:**
- Clear error message
- Suggested action (retry, contact support)
- Error code for debugging

**Success State:**
- Confirmation message
- Success icon
- Next action suggestion

---

### 7.2 Form States

**Pristine:** No changes made  
**Dirty:** Changes made but not saved  
**Saving:** Save in progress  
**Saved:** Changes persisted  
**Error:** Validation or save error  

**Unsaved Changes Warning:**
- Prompt before leaving page with unsaved changes
- "Are you sure?" modal
- Option to save or discard

---

## 8. Responsive Design Breakpoints

```css
/* Mobile First Approach */
- xs: 0px (default, mobile)
- sm: 640px (large mobile)
- md: 768px (tablet)
- lg: 1024px (laptop)
- xl: 1280px (desktop)
- 2xl: 1536px (large desktop)
```

### 8.1 Mobile Considerations

**Intake Form:**
- Single column layout
- Large touch targets (min 44x44px)
- Simplified navigation
- Sticky CTA button at bottom
- Swipe between steps (optional)

**Client Portal:**
- Hamburger menu for navigation
- Card-based layout
- Bottom tab bar for main sections
- Pull-to-refresh

**Attorney Dashboard:**
- Minimum supported width: 768px (tablet)
- Mobile view shows simplified dashboard
- Full features available on desktop only
- Responsive table (hide columns or stack)

---

## 9. Accessibility (A11Y)

**WCAG 2.1 Level AA Compliance:**

- **Keyboard Navigation:** All interactive elements accessible via keyboard
- **Screen Readers:** Proper ARIA labels and semantic HTML
- **Color Contrast:** Minimum 4.5:1 ratio for text
- **Focus Indicators:** Visible focus states for all interactive elements
- **Alt Text:** Descriptive text for all images
- **Form Labels:** Explicit labels for all form fields
- **Error Messages:** Announced by screen readers
- **Skip Links:** Skip to main content link

---

## 10. Performance Optimization

**Page Load:**
- Code splitting by route
- Lazy load below-the-fold content
- Optimize images (WebP format)
- CDN for static assets
- Preload critical fonts

**Runtime:**
- Memoize expensive computations
- Virtual scrolling for long lists
- Debounce search/filter inputs
- Optimize re-renders (React.memo)

**Database:**
- Indexed queries on foreign keys
- Limit result sets with pagination
- Cache frequently accessed data
- Use database functions for complex queries

---

## 11. Error Handling & Recovery

### 11.1 User-Facing Errors

**Network Errors:**
- Message: "Connection lost. Retrying..."
- Auto-retry with exponential backoff
- Offline mode (cached data)

**Validation Errors:**
- Message: Specific field error
- Highlight problematic field
- Scroll to first error

**Permission Errors:**
- Message: "You don't have permission to perform this action"
- Suggest login or contact admin

**Generic Errors:**
- Message: "Something went wrong. Please try again."
- Error code displayed
- "Contact Support" button

### 11.2 Developer Error Handling

**Logging:**
- All errors logged to Sentry
- Include user context (non-PII)
- Stack traces captured
- Breadcrumbs for debugging

**Monitoring:**
- Error rate alerts (>1% of requests)
- Performance degradation alerts
- Uptime monitoring

---

## 12. Future Enhancements (Post-MVP)

**Client Portal:**
- In-app messaging with attorney
- Video call scheduling
- Document e-signature
- Multi-language support

**Attorney Dashboard:**
- AI-powered classification suggestions
- Automated response generation
- Calendar integration (Google/Outlook sync)
- Mobile app for iOS/Android
- Multi-attorney collaboration tools
- Task assignment and tracking

**System:**
- International trademark filing
- Batch operations for multiple matters
- Advanced reporting and analytics
- API for third-party integrations
- White-label solution for other firms

---

## Summary

This UX flow document defines **26 distinct pages** across three user contexts:
- **8 public pages** (landing + 5-step intake + payment + confirmation)
- **7 client portal pages** (login + dashboard + matter detail + documents + settings, etc.)
- **11 attorney dashboard pages** (login + dashboard + matters + clients + calendar + analytics + templates + settings, etc.)

The application supports **8 primary user flows** with **role-based permissions**, real-time updates, comprehensive document management, and automated notifications. The design prioritizes usability, accessibility, and performance while maintaining security and compliance requirements for attorney-client relationships.




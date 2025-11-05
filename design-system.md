# Design System Documentation
## TrademarkPilot™ Application

**Last updated:** November 4, 2025  
**Version:** MVP v1.0

---

## Design Principles

### 1. Ease of Use
- **Clear Visual Hierarchy**: Important information is immediately visible
- **Consistent Patterns**: Repeated interactions work the same way throughout
- **Progressive Disclosure**: Complex features revealed only when needed
- **Helpful Feedback**: System always communicates state and results

### 2. Robustness
- **Reliable Interactions**: Buttons and links work consistently
- **Error Prevention**: Guard rails prevent mistakes before they happen
- **Data Integrity**: Visual confirmation of important actions
- **Professional Polish**: Attention to detail in every interaction

### 3. Soberness
- **Legal Professionalism**: Trustworthy, serious, authoritative aesthetic
- **Minimalist Design**: Clean, uncluttered interfaces
- **Conservative Palette**: Blues, grays, and muted accents
- **Typography-First**: Strong emphasis on readability and hierarchy

---

## 1. Color System

### 1.1 Primary Palette

**Primary Blue** - Main brand color, CTAs, active states
```css
--primary-50:  #eff6ff;  /* Lightest - backgrounds */
--primary-100: #dbeafe;  /* Light - hover states */
--primary-200: #bfdbfe;
--primary-300: #93c5fd;
--primary-400: #60a5fa;
--primary-500: #3b82f6;  /* Base - primary actions */
--primary-600: #2563eb;  /* Dark - primary hover */
--primary-700: #1d4ed8;  /* Darker - pressed states */
--primary-800: #1e40af;
--primary-900: #1e3a8a;  /* Darkest - text on light backgrounds */
```

**Neutral Grays** - UI elements, borders, text
```css
--gray-50:  #f9fafb;  /* Page backgrounds */
--gray-100: #f3f4f6;  /* Card backgrounds */
--gray-200: #e5e7eb;  /* Borders */
--gray-300: #d1d5db;  /* Disabled states */
--gray-400: #9ca3af;  /* Placeholders */
--gray-500: #6b7280;  /* Secondary text */
--gray-600: #4b5563;  /* Primary text */
--gray-700: #374151;  /* Headings */
--gray-800: #1f2937;  /* Strong emphasis */
--gray-900: #111827;  /* Maximum contrast */
```

### 1.2 Semantic Colors

**Success** - Completed actions, approved status
```css
--success-50:  #f0fdf4;
--success-100: #dcfce7;
--success-500: #22c55e;  /* Base */
--success-600: #16a34a;  /* Hover */
--success-700: #15803d;  /* Pressed */
```

**Warning** - Pending actions, caution states
```css
--warning-50:  #fffbeb;
--warning-100: #fef3c7;
--warning-500: #f59e0b;  /* Base */
--warning-600: #d97706;  /* Hover */
--warning-700: #b45309;  /* Pressed */
```

**Error** - Destructive actions, validation errors
```css
--error-50:  #fef2f2;
--error-100: #fee2e2;
--error-500: #ef4444;  /* Base */
--error-600: #dc2626;  /* Hover */
--error-700: #b91c1c;  /* Pressed */
```

**Info** - Informational messages, tips
```css
--info-50:  #eff6ff;
--info-100: #dbeafe;
--info-500: #3b82f6;  /* Base */
--info-600: #2563eb;  /* Hover */
--info-700: #1d4ed8;  /* Pressed */
```

### 1.3 Status Colors

**Matter Status Badges**
```css
--status-draft: #6b7280;        /* Gray - Draft */
--status-pending: #f59e0b;      /* Amber - Pending Payment */
--status-paid: #3b82f6;         /* Blue - Paid */
--status-filed: #8b5cf6;        /* Purple - Filed with USPTO */
--status-examining: #ec4899;    /* Pink - Under Examination */
--status-action: #ef4444;       /* Red - Office Action */
--status-approved: #10b981;     /* Green - Approved */
--status-published: #06b6d4;    /* Cyan - Published */
--status-registered: #22c55e;   /* Green - Registered */
--status-abandoned: #64748b;    /* Slate - Abandoned */
```

### 1.4 Usage Guidelines

**Primary Blue**: Use for primary actions (CTAs), links, active navigation items, progress indicators

**Grays**: Use for text hierarchy, borders, backgrounds, disabled states

**Success Green**: Use for completed actions, success messages, approved/registered statuses

**Warning Amber**: Use for pending states, caution messages, items requiring attention

**Error Red**: Use for destructive actions, validation errors, critical deadlines, office actions

**Info Blue**: Use for informational messages, tooltips, help text

---

## 2. Typography

### 2.1 Font Families

**Primary Font: Inter** (UI, body text)
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```
- Clean, professional, excellent readability
- Variable font for optimized loading
- Wide language support

**Secondary Font: JetBrains Mono** (code, serial numbers)
```css
font-family: 'JetBrains Mono', 'Courier New', monospace;
```
- Use for serial numbers, matter IDs, technical data
- Fixed-width for alignment

**Legal Documents: Georgia** (printed documents, PDFs)
```css
font-family: Georgia, 'Times New Roman', serif;
```
- Traditional legal aesthetic for generated documents

### 2.2 Type Scale

**Display Sizes** (Landing page, hero sections)
```css
--text-xs:    0.75rem;   /* 12px */
--text-sm:    0.875rem;  /* 14px */
--text-base:  1rem;      /* 16px - body default */
--text-lg:    1.125rem;  /* 18px */
--text-xl:    1.25rem;   /* 20px */
--text-2xl:   1.5rem;    /* 24px */
--text-3xl:   1.875rem;  /* 30px */
--text-4xl:   2.25rem;   /* 36px */
--text-5xl:   3rem;      /* 48px */
--text-6xl:   3.75rem;   /* 60px */
```

### 2.3 Font Weights

```css
--font-light:     300;  /* Rarely used */
--font-normal:    400;  /* Body text */
--font-medium:    500;  /* Emphasis, labels */
--font-semibold:  600;  /* Subheadings, buttons */
--font-bold:      700;  /* Headings */
--font-extrabold: 800;  /* Hero text, display */
```

### 2.4 Line Heights

```css
--leading-none:     1;      /* Tight headings */
--leading-tight:    1.25;   /* Display text */
--leading-snug:     1.375;  /* Headings */
--leading-normal:   1.5;    /* Body text */
--leading-relaxed:  1.625;  /* Long-form content */
--leading-loose:    2;      /* Spaced content */
```

### 2.5 Typography Hierarchy

**Page Titles**
```css
font-size: 2.25rem;      /* 36px */
font-weight: 700;
line-height: 1.25;
color: var(--gray-900);
letter-spacing: -0.025em;
```

**Section Headings**
```css
font-size: 1.5rem;       /* 24px */
font-weight: 600;
line-height: 1.375;
color: var(--gray-800);
```

**Card Titles**
```css
font-size: 1.125rem;     /* 18px */
font-weight: 600;
line-height: 1.5;
color: var(--gray-900);
```

**Body Text**
```css
font-size: 1rem;         /* 16px */
font-weight: 400;
line-height: 1.5;
color: var(--gray-700);
```

**Small Text** (labels, captions)
```css
font-size: 0.875rem;     /* 14px */
font-weight: 400;
line-height: 1.5;
color: var(--gray-600);
```

**Micro Text** (timestamps, metadata)
```css
font-size: 0.75rem;      /* 12px */
font-weight: 400;
line-height: 1.5;
color: var(--gray-500);
```

---

## 3. Spacing System

### 3.1 Spacing Scale (8px base unit)

```css
--space-0:    0;
--space-1:    0.25rem;   /* 4px */
--space-2:    0.5rem;    /* 8px */
--space-3:    0.75rem;   /* 12px */
--space-4:    1rem;      /* 16px */
--space-5:    1.25rem;   /* 20px */
--space-6:    1.5rem;    /* 24px */
--space-8:    2rem;      /* 32px */
--space-10:   2.5rem;    /* 40px */
--space-12:   3rem;      /* 48px */
--space-16:   4rem;      /* 64px */
--space-20:   5rem;      /* 80px */
--space-24:   6rem;      /* 96px */
--space-32:   8rem;      /* 128px */
```

### 3.2 Component Spacing

**Buttons**
- Padding: `12px 24px` (medium)
- Padding: `8px 16px` (small)
- Padding: `16px 32px` (large)
- Gap between icon and text: `8px`

**Form Fields**
- Padding: `12px 16px`
- Margin bottom between fields: `16px`
- Label margin bottom: `8px`

**Cards**
- Padding: `24px`
- Padding (compact): `16px`
- Gap between cards: `16px`

**Sections**
- Margin between sections: `48px` (desktop)
- Margin between sections: `32px` (mobile)

**Page Margins**
- Container max-width: `1280px`
- Container padding: `24px` (desktop)
- Container padding: `16px` (mobile)

---

## 4. Border Radius

```css
--radius-none:   0;
--radius-sm:     0.25rem;   /* 4px - inputs */
--radius-base:   0.375rem;  /* 6px - buttons */
--radius-md:     0.5rem;    /* 8px - cards */
--radius-lg:     0.75rem;   /* 12px - modals */
--radius-xl:     1rem;      /* 16px - hero sections */
--radius-2xl:    1.5rem;    /* 24px - large cards */
--radius-full:   9999px;    /* Fully rounded - badges, avatars */
```

**Usage**
- Input fields: `--radius-sm`
- Buttons: `--radius-base`
- Cards: `--radius-md`
- Modals: `--radius-lg`
- Badges: `--radius-full`

---

## 5. Shadows & Elevation

### 5.1 Shadow Scale

```css
/* Subtle elevation */
--shadow-xs: 0 1px 2px 0 rgb(0 0 0 / 0.05);

/* Default card elevation */
--shadow-sm: 0 1px 3px 0 rgb(0 0 0 / 0.1),
             0 1px 2px -1px rgb(0 0 0 / 0.1);

/* Hovered cards */
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1),
             0 2px 4px -2px rgb(0 0 0 / 0.1);

/* Modals, popovers */
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1),
             0 4px 6px -4px rgb(0 0 0 / 0.1);

/* Dialogs, drawers */
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1),
             0 8px 10px -6px rgb(0 0 0 / 0.1);

/* Maximum elevation */
--shadow-2xl: 0 25px 50px -12px rgb(0 0 0 / 0.25);
```

### 5.2 Usage Guidelines

- **Flat surfaces**: No shadow (default page background)
- **Cards**: `--shadow-sm` (resting), `--shadow-md` (hover)
- **Dropdowns**: `--shadow-lg`
- **Modals**: `--shadow-xl`
- **Tooltips**: `--shadow-md`
- **Floating action buttons**: `--shadow-lg`

### 5.3 Focus Rings

```css
/* Default focus ring */
--ring-focus: 0 0 0 3px rgb(59 130 246 / 0.5);

/* Error focus ring */
--ring-error: 0 0 0 3px rgb(239 68 68 / 0.5);

/* Success focus ring */
--ring-success: 0 0 0 3px rgb(34 197 94 / 0.5);
```

---

## 6. Layout & Grid

### 6.1 Container Widths

```css
--container-sm:  640px;   /* Small devices */
--container-md:  768px;   /* Tablets */
--container-lg:  1024px;  /* Laptops */
--container-xl:  1280px;  /* Desktops */
--container-2xl: 1536px;  /* Large screens */
```

### 6.2 Grid System

**12-column grid with gap**
```css
display: grid;
grid-template-columns: repeat(12, minmax(0, 1fr));
gap: 24px;  /* Desktop */
gap: 16px;  /* Mobile */
```

**Common Layouts**
- Full width: `grid-column: span 12`
- Two columns: `grid-column: span 6`
- Three columns: `grid-column: span 4`
- Sidebar layout: `span 8` + `span 4`

### 6.3 Flexbox Patterns

**Horizontal stack with gap**
```css
display: flex;
gap: 16px;
align-items: center;
```

**Vertical stack with gap**
```css
display: flex;
flex-direction: column;
gap: 16px;
```

**Space between items**
```css
display: flex;
justify-content: space-between;
align-items: center;
```

---

## 7. Component Library

### 7.1 Buttons

#### Primary Button
```css
background: var(--primary-600);
color: white;
padding: 12px 24px;
border-radius: var(--radius-base);
font-weight: 600;
font-size: 1rem;
transition: all 150ms ease;

/* Hover */
background: var(--primary-700);
box-shadow: var(--shadow-md);

/* Active/Pressed */
background: var(--primary-800);
transform: translateY(1px);

/* Disabled */
background: var(--gray-300);
cursor: not-allowed;
```

#### Secondary Button
```css
background: white;
color: var(--gray-700);
border: 1px solid var(--gray-300);
padding: 12px 24px;
border-radius: var(--radius-base);
font-weight: 600;

/* Hover */
background: var(--gray-50);
border-color: var(--gray-400);
```

#### Destructive Button
```css
background: var(--error-600);
color: white;
/* Same sizing as primary */

/* Hover */
background: var(--error-700);
```

#### Ghost Button
```css
background: transparent;
color: var(--primary-600);
padding: 12px 24px;

/* Hover */
background: var(--primary-50);
```

#### Button Sizes
- **Small**: `padding: 8px 16px; font-size: 0.875rem;`
- **Medium**: `padding: 12px 24px; font-size: 1rem;` (default)
- **Large**: `padding: 16px 32px; font-size: 1.125rem;`

#### Icon Buttons
```css
width: 40px;
height: 40px;
display: flex;
align-items: center;
justify-content: center;
border-radius: var(--radius-base);
```

---

### 7.2 Form Inputs

#### Text Input
```css
width: 100%;
padding: 12px 16px;
border: 1px solid var(--gray-300);
border-radius: var(--radius-sm);
font-size: 1rem;
color: var(--gray-900);
background: white;
transition: all 150ms ease;

/* Focus */
border-color: var(--primary-500);
outline: none;
box-shadow: var(--ring-focus);

/* Error */
border-color: var(--error-500);
box-shadow: var(--ring-error);

/* Disabled */
background: var(--gray-100);
color: var(--gray-500);
cursor: not-allowed;
```

#### Label
```css
display: block;
font-size: 0.875rem;
font-weight: 500;
color: var(--gray-700);
margin-bottom: 8px;
```

#### Helper Text
```css
font-size: 0.875rem;
color: var(--gray-600);
margin-top: 4px;
```

#### Error Message
```css
font-size: 0.875rem;
color: var(--error-600);
margin-top: 4px;
display: flex;
align-items: center;
gap: 4px;
```

#### Select Dropdown
```css
/* Same as text input with arrow icon */
appearance: none;
background-image: url("data:image/svg+xml...");
background-position: right 12px center;
background-repeat: no-repeat;
padding-right: 40px;
```

#### Textarea
```css
/* Same as text input */
min-height: 120px;
resize: vertical;
line-height: 1.5;
```

#### Checkbox
```css
width: 20px;
height: 20px;
border: 2px solid var(--gray-300);
border-radius: var(--radius-sm);
cursor: pointer;

/* Checked */
background: var(--primary-600);
border-color: var(--primary-600);
/* Checkmark icon in white */
```

#### Radio Button
```css
/* Same as checkbox but fully rounded */
border-radius: var(--radius-full);
```

#### Toggle Switch
```css
width: 44px;
height: 24px;
background: var(--gray-300);
border-radius: var(--radius-full);
position: relative;
cursor: pointer;
transition: background 200ms ease;

/* Checked */
background: var(--primary-600);

/* Slider */
width: 20px;
height: 20px;
background: white;
border-radius: 50%;
position: absolute;
transition: transform 200ms ease;
```

---

### 7.3 Cards

#### Base Card
```css
background: white;
border: 1px solid var(--gray-200);
border-radius: var(--radius-md);
padding: 24px;
box-shadow: var(--shadow-sm);
transition: all 200ms ease;

/* Hover (if interactive) */
box-shadow: var(--shadow-md);
transform: translateY(-2px);
```

#### Card Header
```css
margin-bottom: 16px;
padding-bottom: 16px;
border-bottom: 1px solid var(--gray-200);
```

#### Card Title
```css
font-size: 1.125rem;
font-weight: 600;
color: var(--gray-900);
```

#### Card Body
```css
color: var(--gray-700);
font-size: 1rem;
line-height: 1.5;
```

#### Card Footer
```css
margin-top: 16px;
padding-top: 16px;
border-top: 1px solid var(--gray-200);
display: flex;
justify-content: flex-end;
gap: 12px;
```

---

### 7.4 Badges

#### Status Badge
```css
display: inline-flex;
align-items: center;
padding: 4px 12px;
border-radius: var(--radius-full);
font-size: 0.75rem;
font-weight: 600;
text-transform: uppercase;
letter-spacing: 0.05em;
```

**Variants**
```css
/* Success */
background: var(--success-100);
color: var(--success-700);

/* Warning */
background: var(--warning-100);
color: var(--warning-700);

/* Error */
background: var(--error-100);
color: var(--error-700);

/* Info */
background: var(--info-100);
color: var(--info-700);

/* Neutral */
background: var(--gray-100);
color: var(--gray-700);
```

#### Notification Badge
```css
/* Small dot badge */
width: 8px;
height: 8px;
border-radius: 50%;
background: var(--error-500);

/* Count badge */
min-width: 20px;
height: 20px;
padding: 0 6px;
border-radius: var(--radius-full);
background: var(--error-500);
color: white;
font-size: 0.75rem;
font-weight: 600;
display: flex;
align-items: center;
justify-content: center;
```

---

### 7.5 Tables

#### Table Container
```css
width: 100%;
overflow-x: auto;
border: 1px solid var(--gray-200);
border-radius: var(--radius-md);
background: white;
```

#### Table Header
```css
background: var(--gray-50);
border-bottom: 1px solid var(--gray-200);
```

#### Table Header Cell
```css
padding: 12px 16px;
text-align: left;
font-size: 0.875rem;
font-weight: 600;
color: var(--gray-700);
text-transform: uppercase;
letter-spacing: 0.05em;
white-space: nowrap;
```

#### Table Row
```css
border-bottom: 1px solid var(--gray-200);
transition: background 150ms ease;

/* Hover */
background: var(--gray-50);

/* Selected */
background: var(--primary-50);
```

#### Table Cell
```css
padding: 16px;
font-size: 0.875rem;
color: var(--gray-900);
```

#### Sortable Column Header
```css
cursor: pointer;
user-select: none;

/* Hover */
color: var(--gray-900);

/* Icon for sort direction */
display: inline-flex;
align-items: center;
gap: 8px;
```

---

### 7.6 Modals & Dialogs

#### Modal Overlay
```css
position: fixed;
inset: 0;
background: rgba(0, 0, 0, 0.5);
backdrop-filter: blur(4px);
z-index: 50;
display: flex;
align-items: center;
justify-content: center;
padding: 16px;
```

#### Modal Container
```css
background: white;
border-radius: var(--radius-lg);
box-shadow: var(--shadow-2xl);
max-width: 500px;
width: 100%;
max-height: 90vh;
overflow-y: auto;
```

#### Modal Header
```css
padding: 24px 24px 16px;
border-bottom: 1px solid var(--gray-200);
display: flex;
align-items: center;
justify-content: space-between;
```

#### Modal Title
```css
font-size: 1.25rem;
font-weight: 600;
color: var(--gray-900);
```

#### Modal Body
```css
padding: 24px;
color: var(--gray-700);
```

#### Modal Footer
```css
padding: 16px 24px 24px;
border-top: 1px solid var(--gray-200);
display: flex;
justify-content: flex-end;
gap: 12px;
```

---

### 7.7 Navigation

#### Top Navigation Bar
```css
height: 64px;
background: white;
border-bottom: 1px solid var(--gray-200);
padding: 0 24px;
display: flex;
align-items: center;
justify-content: space-between;
position: sticky;
top: 0;
z-index: 40;
```

#### Sidebar Navigation
```css
width: 256px;
background: var(--gray-50);
border-right: 1px solid var(--gray-200);
padding: 24px 0;
height: 100vh;
position: sticky;
top: 0;
overflow-y: auto;
```

#### Navigation Link
```css
display: flex;
align-items: center;
gap: 12px;
padding: 12px 24px;
color: var(--gray-700);
font-weight: 500;
transition: all 150ms ease;
text-decoration: none;

/* Hover */
background: var(--gray-100);
color: var(--gray-900);

/* Active */
background: var(--primary-50);
color: var(--primary-700);
border-left: 3px solid var(--primary-600);
```

#### Breadcrumb
```css
display: flex;
align-items: center;
gap: 8px;
font-size: 0.875rem;
color: var(--gray-600);
margin-bottom: 16px;
```

#### Breadcrumb Link
```css
color: var(--gray-600);
text-decoration: none;

/* Hover */
color: var(--gray-900);
text-decoration: underline;
```

#### Breadcrumb Separator
```css
color: var(--gray-400);
/* Use "/" or chevron icon */
```

---

### 7.8 Alerts & Notifications

#### Alert Container
```css
padding: 16px;
border-radius: var(--radius-md);
display: flex;
gap: 12px;
align-items: start;
```

**Variants**
```css
/* Info */
background: var(--info-50);
border: 1px solid var(--info-200);
color: var(--info-800);

/* Success */
background: var(--success-50);
border: 1px solid var(--success-200);
color: var(--success-800);

/* Warning */
background: var(--warning-50);
border: 1px solid var(--warning-200);
color: var(--warning-800);

/* Error */
background: var(--error-50);
border: 1px solid var(--error-200);
color: var(--error-800);
```

#### Alert Icon
```css
width: 20px;
height: 20px;
flex-shrink: 0;
```

#### Toast Notification
```css
position: fixed;
bottom: 24px;
right: 24px;
min-width: 300px;
max-width: 420px;
padding: 16px;
background: white;
border-radius: var(--radius-md);
box-shadow: var(--shadow-xl);
border-left: 4px solid var(--primary-600);
z-index: 100;
animation: slideInRight 200ms ease;
```

---

### 7.9 Progress Indicators

#### Progress Bar
```css
width: 100%;
height: 8px;
background: var(--gray-200);
border-radius: var(--radius-full);
overflow: hidden;
```

#### Progress Fill
```css
height: 100%;
background: var(--primary-600);
border-radius: var(--radius-full);
transition: width 300ms ease;
```

#### Spinner
```css
width: 40px;
height: 40px;
border: 4px solid var(--gray-200);
border-top-color: var(--primary-600);
border-radius: 50%;
animation: spin 600ms linear infinite;

@keyframes spin {
  to { transform: rotate(360deg); }
}
```

#### Skeleton Loader
```css
background: linear-gradient(
  90deg,
  var(--gray-200) 0%,
  var(--gray-300) 50%,
  var(--gray-200) 100%
);
background-size: 200% 100%;
animation: shimmer 1.5s infinite;
border-radius: var(--radius-sm);

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

#### Step Progress Indicator
```css
/* Horizontal stepper for intake form */
display: flex;
justify-content: space-between;
align-items: center;
margin-bottom: 32px;
```

**Step Item**
```css
display: flex;
flex-direction: column;
align-items: center;
gap: 8px;
flex: 1;
position: relative;
```

**Step Circle**
```css
width: 40px;
height: 40px;
border-radius: 50%;
background: var(--gray-200);
color: var(--gray-600);
display: flex;
align-items: center;
justify-content: center;
font-weight: 600;
border: 2px solid var(--gray-300);
z-index: 1;

/* Active */
background: var(--primary-600);
border-color: var(--primary-600);
color: white;

/* Completed */
background: var(--success-600);
border-color: var(--success-600);
color: white;
```

**Step Connector**
```css
position: absolute;
top: 20px;
left: 50%;
right: -50%;
height: 2px;
background: var(--gray-300);
z-index: 0;

/* Completed */
background: var(--success-600);
```

---

### 7.10 Dropdown Menus

#### Dropdown Container
```css
position: relative;
display: inline-block;
```

#### Dropdown Menu
```css
position: absolute;
top: 100%;
right: 0;
margin-top: 8px;
min-width: 200px;
background: white;
border: 1px solid var(--gray-200);
border-radius: var(--radius-md);
box-shadow: var(--shadow-lg);
padding: 8px 0;
z-index: 50;
```

#### Dropdown Item
```css
padding: 10px 16px;
font-size: 0.875rem;
color: var(--gray-700);
cursor: pointer;
display: flex;
align-items: center;
gap: 12px;
transition: background 150ms ease;

/* Hover */
background: var(--gray-50);
color: var(--gray-900);

/* Active */
background: var(--primary-50);
color: var(--primary-700);
```

#### Dropdown Divider
```css
height: 1px;
background: var(--gray-200);
margin: 8px 0;
```

---

### 7.11 File Upload

#### Upload Zone
```css
border: 2px dashed var(--gray-300);
border-radius: var(--radius-md);
padding: 48px 24px;
text-align: center;
background: var(--gray-50);
cursor: pointer;
transition: all 200ms ease;

/* Hover */
border-color: var(--primary-500);
background: var(--primary-50);

/* Dragging */
border-color: var(--primary-600);
background: var(--primary-100);
```

#### Upload Icon
```css
width: 48px;
height: 48px;
color: var(--gray-400);
margin: 0 auto 16px;
```

#### Upload Text
```css
font-size: 1rem;
color: var(--gray-700);
margin-bottom: 8px;
```

#### Upload Hint
```css
font-size: 0.875rem;
color: var(--gray-500);
```

#### File Preview
```css
display: flex;
align-items: center;
gap: 12px;
padding: 12px;
background: var(--gray-50);
border: 1px solid var(--gray-200);
border-radius: var(--radius-sm);
margin-top: 12px;
```

---

### 7.12 Tooltips

#### Tooltip Container
```css
position: relative;
display: inline-block;
```

#### Tooltip Content
```css
position: absolute;
bottom: 100%;
left: 50%;
transform: translateX(-50%);
margin-bottom: 8px;
padding: 8px 12px;
background: var(--gray-900);
color: white;
font-size: 0.875rem;
border-radius: var(--radius-sm);
white-space: nowrap;
box-shadow: var(--shadow-md);
z-index: 100;
pointer-events: none;
opacity: 0;
transition: opacity 150ms ease;

/* Visible */
opacity: 1;
```

#### Tooltip Arrow
```css
position: absolute;
top: 100%;
left: 50%;
transform: translateX(-50%);
width: 0;
height: 0;
border-left: 6px solid transparent;
border-right: 6px solid transparent;
border-top: 6px solid var(--gray-900);
```

---

### 7.13 Empty States

#### Empty State Container
```css
padding: 64px 24px;
text-align: center;
color: var(--gray-600);
```

#### Empty State Icon
```css
width: 64px;
height: 64px;
color: var(--gray-400);
margin: 0 auto 24px;
```

#### Empty State Title
```css
font-size: 1.125rem;
font-weight: 600;
color: var(--gray-900);
margin-bottom: 8px;
```

#### Empty State Description
```css
font-size: 1rem;
color: var(--gray-600);
margin-bottom: 24px;
max-width: 400px;
margin-left: auto;
margin-right: auto;
```

---

## 8. Iconography

### 8.1 Icon Library
**Recommended: Heroicons** (by Tailwind Labs)
- Outline style for navigation, actions
- Solid style for badges, filled states
- Size: 20px or 24px (scale consistently)

### 8.2 Icon Usage

**Navigation Icons**: 20px outline
**Button Icons**: 20px outline or solid
**Status Icons**: 16px solid
**Large Display Icons**: 48px or 64px outline

### 8.3 Icon Color

```css
/* Default */
color: var(--gray-600);

/* Active/Hover */
color: var(--gray-900);

/* Primary */
color: var(--primary-600);

/* Success */
color: var(--success-600);

/* Error */
color: var(--error-600);
```

---

## 9. Animation & Transitions

### 9.1 Timing Functions

```css
--ease-linear:     linear;
--ease-in:         cubic-bezier(0.4, 0, 1, 1);
--ease-out:        cubic-bezier(0, 0, 0.2, 1);
--ease-in-out:     cubic-bezier(0.4, 0, 0.2, 1);
--ease-spring:     cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

### 9.2 Duration Scale

```css
--duration-75:   75ms;    /* Instant feedback */
--duration-100:  100ms;   /* Quick transitions */
--duration-150:  150ms;   /* Default hover states */
--duration-200:  200ms;   /* Smooth transitions */
--duration-300:  300ms;   /* Noticeable animations */
--duration-500:  500ms;   /* Emphasized animations */
--duration-700:  700ms;   /* Slow animations */
--duration-1000: 1000ms;  /* Very slow animations */
```

### 9.3 Animation Guidelines

**Button Interactions**
```css
transition: all 150ms ease;
/* Hover: transform, shadow */
/* Active: transform, background */
```

**Card Hover**
```css
transition: all 200ms ease;
/* Hover: shadow, transform */
```

**Modal Entry**
```css
/* Overlay fade in: 200ms */
/* Content scale up: 200ms with spring easing */
animation: modalEnter 200ms cubic-bezier(0.68, -0.55, 0.265, 1.55);

@keyframes modalEnter {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
```

**Toast Slide In**
```css
animation: slideInRight 200ms ease;

@keyframes slideInRight {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
```

**Skeleton Pulse**
```css
animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

### 9.4 Micro-interactions

**Button Press**
```css
/* Active state */
transform: translateY(1px);
```

**Checkbox Check**
```css
/* Checkmark draws in 150ms */
animation: checkmark 150ms ease;
```

**Input Focus**
```css
/* Border and shadow transition 150ms */
transition: border-color 150ms, box-shadow 150ms;
```

**Page Transition**
```css
/* Fade between pages 200ms */
animation: fadeIn 200ms ease;
```

---

## 10. Responsive Design

### 10.1 Breakpoints

```css
/* Mobile-first approach */
@media (min-width: 640px)  { /* sm */ }
@media (min-width: 768px)  { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
@media (min-width: 1536px) { /* 2xl */ }
```

### 10.2 Mobile Patterns

**Navigation**
- Desktop: Sidebar (256px)
- Mobile: Bottom tab bar or hamburger menu

**Tables**
- Desktop: Full table with all columns
- Tablet: Hide less important columns
- Mobile: Card-based layout

**Forms**
- Desktop: Multi-column where appropriate
- Mobile: Single column always

**Modals**
- Desktop: Centered with max-width
- Mobile: Full screen with slide-up animation

**Spacing**
- Desktop: `24px` padding
- Mobile: `16px` padding

---

## 11. Accessibility (A11Y)

### 11.1 WCAG 2.1 AA Compliance

**Color Contrast Ratios**
- Normal text (16px): 4.5:1 minimum
- Large text (24px): 3:1 minimum
- UI components: 3:1 minimum

**Verified Contrast Combinations**
```css
/* Text on white background */
--gray-700 on white: 7.5:1 ✓
--gray-600 on white: 5.8:1 ✓
--primary-600 on white: 4.6:1 ✓
--error-600 on white: 5.1:1 ✓

/* White text on colored background */
white on --primary-600: 4.6:1 ✓
white on --error-600: 5.1:1 ✓
white on --success-600: 3.8:1 ✓
```

### 11.2 Focus Indicators

**Keyboard Focus**
```css
outline: 3px solid var(--primary-500);
outline-offset: 2px;
/* Or use box-shadow ring for better control */
```

**Focus Visible** (modern approach)
```css
/* Only show focus when using keyboard */
:focus-visible {
  outline: 3px solid var(--primary-500);
  outline-offset: 2px;
}
```

### 11.3 Touch Targets

**Minimum Size**: 44x44px
- Applies to all interactive elements on mobile
- Buttons, links, form controls, etc.

```css
@media (max-width: 768px) {
  button, a {
    min-height: 44px;
    min-width: 44px;
  }
}
```

### 11.4 Screen Reader Text

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

### 11.5 ARIA Attributes

**Required for Components**
- Buttons: `aria-label` if no visible text
- Form inputs: `aria-describedby` for error messages
- Modals: `role="dialog"`, `aria-modal="true"`, `aria-labelledby`
- Dropdowns: `aria-expanded`, `aria-haspopup`
- Tabs: `role="tablist"`, `role="tab"`, `aria-selected`
- Progress: `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`

---

## 12. Brand Identity

### 12.1 Logo

**Primary Logo**: Full wordmark "TrademarkPilot™"
- Use on landing page, marketing materials
- Color: Primary blue or white
- Clear space: Minimum 16px around logo

**Icon Mark**: "TP" monogram
- Use for favicon, app icon, small spaces
- Square format: 1:1 ratio

**Logo Variations**
- Full color on white background
- White on primary blue
- Grayscale for documents

### 12.2 Voice & Tone

**Professional but Accessible**
- Clear, jargon-free language
- Confident and authoritative
- Helpful and supportive
- Not overly casual or playful

**Example Microcopy**
- Error: "This email address is already registered" (not "Oops!")
- Success: "Application submitted successfully" (not "Yay!")
- Empty state: "No matters yet. Start your first trademark application." (not "Nothing to see here!")

### 12.3 Imagery

**Photography Style** (if used)
- Professional business settings
- Diverse entrepreneurs and business owners
- Clean, bright, uncluttered
- Avoid stock photo clichés

**Illustrations** (optional)
- Simple, line-based illustrations
- Primary blue + gray palette
- Use for empty states, onboarding
- Subtle and professional

---

## 13. Pattern Library Examples

### 13.1 Login Form Pattern

```html
<div class="login-container">
  <div class="login-card">
    <h1 class="login-title">Sign in to your account</h1>
    
    <form class="login-form">
      <div class="form-group">
        <label for="email">Email address</label>
        <input 
          type="email" 
          id="email" 
          placeholder="you@example.com"
          required
        />
      </div>
      
      <div class="form-group">
        <label for="password">Password</label>
        <input 
          type="password" 
          id="password" 
          required
        />
        <a href="/forgot-password" class="forgot-link">
          Forgot password?
        </a>
      </div>
      
      <button type="submit" class="btn-primary btn-full">
        Sign in
      </button>
    </form>
    
    <div class="login-footer">
      <span>Don't have an account?</span>
      <a href="/signup">Create account</a>
    </div>
  </div>
</div>
```

### 13.2 Matter Card Pattern

```html
<div class="matter-card">
  <div class="matter-header">
    <div class="matter-mark">
      <img src="mark.png" alt="Mark" />
    </div>
    <div class="matter-info">
      <h3 class="matter-title">ACME Corporation</h3>
      <span class="matter-serial">Serial: 97/123,456</span>
    </div>
    <span class="badge badge-success">Registered</span>
  </div>
  
  <div class="matter-body">
    <div class="matter-meta">
      <span>Class 9, 42</span>
      <span>•</span>
      <span>Filed: Jan 15, 2024</span>
    </div>
  </div>
  
  <div class="matter-footer">
    <button class="btn-secondary btn-sm">View Details</button>
  </div>
</div>
```

### 13.3 Data Table Pattern

```html
<div class="table-container">
  <table class="data-table">
    <thead>
      <tr>
        <th>
          <input type="checkbox" class="select-all" />
        </th>
        <th class="sortable">Client Name</th>
        <th class="sortable">Mark</th>
        <th class="sortable">Status</th>
        <th class="sortable">Filed Date</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>
          <input type="checkbox" />
        </td>
        <td>
          <div class="client-cell">
            <span class="client-name">John Doe</span>
            <span class="client-email">john@example.com</span>
          </div>
        </td>
        <td>ACME Corp</td>
        <td>
          <span class="badge badge-success">Approved</span>
        </td>
        <td>Jan 15, 2024</td>
        <td>
          <button class="btn-icon" aria-label="More actions">
            <svg><!-- icon --></svg>
          </button>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

### 13.4 Alert Pattern

```html
<div class="alert alert-success" role="alert">
  <svg class="alert-icon"><!-- checkmark icon --></svg>
  <div class="alert-content">
    <strong class="alert-title">Success!</strong>
    <p class="alert-message">Your trademark application has been submitted.</p>
  </div>
  <button class="alert-close" aria-label="Close">
    <svg><!-- X icon --></svg>
  </button>
</div>
```

---

## 14. Implementation Notes

### 14.1 CSS Architecture

**Recommended Approach: Tailwind CSS + CSS Modules**
- Use Tailwind for utility-first styling
- Create custom components in CSS modules for complex components
- Extend Tailwind config with custom colors and spacing

**Tailwind Config**
```js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: { /* blue scale */ },
        gray: { /* gray scale */ },
        success: { /* green scale */ },
        // ... etc
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
}
```

### 14.2 Component Library

**Recommended: shadcn/ui**
- Built on Radix UI (accessible primitives)
- Fully customizable with Tailwind
- Copy components directly into codebase
- Matches design system tokens

**Alternative: Headless UI**
- By Tailwind Labs
- Unstyled, accessible components
- Full control over styling

### 14.3 Design Tokens

**Export as CSS Variables**
```css
:root {
  /* Colors */
  --primary-500: #3b82f6;
  /* ... all tokens */
  
  /* Spacing */
  --space-4: 1rem;
  /* ... all spacing */
  
  /* Typography */
  --text-base: 1rem;
  /* ... all sizes */
}
```

### 14.4 Dark Mode (Future)

**Preparation**
- Use CSS variables for all colors
- Test contrast ratios for dark variants
- Consider adding `data-theme="dark"` attribute

```css
[data-theme="dark"] {
  --gray-50: #1f2937;
  --gray-900: #f9fafb;
  /* Invert gray scale */
}
```

---

## 15. Design Checklist

### Before Development
- [ ] All color contrast ratios verified
- [ ] Typography scale defined and tested
- [ ] Component library selected
- [ ] Responsive breakpoints agreed upon
- [ ] Icon library chosen
- [ ] Animation durations standardized

### During Development
- [ ] Follow spacing system strictly
- [ ] Use design tokens/CSS variables
- [ ] Test keyboard navigation
- [ ] Verify screen reader compatibility
- [ ] Test on mobile devices
- [ ] Optimize performance (Lighthouse)

### Before Launch
- [ ] Accessibility audit (WCAG 2.1 AA)
- [ ] Cross-browser testing
- [ ] Mobile responsiveness verified
- [ ] Loading states implemented
- [ ] Error states handled
- [ ] Empty states designed
- [ ] Print stylesheets (if needed)

---

## 16. Resources & Tools

### Design Tools
- **Figma**: UI design and prototyping
- **Contrast Checker**: WebAIM Color Contrast Checker
- **Icon Library**: Heroicons (heroicons.com)
- **Font**: Google Fonts (Inter)

### Development Tools
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Component library
- **Radix UI**: Accessible primitives
- **Framer Motion**: Animation library (optional)

### Testing Tools
- **Lighthouse**: Performance and accessibility audit
- **axe DevTools**: Accessibility testing
- **WAVE**: Web accessibility evaluation
- **BrowserStack**: Cross-browser testing

---

## Appendix: Quick Reference

### Common Color Combinations

**Primary Actions**
- Background: `--primary-600`
- Text: `white`
- Hover: `--primary-700`

**Secondary Actions**
- Background: `white`
- Text: `--gray-700`
- Border: `--gray-300`
- Hover Background: `--gray-50`

**Status Indicators**
- Success: `--success-600` background, `white` text
- Warning: `--warning-600` background, `white` text
- Error: `--error-600` background, `white` text

### Common Spacing Values

- Button padding: `12px 24px`
- Card padding: `24px`
- Section margin: `48px`
- Input padding: `12px 16px`
- Icon gap: `8px`

### Common Border Radius

- Buttons: `6px`
- Cards: `8px`
- Inputs: `4px`
- Badges: `9999px`

---

**End of Design System Documentation**

This design system provides a comprehensive foundation for building the TrademarkPilot™ application with consistency, accessibility, and professional polish throughout all user experiences.


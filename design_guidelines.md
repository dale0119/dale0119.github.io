# Design Guidelines: Personal Life Journal Website

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern personal blogs (Notion, Medium) combined with kawaii/cute design aesthetics popular in East Asian web design (e.g., LINE, Kakao). The design balances playful whimsy with content readability.

## Core Design Principles
1. **Welcoming & Personal**: Create an inviting space that feels like a personal diary
2. **Playful Sophistication**: Cute elements without compromising usability
3. **Content-First**: Diary entries should be highly readable
4. **Approachable**: Friendly interface for visitors to explore

---

## Typography System

**Font Families** (via Google Fonts CDN):
- **Primary**: 'Nunito' (rounded, friendly sans-serif for headings and UI)
- **Body**: 'Inter' (clean, readable for diary content)
- **Accent**: 'Caveat' or 'Patrick Hand' (handwritten feel for personal touches)

**Type Scale**:
- Hero/Page Titles: text-5xl to text-6xl, font-bold
- Section Headers: text-3xl to text-4xl, font-bold
- Card Titles: text-xl to text-2xl, font-semibold
- Body Text: text-base to text-lg, font-normal
- Meta Info: text-sm, font-medium

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16**
- Tight spacing: p-2, gap-2 (within components)
- Standard spacing: p-4, gap-4, m-6 (cards, sections)
- Generous spacing: p-8, py-12, py-16 (between major sections)

**Container Strategy**:
- Max width: max-w-5xl for main content area
- Full-width sections with inner max-w-6xl containers
- Diary entries: max-w-3xl for optimal reading

**Grid Patterns**:
- Diary cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Mobile-first: Always single column on mobile

---

## Component Library

### Header/Navigation
- Sticky header with playful brand name/logo area
- Navigation items with rounded hover states
- Inline social links (decorative icons)
- Include subtle decorative elements (stars, hearts via icon library)

### Hero Section
**Layout**: Asymmetric split layout
- **Left side**: Large friendly greeting, name in oversized typography, brief tagline, CTA button ("探索我的日記" / Explore My Diary)
- **Right side**: Illustrated character or cute photo with decorative floating elements
- Include fun micro-details: doodle-style underlines, small decorative shapes
- Height: min-h-screen with proper content centering

**Image Specification**:
- Single large hero image: Cute illustrated character or friendly portrait photo
- Style: Soft, approachable, cartoon-like if illustrated
- Placement: Right 40-50% of hero section
- Decorative elements: Small icons (stars, hearts, clouds) scattered around image using absolute positioning

### About/Introduction Section
- Full-width section with centered content
- Profile card featuring: rounded photo/avatar, name in decorative typography, self-introduction text
- Fun fact cards or personality traits in a horizontal scrolling row or grid
- Icons from Heroicons (outline style) for personality traits

### Diary Grid Section
**Layout**: Masonry-style or standard grid of diary cards
- Each card includes: decorative rounded corners (rounded-2xl), date badge, title preview, snippet, "Read More" link
- Hover effect: Gentle lift (transform translate-y)
- Empty state: Cute illustration with encouraging message

### Diary Entry Detail Page
- Wide margins for comfortable reading
- Title with decorative element or emoji
- Date and mood indicator
- Body text with generous line-height (leading-relaxed to leading-loose)
- Navigation: Previous/Next diary entries at bottom
- Back button to diary list

### Footer
- Simple, centered layout
- Social media icons (Heroicons)
- Copyright/year
- Decorative wave divider at top
- Small encouraging message ("謝謝你來看我！" / Thanks for visiting!)

---

## Decorative Elements

**Shapes & Patterns**:
- Rounded corners throughout: rounded-xl, rounded-2xl, rounded-full
- Soft shadows: shadow-sm, shadow-md, shadow-lg
- Playful borders: border-2 to border-4 with rounded corners
- Decorative blobs/shapes using CSS clip-path or SVG backgrounds

**Icon Usage** (Heroicons outline):
- Heart, Star, Sparkles for decorative accents
- Calendar, Book, Pen for diary-related icons
- User, Home for navigation
- Use sparingly but consistently

**Cute Elements**:
- Small decorative corner flourishes on cards
- Subtle pattern backgrounds (dots, waves) at low opacity
- Rounded button shapes with generous padding (px-6 py-3)
- Badge styles for dates/tags with rounded-full

---

## Interactive States

**Buttons**:
- Primary CTA: Large, rounded-full, shadow-md with transform scale on hover
- Secondary: Outlined with rounded borders
- All buttons: px-6 py-3 minimum, font-semibold

**Cards**:
- Hover: Subtle lift (hover:-translate-y-1), shadow increase
- Transition: transition-all duration-300

**Links**:
- Underline decoration with rounded effect
- Hover: Slight shift or color change

**Forms** (if adding diary entries):
- Rounded inputs (rounded-lg)
- Generous padding: p-4
- Friendly placeholder text
- Submit button matches primary CTA style

---

## Animations
Use **minimally** for charm:
- Gentle fade-ins on page load for hero elements
- Hover scale/lift on cards and buttons only
- No automatic carousels or distracting motion

---

## Accessibility
- All interactive elements have clear focus states (ring-2 ring-offset-2)
- Sufficient contrast for all text
- Semantic HTML structure
- Alt text for all decorative images

---

## Images

**Hero Image**: 
- Single large illustration or friendly portrait photo
- Placement: Right side of hero section (40-50% width)
- Style: Cute, cartoon-like if illustrated; warm and approachable if photo
- Decorative overlay: Small floating icons (stars, hearts, clouds) positioned absolutely around the image

**About Section Image**:
- Profile photo: Rounded-full, medium size (w-32 to w-48)
- Style: Friendly, approachable

**Diary Cards**:
- Optional small thumbnail images if diary entries include photos
- Always rounded corners matching card style

---

This design creates a **warm, inviting personal space** that feels like stepping into someone's friendly, creative diary while maintaining excellent readability and usability.
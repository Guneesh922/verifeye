# VerifEye Mobile App Design

## Overview
VerifEye is a mobile-first platform designed to help users identify fake viral images, especially in conflict zones. The app prioritizes rapid image verification, educational content, and community-driven fact-checking.

## Screen List

1. **Home Feed** — Curated stream of verified images and trending fake alerts
2. **Image Verification** — Upload or paste image URL for AI-powered analysis
3. **Verification Results** — Detailed breakdown of AI analysis, reverse search results, and metadata
4. **Conflict Map** — Geographic visualization of verified vs. unverified reports
5. **Trending Fakes** — Database of recently debunked viral images
6. **Submit Report** — Community-driven reporting of suspected fake images
7. **Onboarding** — Introduction to app features and verification techniques
8. **Settings** — Theme, notifications, language preferences

## Primary Content and Functionality

### Home Feed
- **Content**: Carousel of verified images from trusted sources (AP, Reuters, AFP), followed by a list of recent "Fake Alerts"
- **Functionality**: 
  - Tap image card to view full details
  - Swipe to dismiss cards
  - Pull-to-refresh for latest updates
  - Filter by conflict zone or image type

### Image Verification
- **Content**: Large upload area with drag-and-drop support, or paste URL field
- **Functionality**:
  - Camera button to capture photo directly
  - Gallery picker to select from device
  - URL input for web-based images
  - Real-time processing indicator

### Verification Results
- **Content**: 
  - AI confidence score (0-100%)
  - Visual analysis breakdown (lighting, text, artifacts)
  - Reverse image search results with source links
  - Metadata display (EXIF, creation date)
  - Community reports on the same image
- **Functionality**:
  - Share results via social media or messaging
  - Report as incorrect analysis
  - Save to personal verification history
  - View similar images

### Conflict Map
- **Content**: Interactive map with markers for verified images and unverified reports
- **Functionality**:
  - Tap marker to view image details
  - Filter by conflict zone, date range, verification status
  - Heatmap showing concentration of fakes vs. verified content
  - Timeline scrubber to view historical data

### Trending Fakes
- **Content**: List of recently debunked images with before/after comparisons
- **Functionality**:
  - Sort by date, region, or impact
  - View full fact-check article
  - See how many times shared (social media metrics)
  - Report new sightings

### Submit Report
- **Content**: Form to report suspected fake images
- **Functionality**:
  - Upload image and provide context
  - Select conflict zone and image type
  - Add notes and source links
  - Submit for expert review

### Onboarding
- **Content**: 3-4 screens introducing verification techniques
- **Functionality**:
  - Swipe through educational slides
  - Interactive examples of red flags
  - Skip or complete option

## Key User Flows

### Flow 1: Quick Image Verification
1. User opens app → Home Feed
2. Taps "Verify Image" button
3. Selects image from camera/gallery/URL
4. App processes image (2-5 seconds)
5. Results screen shows AI analysis + reverse search
6. User shares results or saves to history

### Flow 2: Browse Trending Fakes
1. User opens app → Home Feed
2. Scrolls down to "Trending Fakes" section
3. Taps a fake alert card
4. Views full fact-check with before/after images
5. Taps "Report New Sighting" to contribute

### Flow 3: Explore Conflict Map
1. User opens app → Conflict Map tab
2. Zooms into specific region
3. Taps marker to view image details
4. Filters by date range (e.g., last 24 hours)
5. Sees concentration of fakes vs. verified content

### Flow 4: Submit Suspected Fake
1. User finds suspicious image on social media
2. Opens VerifEye → Submit Report
3. Uploads image and provides context
4. Selects conflict zone and image category
5. Submits for expert review
6. Receives notification when reviewed

## Color Choices

**Brand Colors** (reflecting trust, verification, and urgency):
- **Primary**: `#1E40AF` (Deep Blue) — Trust, verification, authority
- **Secondary**: `#DC2626` (Red) — Alert, fake, warning
- **Success**: `#16A34A` (Green) — Verified, authentic
- **Warning**: `#EA580C` (Orange) — Uncertain, needs review
- **Background**: `#FFFFFF` (Light) / `#0F172A` (Dark)
- **Surface**: `#F1F5F9` (Light) / `#1E293B` (Dark)
- **Text**: `#0F172A` (Light) / `#F1F5F9` (Dark)
- **Muted**: `#64748B` (Gray) — Secondary text, disabled states

**Visual Hierarchy**:
- Verified images: Green border/badge
- Suspected fakes: Red border/warning icon
- Uncertain: Orange/yellow indicator
- Trending alerts: Prominent card with large image

## Interaction Patterns

- **Primary Actions**: Buttons with blue background (verification, submit)
- **Destructive Actions**: Red buttons (delete, report as spam)
- **Secondary Actions**: Outlined buttons or text links
- **Feedback**: Haptic feedback on button press, loading spinners during processing
- **Gestures**: Swipe to dismiss, pull-to-refresh, pinch-to-zoom on maps

## Accessibility

- Minimum touch target size: 48x48 dp
- Color contrast ratio: 4.5:1 for text
- Alt text for all images
- Screen reader support for complex components (map, charts)
- Text size adjustable up to 200%

# Design System — KOPI RUANG

> **Direction:** Warm Editorial Café  
> **Brand:** KOPI RUANG  
> **Version:** 1.1  
> **Purpose:** Visual design reference for the café website. This document defines the visual direction and interface rules; it does not change the website's core concept or content scope.

---

## 1. Design Overview

### 1.1 Concept

KOPI RUANG is a garden-inspired café and patisserie. Its identity combines a welcoming neighborhood coffee shop with the charm of a small artisan bakery. The website introduces the café's atmosphere, signature coffee, freshly baked goods, story, gallery, and contact/reservation information.

The KOPI RUANG experience should feel like opening a contemporary café journal: warm, inviting, tactile, and carefully composed. It should communicate an approachable neighborhood café—not a luxury fine-dining restaurant and not a full e-commerce storefront.

### 1.2 Visual Direction

**Warm Editorial Café** — a blend of modern editorial layouts and cozy café character.

- Warm cream and beige surfaces create a calm, welcoming foundation.
- Espresso brown anchors typography and important interface elements.
- Caramel and toasted-brown accents add warmth without making the interface overly decorative.
- Large, natural-light photography carries much of the visual storytelling.
- Editorial serif typography is paired with a clean sans-serif for readability.
- Asymmetric layouts, generous whitespace, and varied image proportions create a distinct composition.

### 1.3 Difference from the Visual Reference

Keep the reference's garden café and patisserie identity, but do not reproduce its layout directly.

- Do not use a full dark-green hero panel with the same left-text/right-building composition.
- Do not repeat the four-column feature strip directly below the hero.
- Do not use three identical rounded-arch bestseller cards in the same arrangement.
- Use a lighter, more editorial composition with warm neutral surfaces, offset image blocks, varied image crops, and clearer transitions between sections.
- Green may appear naturally in photography or as a very subtle supporting detail, but it is not a primary brand color.

---

## 2. Color System

The palette follows the warm cream, beige, espresso, and caramel character associated with the previous KOPI RUANG direction. The values below are the working palette for this design.

| Token | Hex | Usage |
|---|---|---|
| `color-cream` | `#F6F0E7` | Main page background |
| `color-ivory` | `#FCF9F4` | Cards, menus, and elevated surfaces |
| `color-beige` | `#E9DED0` | Secondary section backgrounds |
| `color-sand` | `#D8C5B1` | Borders, dividers, muted surfaces |
| `color-caramel` | `#B8794F` | Primary accent, small highlights, active details |
| `color-caramel-soft` | `#E8CFB8` | Soft accent backgrounds and chips |
| `color-coffee` | `#604638` | Secondary buttons and supporting emphasis |
| `color-espresso` | `#30231D` | Main text, headings, dark surfaces |
| `color-text-muted` | `#78685D` | Supporting text and descriptions |
| `color-border` | `#DCCFC1` | Subtle borders and separators |

### 2.1 Color Usage Rules

- Use `color-cream` as the dominant page background.
- Use `color-ivory` for content cards and surfaces that need separation from the page.
- Use `color-espresso` for primary text and high-contrast headings.
- Use `color-coffee` for solid secondary actions and selected dark sections.
- Use `color-caramel` sparingly for important actions, small decorative details, and interactive states.
- Avoid large areas of saturated orange, bright white, pure black, or dark green.
- Maintain readable contrast. Do not place muted beige text on cream backgrounds when the text is small.

### 2.2 Suggested CSS Variables

```css
:root {
  --color-cream: #F6F0E7;
  --color-ivory: #FCF9F4;
  --color-beige: #E9DED0;
  --color-sand: #D8C5B1;
  --color-caramel: #B8794F;
  --color-caramel-soft: #E8CFB8;
  --color-coffee: #604638;
  --color-espresso: #30231D;
  --color-text-muted: #78685D;
  --color-border: #DCCFC1;
}
```

---

## 3. Typography

### 3.1 Font Pairing

- **Display / headings:** `Cormorant Garamond` — expressive editorial serif for large titles and selected menu names.
- **Body / interface:** `DM Sans` — clean, modern sans-serif for paragraphs, navigation, labels, buttons, and functional text.

Use a restrained typographic hierarchy. Large serif headings should create personality; body copy should remain simple and easy to scan.

### 3.2 Type Scale

| Element | Desktop | Mobile | Weight / Style |
|---|---:|---:|---|
| Hero title | 72–96px | 48–60px | Cormorant Garamond, regular |
| Page title | 56–72px | 40–48px | Cormorant Garamond, regular |
| Section title | 40–52px | 32–40px | Cormorant Garamond, regular |
| Card title | 24–30px | 22–26px | Cormorant Garamond, medium |
| Body | 16–18px | 15–16px | DM Sans, regular |
| Small / metadata | 11–13px | 11–12px | DM Sans, medium; subtle letter spacing |
| Button / navigation | 13–15px | 13–14px | DM Sans, medium |

### 3.3 Typography Rules

- Use sentence case for headings and buttons.
- Use uppercase with generous letter spacing only for small eyebrow labels, such as `OUR MENU` or `MADE FRESH DAILY`.
- Keep paragraph line length comfortable; avoid long full-width text blocks.
- Italic serif text may be used for a single emphasized word or phrase, not every heading.
- Do not use overly bold display headings.

---

## 4. Layout & Spacing

### 4.1 Grid

- Desktop content width: `min(1200px, calc(100% - 96px))`.
- Tablet side padding: `32px`.
- Mobile side padding: `20px`.
- Use a 12-column editorial grid on desktop where useful.
- Allow intentional asymmetry, but preserve alignment between section edges and content containers.

### 4.2 Spacing Scale

Use a consistent spacing rhythm based on multiples of 4px:

`4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 80 / 112 / 128px`

- Small component gaps: 8–16px.
- Card internal spacing: 20–28px.
- Between related content blocks: 24–40px.
- Between major homepage sections: 88–120px on desktop and 56–80px on mobile.

### 4.3 Shape & Surface

- Image corners: 12–20px depending on image size.
- Cards: 12–18px radius; avoid making every element pill-shaped.
- Buttons: rounded-full or softly rounded 10–14px corners, used consistently by button type.
- Borders: thin and low contrast using `color-border`.
- Shadows: soft and subtle; use only to separate floating elements from the background.

---

## 5. Imagery & Art Direction

Photography is a major part of the identity. It should feel natural, warm, and editorial rather than like generic product catalog photography.

### 5.1 Photography Style

- Natural window light, soft shadows, and warm color temperature.
- Realistic café interiors with wood, ceramic, linen, glass, and subtle greenery.
- Close-up food photography with visible texture and appetizing detail.
- Coffee photography that communicates craft and atmosphere.
- Lifestyle imagery should feel candid and calm, not overly staged.
- Keep color grading consistent across the entire site.

### 5.2 Image Composition

- Mix landscape, portrait, and square images instead of using one repeated crop.
- Use occasional close crops for pastries and coffee.
- Use wider photographs for interior, atmosphere, and story sections.
- Avoid excessive rounded arches, decorative frames, or image masks that compete with the photography.
- Ensure images have sensible `object-fit: cover` positioning and do not crop key food details.

### 5.3 Image Content Checklist

1. Café exterior or entrance with garden details.
2. Warm café interior / seating atmosphere.
3. Specialty coffee and preparation.
4. Signature pastries and cakes.
5. Fresh breads and baked goods.
6. Seasonal ingredients or behind-the-scenes preparation.
7. People enjoying the café, where suitable.

---

## 6. Navigation & Global Components

### 6.1 Header

- Brand wordmark must read **KOPI RUANG** (do not use the reference brand name).
- Minimal header with the KOPI RUANG wordmark on the left.
- Main navigation: `Home`, `Menu`, `Story`, `Gallery`, `Contact`.
- Reservation action: `Book a Table`.
- Header background should be light and understated; it may become slightly opaque or gain a subtle border on scroll.
- On mobile, use a compact menu trigger and keep the reservation action easy to find.

### 6.2 Buttons

**Primary button**
- Background: `color-espresso`.
- Text: `color-ivory`.
- Hover: transition toward `color-coffee`.

**Secondary button**
- Transparent or `color-ivory` background.
- Border: `color-border` or `color-coffee`.
- Text: `color-espresso`.

**Accent button**
- Background: `color-caramel`.
- Text: `color-ivory` or a sufficiently dark contrasting color.
- Use sparingly for a high-priority action.

Button interactions should have clear hover, focus-visible, active, and disabled states.

### 6.3 Links & Icons

- Use simple line icons with consistent stroke weight.
- Icons should support meaning, not become decoration in every section.
- Text links may use a small arrow or underline treatment on hover.
- Keep icon size and alignment consistent across buttons and navigation.

---

## 7. Homepage Structure

The homepage should tell a visual story in a clear sequence. Preserve the reference concept, but use a new composition.

### 7.1 Hero — A Little Place to Slow Down

**Purpose:** Establish the café's personality and direct visitors to the menu or reservation.

**Layout:**
- A spacious, light-background hero with an editorial split composition.
- Main title and short introduction occupy a clear text column.
- One dominant landscape café photograph sits offset to the opposite side or below the text, accompanied by one smaller overlapping detail image where appropriate.
- Avoid copying the reference's dark-green full-height panel.

**Content direction:**
- Small eyebrow: `CAFÉ & PATISSERIE`.
- Large heading: `A little place to slow down.`
- Supporting copy: a short introduction to coffee, fresh bakes, and the garden-inspired atmosphere.
- Primary action: `Explore the Menu`.
- Secondary action: `Our Story`.

### 7.2 Café Highlights

**Purpose:** Introduce the café's core qualities.

Use a compact editorial row or staggered highlight layout rather than the reference's four equal feature columns.

Suggested highlights:
- Specialty Coffee
- Freshly Baked
- Seasonal Ingredients
- Garden Atmosphere

Keep descriptions short and use small line icons only when they add clarity.

### 7.3 Signature Menu Preview

**Purpose:** Showcase a small selection of popular menu items and lead visitors to the full menu.

**Layout:**
- Editorial heading and short introduction.
- A varied card composition with one featured item and two supporting items, or a horizontal image-led menu row.
- Each item includes an image, name, short description, and price only if the final content provides one.
- CTA: `View Full Menu`.

Do not present the menu preview as a checkout/product grid. It is an informative showcase.

### 7.4 From Our Kitchen

**Purpose:** Communicate the freshness and craft behind the bakery.

- Use a wide photography section or an offset image-and-text composition.
- Feature fresh bread, pastry preparation, or the daily baking process.
- Use a warm beige or espresso-toned section to create visual rhythm.
- CTA may link to the story or menu page.

### 7.5 The Café Atmosphere

**Purpose:** Show why the space is worth visiting.

- Use an asymmetrical image collage with varied aspect ratios.
- Include interior details, garden elements, coffee moments, and people enjoying the space.
- Keep captions minimal.
- CTA: `Explore the Gallery`.

### 7.6 Visit & Reservation

**Purpose:** Convert interest into a visit.

- Present address, opening hours, contact details, and reservation information clearly.
- Use a warm image or a restrained map/location panel.
- Make `Book a Table` the most prominent action in this section.
- Do not invent an address, opening hours, phone number, or reservation URL; use confirmed project content or clear placeholders until supplied.

### 7.7 Footer

- Wordmark and a short brand sentence.
- Quick links to Menu, Story, Gallery, and Contact.
- Address, hours, and social links when available.
- Small copyright line.
- Use an espresso or coffee background with ivory text, or a light surface with a subtle top border. Choose one treatment and keep it consistent.

---

## 8. Inner Pages

### 8.1 Menu

- Clear menu page title and short introduction.
- Category navigation for coffee, non-coffee, pastries, cakes, and breads when those categories exist in the content.
- Prioritize legibility and easy scanning over decorative product cards.
- Each menu item may include name, description, and price if confirmed.
- Use photography selectively so the menu remains practical to browse.

### 8.2 Story

- Editorial long-form layout with a strong opening image.
- Sections about the café's idea, ingredients, baking, and atmosphere, based on available content.
- Use alternating image and text compositions with generous spacing.
- Avoid turning the page into a generic corporate About Us template.

### 8.3 Gallery

- Image-led page with a balanced masonry or mixed-grid composition.
- Keep consistent gaps and image corner treatments.
- Provide descriptive alt text.
- If a lightbox is used, support keyboard navigation, Escape to close, and clear focus behavior.

### 8.4 Contact

- Present contact methods, location, hours, and reservation details in a clear hierarchy.
- Use a two-column desktop layout where appropriate, collapsing to one column on mobile.
- Include a map embed only when a verified location is available.

---

## 9. Responsive Behavior

### Desktop (1200px and above)
- Use the full editorial grid and asymmetric image compositions.
- Keep hero typography large but prevent text from overpowering imagery.
- Allow multi-column menu and gallery layouts.

### Tablet (768px–1199px)
- Reduce the number of columns and tighten section spacing.
- Keep image and text compositions balanced.
- Avoid small text or squeezed navigation.

### Mobile (below 768px)
- Use a single-column content flow.
- Place hero text before the main hero image for a clear reading order.
- Reduce oversized headings while preserving the serif character.
- Convert menu categories into horizontally scrollable tabs only when needed; ensure they remain keyboard accessible.
- Stack CTA buttons when horizontal space is limited.
- Keep tap targets comfortably sized and prevent horizontal page overflow.

---

## 10. Motion & Interaction

Motion should support the calm, welcoming atmosphere. Keep it subtle and purposeful.

- Use short opacity and transform transitions for section entrances.
- Image reveals may use a gentle clip or scale effect, without hiding content for long.
- Buttons and links should have restrained hover feedback.
- Navigation and overlays should transition smoothly but quickly.
- Respect `prefers-reduced-motion` and provide a reduced-motion experience.
- Avoid scroll hijacking, auto-playing carousels, excessive parallax, cursor effects, and constant decorative animation.

Suggested timing:

| Interaction | Duration |
|---|---:|
| Button / link hover | 160–220ms |
| Small UI transition | 180–240ms |
| Section reveal | 400–650ms |
| Page transition | 180–240ms |

Use transform and opacity as the default animated properties.

---

## 11. Accessibility & Usability

- Maintain readable color contrast, especially for small body text and metadata.
- Use semantic headings in a logical order.
- Provide visible keyboard focus states.
- Ensure all interactive controls are keyboard accessible.
- Give meaningful images descriptive alt text; mark purely decorative images as decorative.
- Do not communicate information through color alone.
- Ensure mobile navigation, dialogs, and lightboxes support keyboard interaction and focus management.
- Respect reduced-motion preferences.

---

## 12. Design Guardrails

### Do
- Keep the site warm, editorial, inviting, and approachable.
- Use the cream–beige–espresso–caramel palette consistently.
- Let high-quality photography carry the atmosphere.
- Use whitespace and asymmetry to create visual identity.
- Keep menu information and reservation details easy to find.
- Make each page feel like part of the same café brand.

### Do Not
- Do not copy the reference screenshot's exact section layout.
- Do not make dark olive green the primary brand color.
- Do not turn the site into a shopping cart or checkout experience.
- Do not overuse rounded cards, pills, shadows, or decorative icons.
- Do not use overly bright colors or harsh pure-black backgrounds.
- Do not add unnecessary animation or interactions just to make the site feel complex.
- Do not invent business information or menu prices.

---

## 13. Final Design Principle

**A warm café journal, not an online store.**

KOPI RUANG should feel personal and memorable through its photography, typography, spacing, and story. The design should invite visitors to explore the café and plan a visit, while keeping the interface clear, functional, and visually calm.

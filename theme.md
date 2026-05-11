# Theme Analysis

## Source Summary
The UI exhibits a clean, modern, and trustworthy visual style tailored for a healthcare/veterinary context. The design heavily relies on ample whitespace, a crisp deep teal/green primary brand color, and a cool, desaturated green-gray palette for text and borders to maintain thematic harmony in place of stark blacks and grays. The layouts utilize subtle borders, soft muted background sections for contrast, and rounded corners on cards and buttons to convey friendliness. 

## Core Palette

Token | HEX | Semantic Role | Where It Appears | Confidence | Status
--- | --- | --- | --- | --- | ---
`primary` | `#0A7A67` | Brand / Primary Action | Main CTA buttons, icons, logo, thick structural banners, checkmarks. | High | Observed
`primary-hover` | `#086052` | Interaction State | Hover state for buttons and links (darker shade of primary). | Low | Derived
`text-main` | `#102A24` | High-contrast Text | Major headings (H1-H4), dark structural text, important labels. | High | Observed
`text-muted` | `#4B635F` | Secondary Text | Body paragraphs, subtitles, footer links, small text. | High | Observed
`bg-main` | `#FFFFFF` | Base Background | Page background, service cards, profile cards. | High | Observed
`bg-muted` | `#F3F7F6` | Secondary Background | Highlight banners (24/7 service), secondary card backgrounds (appointment quick book). | Medium | Observed
`border-light`| `#E0EAE8` | Structural Borders | Borders on service cards, outline buttons, and team profile cards. | High | Observed

## Semantic Theme Tokens
- **Primary Elements**: The `primary` color is the backbone of the brand. It should be used for critical actions (e.g., "Book an Appointment", "Contact Us"), status badges ("24h"), and thematic iconography.
- **Backgrounds & Surfaces**: `bg-main` serves as the primary canvas. To break up long content or emphasize a section without using heavy color, `bg-muted` is applied to full-width banners or specific callout cards. All standard utility cards sit on `bg-main` and utilize a `border-light` 1px border.
- **Typography Layout**: Avoid pure black. Use `text-main` (a very dark gray-green) for primary headings to anchor the eye. Use `text-muted` (a medium cool gray-green) for standard reading copy to ensure readability while maintaining softness. 
- **Buttons and Inputs**: Primary buttons are solidly filled with `primary` and use white text. Secondary buttons ("Call Us", "View Profile") have a transparent background with a `border-light` outline and `text-main` copy or `primary` icons. Both adopt a pill-like or heavily rounded rect shape (roughly 6px to 8px `rounded-md` or `rounded-lg`).

## Typography

Role | Most Likely Font | Fallback Stack | Evidence | Confidence
--- | --- | --- | --- | ---
Headings | Inter | `system-ui, -apple-system, sans-serif` | Clean, highly legible neo-grotesque letterforms with standard closed terminals and neutral width, standard for modern digital UI. | Medium
Body | Inter | `system-ui, -apple-system, sans-serif` | Matches heading typeface; highly legible at small sizes, visible two-story ‘a’ and clear spacing. | Medium
UI Labels | Inter | `system-ui, -apple-system, sans-serif` | Consistent uniform use across navigation items and small caps ("WHAT WE DO"). | Medium

## Usage Notes
- **Border Radius**: Elements predominantly use moderate rounding. Buttons and text inputs should use roughly `8px` (`rounded-lg`), while larger service / team cards also share this radius for consistency.
- **Spacing**: The UI is airy, with significant padding between sections and within standard cards, typically 24px-32px (`p-6` or `p-8` in Tailwind terms).
- **Shadows**: The mockup relies more on light borders (`border-light`) than heavy drop shadows to distinguish cards from the background, though a very faint, expansive shadow could optionally accent interactive cards on hover.

## Tailwind Config

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0A7A67",
          hover: "#086052", // Derived
        },
        text: {
          main: "#102A24",
          muted: "#4B635F",
        },
        surface: {
          main: "#FFFFFF",
          muted: "#F3F7F6",
        },
        border: {
          light: "#E0EAE8",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
```
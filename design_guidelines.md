# Medical Online Shop - Design Guidelines

## Design Approach
**Reference-Based: Medical E-commerce** - Drawing inspiration from trusted health platforms like CVS.com, Walgreens, and clean e-commerce patterns from Shopify. Focus on building trust through clarity, organization, and professional presentation.

## Core Design Principles
1. **Trust & Credibility**: Clean, organized layouts that inspire confidence in medical product purchases
2. **Scan-ability**: Easy product discovery with clear categorization and visual hierarchy
3. **Simplicity**: Streamlined shopping experience without unnecessary complexity

## Typography System

**Font Families** (Google Fonts):
- Primary: Inter (clean, modern, highly readable)
- Accent: Outfit (friendly headers for approachability)

**Hierarchy**:
- Hero Headline: 3.5rem/4rem (desktop/tablet), 2.25rem (mobile), Outfit semibold
- Section Titles: 2rem/2.5rem (desktop), 1.75rem (mobile), Outfit semibold
- Product Names: 1.125rem, Inter medium
- Body Text: 1rem, Inter regular
- Labels/Meta: 0.875rem, Inter medium
- Prices: 1.25rem, Inter bold

## Layout System

**Spacing Units**: Tailwind primitives of 2, 4, 6, 8, 12, 16, 20
- Micro spacing: p-2, gap-2
- Component internal: p-4, p-6
- Section padding: py-12 (mobile), py-20 (desktop)
- Container margins: mx-4 (mobile), mx-8 (desktop)

**Container Strategy**:
- Max-width: max-w-7xl for main content areas
- Product grids: max-w-6xl
- Forms: max-w-2xl

## Page Structure & Sections

### Homepage
1. **Header/Navigation**
   - Logo (left), search bar (center), cart icon with item count (right)
   - Category navigation below: First Aid, Vitamins, Personal Care, Medical Equipment
   - Sticky on scroll

2. **Hero Section** (80vh)
   - Large hero image showing medical products in clean, professional setting
   - Overlaid headline: "Quality Medical Supplies Delivered"
   - Subheading explaining value proposition
   - Primary CTA button with blurred background backdrop
   - Trust indicators: "Licensed Pharmacy" • "Fast Shipping" • "Secure Checkout"

3. **Featured Categories** (4-column grid desktop, 2-column tablet, 1-column mobile)
   - Image cards for each category with overlay text
   - Hover state: subtle scale and overlay darkening

4. **Popular Products** (4-column grid)
   - Product cards with image, name, price, "Add to Cart" button
   - Stock status indicator
   - Rating stars display

5. **Trust Section**
   - 3-column layout with icons
   - "Certified Products" • "Secure Payment" • "24/7 Support"

6. **Footer**
   - 4-column layout: Categories, Customer Service, About Us, Newsletter signup
   - Social links, payment method icons
   - Copyright and legal links

### Product Listing Page
- Sidebar filters (left, 25% width): Categories, Price Range, Availability
- Product grid (right, 75% width): 3-column grid
- Sort dropdown (top right): Price, Name, Popularity
- Breadcrumb navigation above

### Product Detail Page
- 2-column layout (60/40 split)
- Left: Large product image with thumbnail gallery
- Right: Product name, price, stock status, quantity selector, Add to Cart (large button)
- Below: Full-width tabs for Description, Usage Instructions, Reviews

### Shopping Cart
- Full-width table layout (desktop) with columns: Product Image, Name, Price, Quantity Controls, Subtotal, Remove
- Right sidebar: Order Summary with subtotal, shipping estimate, total
- Prominent "Proceed to Checkout" button
- "Continue Shopping" link

### Checkout Page
- Single column form (max-w-2xl centered)
- Sections: Contact Information, Shipping Address, Order Review
- Order summary sticky sidebar (desktop only)
- Payment form fields with card type icons
- "Place Order" primary button

### Confirmation Page
- Centered success message with checkmark icon
- Order number prominently displayed
- Order details table
- "Continue Shopping" secondary button

## Component Library

**Product Card**:
- Image container (aspect-ratio-square)
- Padding p-4
- Product name (truncate after 2 lines)
- Price (bold, large)
- Stock indicator badge
- Add to Cart button (full-width)
- Border with subtle shadow on hover

**Category Card**:
- Aspect ratio 4:3
- Image with overlay gradient
- Category name overlaid (bottom left, p-6)
- Hover: slight zoom on image

**Button Styles**:
- Primary: Large padding (px-8 py-3), rounded-lg, medium font weight
- Secondary: Same padding, border-2, transparent background
- Icon buttons: p-2, rounded-full for cart/wishlist

**Form Inputs**:
- Border-2, rounded-lg, px-4 py-3
- Labels above inputs (0.875rem, medium weight)
- Focus state: thicker border
- Error states: red border with message below

**Navigation**:
- Top bar height: h-16
- Category pills: px-6 py-2, rounded-full
- Hover: slight background fill

**Cart Badge**:
- Absolute positioned on cart icon
- Rounded-full, -top-2, -right-2
- Small text (0.75rem)

## Images

**Hero Image**: Professional medical supplies arranged neatly (pharmacy shelf or white surface with stethoscope, pill bottles, first aid items). Bright, clean, trustworthy aesthetic. Image should be high-resolution and fill viewport width.

**Category Images**:
- First Aid: Bandages, gauze, medical tape on clean white background
- Vitamins: Colorful vitamin bottles with fresh fruits
- Personal Care: Hygiene products arranged aesthetically  
- Medical Equipment: Stethoscope, blood pressure monitor, thermometer

**Product Images**: Clean white background, professional product photography showing packaging clearly. Square format (1:1 ratio).

**Trust Section Icons**: Use Heroicons - shield-check, lock-closed, phone for trust indicators.

## Animations
Minimal and purposeful:
- Subtle fade-in for products on scroll
- Smooth cart number increment
- Button hover states (slight scale or background shift)
- No complex scroll-triggered animations

## Responsive Behavior
- Desktop (lg): Full multi-column layouts
- Tablet (md): 2-column grids, maintain sidebar on product pages
- Mobile: Single column, hamburger menu, stacked cart items, filters in modal
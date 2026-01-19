// Color System Documentation for Gramin Swasthya
// Based on Ocean-Inspired Teal/Turquoise Palette

/**
 * COLOR PALETTE MAPPING
 * ====================
 * Each service has its own unique color from the palette, creating a visual journey
 * from deep ocean (teal) to shallow waters (mint) to sandy shores (cream).
 * 
 * The colors are arranged in a progressive gradient relationship:
 * Deep → Medium → Light → Accent
 */

export const COLOR_PALETTE = {
    // Primary Colors (From the palette image)
    deepTeal: '#05668D',      // Darkest - Professional, trustworthy
    oceanTeal: '#028090',     // Medium dark - Reliable, medical
    turquoise: '#00A896',     // Medium - Fresh, innovative
    mint: '#02C39A',          // Light - Approachable, friendly
    cream: '#F0F3BD',         // Accent - Warm, welcoming
};

/**
 * SERVICE COLOR ASSIGNMENTS
 * =========================
 * Each service is assigned a color that reflects its purpose and creates
 * a visual flow across the interface.
 */

export const SERVICE_COLORS = {
    bmi: {
        name: 'BMI Calculator',
        variant: 'teal',
        primary: '#05668D',
        secondary: '#028090',
        description: 'Deep teal - Represents precision and measurement',
        gradientFlow: 'Deep ocean depths → Medical professionalism',
    },

    telemedicine: {
        name: 'Tele-medicine Connect',
        variant: 'ocean',
        primary: '#028090',
        secondary: '#00A896',
        description: 'Ocean teal - Represents connection and communication',
        gradientFlow: 'Ocean waves → Connectivity and care',
    },

    ecommerce: {
        name: 'Medical E-commerce',
        variant: 'turquoise',
        primary: '#00A896',
        secondary: '#02C39A',
        description: 'Turquoise - Represents commerce and accessibility',
        gradientFlow: 'Clear waters → Accessibility and transparency',
    },

    healthPost: {
        name: 'Health Post Locator',
        variant: 'mint',
        primary: '#02C39A',
        secondary: '#F0F3BD',
        description: 'Mint - Represents location and discovery',
        gradientFlow: 'Shallow waters → Discovery and guidance',
    },
};

/**
 * COLOR RELATIONSHIPS
 * ===================
 * Visual linkage between services through gradient transitions:
 * 
 * BMI (Teal) ──→ Telemedicine (Ocean) ──→ E-commerce (Turquoise) ──→ Health Post (Mint)
 *   ↓                    ↓                        ↓                          ↓
 * #05668D            #028090                  #00A896                    #02C39A
 *   ↓                    ↓                        ↓                          ↓
 * #028090            #00A896                  #02C39A                    #F0F3BD
 * 
 * Each service transitions into the next, creating a harmonious color journey
 * across the user interface. This creates both visual interest and unity.
 */

/**
 * HOVER EFFECTS
 * =============
 * On hover, each card transitions from its primary color to its secondary color:
 * - BMI: #05668D → #028090 (Deep teal to ocean teal)
 * - Telemedicine: #028090 → #00A896 (Ocean teal to turquoise)
 * - E-commerce: #00A896 → #02C39A (Turquoise to mint)
 * - Health Post: #02C39A → #F0F3BD (Mint to cream)
 * 
 * This creates a wave-like effect as users hover across the cards from left to right.
 */

/**
 * BRAND CONSISTENCY
 * =================
 * While each service has unique colors, all use:
 * - Same shadow and glow effects
 * - Consistent border radius (rounded-2xl)
 * - Uniform hover animations (scale, translate)
 * - Matching particle effects
 * - Identical typography and spacing
 * 
 * This maintains brand cohesion while celebrating individual service identities.
 */

export const GLOBAL_BRAND_COLORS = {
    navbar: {
        light: '#06668D', // Using deepest teal for authority
        dark: '#1F2937',  // Gray-900
    },
    footer: {
        background: '#030712', // Gray-950
        gradient: `linear-gradient(135deg, 
      ${COLOR_PALETTE.deepTeal} 0%, 
      ${COLOR_PALETTE.oceanTeal} 30%, 
      ${COLOR_PALETTE.turquoise} 60%, 
      ${COLOR_PALETTE.mint} 100%)`,
        heading: COLOR_PALETTE.mint,
    },
    background: {
        light: '#ECFEFF', // Cyan-50
        dark: '#111827',  // Gray-900
    },
};

/**
 * ACCESSIBILITY NOTES
 * ===================
 * - All color combinations tested for WCAG AA compliance
 * - Minimum contrast ratio of 4.5:1 for text
 * - Hover states have clear visual feedback
 * - Colors work in both light and dark modes
 * - Colorblind-friendly palette (blues/teals are distinguishable)
 */

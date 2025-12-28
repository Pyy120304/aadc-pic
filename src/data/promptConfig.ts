// import { 
//   ShoppingBag, Camera, Sun, Image as ImageIcon, Palette, 
//   Layers, Sliders, Monitor, MoreHorizontal, User,
//   // Add more imports as we map them in the UI component
// } from 'lucide-react';

export interface PromptValue {
    id: string;
    label: string;
    iconName?: string;
}

export interface PromptFeature {
    id: string;
    title: string;
    values: PromptValue[];
}

export interface PromptFrame {
    id: string;
    title: string;
    features: PromptFeature[];
}

export const PROMPT_FRAMES: PromptFrame[] = [
    {
        id: 'image-purpose',
        title: 'Image Purpose',
        features: [
            {
                id: 'category',
                title: 'Category',
                values: [
                    { id: 'ecommerce', label: 'Product E-commerce' },
                    { id: 'fashion', label: 'Fashion Lookbook' },
                    { id: 'portrait', label: 'Professional Portrait' },
                    { id: 'food', label: 'Food Photography' },
                    { id: 'beverage', label: 'Beverage Photography' },
                    { id: 'lifestyle', label: 'Lifestyle Social' },
                    { id: 'banner', label: 'Advertising Banner' },
                    { id: 'avatar', label: 'Profile Avatar' },
                    { id: 'catalog', label: 'Catalog Studio' },
                    { id: 'outdoor', label: 'Outdoor Branding' },
                ],
            },
            {
                id: 'usage',
                title: 'Output Usage',
                values: [
                    { id: 'online-store', label: 'Online Store' },
                    { id: 'marketplace', label: 'Marketplace Listing' },
                    { id: 'social-post', label: 'Social Post' },
                    { id: 'website-hero', label: 'Website Hero' },
                    { id: 'print-catalog', label: 'Print Catalog' },
                    { id: 'menu-board', label: 'Menu Board' },
                    { id: 'ad-creative', label: 'Ad Creative' },
                    { id: 'brand-guide', label: 'Brand Guideline' },
                    { id: 'email-marketing', label: 'Email Marketing' },
                    { id: 'app-thumbnail', label: 'App Thumbnail' },
                ],
            },
        ],
    },
    {
        id: 'subject-type',
        title: 'Subject Type',
        features: [
            {
                id: 'main-subject',
                title: 'Main Subject',
                values: [
                    { id: 'single-person', label: 'Single Person' },
                    { id: 'group-people', label: 'Group of People' },
                    { id: 'product-only', label: 'Product Only' },
                    { id: 'product-model', label: 'Product with Model' },
                    { id: 'food-dish', label: 'Food Dish' },
                    { id: 'beverage-cup', label: 'Beverage Cup' },
                    { id: 'packaged-goods', label: 'Packaged Goods' },
                    { id: 'cosmetic-item', label: 'Cosmetic Item' },
                    { id: 'accessory', label: 'Accessory Item' },
                    { id: 'electronic', label: 'Electronic Device' },
                ],
            },
            {
                id: 'secondary-elements',
                title: 'Secondary Elements',
                values: [
                    { id: 'background-props', label: 'Background Props' },
                    { id: 'brand-logo', label: 'Brand Logo' },
                    { id: 'packaging-box', label: 'Packaging Box' },
                    { id: 'hand-interaction', label: 'Hand Interaction' },
                    { id: 'table-surface', label: 'Table Surface' },
                    { id: 'decorative', label: 'Decorative Elements' },
                    { id: 'ingredients', label: 'Ingredients' },
                    { id: 'cutlery', label: 'Cutlery' },
                    { id: 'lifestyle-context', label: 'Lifestyle Context' },
                    { id: 'minimal-shadow', label: 'Minimal Shadow' },
                ],
            },
        ],
    },
    {
        id: 'camera-framing',
        title: 'Camera and Framing',
        features: [
            {
                id: 'shot-type',
                title: 'Shot Type',
                values: [
                    { id: 'close-up', label: 'Close-Up' },
                    { id: 'medium-shot', label: 'Medium Shot' },
                    { id: 'full-body', label: 'Full Body' },
                    { id: 'top-down', label: 'Top-Down' },
                    { id: 'flat-lay', label: 'Flat Lay' },
                    { id: 'hero-shot', label: 'Hero Shot' },
                    { id: 'detail-shot', label: 'Detail Shot' },
                    { id: 'symmetrical', label: 'Symmetrical' },
                    { id: 'rule-of-thirds', label: 'Rule of Thirds' },
                    { id: 'centered', label: 'Centered Shot' },
                ],
            },
            {
                id: 'camera-distance',
                title: 'Camera Distance',
                values: [
                    { id: 'ultra-close', label: 'Ultra Close' },
                    { id: 'close', label: 'Close' },
                    { id: 'mid-range', label: 'Mid-Range' },
                    { id: 'wide', label: 'Wide' },
                    { id: 'overhead', label: 'Overhead' },
                    { id: 'tabletop', label: 'Tabletop' },
                    { id: 'eye-level', label: 'Eye-Level' },
                    { id: 'low-angle', label: 'Low Angle' },
                    { id: 'high-angle', label: 'High Angle' },
                    { id: 'catalog-std', label: 'Catalog Standard' },
                ],
            },
        ],
    },
    {
        id: 'lighting',
        title: 'Lighting Setup',
        features: [
            {
                id: 'light-source',
                title: 'Light Source',
                values: [
                    { id: 'soft-studio', label: 'Soft Studio Light' },
                    { id: 'natural-window', label: 'Natural Window' },
                    { id: 'ring-light', label: 'Ring Light' },
                    { id: 'spotlight', label: 'Product Spotlight' },
                    { id: 'softbox', label: 'Diffused Softbox' },
                    { id: 'backlight', label: 'Backlight Rim' },
                    { id: 'overhead-light', label: 'Overhead Light' },
                    { id: 'side-light', label: 'Side Light' },
                    { id: 'even-light', label: 'Even Catalog Light' },
                    { id: 'controlled-flash', label: 'Controlled Flash' },
                ],
            },
            {
                id: 'light-mood',
                title: 'Light Mood',
                values: [
                    { id: 'high-key', label: 'High-Key' },
                    { id: 'low-key', label: 'Low-Key' },
                    { id: 'neutral', label: 'Neutral Commercial' },
                    { id: 'bright', label: 'Bright Clean' },
                    { id: 'soft-natural', label: 'Soft Natural' },
                    { id: 'contrast', label: 'Contrast Balanced' },
                    { id: 'luxury', label: 'Luxury Subtle' },
                    { id: 'fresh', label: 'Fresh Food Light' },
                    { id: 'cosmetic', label: 'Cosmetic Beauty' },
                    { id: 'corporate', label: 'Corporate Profile' },
                ],
            },
        ],
    },
    {
        id: 'background',
        title: 'Background',
        features: [
            {
                id: 'bg-type',
                title: 'Background Type',
                values: [
                    { id: 'pure-white', label: 'Pure White' },
                    { id: 'light-gray', label: 'Light Gray' },
                    { id: 'solid-color', label: 'Solid Color' },
                    { id: 'gradient', label: 'Gradient Backdrop' },
                    { id: 'minimal-studio', label: 'Minimal Studio' },
                    { id: 'kitchen', label: 'Kitchen Setting' },
                    { id: 'cafe', label: 'Cafe Setting' },
                    { id: 'office', label: 'Office Environment' },
                    { id: 'lifestyle-indoor', label: 'Lifestyle Indoor' },
                    { id: 'clean-urban', label: 'Clean Urban' },
                ],
            },
            {
                id: 'bg-treatment',
                title: 'Background Treatment',
                values: [
                    { id: 'blur', label: 'Blur Light' },
                    { id: 'sharp', label: 'Sharp Clean' },
                    { id: 'shadow', label: 'Shadow Base' },
                    { id: 'reflection', label: 'Reflection Base' },
                    { id: 'texture', label: 'Texture Subtle' },
                    { id: 'matte', label: 'Matte Surface' },
                    { id: 'glossy', label: 'Glossy Surface' },
                    { id: 'color-matched', label: 'Color-Matched' },
                    { id: 'depth', label: 'Depth Layered' },
                    { id: 'seamless', label: 'Seamless Backdrop' },
                ],
            },
        ],
    },
    {
        id: 'color-tone',
        title: 'Color and Tone',
        features: [
            {
                id: 'palette',
                title: 'Color Palette',
                values: [
                    { id: 'neutral', label: 'Neutral Commercial' },
                    { id: 'warm', label: 'Warm Palette' },
                    { id: 'cool', label: 'Cool Palette' },
                    { id: 'pastel', label: 'Pastel Soft' },
                    { id: 'brand-dominant', label: 'Brand Dominant' },
                    { id: 'monochrome', label: 'Monochrome' },
                    { id: 'natural', label: 'Natural Color' },
                    { id: 'fresh', label: 'Fresh Food Color' },
                    { id: 'luxury-muted', label: 'Luxury Muted' },
                    { id: 'high-contrast', label: 'High-Contrast' },
                ],
            },
            {
                id: 'tone',
                title: 'Tone Control',
                values: [
                    { id: 'natural-balance', label: 'Natural Balance' },
                    { id: 'bright', label: 'Bright Exposure' },
                    { id: 'soft', label: 'Soft Exposure' },
                    { id: 'contrast', label: 'Contrast Enhanced' },
                    { id: 'low-sat', label: 'Low Saturation' },
                    { id: 'high-sat', label: 'High Saturation' },
                    { id: 'skin-opt', label: 'Skin-Tone Optimized' },
                    { id: 'product-true', label: 'Product-True Color' },
                    { id: 'print-safe', label: 'Print-Safe Tone' },
                    { id: 'web-opt', label: 'Web-Optimized Tone' },
                ],
            },
        ],
    },
    {
        id: 'texture-detail',
        title: 'Texture and Detail',
        features: [
            {
                id: 'sharpness',
                title: 'Sharpness Level',
                values: [
                    { id: 'ultra-sharp', label: 'Ultra Sharp' },
                    { id: 'sharp-focus', label: 'Sharp Focus' },
                    { id: 'balanced', label: 'Balanced Sharpness' },
                    { id: 'soft-focus', label: 'Soft Focus' },
                    { id: 'edge-enhanced', label: 'Edge-Enhanced' },
                    { id: 'texture-emph', label: 'Texture Emphasis' },
                    { id: 'noise-free', label: 'Noise-Free' },
                    { id: 'print-clarity', label: 'Print Clarity' },
                    { id: 'micro-detail', label: 'Micro-Detail' },
                    { id: 'catalog-clean', label: 'Catalog Clean' },
                ],
            },
            {
                id: 'material',
                title: 'Material Emphasis',
                values: [
                    { id: 'fabric', label: 'Fabric Texture' },
                    { id: 'skin', label: 'Skin Natural' },
                    { id: 'food', label: 'Food Texture' },
                    { id: 'liquid', label: 'Liquid Gloss' },
                    { id: 'matte', label: 'Matte Surface' },
                    { id: 'metallic', label: 'Metallic Shine' },
                    { id: 'packaging', label: 'Packaging Print' },
                    { id: 'plastic', label: 'Smooth Plastic' },
                    { id: 'glass', label: 'Glass Reflection' },
                    { id: 'wood', label: 'Wood Grain' },
                ],
            },
        ],
    },
    {
        id: 'style-preset',
        title: 'Style Preset',
        features: [
            {
                id: 'style',
                title: 'Photography Style',
                values: [
                    { id: 'clean-ecom', label: 'Clean E-commerce' },
                    { id: 'premium', label: 'Premium Brand' },
                    { id: 'modern-min', label: 'Modern Minimal' },
                    { id: 'corporate', label: 'Corporate Profile' },
                    { id: 'cosmetic', label: 'Cosmetic Campaign' },
                    { id: 'food-menu', label: 'Food Menu Style' },
                    { id: 'startup', label: 'Startup Product' },
                    { id: 'lifestyle', label: 'Lifestyle IG' },
                    { id: 'editorial', label: 'Editorial Commercial' },
                    { id: 'ad-creative', label: 'Advertising Creative' },
                ],
            },
            {
                id: 'market',
                title: 'Market Usage',
                values: [
                    { id: 'retail', label: 'Online Retail' },
                    { id: 'social', label: 'Social Media' },
                    { id: 'campaign', label: 'Brand Campaign' },
                    { id: 'website', label: 'Website Content' },
                    { id: 'catalog', label: 'Printed Catalog' },
                    { id: 'billboard', label: 'Billboard Safe' },
                    { id: 'app', label: 'App Asset' },
                    { id: 'influencer', label: 'Influencer Content' },
                    { id: 'launch', label: 'Product Launch' },
                    { id: 'seasonal', label: 'Seasonal Promo' },
                ],
            },
        ],
    },
    {
        id: 'image-quality',
        title: 'Image Quality',
        features: [
            {
                id: 'resolution',
                title: 'Resolution Target',
                values: [
                    { id: '4k', label: '4K' },
                    { id: '6k', label: '6K' },
                    { id: '8k', label: '8K' },
                    { id: 'ultra-hd', label: 'Ultra-HD' },
                    { id: 'print', label: 'Print-Ready' },
                    { id: 'web', label: 'Web-Optimized' },
                    { id: 'mobile', label: 'Mobile-Optimized' },
                    { id: 'square', label: 'Square Social' },
                    { id: 'vertical', label: 'Vertical 9:16' },
                    { id: 'horizontal', label: 'Horizontal 16:9' },
                ],
            },
            {
                id: 'realism',
                title: 'Realism Level',
                values: [
                    { id: 'ultra', label: 'Ultra Realistic' },
                    { id: 'studio', label: 'Studio-Grade' },
                    { id: 'natural', label: 'Natural Realism' },
                    { id: 'synthetic-free', label: 'Clean Synth-Free' },
                    { id: 'hdr', label: 'HDR Balanced' },
                    { id: 'noise-free', label: 'Noise-Free' },
                    { id: 'sharp', label: 'Sharp Focus' },
                    { id: 'depth', label: 'Depth-Controlled' },
                    { id: 'color-acc', label: 'Color-Accurate' },
                    { id: 'commercial', label: 'Commercial Safe' },
                ],
            },
        ],
    },
    {
        id: 'consistency',
        title: 'Consistency Control',
        features: [
            {
                id: 'subject',
                title: 'Subject Consistency',
                values: [
                    { id: 'face', label: 'Same Face Identity' },
                    { id: 'body', label: 'Same Body Proportion' },
                    { id: 'shape', label: 'Same Product Shape' },
                    { id: 'color', label: 'Same Color Variant' },
                    { id: 'material', label: 'Same Material' },
                    { id: 'logo', label: 'Same Logo Placement' },
                    { id: 'pose', label: 'Same Pose Family' },
                    { id: 'angle', label: 'Same Angle Family' },
                    { id: 'scale', label: 'Same Scale Ref' },
                    { id: 'identity', label: 'Same Identity Embed' },
                ],
            },
            {
                id: 'style-consist',
                title: 'Style Consistency',
                values: [
                    { id: 'lighting', label: 'Same Lighting Style' },
                    { id: 'bg-tone', label: 'Same BG Tone' },
                    { id: 'palette', label: 'Same Color Palette' },
                    { id: 'camera', label: 'Same Camera Setup' },
                    { id: 'framing', label: 'Same Framing Rule' },
                    { id: 'sharpness', label: 'Same Sharpness' },
                    { id: 'mood', label: 'Same Mood' },
                    { id: 'brand', label: 'Same Brand Guide' },
                    { id: 'std', label: 'Same Catalog Std' },
                    { id: 'seed', label: 'Same Series Seed' },
                ],
            },
        ],
    },
];

/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class',
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                ayurveda: {
                    earth: '#4A6741',
                    saffron: '#FF9933',
                    beige: '#F5F5DC',
                    brown: '#8B4513',
                    vata: '#7E9CD8',
                    pitta: '#E2583E',
                    kapha: '#88B04B',
                },
            },
            fontFamily: {
                sans: ['var(--font-inter)'],
                serif: ['var(--font-lora)'],
            },
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
        require('@tailwindcss/forms'),
    ],
};

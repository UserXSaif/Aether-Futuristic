/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                aether: {
                    black: "#050505",
                    cyan: "#00F0FF",
                    purple: "#7000FF",
                    accent: "#BC13FE",
                    glass: "rgba(255, 255, 255, 0.05)",
                    glassBorder: "rgba(255, 255, 255, 0.1)",
                }
            },
            fontFamily: {
                orbitron: ['"Orbitron"', 'sans-serif'],
                inter: ['"Inter"', 'sans-serif'],
            },
            animation: {
                'glow': 'glow 2s ease-in-out infinite alternate',
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                glow: {
                    '0%': { boxShadow: '0 0 5px #00F0FF, 0 0 10px #00F0FF' },
                    '100%': { boxShadow: '0 0 20px #00F0FF, 0 0 30px #7000FF' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                }
            }
        },
    },
    plugins: [],
}

import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: { extend: { colors: { ink:'#111614', paper:'#f5f4ef', lime:'#d9ff61', ember:'#ff724d', fog:'#dedfd9', moss:'#20362f' }, fontFamily:{ sans:['var(--font-inter)','Arial','sans-serif'], display:['var(--font-space-grotesk)','Arial','sans-serif'] }, boxShadow:{ soft:'0 20px 70px rgba(17,22,20,.09)' } } },
  plugins: [],
}
export default config

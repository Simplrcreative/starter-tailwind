/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './*.{html,php}',
    './inc/**/*.php',
    './acf-templates/**/*.php',
    './acf-preview/**/*.php',
    './js/**/*.js',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

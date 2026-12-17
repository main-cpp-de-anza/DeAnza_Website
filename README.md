# Student-Guide Website - Main.Cpp

## Final Product
Final Deployed Website (Vercel): [Click Here](https://student-guide-main-cpp.vercel.app/)

## Side Websites:
- [WhoGotIn](https://whogotin.com/): A website storing students' transfer to universities.
- [De Anza Chatbot](https://dachatbot.com/): A chatbot for De Anza's student.

## Website Prototype
Original Figma Design: [Click Here](https://main-cpp-de-anza.github.io/DeAnza_Website/)

## Development
The site is a React + Vite app in the `React/` folder.

```bash
cd React
npm ci            # install
npm run dev       # local dev server
npm run check     # lint + tests + production build
```

- Pages: `React/src/pages/<page-name>/` (code, styles, test and images together)
- Menu, URLs and section links: `React/src/config/siteNavigation.js`
- Shared parts (header, footer, chatbot, UI pieces): `React/src/components/`

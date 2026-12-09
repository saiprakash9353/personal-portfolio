import "./globals.css";

export const metadata = {
  title: "Sai Prakash | Computer Science Engineering Student & Aspiring Software Developer",
  description:
    "Personal developer portfolio of Sai Prakash — B.E. Computer Science and Engineering student at Sahyadri College of Engineering & Management, transitioning from Automobile Engineering into software development.",
  keywords: [
    "Sai Prakash",
    "Computer Science Engineering Student",
    "Software Developer Portfolio",
    "Sahyadri College of Engineering and Management",
    "Java",
    "React",
    "Next.js",
  ],
  authors: [{ name: "Sai Prakash" }],
  icons: {
    icon: "/icons/favicon.svg",
  },
  openGraph: {
    title: "Sai Prakash | Developer Portfolio",
    description:
      "Computer Science Engineering Student & Aspiring Software Developer building practical digital experiences.",
    type: "website",
  },
};

const themeInitScript = `
  (function () {
    try {
      var saved = localStorage.getItem('portfolio-theme');
      var theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
      document.documentElement.setAttribute('data-theme', theme);
    } catch (e) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  })();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

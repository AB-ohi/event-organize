import "./globals.css";
import { LocaleProvider } from "@/component/shared/LocaleProvider";

export const metadata = {
  title: "Wish | Plan a Wedding That Feels Like You",
  description: "Plan your wedding in one lovely place. Explore venues, services, outfits and a simple budget planner made for your day.",
};



export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans" suppressHydrationWarning>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}

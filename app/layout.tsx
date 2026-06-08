import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Stripe Invoice Tax Reconciler — Auto-reconcile Stripe invoices with tax filings",
  description: "Automatically categorize and reconcile Stripe transactions for quarterly tax filing. Generate expense reports by category. Built for freelance developers, consultants, and SaaS builders."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="eec166de-9391-432a-8359-d541974a5117"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}

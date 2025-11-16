import Link from 'next/link'
import './globals.css'
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>PowerClean</title>
      </head>
        <body>
            <nav className='text-3xl'>
                <Link href="/">Home</Link>
                <Link href="/about">About</Link>
            </nav>
            {children}
        </body>
    </html>
  )
}
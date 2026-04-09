import Link from "next/link";

export default function About() {
  return(
  <div>
  <h1>About Page</h1>
  <div className="flex-row gap-4 mt-5">
  <Link href="/signup" className="bg-blue-400 m-4 p-2">Signup</Link>
  <Link href="/login" className="bg-blue-400 m-4 p-2">Login</Link>
  </div>
  </div>
  )
}
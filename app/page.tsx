"use client"



import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function Page() {
  const router = useRouter()
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const token = document.cookie.split('; ').find(row => row.startsWith('token='));
      if (token && token.split('=')[1]) {
        router.replace("/main");
      } else {
        router.replace("/signup");
      }
    }
  }, [router]);
  return <div className="p-6 text-sm text-muted-foreground">Redirecting…</div>
}

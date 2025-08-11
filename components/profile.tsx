"use client";
import { useEffect, useState } from "react";

export default function Profile() {
  const [user, setUser] = useState<{ email: string } | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user');
      if (userData) setUser(JSON.parse(userData));
    }
  }, []);

  if (!user) return <div className="p-6">No profile found.</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Profile</h2>
      <div className="mb-2">Email: <span className="font-mono">{user.email}</span></div>
    </div>
  );
}

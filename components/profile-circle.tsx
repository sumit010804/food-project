"use client";
import { useEffect, useState } from "react";

import Link from "next/link";

type UserProfile = {
  fullName: string;
  email: string;
  address?: string;
  type?: string;
  phone?: string;
};

export function ProfileCircle() {
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    async function fetchProfile() {
      const res = await fetch("/api/profile");
      if (res.ok) {
        const data = await res.json();
        setUser(data.user || null);
      } else {
        setUser(null);
      }
    }
    fetchProfile();
  }, []);

  if (!user) {
    return (
      <Link className="px-2 py-1 rounded hover:bg-muted text-blue-600 ml-auto" href="/login">
        Login
      </Link>
    );
  }

  const profileComplete = user.address && user.type && user.phone;
  return (
    <div className="relative group ml-auto">
      <Link href={profileComplete ? "/main" : "/complete-profile"} title={user.fullName} className="flex items-center">
        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-lg font-bold cursor-pointer">
          {user.fullName.charAt(0).toUpperCase()}
        </div>
      </Link>
      <div className="absolute right-0 mt-2 w-56 bg-white border rounded shadow-lg p-4 z-50 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity duration-200">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-2xl">
            {user.fullName.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="font-bold">{user.fullName}</div>
            <div className="text-gray-600 text-sm">{user.email}</div>
            {profileComplete && <>
              <div className="text-gray-600 text-sm">{user.type}</div>
              <div className="text-gray-600 text-sm">{user.phone}</div>
              <div className="text-gray-600 text-sm">{user.address}</div>
            </>}
          </div>
        </div>
        <Link href={profileComplete ? "/main" : "/complete-profile"} className="block text-blue-600 hover:underline text-sm mb-2">{profileComplete ? "View Profile" : "Complete Profile"}</Link>
        <button onClick={() => {
          document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
          window.location.href = "/login";
        }} className="w-full py-1 px-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm">Logout</button>
      </div>
    </div>
  );
}

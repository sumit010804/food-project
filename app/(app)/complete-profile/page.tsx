"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function CompleteProfilePage() {
  const [user, setUser] = useState<{ fullName: string; email: string } | null>(null);
  const [address, setAddress] = useState("");
  const [type, setType] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    fetch("/api/profile").then(async (res) => {
      if (res.ok) {
        const data = await res.json();
        setUser(data.user || null);
        if (data.user?.address) setAddress(data.user.address);
        if (data.user?.type) setType(data.user.type);
        if (data.user?.phone) setPhone(data.user.phone);
      } else {
        router.replace("/login");
      }
    });
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!address || !type || !phone) {
      setError("All fields are required.");
      return;
    }
    const res = await fetch("/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ address, type, phone })
    });
    if (res.ok) {
      router.replace("/main");
    } else {
      setError("Failed to save profile.");
    }
  }

  if (!user) return <div className="p-6">Loading…</div>;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded shadow">
        <h2 className="text-2xl font-bold text-center mb-4">Complete Your Profile</h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium">Address</label>
            <input value={address} onChange={e => setAddress(e.target.value)} className="w-full px-3 py-2 border rounded" required />
          </div>
          <div>
            <label className="block text-sm font-medium">Type</label>
            <select value={type} onChange={e => setType(e.target.value)} className="w-full px-3 py-2 border rounded" required>
              <option value="">Select</option>
              <option value="individual">Individual</option>
              <option value="organisation">Organisation</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">Phone Number</label>
            <input value={phone} onChange={e => setPhone(e.target.value)} className="w-full px-3 py-2 border rounded" required />
          </div>
          {error && <div className="text-red-600 text-sm">{error}</div>}
          <button type="submit" className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700">Save</button>
        </form>
      </div>
    </div>
  );
}

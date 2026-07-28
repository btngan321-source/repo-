const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options?.headers,
    },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(body.message || `API error: ${res.status}`);
  }
  return res.json();
}

export type BackendUser = {
  id: string;
  _id: string;
  username: string;
  email: string;
  display_name: string;
  avatar: string | null;
  banner: string | null;
  balance: number;
  settings: Record<string, unknown>;
  isProfileCompleted: boolean;
  isEmailVerified: boolean;
  role: string;
  status?: string;
  lastSeen?: number;
  bio?: string;
  location?: string;
  website?: string;
  gender?: string;
  interests?: string[];
  languages?: string[];
  skills?: string[];
};

export const api = {
  auth: {
    me: () => request<BackendUser>("/api/auth/me"),
    login: (email: string, password: string) =>
      request<{ token: string; user: BackendUser }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      }),
    register: (username: string, email: string, password: string, extra?: Record<string, unknown>) =>
      request<{ token: string; pendingId: string; message: string }>("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ username, email, password, ...extra }),
      }),
    verifyOtp: (otp: string) =>
      request<{ message: string; token?: string; user?: BackendUser }>("/api/auth/verify-otp", {
        method: "POST",
        body: JSON.stringify({ otp }),
      }),
    updateProfile: (data: Partial<BackendUser>) =>
      request<{ message: string; user: BackendUser }>("/api/auth/update-profile", {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    updateSettings: (settings: Record<string, unknown>) =>
      request<{ message: string; settings: Record<string, unknown> }>("/api/auth/update-settings", {
        method: "PUT",
        body: JSON.stringify({ settings }),
      }),
  },
  social: {
    friends: () => request<BackendUser[]>("/api/social/friends"),
    search: (query: string) =>
      request<BackendUser[]>(`/api/social/search?query=${encodeURIComponent(query)}`),
    profile: (id: string) => request<BackendUser>(`/api/social/profile/${id}`),
    friendRequest: (friendId: string) =>
      request<{ message: string; requestId: string }>("/api/social/friends/request", {
        method: "POST",
        body: JSON.stringify({ friendId }),
      }),
  },
};

export const MOCK_USER: BackendUser = {
  id: "me",
  _id: "me",
  username: "ahmad",
  email: "ahmad@ripple.io",
  display_name: "أحمد المنصور",
  avatar: null,
  banner: null,
  balance: 100,
  settings: {},
  isProfileCompleted: true,
  isEmailVerified: true,
  role: "user",
  status: "online",
  lastSeen: Date.now(),
  bio: "مطوّر واجهات مع 8 سنوات خبرة في بناء تطبيقات ويب معقّدة. مهتم بتصميم أنظمة قابلة للتوسّع وتجربة مستخدم متميزة.",
  location: "الرياض، السعودية",
  website: "ahmad.dev",
  interests: ["تصميم الواجهات", "الأدوات المطوّرة", "الأنظمة الموزّعة", "التصوير"],
  languages: ["العربية", "الإنجليزية", "الفرنسية"],
  skills: ["React", "TypeScript", "Node.js", "GraphQL", "Figma", "Tailwind CSS"],
};

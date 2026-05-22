const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    credentials: 'include', // Send cookies (NextAuth token) to backend
    ...options,
  });

  if (!res.ok) {
    throw new Error(`API Error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

export const api = {
  // AI Endpoints
  ai: {
    generateCaption: (topic: string, platform?: string) =>
      request<{ success: boolean; caption: string }>('/ai/generate-caption', {
        method: 'POST',
        body: JSON.stringify({ topic, platform }),
      }),

    generateHashtags: (topic: string, count?: number) =>
      request<{ success: boolean; hashtags: string[] }>('/ai/generate-hashtags', {
        method: 'POST',
        body: JSON.stringify({ topic, count }),
      }),

    rewrite: (content: string, tone: string) =>
      request<{ success: boolean; rewritten: string }>('/ai/rewrite', {
        method: 'POST',
        body: JSON.stringify({ content, tone }),
      }),

    chat: (messages: { role: 'user' | 'assistant'; content: string }[]) =>
      request<{ success: boolean; reply: string }>('/ai/chat', {
        method: 'POST',
        body: JSON.stringify({ messages }),
      }),

    bestTime: (platform: string) =>
      request<{ success: boolean; suggestions: { day: string; time: string; reason: string }[] }>(`/ai/best-time?platform=${platform}`),
  },

  // Posts Endpoints
  posts: {
    create: (data: { organizationId: string; accountId: string; content: string; mediaUrls?: string[]; scheduledFor?: string; status?: string }) =>
      request<{ success: boolean; post: any }>('/posts', {
        method: 'POST',
        body: JSON.stringify(data),
      }),

    getAll: (organizationId: string) =>
      request<{ success: boolean; posts: any[] }>(`/posts?organizationId=${organizationId}`),

    getScheduled: (organizationId: string) =>
      request<{ success: boolean; posts: any[] }>(`/posts/scheduled?organizationId=${organizationId}`),

    update: (id: string, data: Partial<{ content: string; scheduledFor: string; status: string }>) =>
      request<{ success: boolean; post: any }>(`/posts/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),

    delete: (id: string) =>
      request<{ success: boolean; result: any }>(`/posts/${id}`, {
        method: 'DELETE',
      }),
  },

  // Accounts Endpoints
  accounts: {
    getAll: (organizationId: string) =>
      request<{ success: boolean; accounts: any[] }>(`/accounts?organizationId=${organizationId}`),

    connect: (data: { organizationId: string; platform: string; platformUserId: string; accessToken: string }) =>
      request<{ success: boolean; account: any }>('/accounts/connect', {
        method: 'POST',
        body: JSON.stringify(data),
      }),

    disconnect: (id: string) =>
      request<{ success: boolean; result: any }>(`/accounts/${id}`, {
        method: 'DELETE',
      }),
  },
};

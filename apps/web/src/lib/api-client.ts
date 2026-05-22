import { getSession } from "next-auth/react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

type FetchOptions = RequestInit & {
  params?: Record<string, string>;
};

class ApiClient {
  private async getAuthToken() {
    const session = await getSession();
    // In a real app we'd pass a dedicated JWT to the backend.
    // For now we'll pass the session user ID as a simple auth mechanism
    // so the backend knows who is calling.
    // A better approach is NextAuth JWT callback sending the token.
    return (session?.user as any)?.id;
  }

  private buildUrl(path: string, params?: Record<string, string>) {
    const url = new URL(`${API_BASE_URL}${path}`);
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, value);
      });
    }
    return url.toString();
  }

  async request<T>(path: string, options: FetchOptions = {}): Promise<T> {
    const userId = await this.getAuthToken();
    const requestHeaders: Record<string, string> = {
      "Content-Type": "application/json",
      ...(options.headers as Record<string, string> || {})
    };

    if (userId) {
      requestHeaders["Authorization"] = `Bearer ${userId}`; // Mock token using userId for simplicity
    }

    const response = await fetch(this.buildUrl(path, options.params), {
      ...options,
      headers: requestHeaders,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `API error: ${response.status}`);
    }

    return response.json();
  }

  get<T>(path: string, options?: FetchOptions) {
    return this.request<T>(path, { ...options, method: "GET" });
  }

  post<T>(path: string, data?: any, options?: FetchOptions) {
    return this.request<T>(path, {
      ...options,
      method: "POST",
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  put<T>(path: string, data?: any, options?: FetchOptions) {
    return this.request<T>(path, {
      ...options,
      method: "PUT",
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  delete<T>(path: string, options?: FetchOptions) {
    return this.request<T>(path, { ...options, method: "DELETE" });
  }
}

export const api = new ApiClient();

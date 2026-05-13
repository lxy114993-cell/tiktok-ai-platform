export type ImageSize = "256x256" | "512x512" | "1024x1024" | "1024x1792" | "1792x1024";

export interface GenerateImageParams {
  prompt: string;
  size: ImageSize;
  model?: "gemini" | "nano-banana";
}

export interface ImageRecord {
  id: string;
  prompt: string;
  image_url: string;
  size: string;
  created_at: string;
}

export interface VideoRecord {
  id: string;
  prompt: string;
  video_url: string | null;
  status: "pending" | "processing" | "completed" | "failed";
  reference_image_url?: string;
  created_at: string;
}

export interface UserProfile {
  id: string;
  email: string;
  credits: number;
  total_images_generated: number;
  total_videos_generated: number;
  created_at: string;
}

export interface PricingPlan {
  name: string;
  credits: number;
  price: number;
  popular?: boolean;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "/api";

async function fetchAPI<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: "Request failed" }));
    throw new Error(error.message || `HTTP ${res.status}`);
  }

  return res.json();
}

// Auth
export const authApi = {
  sendCode: (email: string) =>
    fetchAPI<{ success: boolean }>("/auth/send-code", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),

  verify: (email: string, code: string) =>
    fetchAPI<{ user: UserProfile; token: string }>("/auth/verify", {
      method: "POST",
      body: JSON.stringify({ email, code }),
    }),
};

// Image
export const imageApi = {
  generate: (params: GenerateImageParams) =>
    fetchAPI<{ id: string; image_url: string }>("/image/generate", {
      method: "POST",
      body: JSON.stringify(params),
    }),

  getHistory: () =>
    fetchAPI<{ images: ImageRecord[] }>("/image/history"),
};

// Video
export const videoApi = {
  generate: (prompt: string, referenceImage?: File) => {
    const formData = new FormData();
    formData.append("prompt", prompt);
    if (referenceImage) {
      formData.append("reference_image", referenceImage);
    }
    return fetchAPI<{ id: string }>("/video/generate", {
      method: "POST",
      body: formData,
      headers: {}, // Let browser set content-type for FormData
    });
  },

  getHistory: () =>
    fetchAPI<{ videos: VideoRecord[] }>("/video/history"),

  getStatus: (id: string) =>
    fetchAPI<VideoRecord>(`/video/status/${id}`),
};

// Credits
export const creditsApi = {
  getBalance: () =>
    fetchAPI<{ balance: number }>("/credits/balance"),
};

// Payment
export const paymentApi = {
  createCheckout: (planId: string) =>
    fetchAPI<{ url: string }>("/payment/create-checkout", {
      method: "POST",
      body: JSON.stringify({ plan_id: planId }),
    }),
};

export const PRICING_PLANS: PricingPlan[] = [
  { name: "入门", credits: 100, price: 9.9 },
  { name: "进阶", credits: 300, price: 29, popular: true },
  { name: "专业", credits: 1000, price: 79 },
];

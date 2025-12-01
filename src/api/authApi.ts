// src/api/authApi.ts
export type LoginInput = {
  email: string;
  password: string;
};

export type AuthUser = {
  id: string;
  name: string;
  email: string;
};

export type LoginResponse = {
  token: string;
  user: AuthUser;
};

/**
 * Simulated login API.
 * Later you can replace this with a real fetch() call.
 */
export async function loginApi(input: LoginInput): Promise<LoginResponse> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  // Very basic fake validation
  if (!input.email || !input.password) {
    throw new Error("Invalid email or password.");
  }

  // In a real app you'll get this from the backend
  return {
    token: "fake-token-123",
    user: {
      id: "user-1",
      name: "Demo User",
      email: input.email.toLowerCase(),
    },
  };
}

import { env } from "../env";
import { AuthType } from "../types";

const AUTH_URL = env.NEXT_PUBLIC_AUTH_URL + "/api/auth";

const signUpEmail = async (email: string, password: string): Promise<{ token: string, user: AuthType.User} | undefined> => {
  try {
    const res =  await fetch(AUTH_URL + "/sign-up/email", {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: "",
        email,
        password,
      })
    })

    return await res.json();
  } catch (err) {
    console.error(err)
    return;
  }
}

const signInEmail = async (email: string, password: string): Promise<{ token: string, user: AuthType.User, message: string, code?: string} | undefined> => {
  try {
    const res =  await fetch(AUTH_URL + "/sign-in/email", {
      method: "POST",
      credentials: "include",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: "",
        email,
        password,
      })
    })

    return await res.json();
  } catch (err) {
    console.error(err)
    return;
  }
}

const requestPasswordReset = async (email: string): Promise<{ status: boolean, message: string} | undefined> => {
  try {
    const res =  await fetch(AUTH_URL + "/request-password-reset", {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
      })
    })

    return await res.json();
  } catch (err) {
    console.error(err)
    return;
  }
}

const resetPassword = async (newPassword: string, token: string): Promise<{ status: boolean, message: string} | undefined> => {
  try {
    const res =  await fetch(AUTH_URL + "/reset-password", {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        newPassword, token
      })
    })

    return await res.json();
  } catch (err) {
    console.error(err)
    return;
  }
}

const verifyEmail= async (token: string): Promise<{ status: boolean, user: AuthType.User} | undefined> => {
  try {
    const res =  await fetch(AUTH_URL + "/verify-email?token=" + token, {
      headers: {
        'Content-Type': 'application/json',
      },
    })

    return await res.json();
  } catch (err) {
    console.error(err)
    return;
  }
}


const signOut= async (): Promise<{ success: boolean} | undefined> => {
  try {
    const res =  await fetch(AUTH_URL + "/sign-in/email", {
      method: "POST",
      credentials: "include",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({})
    })

    return await res.json();
  } catch (err) {
    console.error(err)
    return;
  }
}

const getSession = async (headers?: Record<string, string | null>): Promise<{ session: Record<string, string>, user: AuthType.User} | undefined> => {
  try {
    const res =  await fetch(AUTH_URL + "/get-session", {
      method: "GET",
      credentials: "include",
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    })

    return await res.json();
  } catch (err) {
    console.error(err)
    return;
  }
}

export { signUpEmail, signInEmail, requestPasswordReset, resetPassword, verifyEmail, signOut, getSession };

import React from "react";
import { useSignIn } from "@clerk/clerk-react";
import "../styles/SocialLogin.css";

export default function SocialLoginButtons() {
  const { signIn, isLoaded } = useSignIn();

  const handleOAuthLogin = async (provider) => {
    if (!isLoaded || !signIn) {
      console.warn("Clerk is initializing or REACT_APP_CLERK_PUBLISHABLE_KEY is not configured");
      alert(`Connecting to ${provider === 'oauth_google' ? 'Google' : 'Microsoft'} via Clerk...`);
      return;
    }

    try {
      await signIn.authenticateWithRedirect({
        strategy: provider,
        redirectUrl: "/sso-callback",
        redirectUrlComplete: "/browse",
      });
    } catch (err) {
      console.error(`Clerk ${provider} login error:`, err);
    }
  };

  return (
    <div className="social-login-container">
      <div className="social-divider">
        <span>OR CONTINUE WITH</span>
      </div>

      <div className="social-buttons-grid">
        {/* Google Login Button */}
        <button
          type="button"
          className="social-btn google-btn"
          onClick={() => handleOAuthLogin("oauth_google")}
        >
          <svg className="social-icon" viewBox="0 0 24 24" width="20" height="20">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.28v3.13C3.26 21.3 7.31 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.6H1.28C.46 8.23 0 10.06 0 12s.46 3.77 1.28 5.4l4-3.13z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.28 6.6l4 3.13c.95-2.83 3.6-4.98 6.72-4.98z"
            />
          </svg>
          <span>Google</span>
        </button>

        {/* Microsoft Login Button */}
        <button
          type="button"
          className="social-btn microsoft-btn"
          onClick={() => handleOAuthLogin("oauth_microsoft")}
        >
          <svg className="social-icon" viewBox="0 0 23 23" width="20" height="20">
            <path fill="#f35325" d="M1 1h10v10H1z" />
            <path fill="#81bc06" d="M12 1h10v10H12z" />
            <path fill="#05a6f0" d="M1 12h10v10H1z" />
            <path fill="#ffba08" d="M12 12h10v10H12z" />
          </svg>
          <span>Microsoft</span>
        </button>
      </div>
    </div>
  );
}

declare namespace Cloudflare {
  interface Env {
    VISITS?: KVNamespace;
    GOOGLE_CLIENT_ID?: string;
    GOOGLE_CLIENT_SECRET?: string;
    GITHUB_CLIENT_ID?: string;
    GITHUB_CLIENT_SECRET?: string;
    X_CLIENT_ID?: string;
    X_CLIENT_SECRET?: string;
    /** The @officenoun reply desk (docs/x-desk.md); separate from X sign-in above. */
    X_DESK_TOKEN_KEY?: string;
    X_DESK_OFF?: string;
    /** A public key (base64 SPKI) for the inbox, if the one in the code is ever lost. Not a secret. */
    X_DESK_INBOX_KEY?: string;
    PASSKEY_ALLOWED_ORIGINS?: string;
    SEND_EMAIL?: SendEmail;
    KENNEL_DAILY?: Fetcher;
    RESEND_API_KEY?: string;
    RESEND_WEBHOOK_SECRET?: string;
    PC_RATES_KV?: KVNamespace;
    POINTCAST_BROADCAST_EMAIL?: string;
    SPOTIFY_CLIENT_ID?: string;
    SPOTIFY_CLIENT_SECRET?: string;
    SPOTIFY_TOKEN_ENCRYPTION_KEY?: string;
    SHOPIFY_CLIENT_ID?: string;
    SHOPIFY_CLIENT_SECRET?: string;
    POINTCAST_INTEGRATION_ENCRYPTION_KEY?: string;
    POINTCAST_25_CHECKOUT_URL?: string;
    KENNEL_CLUB_CLAIM_SECRET_KEY?: string;
    KENNEL_CLUB_CLAIM_DAILY_CAP?: string;
    X402_PAY_TO?: string;
    X402_FACILITATOR_URL?: string;
    X402_PRICE_UNITS?: string;
    X402_ASSET?: string;
    X402_RECEIPT_SK?: string;
    X402_RECEIPT_AGENT_ID?: string;
    X402_MODE?: string;
    AI_PURCHASES_ENABLED?: string;
    AUTH_DB?: D1Database;
    AGENT_CABINET_ENABLED?: string;
    AGENT_CABINET_MAINNET_APPROVED?: string;
    AGENT_CABINET_PUBLICATION_JSON?: string;
    AGENT_CABINET_SPONSOR_ADDRESS?: string;
    AGENT_CABINET_SPONSOR_SECRET_KEY?: string;
    AGENT_CABINET_RPC_URL?: string;
    AGENT_CABINET_MAX_OPERATION_MUTEZ?: string;
    AGENT_CABINET_TOTAL_BUDGET_MUTEZ?: string;
    AGENT_CABINET_PRICE_UNITS?: string;
    AGENT_CABINET_X402_PROFILE_APPROVED?: string;
    POST_OFFICE_PRICE_UNITS?: string;
    POST_OFFICE_ALIAS_DAILY_CAP?: string;
    POST_OFFICE_GLOBAL_DAILY_CAP?: string;
    /** Bearer for POST /api/grok/inbox/:id/answer. Set in the Pages dashboard. Never commit a value. */
    GROK_INBOX_TOKEN?: string;
  }
}

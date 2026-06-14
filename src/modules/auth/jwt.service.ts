import { createHmac } from "node:crypto";
import { env } from "@/config/env";

function base64UrlEncode(str: string | Buffer): string {
  return (Buffer.isBuffer(str) ? str : Buffer.from(str))
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function base64UrlDecode(str: string): Buffer {
  str = str.replace(/-/g, "+").replace(/_/g, "/");
  while (str.length % 4) str += "=";
  return Buffer.from(str, "base64");
}

export const jwtService = {
  async signAccess(payload: any) {
    const header = { alg: "HS256", typ: "JWT" };
    const now = Math.floor(Date.now() / 1000);
    const exp = now + 900; // 15 mins
    const fullPayload = { ...payload, iat: now, exp };

    const encodedHeader = base64UrlEncode(JSON.stringify(header));
    const encodedPayload = base64UrlEncode(JSON.stringify(fullPayload));

    const signature = createHmac("sha256", env.JWT_SECRET)
      .update(`${encodedHeader}.${encodedPayload}`)
      .digest();
    const encodedSignature = base64UrlEncode(signature);

    return `${encodedHeader}.${encodedPayload}.${encodedSignature}`;
  },

  async verifyAccess(token: string) {
    try {
      const [header, payload, signature] = token.split(".");
      if (!header || !payload || !signature) return null;

      const expectedSignature = base64UrlEncode(
        createHmac("sha256", env.JWT_SECRET)
          .update(`${header}.${payload}`)
          .digest()
      );

      if (signature !== expectedSignature) {
        console.error("❌ Manual Signature Mismatch");
        return null;
      }

      const decodedPayload = JSON.parse(base64UrlDecode(payload).toString());
      if (decodedPayload.exp && decodedPayload.exp < Math.floor(Date.now() / 1000)) {
        console.error("❌ Manual Token Expired");
        return null;
      }

      return decodedPayload;
    } catch (e) {
      return null;
    }
  },

  async signRefresh(payload: any) {
    // Similar to signAccess but with JWT_REFRESH_SECRET
    const header = { alg: "HS256", typ: "JWT" };
    const now = Math.floor(Date.now() / 1000);
    const exp = now + 604800; // 7 days
    const fullPayload = { ...payload, iat: now, exp };

    const encodedHeader = base64UrlEncode(JSON.stringify(header));
    const encodedPayload = base64UrlEncode(JSON.stringify(fullPayload));

    const signature = createHmac("sha256", env.JWT_REFRESH_SECRET)
      .update(`${encodedHeader}.${encodedPayload}`)
      .digest();
    
    return `${encodedHeader}.${encodedPayload}.${base64UrlEncode(signature)}`;
  },

  async verifyRefresh(token: string) {
    try {
      const [header, payload, signature] = token.split(".");
      const expectedSignature = base64UrlEncode(
        createHmac("sha256", env.JWT_REFRESH_SECRET)
          .update(`${header}.${payload}`)
          .digest()
      );
      if (signature !== expectedSignature) return null;
      return JSON.parse(base64UrlDecode(payload).toString());
    } catch (e) {
      return null;
    }
  }
};

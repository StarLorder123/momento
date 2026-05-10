import type { OAuthConfig, OAuthUserConfig } from "next-auth/providers/oauth";
import type { TokenSet } from "next-auth";

interface AlipayUserResponse {
  user_id: string;
  nick_name?: string;
  avatar?: string;
}

interface AlipayErrorResponse {
  code: string;
  msg: string;
  sub_code?: string;
  sub_msg?: string;
}

interface AlipayProfile {
  id: string;
  name?: string | null;
  image?: string | null;
}

const makeTimestamp = () =>
  new Date().toISOString().replace("T", " ").slice(0, 19);

export default function AlipayProvider(
  config: OAuthUserConfig<AlipayProfile>
): OAuthConfig<AlipayProfile> {
  return {
    id: "alipay",
    name: "支付宝",
    type: "oauth",
    authorization: {
      url: "https://openauth.alipay.com/oauth2/publicAuthorize.htm",
      params: { scope: "auth_user", access_type: "auth" },
    },
    token: {
      url: "https://openapi.alipay.com/gateway/do",
      async request({ params }) {
        const code = params?.code as string;

        // Step 1: Exchange auth_code for access_token
        const tokenParams = new URLSearchParams({
          app_id: config.clientId!,
          method: "alipay.system.oauth.token",
          charset: "utf-8",
          sign_type: "RSA2",
          timestamp: makeTimestamp(),
          version: "1.0",
          auth_code: code,
          grant_type: "authorization_code",
        });

        const resp1 = await fetch(
          `https://openapi.alipay.com/gateway/do?${tokenParams}`,
          { method: "POST" }
        );
        const data1 = (await resp1.json()) as Record<string, unknown>;
        const tokenResult = data1[
          "alipay_system_oauth_token_response"
        ] as AlipayUserResponse | AlipayErrorResponse;

        if ("sub_code" in tokenResult) {
          throw new Error(
            (tokenResult as AlipayErrorResponse).sub_msg ??
              "Alipay token exchange failed"
          );
        }

        const accessToken = data1["access_token"] as string;

        // Step 2: Fetch user info via alipay.user.info.share
        const userInfoParams = new URLSearchParams({
          app_id: config.clientId!,
          method: "alipay.user.info.share",
          charset: "utf-8",
          sign_type: "RSA2",
          timestamp: makeTimestamp(),
          version: "1.0",
          access_token: accessToken,
        });

        const resp2 = await fetch(
          `https://openapi.alipay.com/gateway/do?${userInfoParams}`,
          { method: "POST" }
        );
        const data2 = (await resp2.json()) as Record<string, unknown>;
        const userInfo = data2[
          "alipay_user_info_share_response"
        ] as AlipayUserResponse | undefined;

        return {
          tokens: {
            access_token: accessToken,
            expires_in: data1["expires_in"] as number | undefined,
            refresh_token: data1["refresh_token"] as string | undefined,
          } satisfies TokenSet,
          profile: {
            id: (tokenResult as AlipayUserResponse).user_id,
            name: userInfo?.nick_name ?? null,
            image: userInfo?.avatar ?? null,
          },
        };
      },
    },
    profile(profile: AlipayProfile) {
      return {
        id: profile.id,
        name: profile.name ?? null,
        image: profile.image ?? null,
        email: null,
      };
    },
    style: { logo: "/alipay.svg", bg: "#1677FF", text: "#fff" },
    options: config,
  };
}

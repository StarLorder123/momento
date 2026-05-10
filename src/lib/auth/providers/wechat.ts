import type { OAuthConfig, OAuthUserConfig } from "next-auth/providers/oauth";

interface WeChatProfile {
  openid: string;
  nickname: string;
  sex: number;
  province: string;
  city: string;
  country: string;
  headimgurl: string;
  unionid?: string;
}

export default function WeChatProvider(
  config: OAuthUserConfig<WeChatProfile>
): OAuthConfig<WeChatProfile> {
  return {
    id: "wechat",
    name: "微信",
    type: "oauth",
    authorization: {
      url: "https://open.weixin.qq.com/connect/qrconnect",
      params: { scope: "snsapi_login", response_type: "code" },
    },
    token: "https://api.weixin.qq.com/sns/oauth2/access_token",
    userinfo: "https://api.weixin.qq.com/sns/userinfo",
    profile(profile: WeChatProfile) {
      return {
        id: profile.unionid ?? profile.openid,
        name: profile.nickname,
        image: profile.headimgurl,
        email: null,
      };
    },
    style: { logo: "/wechat.svg", bg: "#07C160", text: "#fff" },
    options: config,
  };
}

"use client";

import { useState } from "react";
import { signIn, signOut, useSession } from "next-auth/react";
import { LogOut, User, X } from "lucide-react";

interface LoginDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function LoginDialog({ open, onClose }: LoginDialogProps) {
  const { data: session } = useSession();
  const [loading, setLoading] = useState<string | null>(null);

  if (!open) return null;

  const handleProviderLogin = async (provider: string) => {
    setLoading(provider);
    await signIn(provider, { callbackUrl: "/" });
  };

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
        >
          <X size={18} />
        </button>

        {session ? (
          <>
            <div className="mb-6 text-center">
              <h2 className="text-xl font-semibold text-gray-900">
                已登录
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                你已通过认证
              </p>
            </div>
            <div className="flex flex-col items-center gap-4">
              {session.user.image && (
                <img
                  src={session.user.image}
                  alt={session.user.name ?? "avatar"}
                  className="h-20 w-20 rounded-full border-2 border-gray-200"
                />
              )}
              <div className="text-center">
                <p className="font-medium text-gray-900">
                  {session.user.name ?? session.user.email ?? "User"}
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  {session.user.email ?? "No email"}
                </p>
              </div>
              <button
                onClick={handleLogout}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-3 font-medium text-red-600 transition-colors hover:bg-red-100"
              >
                <LogOut size={18} />
                退出登录
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="mb-6 text-center">
              <h2 className="text-xl font-semibold text-gray-900">
                欢迎回来
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                选择一种方式快速登录
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => handleProviderLogin("wechat")}
                disabled={loading !== null}
                className="flex items-center justify-center gap-3 rounded-xl bg-[#07C160] px-4 py-3.5 font-medium text-white transition-all hover:bg-[#06A850] active:scale-[0.98] disabled:opacity-50"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8.691 16.637c-.565 0-1.02-.168-1.365-.504-.346-.336-.565-.776-.66-1.32-.168-.545.042-1.12.464-1.618.421-.504 1.006-.877 1.661-1.118.654-.241 1.374-.239 2.012-.013.638.226 1.168.619 1.524 1.178.084.14.147.266.191.378l-.504.196c-.056.21-.168.392-.336.546-.168.154-.37.282-.59.378-.22.097-.454.168-.702.212-.247.042-.504.07-.761.07-.392 0-.756-.07-1.092-.21-.336-.14-.63-.336-.882-.574-.252-.239-.448-.532-.588-.882-.14-.35-.21-.742-.21-1.176 0-.56.154-1.064.462-1.512.308-.448.735-.812 1.281-1.092.546-.281 1.148-.421 1.806-.421.42 0 .819.056 1.197.168.378.112.721.281 1.036.504.315.222.581.503.805.839.222.337.378.727.462 1.168.042.21.056.406.056.588 0 .14-.014.28-.042.42-.028.14-.084.266-.154.378l-1.302-.49c.056-.21.07-.378.07-.504 0-.476-.126-.91-.378-1.302-.252-.392-.602-.693-1.05-.903-.448-.211-.952-.315-1.512-.315-.63 0-1.176.126-1.638.378-.462.252-.84.594-1.134.996-.294.402-.448.864-.462 1.386.014.518.196.994.546 1.428.35.434.812.77 1.386 1.008.574.239 1.218.281 1.932.126l-.392 1.47c-.154.028-.336.042-.546.042h-.966zm9.078-.756c-.49 0-.91-.126-1.26-.378-.35-.252-.616-.588-.798-1.008-.182-.42-.252-.896-.21-1.428 0-.448.112-.854.336-1.218.222-.365.518-.658.882-.882.365-.224.77-.35 1.218-.35.42 0 .798.112 1.134.336.336.224.616.532.84.924.222.392.336.86.336 1.4 0 .476-.098.952-.294 1.428-.196.476-.49.882-.882 1.218-.392.336-.86.588-1.4.756v.18zm-3.528-4.242c-.686-.308-1.344-.42-1.974-.42-.882 0-1.602.238-2.164.714-.562.476-.924 1.12-1.092 1.932-.168.812-.14 1.596.084 2.352.224.756.602 1.386 1.134 1.89.532.504 1.176.882 1.932 1.134.756.252 1.596.35 2.52.294 1.4-.07 2.548-.49 3.444-1.26.896-.77 1.47-1.82 1.722-3.15.252-1.33.182-2.688-.21-4.074-.392-1.386-1.134-2.492-2.226-3.318-1.092-.826-2.45-1.274-4.074-1.344-.63 0-1.232.07-1.806.21-.574.14-1.106.336-1.596.588-.49.252-.91.56-1.26.924-.35.365-.588.798-.714 1.296-.126.497-.14.994-.042 1.49.098.497.322.938.672 1.323.35.386.812.672 1.386.854.574.181 1.162.21 1.764.084.602-.127 1.092-.392 1.47-.798.378-.406.616-.896.714-1.47.098-.574.07-1.162-.084-1.764z"/>
                </svg>
                <span>微信登录</span>
                {loading === "wechat" && (
                  <span className="ml-2 h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                )}
              </button>

              <button
                onClick={() => handleProviderLogin("alipay")}
                disabled={loading !== null}
                className="flex items-center justify-center gap-3 rounded-xl bg-[#1677FF] px-4 py-3.5 font-medium text-white transition-all hover:bg-[#1567DC] active:scale-[0.98] disabled:opacity-50"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21.422 14.158c-1.15-.2-2.688-.516-4.297-.884-.382-.098-.714-.22-1.002-.355 1.26-.932 2.662-2.052 3.87-3.356.352-.387.672-.81.954-1.262-1.462-.59-3.166-1.03-5.068-1.29L14.96 6.8c-.46-1.05-1.28-1.5-2.12-1.5-.34 0-.66.06-.96.18-.1.04-.2.08-.3.12.62-.2.96-.44.96-.72 0-.18-.08-.36-.22-.52-.14-.16-.32-.26-.54-.28-.02 0-.04 0-.06 0-.02 0-.04 0-.06.02-.26.04-.46.16-.6.34-.14.18-.22.4-.22.64 0 .14.04.28.12.4.08.12.2.22.36.28l-.04.04c-.16.12-.3.26-.42.42-.12.16-.2.34-.24.54-.04.2-.04.4 0 .58.04.18.12.34.24.48.12.14.28.26.48.34l.52.24c-.02.16-.04.32-.06.48-.06.34-.08.68-.06 1.02 0 .34.06.68.16 1.02.1.34.24.66.42.96.18.3.42.58.72.84.3.26.66.48 1.08.66.42.18.88.3 1.38.36.5.06 1.04.06 1.62 0 .58-.06 1.18-.18 1.8-.36.62-.18 1.26-.42 1.92-.72.66-.3 1.32-.66 1.98-1.08.66-.42 1.32-.9 1.98-1.44.66-.54 1.32-1.14 1.98-1.8.66-.66 1.32-1.38 1.98-2.16-.66.78-1.32 1.5-1.98 2.16-.66.66-1.32 1.26-1.98 1.8-.66.54-1.32 1.02-1.98 1.44-.66.42-1.32.78-1.98 1.08-.62.3-1.26.54-1.92.72-.56.18-1.16.3-1.8.36z"/>
                </svg>
                <span>支付宝登录</span>
                {loading === "alipay" && (
                  <span className="ml-2 h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                )}
              </button>

              <div className="my-2 flex items-center gap-3">
                <div className="h-px flex-1 bg-gray-200" />
                <span className="text-xs text-gray-400">或</span>
                <div className="h-px flex-1 bg-gray-200" />
              </div>

              <button
                onClick={() => handleProviderLogin("credentials")}
                disabled={loading !== null}
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-600 transition-all hover:bg-gray-50 active:scale-[0.98] disabled:opacity-50"
              >
                <User size={16} />
                继续访客模式
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

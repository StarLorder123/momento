"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { LogIn, User } from "lucide-react";
import LoginDialog from "./LoginDialog";

export default function UserButton() {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:bg-gray-200"
        title={session ? "账户设置" : "登录"}
      >
        {session?.user?.image ? (
          <img
            src={session.user.image}
            alt={session.user.name ?? "avatar"}
            className="h-full w-full rounded-full object-cover"
          />
        ) : session ? (
          <User size={18} />
        ) : (
          <LogIn size={18} />
        )}
      </button>
      <LoginDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { auth, signIn, signOut } from "@/auth";
import Providers from "@/app/providers";
import { APP_NAME } from "@/shared/constants";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: APP_NAME,
  description: "Gestión de actas de aceptación"
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  return (
    <html lang="es">
      <body>
        <Providers>
          <header className="border-b border-slate-200 bg-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
              <Link href="/" className="text-lg font-semibold text-slate-900">
                {APP_NAME}
              </Link>
              <div className="flex items-center gap-3">
                {session?.user ? (
                  <>
                    <div className="text-right text-xs">
                      <p className="font-medium">{session.user.name}</p>
                      <p className="text-slate-500">{session.user.department}</p>
                    </div>
                    <form
                      action={async () => {
                        "use server";
                        await signOut({ redirectTo: "/" });
                      }}
                    >
                      <button className="rounded-md bg-slate-900 px-3 py-2 text-sm text-white">Salir</button>
                    </form>
                  </>
                ) : (
                  <form
                    action={async () => {
                      "use server";
                      await signIn("microsoft-entra-id");
                    }}
                  >
                    <button className="rounded-md bg-blue-600 px-3 py-2 text-sm text-white">Ingresar con Entra ID</button>
                  </form>
                )}
              </div>
            </div>
          </header>
          <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
        </Providers>
      </body>
    </html>
  );
}

import CoolImage from "@/components/common/cool-image";

import AuthFooter from "./components/auth-footer";

interface IProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: IProps) {
  return (
    <main className="flex h-dvh min-h-dvh flex-col overflow-hidden bg-background">
      <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[2fr_3fr]">
        <div className="relative h-44 overflow-hidden border-b border-border sm:h-52 md:h-auto md:min-h-0 md:border-r md:border-b-0">
          <CoolImage
            src="/images/bg.png"
            alt="Auth background"
            fill
            className="object-cover"
          />
        </div>

        <div className="flex min-h-0 min-w-0 flex-col overflow-hidden bg-card">
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto px-4 py-6 sm:px-8 sm:py-10 md:px-14">
            <div className="flex w-full flex-col items-center">
              <div className="flex w-full shrink-0 items-center justify-center">
                <CoolImage
                  src="/images/logo1.png"
                  alt="Jumbo"
                  width={1920}
                  height={1080}
                  className="mx-auto aspect-video h-auto w-full max-w-28 object-contain sm:max-w-36 md:max-w-40"
                />
              </div>

              <div className="mt-6 flex w-full flex-col items-center justify-start sm:mt-8">
                {children}
              </div>
            </div>
          </div>

          <AuthFooter />
        </div>
      </div>
    </main>
  );
}

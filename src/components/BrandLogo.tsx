import { images } from "@/img/photos";
import { cn } from "@/lib/utils";

export function BrandLogo({
  variant = "color",
  className,
  imgClassName,
}: {
  variant?: "color" | "white";
  className?: string;
  imgClassName?: string;
}) {
  const src = variant === "white" ? images.logoWhite : images.logo;
  return (
    <div className={cn("flex items-center justify-center", className)}>
      <img
        src={src}
        alt="Glacial Enterprises"
        className={cn(
          "h-auto w-full object-contain",
          variant === "white" ? "logo-on-dark" : "logo-on-light",
          imgClassName,
        )}
      />
    </div>
  );
}

export function MachineMark({ className, imgClassName }: { className?: string; imgClassName?: string }) {
  return (
    <div className={cn("flex items-center justify-center", className)}>
      <img
        src={images.machine}
        alt="Glacial Enterprises ice and water vending machine"
        className={cn("h-auto w-full object-contain object-bottom", imgClassName)}
      />
    </div>
  );
}

export function Mascot({
  className,
  imgClassName,
  enter = false,
}: {
  className?: string;
  imgClassName?: string;
  enter?: boolean;
}) {
  return (
    <div className={cn("pointer-events-none", enter && "animate-mascot-enter", className)}>
      <img
        src={images.mascot01}
        alt="Glacial Enterprises mascot"
        className={cn("h-auto w-full object-contain object-bottom", enter && "animate-mascot-idle", imgClassName)}
      />
    </div>
  );
}

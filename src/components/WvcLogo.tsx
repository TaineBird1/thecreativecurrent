import logo from "../assets/logo.jpg";

type WvcLogoProps = {
  className?: string;
  /** Pass "" when the studio name is written next to the logo. */
  alt?: string;
};

export function WvcLogo({ className, alt = "The Creative Current" }: WvcLogoProps) {
  return (
    <img
      src={logo}
      alt={alt}
      className={className ?? "h-12 w-12 rounded-full"}
    />
  );
}

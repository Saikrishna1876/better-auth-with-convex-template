import { GalleryVerticalEndIcon } from "lucide-react";
import Link from "next/link";

export const Header = () => {
  return (
    <Link href="/" className="flex flex-col items-center gap-2 font-medium">
      <div className="flex size-8 items-center justify-center rounded-md">
        <GalleryVerticalEndIcon className="size-6" />
      </div>
      <span className="sr-only">Acme Inc.</span>
    </Link>
  );
};

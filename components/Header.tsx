import Link from "next/link";
import Image from "next/image";

export default function Header({ children, homeButton }: { children: React.ReactNode, homeButton?: boolean }) {
    return <header className="relative text-xl font-bold w-full bg-gray-100 border-b-2 border-gray-200 py-3 text-center">
        {homeButton && <Link href="/" className="absolute left-4 top-[50%] -translate-y-1/2 text-lg text-blue-500 font-normal">
            <Image src="images/left-arrow.svg" alt="Back" width={12} height={12} className="inline-block mr-1" style={{ filter: "invert(33%) sepia(100%) saturate(7500%) hue-rotate(193deg) brightness(95%) contrast(102%)" }} />
            Thirsty
        </Link>}
        {children}
    </header>
}

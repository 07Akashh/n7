import Image from "next/image";
import Link from "next/link";

type Props = {
    tag: string;
    brand: string;
    title: string;
    image: string;
    logo: string;
    readMoreLabel: string;
};

export default function CaseStudyCard({ tag, brand, title, image, logo, readMoreLabel }: Props) {
    return (
        <>
            <div className="absolute inset-0 bg-linear-to-r from-transparent via-[#00B4FD]/5 to-transparent opacity-0 transition-opacity duration-700 pointer-events-none group-hover:opacity-100" />
            <div className="absolute inset-0 rounded-[18px] pointer-events-none" />

            <div className="hidden lg:block absolute"
                style={{ left: "24px", top: "25.5px", width: "421.5086975px", height: "381.5010986px" }}>
                <div className="relative w-full h-full overflow-hidden rounded-[11.4307px] bg-[#07193C]">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover select-none pointer-events-none"
                        sizes="421px"
                        priority
                    />
                </div>
            </div>

            <div className="lg:hidden relative shrink-0 overflow-hidden rounded-xl  bg-[#07193C] w-full aspect-video lg:h-full lg:w-[42%]">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover select-none pointer-events-none"
                    sizes="(max-width: 1024px) 100vw, 450px"
                    priority
                />
            </div>

            <div className="relative z-10 flex min-w-0 grow flex-col justify-between gap-6 py-1 lg:w-[58%] lg:h-full lg:pl-117.5">
                <div className="min-w-0">
                    <span className="font-mono text-[12px] font-normal tracking-normal leading-[1.3] uppercase text-[#00B4FD]">{tag}</span>

                    <h3 className="font-archivo text-[20px] sm:text-[24px] md:text-[32px] lg:text-[43px] font-normal leading-[1.2] tracking-normal text-white mt-4 hover:text-[#00B4FD] transition-colors duration-300 cursor-pointer">
                        {title}
                    </h3>

                    <div className="mt-6 flex items-center gap-3 text-[#A0C6E7] font-sans text-[14px]">
                        <div className="relative h-8 w-28 shrink-0">
                            <Image src={logo} alt={brand} fill className="object-contain opacity-80" sizes="112px" />
                        </div>
                    </div>
                </div>

                <div className="pt-2 lg:pt-0">
                    <Link
                        href="#contact"
                        className="border border-[#173241] text-[12px] font-mono tracking-[1.5px] uppercase py-3 px-6 rounded-lg text-center w-full block text-[#BFDDEA] transition-all duration-300 hover:bg-[#0B2A47]/30 hover:border-[#0B2A47] relative z-10"
                    >
                        {readMoreLabel}
                    </Link>
                </div>
            </div>
        </>
    );
}

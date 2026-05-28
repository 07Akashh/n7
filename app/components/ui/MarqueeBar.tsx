"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";

type MarqueeBarProps = {
    items?: string[];
    handSrc?: string;
    duration?: number;
};

const defaultItems = ["N7", "Say", "to the new way of banking", "CB7", "Say", "to the new way of banking"];
const brandGradient = "linear-gradient(106.53deg, #00B4FD -5.68%, #003ACE 86.98%)";

function HandWave({ src, size = 34 }: { src: string; size?: number }) {
    return (
        <span className="inline-flex items-center justify-center align-middle">
            <DotLottieReact src={src} autoplay loop style={{ width: size, height: size, display: "block" }} />
        </span>
    );
}

function DividerIcon({ flipped = false }: { flipped?: boolean }) {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 58 58"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="opacity-80"
            style={flipped ? { transform: "scaleX(-1)" } : undefined}
        >
            <path
                opacity="0.3"
                d="M56.4857 27.4845H37.6496C35.8088 27.4845 34.8861 25.2584 36.1896 23.9572L49.508 10.6389C50.0997 10.0472 50.0997 9.08594 49.508 8.49654C48.9163 7.90486 47.9551 7.90486 47.3635 8.49654L34.0451 21.8149C32.7439 23.1161 30.5177 22.1957 30.5177 20.3527V1.51658C30.5177 0.677806 29.8399 0 29.0011 0C28.1624 0 27.4846 0.677806 27.4846 1.51658V20.3527C27.4846 22.1935 25.2584 23.1161 23.9572 21.8149L10.6388 8.49654C10.0471 7.90486 9.08597 7.90486 8.49429 8.49654C7.90262 9.08821 7.90262 10.0472 8.49429 10.6389L21.8126 23.9572C23.1139 25.2584 22.1935 27.4845 20.3527 27.4845H1.51661C0.6801 27.4845 0 28.1624 0 29.0012C0 29.8399 0.677833 30.5177 1.51661 30.5177H20.3527C22.1935 30.5177 23.1161 32.7439 21.8126 34.0451L8.49429 47.3635C7.90262 47.9552 7.90262 48.9141 8.49429 49.5058C9.08597 50.0974 10.0449 50.0974 10.6388 49.5058L23.9572 36.1874C25.2584 34.8862 27.4846 35.8065 27.4846 37.6473V56.4834C27.4846 57.3199 28.1624 58 29.0011 58C29.8399 58 30.5177 57.3199 30.5177 56.4834V37.6473C30.5177 35.8065 32.7439 34.8839 34.0451 36.1851L47.3635 49.5035C47.9551 50.0952 48.914 50.0952 49.508 49.5035C50.0997 48.9118 50.0997 47.9506 49.508 47.3612L36.1896 34.0429C34.8884 32.7416 35.8088 30.5155 37.6496 30.5155H56.4857C57.3222 30.5155 58.0023 29.8377 58.0023 28.9989C58.0023 28.1601 57.3245 27.4823 56.4857 27.4823V27.4845Z"
                fill="#000D12"
            />
        </svg>
    );
}

function BrandToken({ text }: { text: string }) {
    return (
        <span
            className="font-sans font-medium inline-block"
            style={{
                fontSize: 50,
                lineHeight: "120%",
                letterSpacing: "0%",
                background: brandGradient,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                color: "transparent",
            }}
        >
            {text}
        </span>
    );
}

function CopyToken({ text }: { text: string }) {
    return (
        <span
            className="font-sans font-medium text-slate-800 inline-block"
            style={{
                fontSize: text === "Say" ? 38 : 40,
                lineHeight: "120%",
                letterSpacing: "0%",
            }}
        >
            {text}
        </span>
    );
}

function MarqueeItem({
    text,
    handSrc,
}: {
    text: string;
    handSrc: string;
}) {
    if (text === "N7" || text === "CB7") {
        return (
            <div className="flex items-center gap-2 shrink-0 align-middle">
                <DividerIcon />
                <BrandToken text={text} />
                <DividerIcon flipped />
            </div>
        );
    }

    return (
        <div className="flex items-center gap-3 shrink-0 align-middle">
            <CopyToken text={text} />
            {text === "Say" ? <HandWave src={handSrc} size={52} /> : null}
        </div>
    );
}

export default function MarqueeBar({
    items = defaultItems,
    handSrc = "/assets/images/hand-wave.lottie",
    duration = 28,
}: MarqueeBarProps) {
    return (
        <div className="w-full bg-white text-background marquee-container">
            <div
                className="marquee-track items-center"
                style={{ animationDuration: `${duration}s` }}
                aria-hidden={false}
            >
                {[0, 1].map((rep) => (
                    <div key={rep} className="flex items-center gap-8 whitespace-nowrap px-6 py-4">
                        {items.map((text, index) => (
                            <MarqueeItem key={`${rep}-${index}`} text={text} handSrc={handSrc} />
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}

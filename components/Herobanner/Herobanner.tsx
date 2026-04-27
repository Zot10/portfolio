import Image from "next/image";
import {Button} from "@/components/ui/button";
import {
    CodeXmlIcon,
    GraduationCapIcon,
    LucideIcon,
    MoveRightIcon,
    SendIcon,
    TrophyIcon,
} from "lucide-react";
import Link from "next/link";

type TechIcon = {
    name: string;
    src: string;
    angle: number;
    radius: number;
};
type Resume = {
    icon: LucideIcon;
    title: string;
    description: string;
};

const resume: Resume[] = [
    {
        icon: CodeXmlIcon,
        title: "+10",
        description: "Projets réalisés",
    },
    {
        icon: GraduationCapIcon,
        title: "Diplômé",
        description: "Informatique de gestion",
    },
    {
        icon: TrophyIcon,
        title: "Motivé",
        description: "Toujours prêt à apprendre",
    },
];

const circleSizes = ["100%", "82%", "66%", "50%", "34%"];

const techIcons: TechIcon[] = [
    {
        name: "Tailwind CSS",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
        angle: 360,
        radius: 50,
    },
    {
        name: "TypeScript",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
        angle: 205,
        radius: 41,
    },
    {
        name: "Node.js",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
        angle: 315,
        radius: 33,
    },
    {
        name: "HTML5",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
        angle: 290,
        radius: 50,
    },
    {
        name: "PostgreSQL",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
        angle: 235,
        radius: 50,
    },
    {
        name: "Next.js",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
        angle: 170,
        radius: 33,
    },
];
const socialLinks = [
    {
        name: "GitHub",
        href: "https://github.com/Zot10",
        src: "/icons/github.svg",
        className: "bg-[#181717] hover:bg-[#181717]/80",
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/zotrimuka/",
        src: "/icons/linkedin.svg",
        className: "bg-[#0A66C2] hover:bg-[#0A66C2]/80",
    },
    {
        name: "Instagram",
        href: "https://instagram.com/ton-profil",
        src: "/icons/instagram.svg",
        className:
            "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:opacity-85",
    },
];

export default function HeroBanner() {
    return (
        <section className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950 to-blue-950/40" />

            <div className="relative z-10 grid min-h-screen grid-cols-1 xl:grid-cols-5">
                {/* Content */}
                <div className="flex items-center px-4 py-16 sm:px-8 sm:py-20 xl:col-span-2 xl:px-16 xl:py-24">
                    <div className="mx-auto w-full max-w-xl text-center xl:mx-0 xl:text-left">
                        <p className="text-sm font-medium text-[#1E5EFF] sm:text-base xl:text-lg">
                            Bonjour, je suis
                        </p>

                        <h1 className="mt-4 text-[clamp(2.75rem,11vw,4.5rem)] font-black leading-[0.95] tracking-tight">
                            Zotrim Uka<span className="text-[#1E5EFF]">.</span>
                        </h1>

                        <p className="mt-5 text-xl font-bold text-[#1E5EFF] sm:text-2xl xl:text-3xl">
                            Développeur Full Stack
                        </p>

                        <p className="mx-auto mt-6 max-w-md text-base leading-8 text-slate-300 sm:text-lg xl:mx-0">
                            Bachelor en informatique de gestion, passionné par le développement
                            web et les nouvelles technologies.
                        </p>

                        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                            <Button size="xl" className="w-full cursor-pointer sm:flex-1">
                                Voir mes projets
                                <MoveRightIcon />
                            </Button>

                            <Button
                                size="xl"
                                variant="outline"
                                className="w-full cursor-pointer sm:flex-1"
                            >
                                Me contacter
                                <SendIcon />
                            </Button>
                        </div>

                        {/* Resume */}
                        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 xl:mt-12">
                            {resume.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.description}
                                        className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left sm:flex-col sm:items-center sm:gap-2 sm:border-0 sm:border-r sm:bg-transparent sm:px-4 sm:py-0 sm:text-center sm:last:border-r-0"
                                    >
                                        <Icon className="size-8 shrink-0 text-primary sm:mb-2" />

                                        <div>
                                            <p className="text-xl font-bold sm:text-2xl">
                                                {item.title}
                                            </p>

                                            <p className="text-sm text-slate-300">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="mt-12 flex flex-col items-center xl:mt-16 xl:items-start">
                            <p className="text-sm text-slate-300 sm:text-base">
                                Retrouvez-moi sur
                            </p>
                        </div>

                        {/* Social */}
                        <div className="flex justify-center gap-4 pt-6 xl:justify-start">
                            {socialLinks.map((social) => (
                                <Link
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.name}
                                    className={`flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition hover:-translate-y-1 ${social.className}`}
                                >
                                    <Image
                                        src={social.src}
                                        alt=""
                                        width={18}
                                        height={18}
                                        className="h-7 w-7 object-contain invert"
                                    />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Visual */}
                <div className="relative min-h-[520px] overflow-hidden xl:col-span-3 xl:min-h-screen">
                    {/* Glow */}
                    <div className="absolute bottom-0 right-[-120px] h-[520px] w-[720px] rounded-full bg-gradient-to-r from-blue-600/60 via-blue-500/35 to-blue-900/25 blur-3xl xl:bottom-10 xl:right-10 xl:h-[650px] xl:w-[900px]" />

                    {/* Circles */}
                    <div className="absolute bottom-[-130px] left-1/2 h-[520px] w-[520px] -translate-x-1/2 [--orbit-size:520px] sm:bottom-[-150px] sm:h-[620px] sm:w-[620px] sm:[--orbit-size:620px] md:bottom-[-165px] md:h-[700px] md:w-[700px] md:[--orbit-size:700px] xl:bottom-[-120px] xl:h-[760px] xl:w-[760px] xl:[--orbit-size:760px]">
                        {circleSizes.map((size) => (
                            <div
                                key={size}
                                className="absolute left-1/2 top-1/2 rounded-full border border-[#2D6BFF]/35 -translate-x-1/2 -translate-y-1/2"
                                style={{
                                    width: size,
                                    height: size,
                                }}
                            />
                        ))}

                        {/* Tech Icons */}
                        {techIcons.map((icon) => (
                            <div
                                key={icon.name}
                                className="absolute left-1/2 top-1/2 z-30 flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-500/30 bg-slate-950/70 shadow-lg shadow-blue-500/40 backdrop-blur-md sm:h-12 sm:w-12 md:h-14 md:w-14"
                                style={{
                                    transform: `
                  translate(-50%, -50%)
                  rotate(${icon.angle}deg)
                  translateX(calc(var(--orbit-size) * ${icon.radius} / 100))
                  rotate(-${icon.angle}deg)
                `,
                                }}
                                aria-label={icon.name}
                                title={icon.name}
                            >
                                <Image
                                    src={icon.src}
                                    alt={icon.name}
                                    width={28}
                                    height={28}
                                    className="h-6 w-6 object-contain sm:h-7 sm:w-7"
                                />
                            </div>
                        ))}

                        {/* Dots */}
                        <span className="absolute left-[18%] top-[20%] h-2 w-2 animate-pulse rounded-full bg-[#3B82F6] shadow-[0_0_18px_rgba(37,99,235,0.95)]" />
                        <span className="absolute right-[16%] top-[38%] h-2 w-2 animate-pulse rounded-full bg-[#3B82F6] shadow-[0_0_18px_rgba(37,99,235,0.95)]" />
                        <span className="absolute left-[75%] top-[75%] h-2 w-2 animate-pulse rounded-full bg-[#3B82F6] shadow-[0_0_18px_rgba(37,99,235,0.95)]" />
                        <span className="absolute bottom-[30%] right-[10%] h-2 w-2 animate-pulse rounded-full bg-[#3B82F6] shadow-[0_0_18px_rgba(37,99,235,0.95)]" />
                    </div>

                    {/* Main Image */}
                    <Image
                        src="/zotrim.png"
                        alt="Portrait de Zotrim Uka"
                        width={900}
                        height={900}
                        priority
                        sizes="(max-width: 1280px) 100vw, 60vw"
                        className="absolute bottom-0 left-1/2 z-10 w-[520px] max-w-none -translate-x-1/2 object-contain sm:w-[640px] md:w-[700px] xl:w-[760px] 2xl:w-[900px]"
                    />
                </div>
            </div>
        </section>
    );
}
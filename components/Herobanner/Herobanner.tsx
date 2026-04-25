import Image from "next/image";
import {Button} from "@/components/ui/button";
import {CodeXmlIcon, GraduationCapIcon, LucideIcon, MoveRightIcon, SendIcon, TrophyIcon} from "lucide-react";
import Link from "next/link";

type TechIcon = {
    name: string;
    src: string;
    position: string;

};

type Resume = {
    icon: LucideIcon;
    title: string;
    description: string;
}

const resume: Resume[] = [
    {
        icon:CodeXmlIcon,
        title: "+10",
        description: "Projets réalisés"
    },
    {
        icon:GraduationCapIcon,
        title: "Diplômé",
        description: "Informatique de gestion"
    },
    {
        icon:TrophyIcon,
        title: "Motivé",
        description: "Toujours prêt à apprendre"
    },
]
const circleSizes = [760, 620, 500, 380, 260];

const techIcons: TechIcon[] = [
    {
        name: "Tailwind CSS",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
        position: "left-[6%] bottom-[32%] lg:left-[8%] lg:bottom-[30%]",
    },
    {
        name: "TypeScript",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
        position: "left-[34%] top-[18%] lg:left-[33%] lg:top-[28%]",
    },
    {
        name: "Node.js",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
        position: "right-[12%] top-[42%] lg:right-[18%] lg:top-[52%]",
    },
    {
        name: "HTML5",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
        position: "right-[18%] bottom-[18%] lg:right-[21%] lg:top-[73%]",
    },
    {
        name: "PostgreSQL",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
        position: "left-[28%] bottom-[24%] lg:left-[35%] lg:top-[55%]",
    },
    {
        name: "Next.js",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
        position: "left-[10%] top-[45%] lg:left-[13%] lg:top-[50%]",
    },
];

const socialLinks = [
    {
        name: "GitHub",
        href: "https://cdn.simpleicons.org/github/zot10",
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
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950 to-blue-950/40"/>

            <div className="relative z-10 grid min-h-screen grid-cols-1 lg:grid-cols-5">
                {/* Content */}
                <div className="flex items-center px-6 py-24 sm:px-10 lg:col-span-2 lg:p-16">
                    <div className="max-w-xl">
                        <p className="text-base font-medium text-[#1E5EFF] sm:text-lg">
                            Bonjour, je suis
                        </p>

                        <h1 className="mt-4 text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
                            Zotrim Uka<span className="text-[#1E5EFF]">.</span>
                        </h1>

                        <p className="mt-5 text-2xl font-bold text-[#1E5EFF] sm:text-3xl">
                            Développeur Full Stack
                        </p>

                        <p className="mt-6 max-w-md text-base leading-8 text-slate-300 sm:text-lg">
                            Bachelor en informatique de gestion, passionné par le
                            développement web et les nouvelles technologies.
                        </p>

                        <div className="mt-8 flex items-center gap-4 ">
                            <Button size="xl" className="flex-1 cursor-pointer">
                                Voir mes projets
                                <span><MoveRightIcon></MoveRightIcon></span>
                            </Button>

                            <Button size="xl" variant="outline" className="flex-1 cursor-pointer">
                                Me contacter
                                <span><SendIcon></SendIcon></span>
                            </Button>
                        </div>
                        {/* Resume */}
                        <div className="mt-12 flex flex-1 justify-center text-base">
                            {resume.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.description}
                                        className="flex flex-col items-center justify-center border-r px-4 last:border-r-0"
                                    >
                                        <Icon className="mb-4 size-8 text-primary" />

                                        <p className="text-2xl font-bold">{item.title}</p>
                                        <p className="text-sm text-slate-300">{item.description}</p>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="flex flex-col mt-16">
                            <p>Retrouvez-moi sur</p>
                        </div>
                        <div className="flex gap-4 pt-6">
                            {socialLinks.map((social) => (
                                <Link
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={social.name}
                                    className={`flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition ${social.className}`}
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
                <div className="relative min-h-[520px] overflow-hidden lg:col-span-3 lg:min-h-screen">
                    {/* Glow */}
                    <div
                        className="absolute bottom-0 right-[-120px] h-[520px] w-[720px] rounded-full bg-gradient-to-r from-blue-600/60 via-blue-500/35 to-blue-900/25 blur-3xl lg:bottom-10 lg:right-10 lg:h-[650px] lg:w-[900px]"/>

                    {/* Circles */}
                    <div
                        className="absolute bottom-[-160px] left-1/2 h-[640px] w-[640px] -translate-x-1/2 lg:bottom-[-120px] lg:h-[760px] lg:w-[760px]">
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

                        {/* Dots */}
                        <span
                            className="absolute left-[18%] top-[20%] h-2 w-2 animate-pulse rounded-full bg-[#3B82F6] shadow-[0_0_18px_rgba(37,99,235,0.95)]"/>
                        <span
                            className="absolute right-[16%] top-[38%] h-2 w-2 animate-pulse rounded-full bg-[#3B82F6] shadow-[0_0_18px_rgba(37,99,235,0.95)]"/>
                        <span
                            className="absolute left-[75%] top-[75%] h-2 w-2 animate-pulse rounded-full bg-[#3B82F6] shadow-[0_0_18px_rgba(37,99,235,0.95)]"/>
                        <span
                            className="absolute bottom-[30%] right-[10%] h-2 w-2 animate-pulse rounded-full bg-[#3B82F6] shadow-[0_0_18px_rgba(37,99,235,0.95)]"/>
                    </div>

                    {/* Tech Icons */}
                    {techIcons.map((icon) => (
                        <div
                            key={icon.name}
                            className={`absolute z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/30 shadow-lg shadow-blue-500/30 backdrop-blur-md sm:h-14 sm:w-14 ${icon.position}`}
                            aria-label={icon.name}
                            title={icon.name}
                        >
                            <Image
                                src={icon.src}
                                alt={icon.name}
                                width={28}
                                height={28}
                                className="h-7 w-7 object-contain"
                            />
                        </div>
                    ))}

                    {/* Main Image */}
                    <Image
                        src="/zotrim.png"
                        alt="Portrait de Zotrim Uka"
                        width={900}
                        height={900}
                        priority
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="absolute bottom-0 left-1/2 z-10 w-[520px] max-w-none -translate-x-1/2 object-contain sm:w-[640px] lg:left-auto lg:right-[4%] lg:w-[760px] lg:translate-x-0 xl:right-[10%] xl:w-[900px]"
                    />
                </div>
            </div>
        </section>
    );
}
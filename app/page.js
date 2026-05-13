"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import LightRays from "./components/LightRays";

gsap.registerPlugin(useGSAP);

export default function Home() {
    const logoSize = 190;
    const introLogoScale = 0.72;
    const navItems = [
        { href: "/work", label: "Work" },
        { href: "/about", label: "About" },
        { href: "/insights", label: "Insights" },
        { href: "/sustainability", label: "Sustainability" },
        { href: "/contact", label: "Contact" },
        { href: "/services", label: "Services" },
    ];
    const statementWords = ["CREATING", "UNFORGETTABLE", "BRAND EXPERIENCES"];
    const mainRef = useRef(null);
    const lightRaysRef = useRef(null);
    const navRef = useRef(null);
    const topLogoRef = useRef(null);
    const statementRef = useRef(null);
    const revealRef = useRef(null);
    const lineRef = useRef(null);
    const logoRef = useRef(null);

    useGSAP(() => {
        const timeline = gsap.timeline();
        const navElements = gsap.utils.toArray(
            "[data-nav-item]",
            navRef.current,
        );
        const statementElements = gsap.utils.toArray(
            "[data-statement-word]",
            statementRef.current,
        );

        timeline
            .fromTo(
                lineRef.current,
                {
                    scaleY: 0,
                },
                {
                    scaleY: 1,
                    duration: 0.6,
                    ease: "power3.out",
                },
            )
            .fromTo(
                logoRef.current,
                {
                    x: -logoSize,
                    rotation: -180,
                    scale: introLogoScale,
                },
                {
                    x: 0,
                    rotation: 0,
                    scale: introLogoScale,
                    duration: 1,
                    ease: "power3.out",
                },
            )
            .set(lineRef.current, {
                transformOrigin: "top",
            })
            .to(lineRef.current, {
                scaleY: 0,
                duration: 0.55,
                ease: "power3.in",
            })
            .add("rush", "-=0.4")
            .set(revealRef.current, {
                overflow: "visible",
            })
            .set(lineRef.current, {
                opacity: 0,
            })
            .to(
                logoRef.current,
                {
                    scale: 140,
                    duration: 2.2,
                    ease: "power4.in",
                },
                "rush",
            )
            .set(logoRef.current, {
                opacity: 0,
            })
            .set(mainRef.current, {
                backgroundColor: "var(--background)",
            })
            .to(lightRaysRef.current, {
                opacity: 1,
                duration: 2,
                ease: "power2.out",
            })
            .set(statementRef.current, {
                opacity: 1,
            });

        const wordExitDuration = 0.34;

        statementElements.forEach((word, index) => {
            const enterPosition =
                index === 0 ? undefined : `-=${wordExitDuration - 0.14}`;
            const isLastWord = index === statementElements.length - 1;

            timeline.fromTo(
                word,
                {
                    yPercent: -110,
                },
                {
                    yPercent: 0,
                    duration: 0.34,
                    ease: "power2.out",
                },
                enterPosition,
            );

            if (isLastWord) {
                const letters = gsap.utils.shuffle(
                    gsap.utils.toArray("[data-statement-letter]", word),
                );

                timeline
                    .to(
                        letters,
                        {
                            opacity: 0,
                            duration: 0.18,
                            ease: "power1.out",
                            stagger: 0.03,
                        },
                        "+=0.68",
                    )
                    .add("navIn", "-=0.42");

                return;
            }

            timeline.to(
                word,
                {
                    yPercent: 115,
                    duration: wordExitDuration,
                    ease: "power2.in",
                },
                "+=0.68",
            );
        });

        timeline.set(
            navRef.current,
            {
                opacity: 1,
                y: 0,
            },
            "navIn",
        );

        timeline.to(
            topLogoRef.current,
            {
                opacity: 1,
                duration: 0.6,
                ease: "power2.out",
            },
            "navIn",
        );

        navElements.forEach((item) => {
            const characters = gsap.utils.shuffle(
                gsap.utils.toArray("[data-nav-character]", item),
            );

            characters.forEach((character, index) => {
                const block = character.querySelector("[data-nav-block]");
                const letter = character.querySelector("[data-nav-letter]");
                const offset = index * 0.055 + Math.random() * 0.08;
                const start = `navIn+=${offset}`;

                timeline
                    .set(character, { opacity: 1 }, start)
                    .fromTo(
                        block,
                        {
                            opacity: 1,
                            scaleX: 0.35,
                        },
                        {
                            scaleX: 1,
                            duration: 0.07,
                            ease: "none",
                        },
                        start,
                    )
                    .to(
                        letter,
                        {
                            opacity: 1,
                            duration: 0.14,
                            ease: "power1.out",
                        },
                        `${start}+=0.08`,
                    )
                    .to(
                        block,
                        {
                            opacity: 0,
                            duration: 0.08,
                            ease: "none",
                        },
                        `${start}+=0.09`,
                    );
            });
        });
    }, []);

    return (
        <main
            ref={mainRef}
            className="relative flex flex-1 min-h-screen w-full items-center justify-center overflow-hidden"
            style={{ backgroundColor: "#ffffff" }}
        >
            <div
                ref={lightRaysRef}
                className="pointer-events-none absolute inset-0 z-0 opacity-0"
                aria-hidden="true"
            >
                <LightRays
                    raysOrigin="top-left"
                    raysColor="#feb72b"
                    raysSpeed={0.35}
                    lightSpread={0.75}
                    rayLength={1.35}
                    fadeDistance={0.9}
                    saturation={0.65}
                    followMouse={false}
                    mouseInfluence={0}
                    noiseAmount={0.04}
                    distortion={0.025}
                />
            </div>
            <nav
                ref={navRef}
                className="absolute top-8 right-8 z-20 flex flex-col items-end gap-1 text-right text-brand"
                style={{ opacity: 0, transform: "translateY(-12px)" }}
                aria-label="Primary navigation"
            >
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        data-nav-item
                        className="text-4xl font-thin uppercase leading-none tracking-[-0.04em] transition-[letter-spacing,color,opacity] duration-300 ease-out hover:tracking-[0.03em] hover:text-white hover:opacity-70"
                        aria-label={item.label}
                    >
                        <span aria-hidden="true">
                            {item.label.split("").map((character, index) => (
                                <span
                                    key={`${item.label}-${character}-${index}`}
                                    data-nav-character
                                    className="relative inline-block opacity-0"
                                >
                                    <span
                                        data-nav-letter
                                        className="inline-block opacity-0"
                                    >
                                        {character}
                                    </span>
                                    <span
                                        data-nav-block
                                        className="absolute left-0 top-[0.08em] h-[0.8em] w-full origin-center bg-brand"
                                    />
                                </span>
                            ))}
                        </span>
                    </Link>
                ))}
            </nav>
            <div
                ref={topLogoRef}
                className="absolute top-8 left-8 z-20 w-16"
                style={{ opacity: 0 }}
            >
                <Image
                    src="/yf-logo-white.png"
                    width={64}
                    height={64}
                    alt="Yellow Fish"
                    className="h-auto w-full"
                />
            </div>
            <div
                ref={statementRef}
                className="pointer-events-none absolute inset-0 z-10 flex items-center justify-start px-8 text-left text-white sm:px-12 lg:px-16"
                style={{ opacity: 0 }}
                aria-hidden="true"
            >
                {statementWords.map((word, index) => {
                    const isLastWord = index === statementWords.length - 1;

                    return (
                        <div
                            key={word}
                            className="absolute overflow-hidden leading-none"
                        >
                            <div
                                data-statement-word
                                className="text-4xl font-bold uppercase leading-none sm:text-6xl lg:text-8xl"
                            >
                                {isLastWord
                                    ? word
                                          .split("")
                                          .map((character, charIndex) => (
                                              <span
                                                  key={`${word}-${character}-${charIndex}`}
                                                  data-statement-letter
                                                  className="inline-block"
                                              >
                                                  {character === " "
                                                      ? "\u00A0"
                                                      : character}
                                              </span>
                                          ))
                                    : word}
                            </div>
                        </div>
                    );
                })}
            </div>
            <div
                className="relative"
                style={{ width: logoSize, height: logoSize }}
            >
                <div
                    ref={lineRef}
                    className="absolute left-0 top-1/2 z-10 h-screen w-px bg-background"
                    style={{
                        transform: "translateY(-50%)",
                        transformOrigin: "bottom",
                    }}
                />
                <div
                    ref={revealRef}
                    className="pointer-events-none absolute left-0 top-0 overflow-hidden"
                    style={{ width: logoSize, height: logoSize }}
                >
                    <div
                        ref={logoRef}
                        className="pointer-events-none select-none"
                        style={{
                            transform: `translateX(-${logoSize}px) scale(${introLogoScale})`,
                            transformOrigin: "center",
                        }}
                    >
                        <Image
                            src="/yf-logo.svg"
                            width={logoSize}
                            height={logoSize}
                            alt="Yellow Fish logo"
                            draggable={false}
                            className="select-none"
                            style={{ width: logoSize, height: logoSize }}
                        />
                    </div>
                </div>
            </div>
        </main>
    );
}

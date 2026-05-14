"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LightRays from "./components/LightRays";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Home() {
    const navItems = [
        { href: "/work", label: "Work" },
        { href: "/about", label: "About" },
        { href: "/insights", label: "Insights" },
        { href: "/sustainability", label: "Sustainability" },
        { href: "/contact", label: "Contact" },
        { href: "/services", label: "Services" },
    ];
    const statementWords = ["CREATING", "UNFORGETTABLE", "BRAND EXPERIENCES"];
    const introHeadline =
        "Hello, we’re Yellow Fish – a leading brand experience agency";
    const introBody =
        "As experiential marketing experts, we’re trusted by UK and international companies to tell their story, start conversations, connect products to people, build insight and deliver eye-catching content.";
    const caseStudies = [
        {
            image: "/msrt.jpg",
            title: "MS-RT",
            body: "Building a global brand",
            loading: "eager",
        },
        {
            image: "/hmd.webp",
            title: "HMD GLOBAL",
            body: "Display ads and social media assets",
            side: "right",
            loading: "eager",
        },
        {
            image: "/uni.webp",
            title: "UNIVERSITY OF THE ARTS LONDON",
            body: "An innovative and engaging virtual graduation experience",
        },
    ];
    const bubbleItems = [
        { size: 210, top: "9%", offset: -260, drift: 0, opacity: 0.86 },
        { size: 132, top: "24%", offset: 300, drift: 18, opacity: 0.48 },
        { size: 288, top: "43%", offset: 820, drift: -12, opacity: 0.95 },
        { size: 168, top: "66%", offset: 1280, drift: 28, opacity: 0.62 },
        { size: 238, top: "79%", offset: 1760, drift: -22, opacity: 0.9 },
        { size: 118, top: "14%", offset: 2240, drift: 14, opacity: 0.42 },
        { size: 262, top: "31%", offset: 2780, drift: -18, opacity: 0.92 },
        { size: 154, top: "52%", offset: 3320, drift: 24, opacity: 0.56 },
        { size: 312, top: "72%", offset: 3900, drift: -10, opacity: 0.96 },
        { size: 126, top: "84%", offset: 4480, drift: 20, opacity: 0.44 },
        { size: 196, top: "5%", offset: 5060, drift: -24, opacity: 0.74 },
        { size: 146, top: "39%", offset: 5680, drift: 16, opacity: 0.52 },
        { size: 248, top: "61%", offset: 6340, drift: -16, opacity: 0.88 },
    ];
    const mainRef = useRef(null);
    const lightRaysRef = useRef(null);
    const bubbleLayerRef = useRef(null);
    const currysLogoRef = useRef(null);
    const currysHeadingRef = useRef(null);
    const currysChallengeRef = useRef(null);
    const currysSolutionRef = useRef(null);
    const navRef = useRef(null);
    const topLogoRef = useRef(null);
    const wordmarkRef = useRef(null);
    const wordmarkTextRef = useRef(null);
    const yellowWordRef = useRef(null);
    const yellowInitialRef = useRef(null);
    const yellowRestRef = useRef(null);
    const fishWordRef = useRef(null);
    const fishInitialRef = useRef(null);
    const fishRestRef = useRef(null);
    const wordmarkDotRef = useRef(null);
    const wordmarkDotCoverRef = useRef(null);
    const statementRef = useRef(null);
    const introSectionRef = useRef(null);
    const introHeadlineRef = useRef(null);
    const introBodyRef = useRef(null);
    const introContentRef = useRef(null);
    const scrollCueRef = useRef(null);
    const scrollLabelRef = useRef(null);
    const scrollArrowRef = useRef(null);

    useGSAP(() => {
        const originalBodyOverflow = document.body.style.overflow;
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        const timeline = gsap.timeline();
        const scrollCueLoop = gsap.to(scrollArrowRef.current, {
            y: 8,
            duration: 0.9,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            paused: true,
        });
        const navElements = gsap.utils.toArray(
            "[data-nav-item]",
            navRef.current,
        );
        const statementElements = gsap.utils.toArray(
            "[data-statement-word]",
            statementRef.current,
        );
        const introWords = gsap.utils.toArray(
            "[data-intro-word]",
            introHeadlineRef.current,
        );
        const caseStudyElements = gsap.utils.toArray(
            "[data-case-study]",
            introSectionRef.current,
        );
        const caseTextElements = gsap.utils.toArray(
            "[data-case-text]",
            introSectionRef.current,
        );
        const bubbleElements = gsap.utils.toArray(
            "[data-bubble]",
            bubbleLayerRef.current,
        );
        const bubbleFloatTweens = gsap.utils
            .toArray("[data-bubble-float]", bubbleLayerRef.current)
            .map((bubble, index) =>
                gsap.to(bubble, {
                    y: index % 2 === 0 ? -50 : 50,
                    rotation: index % 2 === 0 ? 2.5 : -2.5,
                    duration: 3.8 + index * 0.45,
                    ease: "sine.inOut",
                    repeat: -1,
                    yoyo: true,
                }),
            );
        const getWordmarkCollapseTravel = () => {
            const wordmarkBounds = wordmarkRef.current.getBoundingClientRect();
            const yellowBounds =
                yellowInitialRef.current.getBoundingClientRect();
            const yellowRestBounds =
                yellowRestRef.current.getBoundingClientRect();
            const fishBounds = fishInitialRef.current.getBoundingClientRect();
            const fishRestBounds = fishRestRef.current.getBoundingClientRect();
            const dotBounds = wordmarkDotRef.current.getBoundingClientRect();
            const targetPairLeft =
                wordmarkBounds.left +
                wordmarkBounds.width / 2 -
                (yellowBounds.width + fishBounds.width) / 2;
            const targetPairCenterX =
                targetPairLeft + (yellowBounds.width + fishBounds.width) / 2;
            const targetPairCenterY =
                (yellowBounds.top +
                    yellowBounds.height / 2 +
                    fishBounds.top +
                    fishBounds.height / 2) /
                2;

            return {
                yellowWordX: targetPairLeft - yellowBounds.left,
                fishWordX:
                    targetPairLeft + yellowBounds.width - fishBounds.left,
                dotX:
                    targetPairCenterX - (dotBounds.left + dotBounds.width / 2),
                dotY:
                    targetPairCenterY -
                    (dotBounds.top + dotBounds.height / 2) -
                    yellowBounds.height * 0.045,
                dotScale:
                    ((yellowBounds.width + fishBounds.width) * 1.78) /
                    dotBounds.width,
                yellowRestX:
                    yellowBounds.left +
                    yellowBounds.width / 2 -
                    (yellowRestBounds.left + yellowRestBounds.width / 2),
                fishRestX:
                    fishBounds.left +
                    fishBounds.width / 2 -
                    (fishRestBounds.left + fishRestBounds.width / 2),
            };
        };

        document.body.style.overflow = "hidden";

        const introScrollTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: introSectionRef.current,
                start: "top top",
                end: "+=1620%",
                scrub: 1,
                pin: true,
                anticipatePin: 1,
            },
        });
        const wordmarkScrollTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: introSectionRef.current,
                start: "top bottom",
                end: "top top",
                scrub: 1,
                invalidateOnRefresh: true,
            },
        });

        wordmarkScrollTimeline
            .to(
                lightRaysRef.current,
                {
                    yPercent: -18,
                    opacity: 0,
                    duration: 0.74,
                    ease: "power2.inOut",
                },
                0,
            )
            .to(
                yellowRestRef.current,
                {
                    x: () => getWordmarkCollapseTravel().yellowRestX,
                    opacity: 0,
                    duration: 0.32,
                    ease: "power3.in",
                },
                0,
            )
            .to(
                fishRestRef.current,
                {
                    x: () => getWordmarkCollapseTravel().fishRestX,
                    opacity: 0,
                    duration: 0.32,
                    ease: "power3.in",
                },
                0,
            )
            .to(
                yellowWordRef.current,
                {
                    x: () => getWordmarkCollapseTravel().yellowWordX,
                    duration: 0.58,
                    ease: "power2.inOut",
                },
                0,
            )
            .to(
                fishWordRef.current,
                {
                    x: () => getWordmarkCollapseTravel().fishWordX,
                    duration: 0.58,
                    ease: "power2.inOut",
                },
                0,
            )
            .to(
                wordmarkDotRef.current,
                {
                    x: () => getWordmarkCollapseTravel().dotX,
                    y: () => getWordmarkCollapseTravel().dotY,
                    scale: () => getWordmarkCollapseTravel().dotScale,
                    duration: 0.58,
                    ease: "power2.inOut",
                },
                0,
            )
            .to(
                [yellowInitialRef.current, fishInitialRef.current],
                {
                    color: "#1d1d1b",
                    duration: 0.16,
                    ease: "power1.out",
                },
                0.42,
            )
            .to(
                wordmarkDotRef.current,
                {
                    scale: 0.001,
                    duration: 0.62,
                    ease: "power3.in",
                },
                0.62,
            )
            .to(
                [yellowInitialRef.current, fishInitialRef.current],
                {
                    opacity: 0,
                    duration: 0.12,
                    ease: "power1.out",
                },
                1.24,
            );

        introScrollTimeline
            .to({}, { duration: 0.25 })
            .add("introCopyIn")
            .fromTo(
                topLogoRef.current,
                {
                    opacity: 0,
                    x: -12,
                    y: -12,
                    scale: 0.78,
                },
                {
                    opacity: 1,
                    x: 0,
                    y: 0,
                    scale: 1,
                    duration: 1,
                    ease: "power3.out",
                },
                "introCopyIn",
            )
            .fromTo(
                introWords,
                {
                    yPercent: 120,
                    opacity: 0,
                },
                {
                    yPercent: 0,
                    opacity: 1,
                    stagger: 0.08,
                    duration: 1,
                    ease: "power3.out",
                },
                "introCopyIn",
            )
            .fromTo(
                introBodyRef.current,
                {
                    y: 52,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.9,
                    ease: "power2.out",
                },
                "-=0.35",
            )
            .to(
                introWords,
                {
                    yPercent: -120,
                    opacity: 0,
                    stagger: 0.06,
                    duration: 1.15,
                    ease: "power3.in",
                },
                "+=0.35",
            )
            .to(
                introBodyRef.current,
                {
                    y: -52,
                    opacity: 0,
                    duration: 1,
                    ease: "power2.in",
                },
                "-=0.55",
            )
            .set(introContentRef.current, {
                pointerEvents: "none",
            });

        caseStudyElements.forEach((caseStudy, index) => {
            const caseText = caseTextElements[index];
            const isRightAligned = caseStudies[index]?.side === "right";
            const isLastCaseStudy = index === caseStudyElements.length - 1;
            const textExitX = isRightAligned ? 360 : -360;
            const enterLabel = `caseStudyIn-${index}`;
            const enterPosition = index === 0 ? "+=0.45" : "-=0.65";

            introScrollTimeline
                .add(enterLabel, enterPosition)
                .fromTo(
                    caseStudy,
                    {
                        yPercent: -12,
                        scale: 0.45,
                        opacity: 0,
                    },
                    {
                        yPercent: -50,
                        scale: 1,
                        duration: 2.4,
                        ease: "power2.out",
                    },
                    enterLabel,
                )
                .to(
                    caseStudy,
                    {
                        opacity: 0.28,
                        duration: 1.75,
                        ease: "none",
                    },
                    enterLabel,
                )
                .to(
                    caseStudy,
                    {
                        opacity: 1,
                        duration: 0.65,
                        ease: "power3.in",
                    },
                    `${enterLabel}+=1.75`,
                )
                .fromTo(
                    caseText,
                    {
                        x: isRightAligned ? 36 : -36,
                        opacity: 0,
                    },
                    {
                        x: 0,
                        opacity: 1,
                        duration: 0.9,
                        ease: "power3.out",
                    },
                    `${enterLabel}+=2`,
                )
                .add(`${enterLabel}-exit`, "+=0.45")
                .to(
                    caseStudy,
                    {
                        x: textExitX,
                        scale: 1.45,
                        opacity: 0,
                        duration: 2.1,
                        ease: "power1.inOut",
                    },
                    `${enterLabel}-exit`,
                )
                .to(
                    caseText,
                    {
                        x: textExitX,
                        scale: 10,
                        opacity: 0,
                        duration: 2.1,
                        ease: "power1.inOut",
                    },
                    `${enterLabel}-exit`,
                );

            if (isLastCaseStudy) {
                introScrollTimeline.to(
                    mainRef.current,
                    {
                        "--background-gradient-stop": "-24%",
                        duration: 3.4,
                        ease: "sine.inOut",
                    },
                    `${enterLabel}-exit`,
                );
                introScrollTimeline.to(
                    [
                        navRef.current,
                        scrollCueRef.current,
                        scrollLabelRef.current,
                    ],
                    {
                        color: "#4c12a1",
                        duration: 3.4,
                        ease: "sine.inOut",
                    },
                    `${enterLabel}-exit`,
                );
                introScrollTimeline.to(
                    scrollArrowRef.current,
                    {
                        backgroundColor: "#4c12a1",
                        duration: 3.4,
                        ease: "sine.inOut",
                    },
                    `${enterLabel}-exit`,
                );
                introScrollTimeline.to(
                    bubbleLayerRef.current,
                    {
                        opacity: 1,
                        duration: 0.45,
                        ease: "power1.out",
                    },
                    `${enterLabel}-exit+=1.35`,
                );
                introScrollTimeline.fromTo(
                    currysLogoRef.current,
                    {
                        opacity: 0,
                        scale: 0.88,
                        xPercent: -50,
                        yPercent: -50,
                        y: 18,
                    },
                    {
                        opacity: 1,
                        scale: 1,
                        xPercent: -50,
                        yPercent: -50,
                        y: 0,
                        duration: 1.8,
                        ease: "sine.inOut",
                    },
                    `${enterLabel}-exit+=1.45`,
                );
                introScrollTimeline.fromTo(
                    currysHeadingRef.current,
                    {
                        opacity: 0,
                        scale: 0.88,
                        xPercent: -50,
                        y: 18,
                    },
                    {
                        opacity: 1,
                        scale: 1,
                        xPercent: -50,
                        y: 0,
                        duration: 1.8,
                        ease: "sine.inOut",
                    },
                    `${enterLabel}-exit+=1.45`,
                );
                introScrollTimeline.to(
                    currysHeadingRef.current,
                    {
                        y: -18,
                        opacity: 0,
                        duration: 0.95,
                        ease: "power2.inOut",
                    },
                    `${enterLabel}-exit+=4.65`,
                );
                introScrollTimeline.fromTo(
                    currysChallengeRef.current,
                    {
                        x: -34,
                        opacity: 0,
                    },
                    {
                        x: 0,
                        opacity: 1,
                        duration: 1.15,
                        ease: "power3.out",
                    },
                    `${enterLabel}-exit+=5.7`,
                );
                introScrollTimeline.fromTo(
                    currysSolutionRef.current,
                    {
                        x: 34,
                        opacity: 0,
                    },
                    {
                        x: 0,
                        opacity: 1,
                        duration: 1.15,
                        ease: "power3.out",
                    },
                    `${enterLabel}-exit+=7.05`,
                );
                bubbleElements.forEach((bubble, bubbleIndex) => {
                    const bubbleItem = bubbleItems[bubbleIndex];

                    introScrollTimeline.fromTo(
                        bubble,
                        {
                            x: () =>
                                window.innerWidth +
                                bubbleItem.size +
                                bubbleItem.offset,
                        },
                        {
                            x: () => -bubbleItem.size * 1.6,
                            duration: 4.8 + bubbleItem.offset / 1800,
                            ease: "none",
                        },
                        `${enterLabel}-exit+=${1.45 + bubbleIndex * 0.2}`,
                    );
                });
            }
        });

        timeline
            .add("raysIn")
            .to(
                lightRaysRef.current,
                {
                    opacity: 1,
                    duration: 1.2,
                    ease: "power2.out",
                },
                "raysIn",
            )
            .set(
                statementRef.current,
                {
                    opacity: 1,
                },
                "raysIn+=0.35",
            );

        const wordExitDuration = 0.26;

        statementElements.forEach((word, index) => {
            const enterPosition =
                index === 0 ? undefined : `-=${wordExitDuration - 0.1}`;
            const isLastWord = index === statementElements.length - 1;

            timeline.fromTo(
                word,
                {
                    yPercent: -110,
                },
                {
                    yPercent: 0,
                    duration: 0.28,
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
                            duration: 0.16,
                            ease: "power1.out",
                            stagger: 0.022,
                        },
                        "+=0.48",
                    )
                    .add("navIn", "-=0.32");

                return;
            }

            timeline.to(
                word,
                {
                    yPercent: 115,
                    duration: wordExitDuration,
                    ease: "power2.in",
                },
                "+=0.48",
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

        timeline.fromTo(
            wordmarkRef.current,
            {
                opacity: 0,
                y: 16,
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.72,
                ease: "power2.out",
            },
            "navIn+=0.48",
        );

        timeline.to(
            scrollCueRef.current,
            {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease: "power2.out",
                onComplete: () => scrollCueLoop.play(),
            },
            "navIn+=0.25",
        );

        timeline.eventCallback("onComplete", () => {
            document.body.style.overflow = originalBodyOverflow;
            ScrollTrigger.refresh();
        });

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

        return () => {
            introScrollTimeline.scrollTrigger?.kill();
            introScrollTimeline.kill();
            wordmarkScrollTimeline.scrollTrigger?.kill();
            wordmarkScrollTimeline.kill();
            bubbleFloatTweens.forEach((tween) => tween.kill());
            scrollCueLoop.kill();
            timeline.kill();
            document.body.style.overflow = originalBodyOverflow;
        };
    }, []);

    return (
        <main
            ref={mainRef}
            className="relative w-full overflow-x-hidden bg-background text-brand"
            style={{
                "--background-gradient-stop": "220%",
                backgroundImage:
                    "linear-gradient(to bottom right, #1d1d1b 0%, #1d1d1b calc(var(--background-gradient-stop) - 118%), #5a457a calc(var(--background-gradient-stop) - 76%), #9b83d1 calc(var(--background-gradient-stop) - 42%), #cfc8f7 var(--background-gradient-stop), #cfc8f7 100%)",
            }}
        >
            <div
                ref={lightRaysRef}
                className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[185vh] opacity-0"
                style={{
                    maskImage:
                        "linear-gradient(to bottom, #000 0%, #000 56%, rgba(0,0,0,0.55) 76%, transparent 100%)",
                    WebkitMaskImage:
                        "linear-gradient(to bottom, #000 0%, #000 56%, rgba(0,0,0,0.55) 76%, transparent 100%)",
                }}
                aria-hidden="true"
            >
                <LightRays
                    raysOrigin="top-left"
                    raysColor="#feb72b"
                    raysSpeed={0.35}
                    lightSpread={0.75}
                    rayLength={1.55}
                    fadeDistance={0.95}
                    saturation={0.65}
                    followMouse={false}
                    mouseInfluence={0}
                    noiseAmount={0.04}
                    distortion={0.025}
                />
            </div>
            <div
                ref={bubbleLayerRef}
                className="pointer-events-none fixed inset-0 z-[1] overflow-hidden opacity-0"
                aria-hidden="true"
            >
                {bubbleItems.map((bubble, index) => (
                    <div
                        key={`purple-bubble-${index}`}
                        data-bubble
                        className="absolute left-0 will-change-transform"
                        style={{
                            top: bubble.top,
                            width: bubble.size,
                            height: bubble.size,
                            opacity: bubble.opacity,
                            transform: `translateX(calc(100vw + ${
                                bubble.size + bubble.offset
                            }px))`,
                        }}
                    >
                        <div
                            data-bubble-float
                            className="h-full w-full will-change-transform"
                            style={{
                                transform: `translateY(${bubble.drift}px)`,
                            }}
                        >
                            <Image
                                src="/purple-bubble.svg"
                                width={320}
                                height={320}
                                alt=""
                                loading="eager"
                                draggable={false}
                                className="h-full w-full select-none"
                            />
                        </div>
                    </div>
                ))}
            </div>
            <div
                ref={currysLogoRef}
                className="pointer-events-none fixed left-1/2 top-1/2 z-[3] w-[clamp(10rem,19vw,19rem)] opacity-0"
                style={{
                    transform: "translate(-50%, -50%)",
                }}
                aria-hidden="true"
            >
                <Image
                    src="/currys-logo.svg"
                    width={800}
                    height={800}
                    alt=""
                    loading="eager"
                    draggable={false}
                    className="h-auto w-full select-none"
                />
            </div>
            <h2
                ref={currysHeadingRef}
                className="pointer-events-none fixed left-1/2 top-[18vh] z-[3] w-[min(82vw,52rem)] text-center text-[clamp(2.15rem,5.2vw,5.8rem)] font-bold uppercase leading-[0.95] text-[#4c12a1] opacity-0"
                style={{
                    transform: "translate(-50%, 0)",
                }}
            >
                CURRYS BE AMAZING
            </h2>
            <div
                ref={currysChallengeRef}
                className="pointer-events-none fixed left-10 top-[21vh] z-[3] max-w-[min(30vw,27rem)] text-[#4c12a1] opacity-0 sm:left-14 lg:left-24"
                aria-hidden="true"
            >
                <h3 className="text-[clamp(1.45rem,2.5vw,2.75rem)] font-bold uppercase leading-none">
                    THE CHALLENGE
                </h3>
                <p className="mt-5 text-[clamp(0.9rem,1.08vw,1.14rem)] font-normal leading-[1.45] text-[#2f155a]">
                    To create a digital rewards and recognition brand experience
                    for retail colleagues across the entire Currys portfolio,
                    integrating key campaigns, sales training programmes and
                    supplier incentives into one central hub. An initiative that
                    would motivate and drive colleague engagement digitally,
                    ultimately translating into increased sales on the shop
                    floor.
                </p>
            </div>
            <div
                ref={currysSolutionRef}
                className="pointer-events-none fixed right-10 top-[48vh] z-[3] max-w-[min(30vw,27rem)] text-right text-[#4c12a1] opacity-0 sm:right-14 lg:right-24"
                aria-hidden="true"
            >
                <h3 className="text-[clamp(1.45rem,2.5vw,2.75rem)] font-bold uppercase leading-none">
                    THE SOLUTION
                </h3>
                <p className="mt-5 text-[clamp(0.84rem,1vw,1.06rem)] font-normal leading-[1.38] text-[#2f155a]">
                    A bespoke and unique web portal for colleagues, called
                    BeAmazing. This constantly evolving digital platform houses
                    unique systems to increase engagement in the Currys brand
                    and their work, whilst providing useful data to the business
                    on incentivising the workforce.
                </p>
                <p className="mt-4 text-[clamp(0.84rem,1vw,1.06rem)] font-normal leading-[1.38] text-[#2f155a]">
                    Features include personal and store performance and reward
                    tracking, increasing competition and gamification against
                    peers. Popular engagement features include instant-win
                    competitions, ‘test your knowledge’ quizzes and supplier
                    competitions, which are all integrated into the portal and
                    tracked. Live HR data, including customer feedback is also
                    accessed via this portal and utilised to reward colleagues.
                </p>
            </div>
            <nav
                ref={navRef}
                className="pointer-events-auto fixed top-8 right-8 z-50 flex flex-col items-end gap-1 text-right text-brand"
                style={{ opacity: 0, transform: "translateY(-12px)" }}
                aria-label="Primary navigation"
            >
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        data-nav-item
                        className="text-2xl font-light uppercase leading-none tracking-[-0.04em] transition-[letter-spacing,color,opacity] duration-300 ease-out hover:tracking-[0.03em] hover:text-white hover:opacity-70"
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
                className="pointer-events-auto fixed top-8 left-8 z-50 h-16 w-16"
                style={{
                    opacity: 0,
                    transform: "translate(-12px, -12px) scale(0.78)",
                }}
                aria-hidden="true"
            >
                <Image
                    src="/yf-logo-white.png"
                    width={64}
                    height={64}
                    alt=""
                    loading="eager"
                    draggable={false}
                    className="h-full w-full select-none"
                />
                <span className="sr-only">Yellow Fish</span>
            </div>
            <div
                className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center text-white"
                aria-hidden="true"
            >
                <div
                    ref={wordmarkRef}
                    className="relative flex items-end gap-[0.11em] whitespace-nowrap text-[clamp(3.4rem,11vw,10.5rem)] font-[600] uppercase leading-none opacity-0"
                >
                    <span
                        ref={wordmarkTextRef}
                        className="relative z-10 inline-flex items-baseline gap-[0.22em]"
                    >
                        <span
                            ref={yellowWordRef}
                            className="inline-flex items-baseline"
                        >
                            <span
                                ref={yellowInitialRef}
                                className="inline-block origin-center will-change-transform"
                            >
                                Y
                            </span>
                            <span
                                ref={yellowRestRef}
                                className="inline-block will-change-transform"
                            >
                                ELLOW
                            </span>
                        </span>
                        <span
                            ref={fishWordRef}
                            className="inline-flex items-baseline"
                        >
                            <span
                                ref={fishInitialRef}
                                className="inline-block origin-center will-change-transform"
                            >
                                F
                            </span>
                            <span
                                ref={fishRestRef}
                                className="inline-block will-change-transform"
                            >
                                ISH
                            </span>
                        </span>
                    </span>
                    <span
                        ref={wordmarkDotRef}
                        className="relative z-0 -ml-[0.055em] mb-[0.105em] inline-flex aspect-square w-[0.32em] shrink-0 origin-center items-center justify-center overflow-hidden rounded-full"
                    >
                        <Image
                            src="/yf-logo-white.png"
                            width={64}
                            height={64}
                            alt=""
                            loading="eager"
                            draggable={false}
                            className="h-full w-full select-none"
                        />
                        <span
                            ref={wordmarkDotCoverRef}
                            className="absolute inset-[11%] rounded-full bg-white"
                        />
                    </span>
                </div>
            </div>
            <div
                ref={scrollCueRef}
                className="pointer-events-none fixed bottom-8 left-1/2 z-40 flex -translate-x-1/2 translate-y-3 flex-col items-center gap-3 opacity-0"
                aria-hidden="true"
            >
                <span
                    ref={scrollLabelRef}
                    className="text-xs font-thin uppercase leading-none tracking-[0.42em] text-brand"
                >
                    SCROLL
                </span>
                <span
                    ref={scrollArrowRef}
                    className="block h-11 w-11 bg-brand"
                    style={{
                        mask: "url('/scroll-arrow.svg') center / contain no-repeat",
                        WebkitMask:
                            "url('/scroll-arrow.svg') center / contain no-repeat",
                    }}
                />
            </div>
            <section
                className="relative z-10 flex min-h-screen w-full items-center justify-center overflow-hidden"
                aria-label="Yellow Fish home animation"
            >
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
                                className="absolute overflow-hidden px-[0.04em] leading-none"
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
            </section>
            <section
                ref={introSectionRef}
                className="relative z-10 flex min-h-screen w-full items-center px-6 py-28 sm:px-10 lg:px-16"
                aria-label="Yellow Fish introduction"
            >
                <div ref={introContentRef} className="max-w-[1180px]">
                    <h1
                        ref={introHeadlineRef}
                        className="text-5xl font-bold leading-[1.04] text-brand sm:text-7xl lg:text-8xl"
                    >
                        {introHeadline.split(" ").map((word, index) => (
                            <span
                                key={`${word}-${index}`}
                                className="mr-[0.2em] inline-block overflow-hidden pb-[0.16em]"
                            >
                                <span data-intro-word className="inline-block">
                                    {word}
                                </span>
                            </span>
                        ))}
                    </h1>
                    <p
                        ref={introBodyRef}
                        className="mt-10 max-w-3xl text-xl font-light leading-relaxed text-white sm:text-2xl"
                    >
                        {introBody}
                    </p>
                </div>
                {caseStudies.map((caseStudy) => (
                    <div
                        key={caseStudy.title}
                        data-case-study
                        className={`absolute top-1/2 z-10 flex items-center gap-10 opacity-0 sm:gap-12 lg:gap-14 ${
                            caseStudy.side === "right"
                                ? "right-6 flex-row-reverse sm:right-10 lg:right-16"
                                : "left-6 sm:left-10 lg:left-16"
                        }`}
                    >
                        <div
                            data-case-media
                            className="w-[37vw] max-w-[408px] shrink-0"
                        >
                            <Image
                                src={caseStudy.image}
                                width={1200}
                                height={800}
                                alt=""
                                loading={caseStudy.loading}
                                className="h-auto w-full object-cover"
                            />
                        </div>
                        <div
                            data-case-text
                            className="max-w-[520px] min-w-[220px] opacity-0 text-white"
                        >
                            <h2 className="text-4xl font-bold leading-none sm:text-5xl lg:text-6xl">
                                {caseStudy.title}
                            </h2>
                            <p className="mt-4 text-xl font-light leading-tight sm:text-2xl">
                                {caseStudy.body}
                            </p>
                        </div>
                    </div>
                ))}
            </section>
        </main>
    );
}

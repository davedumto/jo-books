"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type BentoCard = {
    label: string;
    title: string;
    description: string;
    cover: string;
};

const cards: BentoCard[] = [
    {
        label: "Rooms",
        title: "Reading Rooms",
        description: "Join focused communities by genre and topic.",
        cover: "https://covers.openlibrary.org/b/isbn/9780374533557-L.jpg",
    },
    {
        label: "Reviews",
        title: "Thoughtful Notes",
        description: "Capture chapter insights beyond star ratings.",
        cover: "https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg",
    },
    {
        label: "Live",
        title: "Knowledge Sessions",
        description: "Discuss ideas deeply with readers in real time.",
        cover: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
    },
    {
        label: "Progress",
        title: "Reading Challenges",
        description: "Track goals and build consistency with your circle.",
        cover: "https://covers.openlibrary.org/b/isbn/9781501197277-L.jpg",
    },
    {
        label: "Discovery",
        title: "Smart Picks",
        description: "Get recommendations tuned to your reading taste.",
        cover: "https://covers.openlibrary.org/b/isbn/9780374533557-L.jpg",
    },
    {
        label: "Community",
        title: "Global Shelves",
        description: "See what readers in your city and worldwide love.",
        cover: "https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg",
    },
];

const particles = [
    { id: 1, left: "12%", top: "18%", delay: "0s", duration: "3.2s" },
    { id: 2, left: "26%", top: "38%", delay: "0.2s", duration: "4.1s" },
    { id: 3, left: "38%", top: "22%", delay: "0.1s", duration: "3.4s" },
    { id: 4, left: "52%", top: "46%", delay: "0.4s", duration: "3.8s" },
    { id: 5, left: "64%", top: "30%", delay: "0.25s", duration: "3.3s" },
    { id: 6, left: "78%", top: "58%", delay: "0.55s", duration: "4.2s" },
    { id: 7, left: "70%", top: "16%", delay: "0.15s", duration: "3.6s" },
    { id: 8, left: "44%", top: "66%", delay: "0.3s", duration: "3.9s" },
    { id: 9, left: "20%", top: "64%", delay: "0.45s", duration: "4s" },
    { id: 10, left: "84%", top: "34%", delay: "0.35s", duration: "3.5s" },
];

export default function MagicBento() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [activeCard, setActiveCard] = useState<number | null>(null);
    const [mouse, setMouse] = useState({ x: 50, y: 50 });

    useEffect(() => {
        const node = sectionRef.current;
        if (!node) return;

        const onMove = (event: MouseEvent) => {
            const rect = node.getBoundingClientRect();
            const x = ((event.clientX - rect.left) / rect.width) * 100;
            const y = ((event.clientY - rect.top) / rect.height) * 100;
            if (x >= 0 && x <= 100 && y >= 0 && y <= 100) {
                setMouse({ x, y });
            }
        };

        node.addEventListener("mousemove", onMove);
        return () => node.removeEventListener("mousemove", onMove);
    }, []);

    return (
        <div
            ref={sectionRef}
            className="magic-bento"
            style={
                {
                    "--spot-x": `${mouse.x}%`,
                    "--spot-y": `${mouse.y}%`,
                } as React.CSSProperties
            }
        >
            <div className="magic-bento-grid">
                {cards.map((card, index) => (
                    <article
                        key={card.title}
                        className="magic-card"
                        onMouseEnter={() => setActiveCard(index)}
                        onMouseLeave={() => setActiveCard(null)}
                    >
                        <div className="magic-card-media">
                            <Image
                                src={card.cover}
                                alt={card.title}
                                fill
                                sizes="(max-width: 1100px) 0px, 420px"
                                style={{ objectFit: "cover", objectPosition: "center" }}
                            />
                        </div>
                        <div className="magic-card-border" />
                        {activeCard === index && (
                            <div className="magic-particles" aria-hidden>
                                {particles.map((particle) => (
                                    <span
                                        key={`${index}-${particle.id}`}
                                        className="magic-particle"
                                        style={{
                                            left: particle.left,
                                            top: particle.top,
                                            animationDelay: particle.delay,
                                            animationDuration: particle.duration,
                                        }}
                                    />
                                ))}
                            </div>
                        )}
                    </article>
                ))}
            </div>
        </div>
    );
}

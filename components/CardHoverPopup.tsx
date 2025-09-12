"use client"

import { useState, useRef, useEffect } from "react";
import CardInfo from "@/components/CardInfo";
import { CardType } from "@/types/CardType";

interface CardHoverPopupProps {
    card: CardType;
    children: React.ReactNode;
}

export default function CardHoverPopup({ card, children }: CardHoverPopupProps) {
    const [isVisible, setIsVisible] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const containerRef = useRef<HTMLDivElement>(null);
    const popupRef = useRef<HTMLDivElement>(null);
    const timeoutRef = useRef<NodeJS.Timeout>(null);

    const handleMouseEnter = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        setIsVisible(true);
    };

    const handleMouseLeave = () => {
        timeoutRef.current = setTimeout(() => {
            setIsVisible(false);
        }, 100);
    };

    const updatePosition = () => {
        if (containerRef.current && popupRef.current) {
            const containerRect = containerRef.current.getBoundingClientRect();
            const popupRect = popupRef.current.getBoundingClientRect();
            const viewportWidth = window.innerWidth;
            const viewportHeight = window.innerHeight;

            let x = containerRect.right + 10; // Default: show to the right
            let y = containerRect.top;

            // Adjust if popup would go off screen to the right
            if (x + popupRect.width > viewportWidth) {
                x = containerRect.left - popupRect.width - 10; // Show to the left
            }

            // Adjust if popup would go off screen vertically
            if (y + popupRect.height > viewportHeight) {
                y = viewportHeight - popupRect.height - 10;
            }

            // Ensure popup doesn't go above viewport
            if (y < 10) {
                y = 10;
            }

            setPosition({ x, y });
        }
    };

    useEffect(() => {
        if (isVisible) {
            updatePosition();
        }
    }, [isVisible]);

    useEffect(() => {
        const handleScroll = () => {
            if (isVisible) {
                updatePosition();
            }
        };

        const handleResize = () => {
            if (isVisible) {
                updatePosition();
            }
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, [isVisible]);

    return (
        <div
            ref={containerRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="relative"
        >
            {children}
            
            {isVisible && (
                <div
                    ref={popupRef}
                    className="fixed z-50 pointer-events-none"
                    style={{
                        left: `${position.x}px`,
                        top: `${position.y}px`,
                    }}
                >
                    <CardInfo card={card} />
                </div>
            )}
        </div>
    );
}

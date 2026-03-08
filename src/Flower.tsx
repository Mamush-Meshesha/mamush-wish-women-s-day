import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';

type FlowerProps = HTMLMotionProps<"div">;

const Flower: React.FC<FlowerProps> = (props) => {
    return (
        <motion.div {...props} className="relative w-full h-full flex items-center justify-center">
            <svg
                viewBox="0 0 200 300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full drop-shadow-2xl"
            >
                <defs>
                    <linearGradient id="stemGrad" x1="100" y1="150" x2="100" y2="300" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#2F5233" />
                        <stop offset="100%" stopColor="#1E3922" />
                    </linearGradient>
                    <linearGradient id="leafGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#4C8C4A" />
                        <stop offset="100%" stopColor="#2F5233" />
                    </linearGradient>
                    <radialGradient id="petalGrad1" cx="0.5" cy="0.5" r="0.5">
                        <stop offset="0%" stopColor="#FF1E56" />
                        <stop offset="80%" stopColor="#D80032" />
                        <stop offset="100%" stopColor="#8A0025" />
                    </radialGradient>
                    <radialGradient id="petalGrad2" cx="0.5" cy="0.5" r="0.5">
                        <stop offset="0%" stopColor="#FF4A7A" />
                        <stop offset="70%" stopColor="#E60039" />
                        <stop offset="100%" stopColor="#B3002D" />
                    </radialGradient>
                    <radialGradient id="centerGrad" cx="0.5" cy="0.5" r="0.5">
                        <stop offset="0%" stopColor="#FFD700" />
                        <stop offset="100%" stopColor="#B8860B" />
                    </radialGradient>
                </defs>

                {/* Stem */}
                <path d="M100 150 Q95 220 100 290" stroke="url(#stemGrad)" strokeWidth="6" strokeLinecap="round" fill="none" />

                {/* Leaves */}
                <path d="M100 220 Q70 190 50 210 Q60 230 100 240" fill="url(#leafGrad)" />
                <path d="M100 200 Q130 170 150 190 Q140 210 100 220" fill="url(#leafGrad)" />
                <path d="M100 260 Q80 240 60 255 Q70 270 100 275" fill="url(#leafGrad)" />

                {/* Petals - Outer Layer */}
                <g transform="translate(100, 120)">
                    {/* Multiply petals by rotating them around the center */}
                    {[...Array(8)].map((_, i) => (
                        <path
                            key={`outer-${i}`}
                            d="M0 0 C-40 -50 0 -90 0 -90 C0 -90 40 -50 0 0"
                            fill="url(#petalGrad1)"
                            transform={`rotate(${i * 45})`}
                            opacity="0.9"
                        />
                    ))}

                    {/* Petals - Middle Layer */}
                    {[...Array(6)].map((_, i) => (
                        <path
                            key={`mid-${i}`}
                            d="M0 0 C-30 -40 0 -70 0 -70 C0 -70 30 -40 0 0"
                            fill="url(#petalGrad2)"
                            transform={`rotate(${i * 60 + 15})`}
                            opacity="0.95"
                        />
                    ))}

                    {/* Petals - Inner Layer */}
                    {[...Array(5)].map((_, i) => (
                        <path
                            key={`inner-${i}`}
                            d="M0 0 C-20 -30 0 -50 0 -50 C0 -50 20 -30 0 0"
                            fill="url(#petalGrad1)"
                            transform={`rotate(${i * 72 + 30})`}
                        />
                    ))}

                    {/* Center */}
                    <circle cx="0" cy="0" r="12" fill="url(#centerGrad)" />
                    {/* Stamen details */}
                    {[...Array(12)].map((_, i) => (
                        <circle
                            key={`stamen-${i}`}
                            cx={Math.cos((i * 30 * Math.PI) / 180) * 8}
                            cy={Math.sin((i * 30 * Math.PI) / 180) * 8}
                            r="1.5"
                            fill="#FFF8DC"
                        />
                    ))}
                </g>
            </svg>
        </motion.div>
    );
};

export default Flower;

import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';

type WhiteFlowerProps = HTMLMotionProps<"div">;

const WhiteFlower: React.FC<WhiteFlowerProps> = (props) => {
    return (
        <motion.div {...props} className="absolute flex items-center justify-center pointer-events-none">
            <svg
                viewBox="0 0 50 50"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full drop-shadow-md"
            >
                <defs>
                    <radialGradient id="whitePetal" cx="0.5" cy="0.5" r="0.5">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="80%" stopColor="#F8F8F8" />
                        <stop offset="100%" stopColor="#E0E0E0" />
                    </radialGradient>
                </defs>
                <g transform="translate(25, 25)">
                    {[...Array(5)].map((_, i) => (
                        <path
                            key={i}
                            d="M0 0 C-8 -12 0 -20 0 -20 C0 -20 8 -12 0 0"
                            fill="url(#whitePetal)"
                            transform={`rotate(${i * 72})`}
                        />
                    ))}
                    <circle cx="0" cy="0" r="3" fill="#FFD700" opacity="0.8" />
                </g>
            </svg>
        </motion.div>
    );
};

export default WhiteFlower;

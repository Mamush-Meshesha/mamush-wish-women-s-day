import { motion } from 'framer-motion';
import Flower from './Flower';
import WhiteFlower from './WhiteFlower';

// Configuration for scattered white flowers
const whiteFlowersData = Array.from({ length: 35 }).map((_, i) => ({
    id: i,
    size: Math.random() * 25 + 15, // 15px to 40px
    x: Math.random() * 350 - 175, // wider relative bounds
    y: Math.random() * 500 - 250, // taller relative bounds
    delay: Math.random() * 4 + 3, // appearing between 3s and 7s
    duration: Math.random() * 4 + 3, // floating cycle length
}));

const AnimationScene: React.FC = () => {
    return (
        <div className="relative w-full h-full flex flex-col items-center justify-center">

            {/* Background elegant lighting overlay */}
            <motion.div
                className="absolute inset-0 bg-white"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 3, ease: 'easeOut' }}
            />

            {/* Main Red Flower Wrapper for Continuous Floating after Approach */}
            <motion.div
                className="absolute z-20 flex items-center justify-center"
                initial={{ y: 0 }}
                animate={{ y: [-15, 15] }}
                transition={{
                    delay: 7, // starts floating after entrance
                    duration: 5,
                    repeat: Infinity,
                    repeatType: "mirror",
                    ease: "easeInOut"
                }}
            >
                <motion.div
                    className="w-72 h-72 lg:w-96 lg:h-96"
                    initial={{ scale: 0.02, rotate: -270, opacity: 0 }}
                    animate={{ scale: 1.6, rotate: 15, opacity: 1 }}
                    transition={{
                        duration: 7,
                        ease: [0.25, 0.1, 0.25, 1], // Smooth cinematic curve
                    }}
                >
                    <Flower />
                </motion.div>
            </motion.div>

            {/* Floating White Flowers */}
            {whiteFlowersData.map((wf) => (
                <motion.div
                    key={wf.id}
                    className="absolute z-10"
                    initial={{ opacity: 0, scale: 0, x: wf.x, y: wf.y }}
                    animate={{
                        opacity: [0, 0.8, 0.5],
                        scale: [0, 1, 1],
                        x: wf.x + (Math.random() * 50 - 25),
                        y: wf.y - 100, // float upwards initially
                        rotate: [0, 180, 360],
                    }}
                    transition={{
                        delay: wf.delay,
                        duration: wf.duration * 2,
                        repeat: Infinity,
                        repeatType: 'reverse',
                        ease: 'easeInOut'
                    }}
                    style={{ width: wf.size, height: wf.size }}
                >
                    <WhiteFlower />
                </motion.div>
            ))}

            {/* Final Greeting Text Layer - Guaranteed Topmost Visibility */}
            <motion.div
                className="absolute z-[9999] pointer-events-none left-8 bottom-20 flex flex-col items-start"
                initial={{ opacity: 0, x: -80, y: 100, rotate: -20 }}
                animate={{ opacity: 1, x: 0, y: 0, rotate: -10 }}
                transition={{ delay: 7.5, duration: 2.5, ease: 'easeOut' }}
            >
                <h1 className="text-5xl font-serif text-[#be185d] font-extrabold tracking-wider leading-tight animate-smoky-shake drop-shadow-xl select-none" style={{ textShadow: "0 4px 10px rgba(190, 24, 93, 0.5)" }}>
                    Happy
                    <br />
                    Women's
                    <br />
                    Day
                </h1>
                <motion.div
                    className="h-[3px] bg-[#be185d] mt-2 rounded-full shadow-lg shadow-[#be185d]/50"
                    initial={{ width: 0 }}
                    animate={{ width: 140 }}
                    transition={{ delay: 9, duration: 1.5, ease: 'easeInOut' }}
                />

                {/* Sender Sign-off */}
                <motion.p
                    className="mt-6 text-[#9D174D] font-serif text-lg italic tracking-wide drop-shadow-md select-none"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 10.5, duration: 2, ease: 'easeOut' }}
                >
                    from ur friend Mamush
                </motion.p>
            </motion.div>

        </div>
    );
};

export default AnimationScene;

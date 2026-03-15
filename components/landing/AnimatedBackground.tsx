"use client";

import { motion } from "framer-motion";

export default function AnimatedBackground() {
    return (
        <div className="absolute inset-0 overflow-hidden -z-10 pointer-events-none">

            {/* Blob 1 */}
            <motion.div
                className="absolute w-[500px] h-[500px] rounded-full bg-orange-200 opacity-30 blur-3xl"
                style={{ top: "-150px", left: "-100px" }}
                animate={{ x: [-50, 50, -50], y: [-40, 40, -40] }}
                transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Blob 2 */}
            <motion.div
                className="absolute w-[500px] h-[500px] rounded-full bg-amber-200 opacity-30 blur-3xl"
                style={{ bottom: "-200px", right: "-120px" }}
                animate={{ x: [40, -40, 40], y: [-30, 30, -30] }}
                transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Blob 3 */}
            <motion.div
                className="absolute w-[400px] h-[400px] rounded-full bg-pink-200 opacity-30 blur-3xl"
                style={{ top: "40%", left: "50%" }}
                animate={{ x: [-30, 30, -30], y: [30, -30, 30] }}
                transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
            />

        </div>
    );
}
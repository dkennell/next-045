'use client'

import { motion } from "framer-motion";

export default function Home() {
  return (
	<>
		<motion.div
			initial={{ opacity: 0, y: 12 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.4 }}
			style={{ fontSize: 24 }}
		>
			Framer motion is working
		</motion.div>
	</>	
  );
}

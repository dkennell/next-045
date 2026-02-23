'use client'

import { motion } from "framer-motion";

export default function Home() {
  return (
	<>
		<motion.div
			initial={{ color: '#FF0000' }}
			animate={{ color: '#0000FF' }}
			transition={{ duration: 0.4 }}
			style={{ fontSize: 24 }}
		>
			Framer motion is working
		</motion.div>
	</>	
  );
}

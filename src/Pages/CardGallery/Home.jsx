import React from 'react'
import { motion } from 'framer-motion'
import { BgCard, Navbar } from '../../components'

const Home = () => {
  return (
    <div
      className="h-screen flex flex-col"
      style={{ backgroundColor: 'var(--color-cream)' }}
    >
      <Navbar />
      <motion.div
        className="relative flex-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        style={{ minHeight: 'calc(100dvh - 67px)' }}
      >
        <BgCard />
      </motion.div>
    </div>
  )
}

export default Home

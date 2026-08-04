"use client"
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion, useScroll, useMotionValueEvent } from 'motion/react'

const Navbar = () => {
  const pathname = usePathname()
  const router = useRouter()
  const showNavbar = ["/", "/generate"].includes(pathname)
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [userhandle, setuserhandle] = useState(null)

  useEffect(() => {
    const handle = localStorage.getItem("handle")
    if (handle) {
      setuserhandle(handle)
    }
  }, [])

  const handleDashboardClick = (e) => {
    e.preventDefault();
    const handle = localStorage.getItem("handle") || userhandle;
    if (handle) {
      setuserhandle(handle);
      router.push(`/${handle}`);
    } else {
      router.push("/generate");
    }
  };

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.5,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: -15,
    },
    show: {
      opacity: 1,
      y: 0,
    },
  };

  const navLinks = [
    { name: "Products", href: "/" },
    { name: "Pricing", href: "/" },
    { name: "Marketplace", href: "/" },
    { name: "Learn", href: "/" },
    { name: "Dashboard", onClick: handleDashboardClick },
    { name: "Create", href: "/generate" },
  ];

  return (
    <>
      {showNavbar && (
        <motion.nav
          initial={{
            y: -80,
            opacity: 0,
          }}
          animate={{
            y: 0,
            opacity: 1,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`fixed top-10 left-4 right-4 z-50 mx-auto flex h-20 w-[90%] items-center rounded-full transition-all duration-300 ${
            scrolled
              ? "bg-white/90 backdrop-blur-xl shadow-lg"
              : "bg-white"
          }`}
        >
          <div className="flex h-full justify-around rounded-full w-1/2">
            <div className="flex h-full items-center">
              <Link href={'/'}>
                <motion.span
                  className='text-3xl font-bold text-[#20223a]'
                  initial={{ x: -40, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.2,
                  }}
                >
                  Bittree
                </motion.span>
              </Link>
            </div>
            <div className="flex items-center">
              <motion.ul
                variants={container}
                initial="hidden"
                animate="show"
                className="flex gap-4 font-semibold text-slate-950"
              >
                {navLinks.map((link) => (
                  <motion.li
                    key={link.name}
                    className='rounded-lg hover:bg-[#eff0ec] py-2 px-3 cursor-pointer transition-all duration-200'
                    variants={item}
                    onClick={link.onClick ? link.onClick : undefined}
                  >
                    {link.onClick ? (
                      <span className="select-none block w-full h-full">
                        {link.name}
                      </span>
                    ) : (
                      <Link href={link.href}>{link.name}</Link>
                    )}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>
          <div className="flex w-1/2 items-center justify-end gap-3">
            <motion.button
              className='h-4/6 py-3 px-4 text-xl hover:bg-[#e7e8e7] cursor-pointer transition-all duration-200 font-semibold bg-[#eff0ec] rounded-lg'
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{
                duration: 0.7,
                delay: 0.2,
              }}
            >
              Login
            </motion.button>
            <motion.button
              className='h-4/6 py-3 px-4 text-xl hover:bg-[#2d3036] cursor-pointer transition-all duration-200 font-semibold bg-[#1e2330] text-white rounded-full mr-4'
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{
                duration: 0.7,
                delay: 0.2,
              }}
            >
              Sign up free
            </motion.button>
          </div>
        </motion.nav>
      )}
    </>
  )
}

export default Navbar
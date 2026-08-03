"use client"
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "motion/react";

export default function Home() {
  const [text, settext] = useState("")
  const router = useRouter();


  const createTree = () => {
    router.push(`/generate?handle=${text}`);
  }

  return (
    <>
     <motion.section className="flex min-h-screen min-w-screen bg-[#d2e823]"
      // initial={{ opacity: 0, y: 80 }}
      // whileInView={{ opacity: 1, y: 0 }}
      // viewport={{ once: true, amount: 0.3 }}
      // transition={{ duration: 0.8, ease: "easeOut" }}

    >
      <motion.div className="flex w-1/2  h-screen justify-center items-center"
    initial={{ opacity: 0, x: -100 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
  >
 <div className="flex w-full flex-col items-start max-w-4/6 gap-6">
<h1 className="text-7xl text-[#254f1a] font-extrabold ">
  <p>A link in bio 
    </p>
    <p>
built for you.
    </p>
</h1>
<span className="font-bold text-xl text-[#355234]  ">
  Join 70M+ people using Bittree for their link in bio. One link to help you share everything you create, curate and sell from your Instagram, TikTok, Twitter, YouTube and other social media profiles.
</span>
<div className="flex gap-4 w-full">
  <input type="text" value={text} onChange={(e)=>settext(e.target.value)} className="rounded-lg w-1/2 px-5 bg-white focus:outline-[#d2e823]" placeholder='Claim your Bittree'/>
 <button onClick={createTree} className='w-2/6 py-4 text-xl  cursor-pointer hover:scale-105 transition-all duration-200 font-semibold bg-[#254f1a] text-white rounded-full'>Start free</button>

</div>
 </div>
</motion.div>
   <motion.div className="flex w-1/2  h-screen justify-center items-center"
    initial={{ opacity: 0, x: 100 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: 0.2 }}
  >
    <img className="w-5/6 mt-25" src="/section1.png" alt="" />
    </motion.div>
  </motion.section>
    <motion.section className="flex min-h-[95vh] min-w-screen bg-[#e9c0e9]"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
 <div className="flex w-1/2  h-screen justify-end items-center">
   <motion.div className="flex w-full flex-col items-start max-w-4/6 gap-6"
    initial={{ opacity: 0, x: -100 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
  >
<h1 className="text-6xl text-[#502274] font-extrabold ">
  <p>Control how
    </p>
    <p>
 your content is 
    </p>
    <p>
consumed with link 
types & buttons
</p>
</h1>
<span className="font-bold text-xl text-[#502274]  ">
 Schedule your links to go live in the future, use animations to highlight what’s important, create QR codes to take your offline customers online, add social icons to grow your following, embed video and even collect email and SMS subscribers.
</span>
</motion.div>
   </div>
   <motion.div className="flex w-1/2  h-screen justify-center items-center"
    initial={{ opacity: 0, x: 100 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: 0.2 }}
  >
    <img className="w-3/6 mt-10" src="/section2.png" alt="" />
 
    </motion.div>
    </motion.section>

    <motion.section className="bg-[#f8f8f3] min-h-[95vh] flex items-center"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
  <div className="mx-auto px-6 max-w-[90vw]">
    <div className="grid lg:grid-cols-2 items-center justify-center gap-20">
         <motion.div  className="flex justify-center"
    initial={{ opacity: 0, x: -100 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
  >
        <div className="w-full max-w-full overflow-hidden rounded-3xl">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-auto object-cover"
          >
            <source
              src="https://assets.production.linktr.ee/static/curate/customise_your_linktree.mp4"
              type='video/mp4; codecs="hvc1"'
            />
            <source
              src="https://assets.production.linktr.ee/static/curate/customise_your_linktree.webm"
              type="video/webm"
            />
          </video>
        </div>
          </motion.div>
         <motion.div className="max-w-xl"
    initial={{ opacity: 0, x: 100 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: 0.2 }}
  >
        <h2 className="text-5xl lg:text-6xl font-black text-[#20223a] leading-tight">
          Personalize your profile
        </h2>

        <p className="mt-8 text-xl leading-9">
          Make your Bittree look like yours. Create a fully bespoke
          mini-website with your branding. Add text, images, thumbnails,
          and even animated backgrounds.
        </p>
      </motion.div>
    </div>
  </div>
</motion.section>
<motion.section className="flex min-h-[95vh] gap-20 min-w-screen bg-[#254f1a]"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
   <div className="flex w-1/2  h-screen justify-end items-center">
       <motion.div  className="flex w-full flex-col items-center mt-40 max-w-4/6 gap-6"
    initial={{ opacity: 0, x: -100 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
  >

<span className="font-semibold text-2xl text-white  ">
Use Bittree on every social platform, and connect it to other platforms like Mailchimp, Vimeo, Google Sheets, Zapier, Amazon, Spotify, Google Analytics, plus more!
</span>
<div className="flex gap-4 w-full">
 <button onClick={createTree} className='w-2/6 py-4 text-xl  cursor-pointer hover:scale-105 transition-all duration-200 font-semibold bg-[#e9c0e9] rounded-full'>Start free</button>

</div>
 </motion.div>
   </div>
      <motion.div className="flex w-1/2  h-screen justify-start items-center"
    initial={{ opacity: 0, x: 100 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: 0.2 }}
  >
    <img className="w-4/6 mt-25" src="/section4.png" alt="" />
    </motion.div>
    </motion.section>
    </>
  );
}

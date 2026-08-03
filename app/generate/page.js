"use client"
import React, { useState, Suspense } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useSearchParams } from 'next/navigation';

function GenerateContent() { 
  const searchParams = useSearchParams()
  const [handle, sethandle] = useState(searchParams.get(`handle`) || "")
  const [pic, setpic] = useState("")
  const [linkText, setlinkText] = useState("");
  const [linkUrl, setlinkUrl] = useState("");

  const [links, setlinks] = useState([]);
  const addLink = () => {
    if (!linkText.trim() || !linkUrl.trim()) return;

    setlinks([
      ...links,
      {
        text: linkText,
        url: linkUrl,
      },
    ]);

    setlinkText("");
    setlinkUrl("");
  };
  const removeLink = (index) => {
    setlinks(links.filter((_, i) => i !== index));
  };

  const submitBittree = async () => {
    let finalLinks = [...links];

    if (linkText.trim() && linkUrl.trim()) {
      finalLinks.push({
        text: linkText,
        url: linkUrl,
      });
    }

    const data = {
      handle: handle.trim().toLowerCase(),
      pic,
      links: finalLinks,
    };

    try {
      const res = await fetch("/api/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        localStorage.setItem("handle", handle.trim().toLowerCase());
        toast.success(result.message, {
          style: {
            background: "#fbf6ef",
            color: "#18181B",
            border: "1px solid #DDD6C8",
            borderRadius: "16px",
          },
        });

        sethandle("");
        setpic("");
        setlinks([]);
      } else {
        toast.error(result.message, {
          style: {
            background: "#fbf6ef",
            color: "#18181B",
            border: "1px solid #DDD6C8",
            borderRadius: "16px",
          },
        });
      }
    } catch (error) {
      toast.error("Something went wrong.", {
        style: {
          background: "#fbf6ef",
          color: "#18181B",
          border: "1px solid #DDD6C8",
          borderRadius: "16px",
        },
      });

      console.error(error);
    }
  };

  return (
    <div className='flex min-h-screen min-w-screen'>
      <ToastContainer
        toastStyle={{
          background: "#fbf6ef",
          color: "#18181B",
          border: "1px solid #DDD6C8",
          borderRadius: "18px",
          padding: "16px",
          boxShadow: "0 10px 30px rgba(0,0,0,.06)",
        }}
      />
      <div className='flex w-1/2 h-screen justify-center items-center bg-[#F5F1E8]'>
        <div className="w-full max-w-3xl bg-white rounded-3xl shadow-xl p-10 mt-13">

          <h1 className="text-5xl font-bold text-zinc-900">
            Create your <span className="italic">Bittree</span>
          </h1>

          <p className="text-zinc-500 mt-2 mb-10">
            Set up your profile in just three simple steps.
          </p>

          {/* Step 1 */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center font-semibold">
                1
              </div>

              <div>
                <h2 className="text-xl font-semibold">
                  Claim your Handle
                </h2>

                <p className="text-sm text-zinc-500">
                  This will be your unique profile URL.
                </p>
              </div>
            </div>

            <input 
              value={handle}
              onChange={(e)=>sethandle(e.target.value)}
              type="text"
              placeholder="Choose a handle"
              className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-5 py-3 outline-none focus:border-black transition"
            />
          </div>

          {/* Step 2 */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center font-semibold">
                2
              </div>

              <div>
                <h2 className="text-xl font-semibold">
                  Add Links
                </h2>

                <p className="text-sm text-zinc-500">
                  Add your social profiles or favorite websites.
                </p>
              </div>
            </div>

            {/* Input Row */}
            <div className="flex gap-4">
              <input
                value={linkText}
                onChange={(e) => setlinkText(e.target.value)}
                placeholder="Link Title"
                className="flex-1 rounded-xl border border-zinc-300 bg-zinc-50 px-5 py-3 outline-none focus:border-black"
              />

              <input
                value={linkUrl}
                onChange={(e) => setlinkUrl(e.target.value)}
                placeholder="https://..."
                className="flex-[2] rounded-xl border border-zinc-300 bg-zinc-50 px-5 py-3 outline-none focus:border-black"
              />

              <button
                onClick={addLink}
                className="rounded-xl bg-black px-7 text-white hover:bg-zinc-800 transition"
              >
                Add
              </button>
            </div>

            {/* Added Links */}
            {links.length > 0 && (
              <div className="mt-6 max-h-20 overflow-y-auto space-y-3 pr-2">
                <h3 className="font-semibold text-zinc-700 mb-3">
                  Added Links
                </h3>

                <div className="space-y-3">
                  {links.map((link, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-1"
                    >
                      <div>
                        <p className="font-semibold text-zinc-900">
                          ✓ {link.text}
                        </p>

                        <p className="text-sm text-zinc-500">
                          {link.url}
                        </p>
                      </div>

                      <button
                        onClick={() => removeLink(index)}
                        className="text-red-500 hover:text-red-700 font-medium"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Step 3 */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center font-semibold">
                3
              </div>

              <div>
                <h2 className="text-xl font-semibold">
                  Upload Profile Picture
                </h2>

                <p className="text-sm text-zinc-500">
                  Add a photo so people recognize you.
                </p>
              </div>
            </div>

            <input
              value={pic}
              onChange={(e)=>setpic(e.target.value)}
              type="text"
              placeholder="Image URL"
              className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-5 py-3 outline-none focus:border-black"
            />
           
          </div>
          <div className="border-t border-zinc-200 pt-8">
            <button onClick={submitBittree} disabled={!handle || links.length === 0 || !pic}
              className="w-full rounded-xl bg-black py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-zinc-800 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create Bittree
            </button>
          </div>
        </div>
      </div>
      <div className='flex w-1/2 h-screen justify-center items-center bg-[#225ac0]'>
        <img src="/generate.png" className='object-contain' alt="" />
      </div>
    </div>
  )
}

export default function Generate() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-[#F5F1E8]">Loading...</div>}>
      <GenerateContent />
    </Suspense>
  );
}
import React, { useState } from 'react'
import { AnimatePresence, motion } from "motion/react"
import { signInWithPopup } from 'firebase/auth'
import { auth, provider } from '../firebase'
import axios from "axios"
import { serverUrl } from '../App'
import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/userSlice'
function LoginModal({ open, onClose }) {
const dispatch=useDispatch()
const [error, setError] = useState("")
    const handleGoogleAuth=async ()=>{
        setError("")
        try {
            const result=await signInWithPopup(auth,provider)
            const {data}=await axios.post(`${serverUrl}/api/auth/google`,{
                name:result.user.displayName,
                email:result.user.email,
                avatar:result.user.photoURL
            },{withCredentials:true})
            dispatch(setUserData(data))
            onClose()
        } catch (error) {
            console.log(error)
            setError(error?.message || "Failed to sign in with Google")
        }
    }
    return (
        <AnimatePresence>
            {open &&
                <motion.div
                    className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 backdrop-blur-xl px-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >

                    <motion.div
                        initial={{ scale: 0.88, opacity: 0, y: 60 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 40 }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        className="relative w-full max-w-md p-[1px] rounded-3xl bg-gradient-to-br from-emerald-400/50 via-teal-400/30 to-amber-400/20"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className='relative rounded-3xl bg-[#0a110f] border border-emerald-500/20 shadow-[0_30px_120px_rgba(0,0,0,0.85)] overflow-hidden' >
                            <motion.div
                                animate={{ opacity: [0.25, 0.4, 0.25] }}
                                transition={{ duration: 6, repeat: Infinity }}
                                className="absolute -top-32 -left-32 w-80 h-80 bg-emerald-500/25 blur-[140px]"
                            />
                            <motion.div
                                animate={{ opacity: [0.2, 0.35, 0.2] }}
                                transition={{ duration: 6, repeat: Infinity, delay: 2 }}
                                className="absolute -bottom-32 -right-32 w-80 h-80 bg-amber-500/20 blur-[140px]"
                            />

                            <button
                                className='absolute top-5 right-5 z-20 text-emerald-200/60 hover:text-white transition text-lg'
                                onClick={onClose}
                            >
                                X
                            </button>


                            <div className='relative px-8 pt-14 pb-10 text-center'>
                                <h1 className='inline-block mb-6 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-300'> AI-powered website builder </h1>
                                <h2 className='text-3xl font-semibold leading-tight mb-3 space-x-2'>
                                    <span >Welcome to</span>
                                    <span className='bg-linear-to-r from-emerald-300 to-amber-200 bg-clip-text text-transparent'>GenWeb.ai</span>
                                </h2>

                                <motion.button
                                    whileHover={{ scale: 1.04 }}
                                    whileTap={{ scale: 0.96 }}
                                    onClick={handleGoogleAuth}
                                    className="group relative w-full h-13 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-300 text-[#05110d] font-bold shadow-xl shadow-emerald-500/20 overflow-hidden"
                                >

                                    <div className='relative flex items-center justify-center gap-3'>
                                        <img src="https://www.svgrepo.com/show/303108/google-icon-logo.svg" alt="" className='h-5 w-5' />
                                        Continue with Google
                                    </div>

                                </motion.button>

                                {error && (
                                    <p className='mt-4 text-xs text-red-400 break-words'>
                                        {error}
                                    </p>
                                )}

                                <div className='flex items-center gap-4 my-10'>
                                    <div className='h-px flex-1 bg-white/10' />
                                    <span className='text-xs text-zinc-500 tracking-wide'>Secure Login</span>
                                    <div className='h-px flex-1 bg-white/10' />
                                </div>

                                <p className='text-xs text-zinc-500 leading-relaxed'>
                                    By continuing, you agree to our{" "}
                                    <span className="underline cursor-pointer hover:text-zinc-300">
                                        Terms of Service
                                    </span>{" "}
                                    and{" "}
                                    <span className="underline cursor-pointer hover:text-zinc-300">
                                        Privacy Policy
                                    </span>.
                                </p>

                            </div>


                        </div>
                    </motion.div>

                </motion.div>}
        </AnimatePresence>
    )
}

export default LoginModal

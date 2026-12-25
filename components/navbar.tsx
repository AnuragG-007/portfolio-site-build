"use client"
import Link from "next/link"
import { useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"

export default function Navbar(){
  const [open,setOpen]=useState(false)
  const close=()=>setOpen(false)
  return <header className="mast" onKeyDown={event=>{if(event.key==="Escape")close()}}>
    <a href="#main-content" className="sr-only focus:not-sr-only">Skip to content</a>
    <div className="wrap navrow">
      <Link href="/#hero" className="brand" onClick={close} aria-label="Anurag Gaikwad home">AG<span>.</span></Link>
      <nav id="navigation" className={open?"menu expanded":"menu"} aria-label="Main">
        {["Projects","About","Skills","Education","Contact"].map(label=><Link key={label} href={"/#"+label.toLowerCase()} onClick={close}>{label}</Link>)}
      </nav>
      <Link onClick={close} href="/resume" className="outlineBtn">Résumé <ArrowUpRight size={16}/></Link>
      <button type="button" aria-label={open?"Close menu":"Open menu"} aria-controls="navigation" aria-expanded={open} className="toggle" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
  </header>
}
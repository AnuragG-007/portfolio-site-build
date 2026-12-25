"use client"
import { useEffect, useRef } from "react"

// Sample a tube around a trefoil using the local tangent and its perpendiculars.
function sample(t:number) {
  return [Math.sin(t)+2*Math.sin(2*t), Math.cos(t)-2*Math.cos(2*t), -Math.sin(3*t)]
}
export default function Constellation(){
  const ref=useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    const canvas=ref.current
    const ctx=canvas?.getContext("2d")
    if(!canvas || !ctx)return
    const motion=matchMedia("(prefers-reduced-motion: reduce)")
    const points:number[][]=[]
    for(let i=0;i<340;i++){
      const t=i*Math.PI/170, p=sample(t), q=sample(t+.001)
      const [a,b,c]=q.map((v,k)=>v-p[k]), h=Math.hypot(a,b), l=Math.hypot(h,c)
      for(let j=0;j<40;j++){
        const angle=j*Math.PI/20+t*3
        const u=.66*Math.cos(angle),v=.66*Math.sin(angle)
        points.push([p[0]-u*b/h-v*a*c/(h*l),p[1]+u*a/h-v*b*c/(h*l),p[2]+v*h/l,Math.cos(angle+t*2)])
      }
    }
    let id=0, last=-100, visible=true, pointer=0, target=0
    function draw(time:number){
      if(!ctx || !canvas)return
      const w=canvas.width
      pointer+=(target-pointer)*.09
      const phase=motion.matches?0:time*.00021
      const yaw=.32+Math.sin(phase)*.41+pointer, tilt=-.39+.18*Math.cos(phase)
      const cy=Math.cos(yaw),sy=Math.sin(yaw),cx=Math.cos(tilt),sx=Math.sin(tilt)
      ctx.clearRect(0,0,w,w)
      ctx.globalCompositeOperation="lighter"
      for(const [x,y,z,s] of points){
        const u=x*cy+z*sy, v=z*cy-x*sy, depth=v*cx+y*sx
        const k=w*.118*(1+.04*depth)
        const r=w*.00155*(1.15+.24*depth+.18*s)
        ctx.globalAlpha=Math.max(.09,Math.min(.97,.46+.18*depth+.17*s))
        ctx.fillStyle=y<-.3?"#8c85ff":x>0?"#80dcff":"#c6b4ff"
        ctx.fillRect(w*.5+k*u,w*.54+k*(y*cx-v*sx),r*1.8,r*1.8)
      }
    }
    function loop(time:number){
      if(time-last>33){draw(time);last=time}
      if(visible&&!motion.matches)id=requestAnimationFrame(loop)
    }
    function refresh(){
      if(!canvas)return
      cancelAnimationFrame(id)
      canvas.width=canvas.height=Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2))
      draw(0)
      if(visible&&!motion.matches)id=requestAnimationFrame(loop)
    }
    const resize=new ResizeObserver(refresh)
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()})
    const move=(event:PointerEvent)=>{target=(event.offsetX/canvas.clientWidth-.5)*.85}
    const reset=()=>{target=0}
    resize.observe(canvas);observer.observe(canvas)
    canvas.addEventListener("pointermove",move);canvas.addEventListener("pointerleave",reset)
    motion.addEventListener("change",refresh);refresh()
    return ()=>{cancelAnimationFrame(id);resize.disconnect();observer.disconnect();motion.removeEventListener("change",refresh);canvas.removeEventListener("pointermove",move);canvas.removeEventListener("pointerleave",reset)}
  },[])
  return <canvas aria-hidden="true" ref={ref} className="knot"/>
}
import { Gamepad2, Scale } from "lucide-react"

export default function Artwork({slug}:{slug:string}){
  return <div className={"art "+(slug==="waymark-travel" || slug==="sportvision-training" ? "sportvision-ai" : slug==="legalwork-research" ? "legal-led-summarization" : slug)} aria-hidden="true">
    {slug==="steam-games-recommendation-engine" && <div className="orbit">
      {[0,1,2,3].map(i=><i key={i} style={{transform:"rotate("+i*45+"deg)"}}/>)}
      <Gamepad2 size={128} strokeWidth={1.35}/>
    </div>}
    {slug==="waymark-travel" && <img src="https://raw.githubusercontent.com/AnuragG-007/waymark-travel/main/frontend/public/Jaipur0.webp" alt="" loading="lazy"/>}
    {slug==="sportvision-training" && <img src="https://raw.githubusercontent.com/AnuragG-007/openCV-Sports-Analysis/main/assets/f1_r1.jpg" alt="" loading="lazy"/>}
    {slug==="sportvision-ai" && <img src="https://raw.githubusercontent.com/AnuragG-007/openCV-Sports-Analysis/main/assets/f1_r1.jpg" alt="" loading="lazy"/>}
    {slug==="bookhub" && <div className="books">{["Algorithms","Design","Type","Networks","Data"].map(t=><b key={t}>{t}</b>)}</div>}
    {(slug==="legal-led-summarization" || slug==="legalwork-research") && <div className="paper"><Scale size={40} strokeWidth={1.4}/><strong>Judgment</strong><div/></div>}
    {slug==="stock-timeseries-analysis" && <div className="plot">{Array.from({length:52},(_,i)=><i key={i} style={{height:(9+8*Math.cos(i*13.1)**2)+"%",bottom:(14+i*.95+10*Math.sin(i*.31)+4*Math.cos(i*2))+"%",background:i%3?"#91ecd5":"#fdab95"}}/>)}</div>}
  </div>
}
import { ArrowUpRight } from "lucide-react"
const links=[
  ["GitHub","https://github.com/AnuragG-007"],
  ["LinkedIn","https://www.linkedin.com/in/anuraggaikwad-tech/"],
  ["Hugging Face","https://huggingface.co/Anurag33Gaikwad"],
  ["Kaggle","https://www.kaggle.com/anuraggaikwad33"],
  ["Codeforces","https://codeforces.com/profile/Anky_8790"]
]
export default function Contact(){
  return <section id="contact">
    <h2>Let’s <em>talk.</em></h2>
    <a className="email" href="mailto:anugaikwad157@gmail.com">anugaikwad157@gmail.com <ArrowUpRight/></a>
    <div className="projectLinks">{links.map(([name,url])=><a href={url} key={name}>{name} <ArrowUpRight size={15}/></a>)}</div>
  </section>
}
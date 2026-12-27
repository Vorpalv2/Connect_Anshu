import { FaInstagram, FaLinkedin } from "react-icons/fa"

export default function Socials({size}:{size:number}) {
  return (
    <>
      <style>{`
        .social-link:hover { background-color: #F5E900 !important; box-shadow: 3px 3px 0 #14121A !important; }
      `}</style>
    <div style={{ marginTop: 0, display: "flex", gap: 10, flexWrap: "wrap" }}>
      {[
        { label: "In", Icon: FaInstagram ,href: "https://www.instagram.com/theanshuanand",bgColor: `var(--background-image-instagram-full)` },

        { label: "Li", Icon: FaLinkedin ,href: "https://www.linkedin.com/in/theanshuanand" ,bgColor:'#0A66C2' },
      ].map(({ label, href,Icon,bgColor }) => (
        <a
          key={label}
          href={href}
          target="_blank"
            rel="noopener noreferrer"
          className={'text-white overflow-hidden rounded-2xl'}
          style={{ display: "inline-flex", background: bgColor, alignItems: "center", justifyContent: "center", width: 40, height: 40, border: "2px solid #14121A", borderRadius: 8, backgroundColor: "white", fontFamily: "var(--font-archivo-black),sans-serif", fontSize: 14, textDecoration: "none", color: "white", boxShadow: "2px 2px 0 #14121A", transition: "background-color 0.15s,box-shadow 0.15s" }}
        >
          <Icon color={bgColor} stroke="white" size={size}/>
        </a>
      ))}
    </div>
    </>
  )
}

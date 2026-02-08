"use client"

export default function Footer(){
  return (
    <footer style={{borderTop:'1px solid #e6edf0',background:'#fff',padding:16,marginTop:32}}>
      <div style={{maxWidth:960,margin:'0 auto',textAlign:'center'}}>
        <p>© {new Date().getFullYear()} Vedric — Built with Next.js</p>
      </div>
    </footer>
  )
}

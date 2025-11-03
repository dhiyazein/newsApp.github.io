import Link from "next/link"
import Image from "next/image"

function Header() {
  return (
        <header className="header">
          <nav>
            <Link href="/"><h1 className="logo text-white"><Image src="/logo.jpg" alt="Logo" className="rounded-full"width={40} height={40} /></h1></Link>
            <div className="nav-link  text-white ">
              <Link href="/about" className="text-white mr-[10px]">About</Link>
              <Link href="/profile" className="text-white ml-[10px]">Profile</Link>
            </div>
          </nav>
        </header>
  )
}

export default Header
'use client'
import classes from "./header.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header(){
    const pathname = usePathname(); 
    return(
        <header className={classes.navWrapper}>
            <Link href="/" className={classes.navBrand}>Sri Lakshmi</Link>
            <nav className={classes.nav}>
                <ul className={classes.navLinks}>
                    <li>
                        <Link href="/" className={`${classes.navLink} ${pathname==='/'?classes.active:""}`}>Home</Link>
                    </li>
                    <li>
                        <Link href="/projects"className={`${classes.navLink} ${pathname.startsWith('/projects')?classes.active:""}`}>Projects</Link>
                    </li>
                    <li>
                        <Link href="/blog" className={`${classes.navLink} ${pathname.startsWith('/blog')?classes.active:""}`}>Blog</Link>
                    </li>
                    <li>
                        <Link href="/about" className={`${classes.navLink} ${pathname==='/about'?classes.active:""}`}>About</Link>
                    </li>
                    <li>
                        <Link href="/contact" className={`${classes.navLink} ${pathname==='/contact'?classes.active:""}`}>Contact</Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}
'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useRef, useEffect } from 'react';

export default function Navbar() {
    const menuBtn = useRef(null);
    const nav = useRef(null);

    const handleMenuClick = () => {
        const open = nav.current.classList.toggle('open');
        menuBtn.current.setAttribute('aria-expanded', String(open));
        menuBtn.current.textContent = open ? '✕' : '☰';
    };

    useEffect(() => {
        if (nav.current) {
            nav.current.querySelectorAll('.link').forEach(
                link => link.addEventListener('click',()=>{
                    nav.current.classList.remove('open');
                    menuBtn.current.setAttribute('aria-expanded','false');
                    menuBtn.current.textContent='☰'
                }
            ));
        }
    }, []);
  
    // const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
    // document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
    // const sections=[...document.querySelectorAll('main section[id]')],links=[...nav.current.querySelectorAll('a')];
    // window.addEventListener('scroll',()=>{let current='home';for(const s of sections){if(window.scrollY>=s.offsetTop-130)current=s.id}links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+current))},{passive:true});


    return (
        <header className="topbar">
            <div className="wrap nav">
                <Link href="/" className="brand-logo">
                    <Image
                        src="/logo-img.png"
                        alt="Logo"
                        width={40}
                        height={40} 
                        className="img"
                    />
                    katotodan</Link>
                <nav className="navlinks" id="navlinks" aria-label="Main navigation" ref={nav}>
                    <Link href="#home" className='link'>Home</Link>
                    <Link href="#experience" className='link'>Experience</Link>
                    <Link href="#work" className='link'>Projects</Link>
                    <Link href="#skills" className='link'>Skills</Link>
                    <Link href="#contact" className='link'>Contact</Link>
                </nav>
                <div className="navright">
                    {/* <button className="iconbtn" id="themeToggle" aria-label="Toggle light and dark theme" title="Toggle theme">☼</button> */}
                    <button className="menu-btn" id="menuBtn" aria-label="Open navigation" aria-expanded="false" ref={menuBtn} onClick={handleMenuClick}>☰</button>
                </div>
            </div>
        </header>
    );
}
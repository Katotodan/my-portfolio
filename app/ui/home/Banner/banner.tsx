import Image from "next/image";
import '@/app/ui/home/Banner/banner.css'
import Link from "next/dist/client/link";

const Banner: React.FC = () => {
    return (

        <section className="hero" id="home">
            <div className="wrap">
                <div className="eyebrow">Software Engineer · Open Source Contributor</div>
                <div className="banner-wrapper">
                    <div>
                        <div className="banner-content">
                            <h1>Building software.</h1>
                            <h1>Building software.</h1>
                        </div>
                        <div>
                            <h1 className="gradient animate-text">Making <span className="font-semibold skills">an impact.</span></h1>
                        </div>
                    </div>
                    <div className="sm">
                            <Image
                            src="https://raw.githubusercontent.com/Katotodan/Katotodan/main/passportPhoto.jpeg"
                            alt="Banner Image"
                            width={400}
                            height={100}
                            className="banner-image"
                        />
                    </div>

                </div>
                  
                <p className="lead">
                    I'm APIPAWE Daniel a software engineer who enjoys solving practical problems, 
                    building thoughtful user experiences, and contributing to the open-source technologies 
                    that move the ecosystem forward.
                </p>
                <div className="actions">
                    <Link className="btn primary" href="#work">Explore my work ↗</Link>
                    <Link className="btn" href="mailto:katotodan@gmail.com">Get in touch</Link>
                    <Link className="btn" href="https://github.com/Katotodan" target="_blank" rel="noreferrer">GitHub ↗</Link></div>
                <div className="quickfacts">
                    <span><i className="dot"></i> Layer5 community member</span>
                    <span><i className="dot"></i> Linux Foundation LFX Mentee · 2026</span>
                </div>
            </div>
            <div className="lg">
                    <Image
                    src="https://raw.githubusercontent.com/Katotodan/Katotodan/main/passportPhoto.jpeg"
                    alt="Banner Image"
                    width={400}
                    height={100}
                    className="banner-image"
                />
            </div>
        </section>
    );
};

export default Banner;
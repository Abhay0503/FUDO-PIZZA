import Image from "next/image";
import css from "../styles/Hero.module.css";
import Cherry from "../assets/Cherry.png";
import HeroImage from "../assets/HeroImage.png"
import UilPhone from "@iconscout/react-unicons/icons/uil-phone";
import Pizza from "../assets/p1.jpg"

export default function Hero() {
  return (
    <div className={css.container}>

      {/* Left side */}
      <div className={css.left}>
        
        <div className={css.cherryDiv}>
          <span>More than Faster</span>
          <Image src={Cherry} alt="" width={40} height={25} />
        </div>

        <div className={css.heroText}>
          <span>Be The Fastest</span>
          <span>In Delivering</span>
          <span>
            Your <span style={{ color: "var(--themeRed)" }}>Pizza</span>
          </span>
        </div>

        <span className={css.miniText}>
          Our mission is to filling your tummy with delicious food with fast and
          free delivery.
        </span>

        {/* ✅ Correct backtick syntax (same as video) */}
        <button className={`btn ${css.btn}`}>
          Get Started
        </button>

      </div>


{/* Right Side */}
      <div className={css.right}>
        <div className={css.imageContainer}>
          <Image src={HeroImage} alt="" layout="intrinsic" />
        </div>

        <div className={css.ContactUs}>
          <span>Contact Us</span>
          <div>
            <UilPhone color='white'/>
          </div>
        </div>
        <div className={css.Pizza}>
          <div>
            <Image src={Pizza} alt="" objectFit="cover"
            layout="intrinsic"/>
          </div>
          <div className={css.details}>
            <span>Italian Pizza</span>
            <span>$7.49</span>
          </div>
        </div>

    </div>
    </div>
  );
}


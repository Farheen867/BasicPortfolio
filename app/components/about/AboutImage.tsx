import Image from "next/image";
export default function AboutImage() {
    return(
        <div className="aboutImage">
          <Image src="/profile.png" alt="profile" width={250} height={300}/>
        </div>
    );
}
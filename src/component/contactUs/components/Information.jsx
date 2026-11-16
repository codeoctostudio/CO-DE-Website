import qrcode from "@/assets/contact/qrcode.webp";
import facebook from "@/assets/logos/facebook2.webp";
import line from "@/assets/logos/line2.webp";
import phone from "@/assets/logos/phone2.webp";
import email from "@/assets/logos/email.webp";
import location from "@/assets/logos/location.webp";
import Image from "next/image";
const Information = () => {
  const contacts = [
    {
      portal: "https://www.facebook.com/codeacademy.thailand",
      logo: facebook,
      text: "CO-DE academy",
      key: "logo1",
    },
    {
      portal: "tel:+66808300899",
      logo: phone,
      text: "0808300899",
      key: "logo3",
    },
    {
      portal: "mailto:codeacademy.ad@gmail.com",
      logo: email,
      text: "codeacademy.ad@gmail.com",
      key: "logo4",
    },
    {
      portal:
        "https://www.google.com/maps/dir//Mille+Malle+Mall,+Sukhumvit+20+Alley,+Khlong+Toei,+Bangkok+10110/@13.730056,100.4810962,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x30e29ff6f10ee8f3:0x76076b242bf23d09!2m2!1d100.5634996!2d13.7301107?entry=ttu",
      logo: location,
      text: "CO-DE academy",
      text2: "Floor 3. Mille Malle , Sukhumvit 20",
      key: "logo5",
    },
    {
      portal:
        "https://www.google.com/maps/dir/?api=1&destination=695+Moo+12+Bang+Kaeo+Bang+Phli+District+Samut+Prakan+10540",
      logo: location,
      text: "CO-DE academy x Project Lab.",
      text2:
        "Wonderwild Building, 5th Floor, Happitat at The Forestias, Bangna",
      key: "logo6",
      stacked: true,
    },
  ];

  const contactList = contacts.map((contact) => (
    <div key={contact.key} className="my-1 flex items-center text-white">
      {/* แก้ไขจุดที่ 1: ใส่ width/height และถอด className h/w บางส่วนออก */}
      <Image
        src={contact.logo}
        alt={`${contact.text} logo`}
        width={35}
        height={35}
        className="mr-3 shrink-0"
        priority
        sizes="34px"
      />

      <a
        href={contact.portal}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col justify-center text-xs font-bold wrap-anywhere sm:text-base"
      >
        <span>{contact.text}</span>
        {contact.text2 && (
          <span className="text-sm font-normal sm:text-base">
            {contact.text2}
          </span>
        )}
      </a>
    </div>
  ));

  return (
    <>
      <main className="flex h-full w-full flex-col items-center bg-[#042451] py-10 pt-37.5 font-comfortaa text-white ">
        <p className="mb-12 w-[80%] text-center text-3xl md:text-4xl">
          Plan your study with us!
        </p>
        <div className="flex w-[95%] flex-col items-center justify-center md:flex-row">
          <div className="my-6 flex flex-col items-center md:mr-20">
            <a
              href="https://line.me/R/ti/p/@191yifch"
              className="mb-2 flex items-center p-2"
              rel="noopener noreferrer"
              target="_blank"
            >
              <Image
                src={line}
                alt="linelogo"
                className="mr-2 w-10"
                loading="eager"
                decoding="async"
                //{...{ fetchPriority: "high" }}
              />
              <p className=" text-center text-2xl">@CO-DE</p>
            </a>
            <Image
              src={qrcode}
              alt="qrcode"
              className="border-8 border-black"
              loading="eager"
              decoding="async"
            />
          </div>
          <div className="flex w-[90%] flex-col rounded-2xl bg-[#29446A]  py-4 pl-4 drop-shadow-xl sm:w-[60%] md:w-112.5 md:py-10">
            {contactList}
          </div>
        </div>
      </main>
    </>
  );
};

export default Information;

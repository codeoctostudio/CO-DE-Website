import Fundamental from "@/component/courses/pages/Fundamental";
import { getDictionary } from "@/lib/dictionary";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const TH = "คอร์ส Fundamental Coding Class เหมาะสำหรับน้องอายุ 10 ปี ขึ้นไป";
  const EN = "Fundamental Coding Class is suitable for children aged 10 and above";
  const CF = lang === "th" ? TH : EN;

  return {
    title: CF|| "CO-DE academy",
    description:
      "สถาบันสอน Coding สำหรับเด็กอายุ 4-15 ปี เปลี่ยนความชอบเล่นเกมให้เป็นทักษะอนาคต เรียนสนุก เข้าใจง่าย ปูพื้นฐานตั้งแต่ Block Code (Scratch, Roblox) ไปจนถึง Text Code (Python, Java) พร้อมเสริมสร้างกระบวนการคิดอย่างเป็นระบบและความคิดสร้างสรรค์",
    keywords: [
      "coding เด็ก",
      "เรียน coding เด็ก",
      "สอนคอมพิวเตอร์เด็ก",
      "Scratch เด็ก",
      "Python เด็ก",
      "เรียน Roblox",
      "พัฒนาการเด็ก 4 ขวบ",
      "ทักษะแห่งอนาคต",
      "CO-DE academy",
    ],
  };
}

export default function FundamentalPage() {
  return <Fundamental />;
}

import Image from "next/image";
import { Building2, HardHat, ShieldCheck, Users } from "lucide-react";
import { Label, PageHead, Enquiry } from "@/components/layout/Editorial";
import CompanyStory from "@/components/sections/CompanyStory";
import { pageMeta } from "@/lib/company";

const organisations = [
  { name: "COREN", logo: "coren" },
  { name: "REDAN", logo: "redan" },
  { name: "NITDA", logo: "nitda" },
  { name: "NEMSA", logo: "nemsa" },
];

export const metadata = pageMeta(
  "About the company",
  "The history, disciplines and corporate profile of Onnan Unity in Jabi, Abuja.",
  "/about",
  "/images/corporate/profile-1070.jpg",
);
export default function About() {
  return (
    <>
      <PageHead
        icon={Building2}
        label="Our company"
        title="Engineering expertise. Development experience."
      >
        Established in 1999 and actively delivering projects since 2003.
      </PageHead>
      <section className="band">
        <div className="wrap split">
          <div className="frame about-photo" data-scroll-photo>
            <Image
              fill
              quality={78}
              sizes="(max-width:680px) 88vw, 43vw"
              src="/images/corporate/profile-1070.jpg"
              alt="Illustrative design review from the corporate profile"
            />
          </div>
          <div>
            <Label icon={Users}>Who we are</Label>
            <h2>Onnan Unity.</h2>
            <p>
              Based in Jabi, Abuja, we work across civil infrastructure,
              building construction and real estate development.
            </p>
            <p>
              Our engineering capabilities include roads, bridges, dams, water
              headworks and transmission pipelines.
            </p>
          </div>
        </div>
      </section>
      <CompanyStory about />
      <section className="band">
        <div className="wrap">
          <Label icon={ShieldCheck}>Professional practice</Label>
          <h2>Registrations and safety.</h2>
          <p className="lead">
            Our corporate profile lists these organisations and our health,
            safety and environmental procedures.
          </p>
          <ul className="credentials">
            {organisations.map(({ name, logo }) => (
              <li key={name}>
                <Image
                  src={`/images/credentials/${logo}.png`}
                  width={54}
                  height={36}
                  alt=""
                  unoptimized
                />
                {name}
              </li>
            ))}
            <li>
              <HardHat size={24} aria-hidden="true" />
              HSE procedures
            </li>
          </ul>
        </div>
      </section>
      <Enquiry />
    </>
  );
}

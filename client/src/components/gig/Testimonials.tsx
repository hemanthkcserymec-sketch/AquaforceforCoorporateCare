import Image from "./NextImage";

interface StoryItem {
  quote: string;
  image: string;
  name: string;
  role: string;
}

const FLOW3_TESTIMONIALS: StoryItem[] = [
  {
    quote:
      '"Car wash ke sath sath main AC outdoor units aur rooftop solar panels bhi clean karta hoon. Seedhi pe chadh ke wire carry karna bohot risky tha, lekin Aquaforce cordless hone se single-handedly koi bhi rooftop ya balcony job bina power socket ke kar leta hoon."',
    image: "/images/testimonials/karthik-rao1.webp",
    name: "Karthik Rao",
    role: "Doorstep Multi-Service Cleaning Pro, Bengaluru",
  },
  {
    quote:
      '"Apartment basements mein socket dhoondne ke liye security guard se request karni padti thi. Aquaforce lene ke baad wire ka jhanjhat hi khatam! Machine bike ke carrier pe fit hoti hai, bucket mein siphon daalo aur 20 mins mein deep foam wash finish. Daily 7-8 cars aaram se cover hoti hain!"',
    image: "/images/testimonials/rahul-sharma1.webp",
    name: "Rahul Sharma",
    role: "Doorstep Wash Partner, Urban Company (Bengaluru)",
  },
  {
    quote:
      '"Gated societies mein hose pipe lagana allow nahi hota. Aquaforce bucket se paani siphon karta hai aur sirf 2 bucket mein poori SUV chamka deta hoon. Customers mera cordless setup dekh kar bohot impress hote hain aur direct regular monthly car wash package book karte hain."',
    image: "/images/testimonials/suresh-verma1.webp",
    name: "Suresh Verma",
    role: "Doorstep Auto Spa Specialist, Hyderabad",
  },
  {
    quote:
      '"Maine 3 Aquaforce units apni mobile wash team ke liye li hain. Hamare riders bike pe carry karke din bhar societies mein travel karte hain. Battery backup solid hai, foam cannon quality top-class hai, aur har banda ab 30% zyada daily orders complete kar raha hai."',
    image: "/images/testimonials/vikram-reddy1.webp",
    name: "Vikram Reddy",
    role: "Owner, QuickClean Mobile Detailing, Chennai",
  },
  {
    quote:
      '"Pehle 40 meter ka heavy extension board leke ghoomta tha. Wire ulajhta tha aur multi-storey parking mein socket dhoondna sar-dard tha. Aquaforce ne mera kaam bohot aasan kar diya. Bas battery lagayi aur wash shuru. Mera daily income almost double ho gaya hai!"',
    image: "/images/testimonials/rajesh-gupta1.webp",
    name: "Rajesh Gupta",
    role: "Freelance Doorstep Detailing Partner, Delhi NCR",
  },
  {
    quote:
      '"Motorcycle ke peeche carrier pe pura setup fix ho jata hai. Subah se shaam tak 6 cars aur 4 bikes easily wash kar leta hoon. 1400 PSI se wheel arches aur chassis ka hard mud turant nikalta hai. Hum auto care service partners ke liye ye best investment hai."',
    image: "/images/testimonials/manoj-kumar1.webp",
    name: "Manoj Kumar",
    role: "Freelance Car & Bike Washer, Chandigarh",
  },
  {
    quote:
      '"Bike pe mobile detailing service chalata hoon. Pehle petrol generator carry karna padta tha jo heavy aur noisy tha. Aquaforce ka 1400 PSI pressure superb hai — chain grime, engine fins aur tyre mud bina kisi wire ke 15 minute mein clean. Mera daily fuel cost ₹250 bach gaya!"',
    image: "/images/testimonials/arjun-mehta1.webp",
    name: "Arjun Mehta",
    role: "Two-Wheeler Mobile Detailer, Pune",
  },
  {
    quote:
      '"High-rise apartments ke podium parking mein paani ka tap aur plug point dono nahi milte. Aquaforce bucket se direct water lift karta hai. Thick snow foam spray dekh kar customers khush hoke 5-star rating dete hain aur mujhe har order pe achhi tip bhi milti hai!"',
    image: "/images/testimonials/amit-patel1.webp",
    name: "Amit Patel",
    role: "Doorstep Car Care Partner, Mumbai",
  },
  {
    quote:
      '"Doorstep car wash business start karne ke liye expensive shop lene ki zaroorat nahi padi. Sirf ek bike aur ye Aquaforce machine se apna business shuru kiya. 1 mahine mein machine ki poori cost vasool ho gayi. Har cleaning professional ke paas ye honi chahiye!"',
    image: "/images/testimonials/aditya-singh1.webp",
    name: "Aditya Singh",
    role: "Independent Mobile Detailing Entrepreneur, Jaipur",
  },
];

export default function Testimonials() {
  return (
    <section className="w-full py-12 px-4 md:py-[72px] md:px-[80px] bg-white flex flex-col items-center">
      <div className="w-full max-w-[1280px] flex flex-col items-center">
        <h2 className="font-montserrat font-medium text-[28px] md:text-[34px] leading-[1.2] text-[#0F1729] text-center">
          What AquaForce® Users Say
        </h2>

        <p className="font-open-sans font-normal text-[14.5px] md:text-[16px] leading-[1.5] text-[#475466] text-center mt-3 mb-8 md:mb-[48px]">
          Hear how cleaning professionals use AquaForce® to make everyday cleaning easier.
        </p>

        {/* Flow 3 3x3 Desktop Card Grid / Single-Column Mobile Stack */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-[24px]">
          {FLOW3_TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="bg-white border border-[#E8EBF0] shadow-[0_3px_12px_rgba(0,0,0,0.045)] rounded-[16px] p-6 md:p-[26px] flex flex-col justify-between gap-5 min-h-[240px] md:min-h-[274px]"
            >
              <p className="font-open-sans font-normal text-[14.5px] md:text-[15px] leading-[1.5] text-[#475466]">
                {item.quote}
              </p>

              <div className="flex items-center gap-[12px]">
                <div className="relative w-[42px] h-[42px] rounded-full overflow-hidden shrink-0 bg-slate-100">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="42px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex flex-col gap-[2px]">
                  <h3 className="font-open-sans font-bold text-[15px] leading-[20px] text-[#0F1729] truncate">
                    {item.name}
                  </h3>
                  <p className="font-open-sans font-normal text-[12px] leading-[1.45] text-[#475466]">
                    {item.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

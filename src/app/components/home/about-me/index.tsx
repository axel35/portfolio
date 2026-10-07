import { Badge } from "@/components/ui/badge";
import { assetPath } from "@/lib/site";
import { servicesBedge } from "@/data/portfolio";

const AboutMe = () => {
  return (
    <section>
      <div className="container">
        <div
          className="border-x border-primary/10 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${assetPath("/images/about-me/about-me-bg.svg")})` }}
        >
          <div className="flex flex-col gap-9 sm:gap-12 max-w-3xl mx-auto px-4 sm:px-7 py-11 md:py-20">
            <div className="flex flex-col gap-4">
              <p className="text-sm tracking-[2px] text-primary uppercase font-medium">About Me</p>
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] leading-snug">
                Hey there. I&apos;m Axel -{" "}
                <span className="bg-[linear-gradient(90deg,_rgba(243,202,77,0.4)_0%,_rgba(243,202,77,0.05)_100%)]">
                  a software engineer
                </span>{" "}
                based in Canada. I have a passion for building software, I love to learn new technologies, and I enjoy solving complex problems.
              </h2>
              <p className="text-base text-secondary">
                I work across <span className="border-b-2 border-primary">web platforms, APIs, and data systems</span>,
                with a strong interest in building tools that are reliable, scalable, and actually useful to real users.
              </p>
              <h5 className="text-secondary font-normal">I've been working in the software industry for over 15 years, I'm still looking for a job in a company that values quality, innovation, and collaboration. If you're looking for a software engineer who is passionate about building great products, let's connect and see how we can work together at <span className="border-b-2 border-primary"><a href="mailto:axelaugustenguessan@gmail.com">this address</a></span>, or at this number <span className="border-b-2 border-primary"><a href="tel:+1-438-888-8888">+1 (438) 888-8888</a></span>.</h5>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-sm text-primary uppercase font-medium">Services</p>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {servicesBedge?.map((value, index) => {
                  return (
                    <Badge variant={"outline"} key={index} className="py-1.5 px-3 rounded-lg">
                      <p className="text-xs sm:text-sm font-medium text-primary">{value}</p>
                    </Badge>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutMe

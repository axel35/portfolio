import { Badge } from "@/components/ui/badge";
import { assetPath } from "@/lib/site";

const AboutMe = () => {
    const servicesBedge = [
      "Software Engineering",
      "Full-Stack Development",
      "Backend Development",
      "API Design",
      "Web Applications",
      "Database Design",
      "Distributed Systems",
      "System Programming",
      "Performance & Optimization",
      "Clean Architecture"
    ];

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
                              based in Canada, crafting end-to-end digital products from backend logic to polished user interfaces.
                            </h2>

                            <p className="text-base text-secondary">
                              I work across <span className="border-b-2 border-primary">web platforms, APIs, and data systems</span>, 
                              with a strong interest in building tools that are reliable, scalable, and actually useful to real users.
                            </p>
                            <h5 className="text-secondary font-normal">Built multiple academic and personal projects in full-stack development, distributed systems, and data-driven applications.</h5>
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

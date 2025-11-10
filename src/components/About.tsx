'use client'

import { GraduationCap, Code, Lightbulb } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground">
            Get to know more about who I am and what I do
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-foreground leading-relaxed">
              Hello! I&apos;m <span className="font-bold text-primary">Riyant Adhitya Adji, S.Kom</span>, 
              a passionate Computer Science graduate dedicated to creating innovative technological solutions.
            </p>
            
            <p className="text-lg text-foreground leading-relaxed">
              With a strong foundation in computer science and a continuous drive to learn, 
              I specialize in developing modern web applications and solving complex problems 
              through clean, efficient code.
            </p>
            
            <p className="text-lg text-foreground leading-relaxed">
              I believe in the power of technology to transform ideas into reality and am 
              always excited to take on new challenges that push the boundaries of what&apos;s possible.
            </p>
          </div>

          <div className="grid gap-6">
            <div className="p-6 bg-secondary rounded-lg border border-border hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <GraduationCap className="text-primary" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Education
                  </h3>
                  <p className="text-muted-foreground">
                    Bachelor&apos;s Degree in Computer Science (S.Kom)
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-secondary rounded-lg border border-border hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Code className="text-primary" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Development
                  </h3>
                  <p className="text-muted-foreground">
                    Full-stack development with modern technologies and best practices
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-secondary rounded-lg border border-border hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Lightbulb className="text-primary" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Innovation
                  </h3>
                  <p className="text-muted-foreground">
                    Creative problem-solving and continuous learning mindset
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

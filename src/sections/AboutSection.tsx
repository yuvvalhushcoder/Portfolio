import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { ContactButton } from '../components/ContactButton';
import { FadeIn } from '../components/FadeIn';

interface AboutSectionProps {
  onContactClick: () => void;
}

const ABOUT_PARAGRAPH =
  "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!";

const TOTAL_CHARS = ABOUT_PARAGRAPH.length;

interface WordTokens {
  chars: { char: string; range: [number, number] }[];
  trailingSpaceRange: [number, number] | null;
}

const PARAGRAPH_WORDS: WordTokens[] = (() => {
  const rawWords = ABOUT_PARAGRAPH.split(' ');
  let idx = 0;
  return rawWords.map((word, wordIdx) => {
    const chars = word.split('').map((char) => {
      const start = idx / TOTAL_CHARS;
      const end = (idx + 1) / TOTAL_CHARS;
      idx += 1;
      return { char, range: [start, end] as [number, number] };
    });
    let trailingSpaceRange: [number, number] | null = null;
    if (wordIdx < rawWords.length - 1) {
      trailingSpaceRange = [idx / TOTAL_CHARS, (idx + 1) / TOTAL_CHARS];
      idx += 1;
    }
    return { chars, trailingSpaceRange };
  });
})();

const DECORATIVE_ELEMENTS = [
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
    alt: 'Decorative 3D moon sculpture',
    className:
      'top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px]',
    delay: 0.1,
    x: -80,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
    alt: 'Decorative 3D geometric object',
    className:
      'bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px]',
    delay: 0.25,
    x: -80,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
    alt: 'Decorative 3D lego brick sculpture',
    className:
      'top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px]',
    delay: 0.15,
    x: 80,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
    alt: 'Decorative 3D abstract group',
    className:
      'bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px]',
    delay: 0.3,
    x: 80,
  },
] as const;

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedChar({ char, progress, range }: AnimatedCharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return <motion.span style={{ opacity }}>{char}</motion.span>;
}

export function AboutSection({ onContactClick }: AboutSectionProps) {
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 overflow-hidden"
    >
      {/* Four Corner 3D Decorative Objects */}
      {DECORATIVE_ELEMENTS.map((item) => (
        <FadeIn
          key={item.alt}
          delay={item.delay}
          x={item.x}
          y={0}
          duration={0.9}
          className={`absolute pointer-events-none select-none z-0 ${item.className}`}
        >
          <img
            src={item.src}
            alt={item.alt}
            loading="lazy"
            className="w-full h-auto block"
            draggable={false}
          />
        </FadeIn>
      ))}

      {/* Central Content */}
      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <p
            ref={paragraphRef}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          >
            {PARAGRAPH_WORDS.map((word, wordIdx) => (
              <span key={`wrap-${wordIdx}`}>
                <span className="inline-block whitespace-nowrap">
                  {word.chars.map((token, charIdx) => (
                    <AnimatedChar
                      key={`char-${wordIdx}-${charIdx}`}
                      char={token.char}
                      progress={scrollYProgress}
                      range={token.range}
                    />
                  ))}
                </span>
                {word.trailingSpaceRange && (
                  <AnimatedChar
                    char=" "
                    progress={scrollYProgress}
                    range={word.trailingSpaceRange}
                  />
                )}
              </span>
            ))}
          </p>
        </div>

        <FadeIn delay={0.15} y={20}>
          <ContactButton onClick={onContactClick} />
        </FadeIn>
      </div>
    </section>
  );
}

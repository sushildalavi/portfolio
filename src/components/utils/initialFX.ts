import { SplitText } from "gsap/SplitText";
import gsap from "gsap";

/** Plays the opening animation. Run inside a gsap.context so it can be undone. */
export function initialFX() {
  const landingText = new SplitText(
    [".landing-lead", ".landing-hello", ".landing-intro h1"],
    {
      type: "chars,lines",
      linesClass: "split-line",
      // aria-label is not allowed on plain elements; read the words as they are.
      aria: "none",
    }
  );
  gsap.fromTo(
    landingText.chars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.1,
    }
  );

  const TextProps = {
    type: "chars,lines",
    linesClass: "split-h2",
    aria: "none" as const,
  };

  const landingText2 = new SplitText(".landing-h2-info", TextProps);
  gsap.fromTo(
    landingText2.chars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  gsap.fromTo(
    [".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );

  // Split like the first word, so its later arrival is not mistaken for the
  // page's main content finishing loading.
  new SplitText(".landing-h2-info-1", TextProps);
  loopRole(".landing-h2-info", ".landing-h2-info-1");
}

/** How long each role word stays on screen, in seconds. */
const ROLE_HOLD = 3;

/**
 * Swaps two words in place. One leaves completely before the other arrives,
 * so they can never overlap or show half-drawn letters side by side.
 */
function loopRole(first: string, second: string) {
  const leave = {
    yPercent: -60,
    autoAlpha: 0,
    duration: 0.3,
    ease: "power2.in",
  };
  const enter = (word: string) =>
    [
      word,
      { yPercent: 60, autoAlpha: 0 },
      {
        yPercent: 0,
        autoAlpha: 1,
        duration: 0.4,
        ease: "power2.out",
        immediateRender: false,
      },
    ] as const;

  gsap.set(second, { autoAlpha: 0 });
  gsap
    .timeline({ repeat: -1, delay: 1.5 })
    .to(first, leave, `+=${ROLE_HOLD}`)
    .fromTo(...enter(second))
    .to(second, leave, `+=${ROLE_HOLD}`)
    .fromTo(...enter(first));
}

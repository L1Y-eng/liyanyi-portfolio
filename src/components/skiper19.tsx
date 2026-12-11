'use client'

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'

/**
 * Skiper 19 — Svg follow scroll
 * Reference: https://skiper-ui.com · @skiper-ui/skiper19
 *
 * Skiper 19 — React + framer motion
 * Inspired by and adapted from https://comgio.ai/
 * We respect the original creators. This is an inspired rebuild with our own taste and does not claim any ownership.
 * These animations aren't associated with comgio.ai. They're independent recreations meant to study interaction design.
 *
 * License & Usage:
 * - Free to use and modify in both personal and commercial projects.
 * - Attribution to Skiper UI is required when using the free version.
 * - No attribution required with Skiper UI Pro.
 *
 * Author: @gurvinder-singh02
 * Website: https://gxuri.me
 * Twitter: https://x.com/gxuri__
 */

const PATH =
  'M876.605 394.131C788.982 335.917 696.198 358.139 691.836 416.303C685.453 501.424 853.722 498.43 941.95 409.714C1016.1 335.156 1008.64 186.907 906.167 142.846C807.014 100.212 712.699 198.494 789.049 245.127C889.053 306.207 986.062 116.979 840.548 43.3233C743.932 -5.58141 678.027 57.1682 672.279 112.188C666.53 167.208 712.538 172.943 736.353 163.088C760.167 153.234 764.14 120.924 746.651 93.3868C717.461 47.4252 638.894 77.8642 601.018 116.979C568.164 150.908 557 201.079 576.467 246.924C593.342 286.664 630.24 310.55 671.68 302.614C756.114 286.446 729.747 206.546 681.86 186.442C630.54 164.898 492 209.318 495.026 287.644C496.837 334.494 518.402 366.466 582.455 367.287C680.013 368.538 771.538 299.456 898.634 292.434C1007.02 286.446 1192.67 309.384 1242.36 382.258C1266.99 418.39 1273.65 443.108 1247.75 474.477C1217.32 511.33 1149.4 511.259 1096.84 466.093C1044.29 420.928 1029.14 380.576 1033.97 324.172C1038.31 273.428 1069.55 228.986 1117.2 216.384C1152.2 207.128 1188.29 213.629 1194.45 245.127C1201.49 281.062 1132.22 280.104 1100.44 272.673C1065.32 264.464 1044.22 234.837 1032.77 201.413C1019.29 162.061 1029.71 131.126 1056.44 100.965C1086.19 67.4032 1143.96 54.5526 1175.78 86.1513C1207.02 117.17 1186.81 143.379 1156.22 166.691C1112.57 199.959 1052.57 186.238 999.784 155.164C957.312 130.164 899.171 63.7054 931.284 26.3214C952.068 2.12513 996.288 3.87363 1007.22 43.58C1018.15 83.2749 1003.56 122.644 975.969 163.376C948.377 204.107 907.272 255.122 913.558 321.045C919.727 385.734 990.968 497.068 1063.84 503.35C1111.46 507.456 1166.79 511.984 1175.68 464.527C1191.52 379.956 1101.26 334.985 1030.29 377.017C971.109 412.064 956.297 483.647 953.797 561.655C947.587 755.413 1197.56 941.828 936.039 1140.66C745.771 1285.32 321.926 950.737 134.536 1202.19C-6.68295 1391.68 -53.4837 1655.38 131.935 1760.5C478.381 1956.91 1124.19 1515 1201.28 1997.83C1273.66 2451.23 100.805 1864.7 303.794 2668.89'

function LinePath({
  scrollYProgress,
}: {
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress']
}) {
  const reduceMotion = useReducedMotion()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    restDelta: 0.001,
  })
  const progress = useTransform(smoothProgress, [0, 1], [0.08, 1])
  const dashOffset = useTransform(progress, (value) => 1 - value)
  const fullLength = useTransform(smoothProgress, () => 1)
  const fullOffset = useTransform(smoothProgress, () => 0)

  return (
    <svg
      viewBox="0 0 1278 2319"
      fill="none"
      overflow="visible"
      aria-hidden="true"
      className="pointer-events-none absolute -right-[28%] -top-[26%] z-0 w-[150%] max-w-none opacity-30 sm:-right-[12%] sm:top-[-18%] sm:w-[105%]"
    >
      <motion.path
        d={PATH}
        stroke="#efeee9"
        strokeWidth="14"
        strokeLinecap="round"
        style={{
          pathLength: reduceMotion ? fullLength : progress,
          strokeDashoffset: reduceMotion ? fullOffset : dashOffset,
        }}
      />
    </svg>
  )
}

export default function Skiper19Section() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref })

  return (
    <section
      ref={ref}
      className="relative h-[260vh] bg-[#141414] text-cream sm:h-[300vh]"
      aria-label="Scroll path study"
    >
      <div className="sticky top-0 flex h-[100dvh] items-center overflow-hidden">
        <div className="relative mx-auto w-full max-w-6xl px-6 sm:px-10">
          <p className="relative z-10 text-xs uppercase tracking-[0.2em] text-cream/50">
            01 / Scroll Study
          </p>
          <h2 className="relative z-10 mt-8 text-5xl font-medium leading-[0.98] tracking-[-0.06em] sm:text-8xl">
            The line
            <br />
            that follows
            <br />
            your scroll.
          </h2>
          <p className="relative z-10 mt-8 max-w-md text-sm leading-relaxed text-cream/60">
            向下滚动，线条会随着你的节奏逐渐绘制。
          </p>
          <LinePath scrollYProgress={scrollYProgress} />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 border-t border-cream/15 bg-[#1a1a1a] px-6 pb-16 pt-6 sm:px-10 sm:pb-20">
        <p className="text-xs uppercase tracking-[0.2em] text-cream/40">Li YanYi / 李彦颐</p>
        <p className="mt-4 text-[11vw] font-bold leading-[0.9] tracking-[-0.06em] text-cream/90 sm:text-[10vw]">
          LI YANYI
        </p>
      </div>
    </section>
  )
}

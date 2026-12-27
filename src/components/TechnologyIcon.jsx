// Each Figma glyph has a separate export at the mobile and desktop sizes.
const images = import.meta.glob('../assets/skills/*.png', { eager: true, import: 'default' })

// Intrinsic width and height for the desktop and mobile exports, respectively.
const dimensions = {
  react: [[27, 25], [22, 21]],
  html5: [[21, 24], [17, 20]],
  css3: [[21, 24], [17, 20]],
  javascript: [[24, 24], [20, 20]],
  python: [[24, 24], [20, 20]],
  figma: [[19, 27], [16, 22]],
  github: [[27, 26], [22, 21]],
  java: [[25, 28], [21, 23]],
  'react-learning': [[55, 51], [37, 34]],
}

export default function TechnologyIcon({ name }) {
  const [[width, height], [mobileWidth, mobileHeight]] = dimensions[name]
  return (
    <picture data-technology={name}>
      <source
        media="(max-width: 899px)"
        srcSet={images[`../assets/skills/${name}-mobile.png`]}
        width={mobileWidth}
        height={mobileHeight}
      />
      <img src={images[`../assets/skills/${name}.png`]} width={width} height={height} alt="" />
    </picture>
  )
}

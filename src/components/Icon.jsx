export default function Icon({ src }) {
  return (
    <span
      className="icon"
      aria-hidden="true"
      style={{ maskImage: `url("${src}")` }}
    />
  )
}

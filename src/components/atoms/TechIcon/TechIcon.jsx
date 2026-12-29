const sprite = import.meta.env.BASE_URL + 'tech.svg#'

export default function TechIcon({ name, size = 18 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} fill="currentColor">
      <use href={sprite + name} />
    </svg>
  )
}

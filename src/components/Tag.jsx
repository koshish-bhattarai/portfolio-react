// src/components/Tag.jsx
function Tag({ text, variant }) {
  const styles =
    variant === "skill"
      ? "bg-blue-100 text-blue-700 text-sm px-3 py-1 rounded-full" // if variant is "skill"
      : "bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"; // otherwise

  return <span className={styles}>{text}</span>;
}

export default Tag;

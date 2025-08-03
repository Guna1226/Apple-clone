export default function ProductSection({ title, description, image }) {
  return (
    <div className="text-center py-12 px-4">
      <h2 className="text-3xl font-bold">{title}</h2>
      <p className="text-gray-600 mt-2">{description}</p>
      {image && (
        <img src={image} alt={title} className="mx-auto mt-6 max-w-sm" />
      )}
    </div>
  );
}

export default function notFound() {
  return (
    <div className="w-full h-[90vh] flex flex-col justify-center items-center gap-y-8 text-center">
      <h1 className="text-6xl">Oops! You took a wrong turn and got lost</h1>
      <p className="text-2xl w-1/2">
        The page you tried to access doesnt exist or may have been moved or
        deleted
      </p>
      <p>Back Home</p>
    </div>
  );
}

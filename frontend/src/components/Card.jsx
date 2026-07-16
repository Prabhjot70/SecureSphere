function Card({ title, value, color }) {
  return (
    <div className="bg-slate-800 rounded-xl p-6 shadow-lg">

      <h3 className="text-gray-400 text-lg">
        {title}
      </h3>

      <h1 className={`text-4xl font-bold mt-4 ${color}`}>
        {value}
      </h1>

    </div>
  );
}

export default Card;
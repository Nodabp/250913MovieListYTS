import {convertLanguage} from "../utils/convertLanguage.js";

export default function MovieCard({ movie }) {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <img
                src={movie.background_image}
                alt={movie.title}
                className="w-full h-48 object-cover"
            />
            <div className="p-4">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">{movie.title_long}</h2>
                <p className="text-sm text-gray-600 mb-2 line-clamp-3">{movie.description}</p>
                <div className="text-sm text-gray-700">
                    <p>🌐 언어: {convertLanguage(movie.language)}</p>
                    <p>⭐ 평점: {movie.rating}</p>
                    <p>⏱️ 런타임: {movie.runtime}분</p>
                </div>
                <a
                    href={movie.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 text-blue-500 hover:underline text-sm"
                >
                    자세히 보기 →
                </a>
            </div>
        </div>
    );
}
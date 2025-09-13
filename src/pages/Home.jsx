import { useEffect, useState } from "react";
import {getMovies, getTopImages} from "../api/ytsApi.js";
import MovieCard from "../components/MovieCard.jsx";
import Pagination from "../components/Pagination.jsx";
import ImgSlide from "../components/ImgSlide.jsx";

export default function Home() {
    const [movieData, setMovieData] = useState([]);
    const [topImages, setTopImages] = useState([]);
    const [query, setQuery] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const limit = 6;

    const [genre, setGenre] = useState('');
    const [rating, setRating] = useState('');
    const [quality, setQuality] = useState('');
    const [sortBy, setSortBy] = useState('');



    useEffect(() => {
        const fetchMovies = async () => {
            const data = await getMovies({
                limit,
                page,
                query,
                genre,
                minimum_rating: rating,
                quality,
                sort_by: sortBy
            });

            if (data?.data?.movies) {
                setMovieData(data.data.movies);
                const count = data.data.movie_count;
                setTotalPages(Math.ceil(count / limit));
            } else {
                setMovieData([]);
                setTotalPages(1);
            }
        };

        const fetchImages = async () => {
            const images = await getTopImages();
            setTopImages(images);
        };

        fetchMovies();
        fetchImages();
    }, [query, page, genre, rating , quality, sortBy]);

    return (
        <div className="p-8 bg-gray-100 min-h-screen">
            <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">🎬 영화 검색 </h1>

            {/* 이미지 슬라이드 */}
            <ImgSlide img={topImages} />

            {/* 검색창 */}
            <div className="flex justify-center mb-6 mt-6">
                <input
                    type="text"
                    placeholder="영화 제목을 입력하세요"
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setPage(1); // 검색 시 페이지 초기화
                    }}
                    className="px-4 py-2 w-1/2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
            </div>
            {/* 필터링 */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <select value={genre} onChange={(e) => setGenre(e.target.value)} className="p-2 border rounded">
                    <option value="">장르 선택</option>
                    <option value="action">액션</option>
                    <option value="comedy">코미디</option>
                    <option value="drama">드라마</option>
                    <option value="horror">공포</option>
                    <option value="sci-fi">SF</option>
                </select>

                <select value={rating} onChange={(e) => setRating(e.target.value)} className="p-2 border rounded">
                    <option value="">평점 선택</option>
                    {[...Array(10)].map((_, i) => (
                        <option key={i} value={i}>{i} 이상</option>
                    ))}
                </select>

                <select value={quality} onChange={(e) => setQuality(e.target.value)} className="p-2 border rounded">
                    <option value="">화질 선택</option>
                    <option value="720p">720p</option>
                    <option value="1080p">1080p</option>
                    <option value="3D">3D</option>
                </select>

                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="p-2 border rounded">
                    <option value="">정렬 기준</option>
                    <option value="year">연도순</option>
                    <option value="rating">평점순</option>
                    <option value="download_count">다운로드순</option>
                </select>
            </div>

            {/* 영화 리스트 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {movieData.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>

            {/* 페이지네이션 */}
            <Pagination currentPage={page} onPageChange={setPage} totalPages={totalPages} />
        </div>
    );
}
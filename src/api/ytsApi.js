import axios from 'axios';

export const getMovies = async ({
                                    limit = 10,
                                    page = 1,
                                    query = '',
                                    genre = '',
                                    minimum_rating = '',
                                    quality = '',
                                    sort_by = '',
                                }) => {
    try {
        const response = await axios.get('https://yts.mx/api/v2/list_movies.json', {
            params: {
                limit,
                page,
                query_term: query,
                genre,
                minimum_rating,
                quality,
                sort_by,
                order_by: 'desc'
            }
        });
        return response.data;
    } catch (error) {
        console.error('영화 데이터를 가져오는 중 오류 발생:', error);
        return null;
    }
};

export const getTopImages = async () => {
    try {
        const response = await axios.get('https://yts.mx/api/v2/list_movies.json', {
            params: {
                limit: 20,
                sort_by: 'download_count',
                order_by: 'desc'
            }
        });

        const movies = response.data?.data?.movies || [];
        const images = movies.map((movie) => movie.large_cover_image); // 또는 background_image

        return images;
    } catch (error) {
        console.error('이미지 슬라이드용 데이터 오류:', error);
        return [];
    }
};

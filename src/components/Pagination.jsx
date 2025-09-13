export default function Pagination({ currentPage, onPageChange, totalPages = 50 }) {
    const handlePrev = () => {
        if (currentPage > 1) onPageChange(currentPage - 1);
    };

    const handleNext = () => {
        if (currentPage < totalPages) onPageChange(currentPage + 1);
    };

    // 페이지 버튼 범위 계산 (예: 현재 페이지 기준 ±4)
    const getPageNumbers = () => {
        const start = Math.max(1, currentPage - 4);
        const end = Math.min(totalPages, currentPage + 5);
        const pages = [];
        for (let i = start; i <= end; i++) {
            pages.push(i);
        }
        return pages;
    };

    return (
        <div className="flex justify-center items-center mt-10 space-x-2 flex-wrap ">
            <button
                onClick={handlePrev}
                className="px-3 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50 cursor-pointer"
                disabled={currentPage === 1}
            >
                Prev
            </button>

            {getPageNumbers().map((pageNum) => (
                <button
                    key={pageNum}
                    onClick={() => onPageChange(pageNum)}
                    className={`px-4 py-2 rounded border cursor-pointer ${
                        currentPage === pageNum
                            ? 'bg-blue-500 text-white'
                            : 'bg-white text-blue-500 hover:bg-blue-100'
                    }`}
                >
                    {pageNum}
                </button>
            ))}

            <button
                onClick={handleNext}
                className="px-3 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50 cursor-pointer"
                disabled={currentPage === totalPages}
            >
                Next
            </button>
        </div>
    );
}
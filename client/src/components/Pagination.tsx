function Pagination({
    perPage,
    total,
    currentPage,
    setCurrentPage,
}: {
    perPage: number;
    total: number;
    currentPage: number;
    setCurrentPage: any;
}) {
    const pageNumbers: number[] = [];

    for (let i = 1; i <= Math.ceil(total / perPage); i++) {
        pageNumbers.push(i);
    }

    const paginate = (pageNumber: number, event: any) => {
        event.preventDefault();
        setCurrentPage(pageNumber);
    };

    return (
        <nav className="w-full flex justify-center mt-6">
            <ul className="pagination">
                <div className="join">
                    {pageNumbers.map((number: number) => (
                        <button
                            key={number}
                            className={`join-item btn ${currentPage === number ? 'btn-active btn-primary' : ''}`}
                            onClick={(e) => paginate(number, e)}
                        >
                            {number}
                        </button>
                    ))}
                </div>
            </ul>
        </nav>
    );
}

export default Pagination;

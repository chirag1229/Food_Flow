import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react'; 

// Define the props interface
interface PaginationProps {
  page: number;
  totalPages: number;
  limit: number;
  totalItems: number;
  itemType: string;
  onPageChange: (page: number) => void;
  itemsOnCurrentPage: number;
}

const Pagination: React.FC<PaginationProps> = ({ 
  page, 
  totalPages, 
  limit, 
  totalItems, 
  itemType, 
  onPageChange, 
  itemsOnCurrentPage 
}) => {
  const handlePrevPage = () => {
    if (page > 1) onPageChange(page - 1);
  };

  const handleNextPage = () => {
    if (page < totalPages && itemsOnCurrentPage >= limit) onPageChange(page + 1);
  };

  const getPageNumbers = () => {
    const pages = [];
    
    // Always show first 3 pages
    for (let i = 1; i <= Math.min(3, totalPages); i++) {
      pages.push(i);
    }

    // Add ellipsis and last page if more than 3 pages
    if (totalPages > 3) {
      if (totalPages > 4) pages.push('...');
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className="flex flex-col sm:flex-row sm:justify-between items-center gap-4 px-4 py-4 border-t border-gray-200 dark:border-white/[0.1] text-sm text-gray-700 dark:text-gray-300">
      <div>
        Page {page} of {totalPages} • Showing {(page - 1) * limit + 1}–
        {Math.min(page * limit, totalItems)} of {totalItems} {itemType}
      </div>

      <div className="flex items-center space-x-1">
        <button
          onClick={handlePrevPage}
          disabled={page === 1}
          className={`inline-flex items-center px-3 py-2 text-sm font-medium rounded-lg border transition-colors ${
            page === 1
              ? "text-gray-400 bg-gray-100 border-gray-200 cursor-not-allowed dark:bg-gray-800 dark:border-gray-700 dark:text-gray-600"
              : "text-gray-700 bg-white border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>

        {getPageNumbers().map((pageNum, idx) => (
          <button
            key={pageNum === '...' ? `ellipsis-${idx}` : pageNum}
            onClick={() => typeof pageNum === 'number' && onPageChange(pageNum)}
            className={`px-3 py-1.5 rounded-md border ${
              pageNum === '...' 
                ? 'text-gray-700 dark:text-gray-200 border-none cursor-default'
                : page === pageNum
                ? 'bg-blue-600 text-white border-blue-600'
                : 'text-gray-700 dark:text-gray-200 border-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
            disabled={pageNum === '...'}
          >
            {pageNum}
          </button>
        ))}

        <button
          onClick={handleNextPage}
          disabled={page === totalPages || itemsOnCurrentPage < limit}
          className={`inline-flex items-center px-3 py-2 text-sm font-medium rounded-lg border transition-colors ${
            page === totalPages || itemsOnCurrentPage < limit
              ? "text-gray-400 bg-gray-100 border-gray-200 cursor-not-allowed dark:bg-gray-800 dark:border-gray-700 dark:text-gray-600"
              : "text-gray-700 bg-white border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
          }`}
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
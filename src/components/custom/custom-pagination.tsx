import React from 'react'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
} from "@/components/ui/pagination"
import { ChevronRightIcon } from "lucide-react"

interface CustomPaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  className?: string
}

const CustomPagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  className 
}: CustomPaginationProps) => {
  const handlePageClick = (page: number) => {
    if (page !== currentPage && page >= 1 && page <= totalPages) {
      onPageChange(page)
    }
  }

  const handleNextClick = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1)
    }
  }

  const getPageNumbers = () => {
    const pages = []
    const maxVisible = 5
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      const start = Math.max(1, currentPage - 2)
      const end = Math.min(totalPages, start + maxVisible - 1)
      
      for (let i = start; i <= end; i++) {
        pages.push(i)
      }
    }
    
    return pages
  }

  return (
    <Pagination className={className}>
      <PaginationContent className="gap-2">
        {getPageNumbers().map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              onClick={() => handlePageClick(page)}
              isActive={page === currentPage}
              className={`
                w-8 h-8 rounded-full cursor-pointer transition-all duration-200
                ${page === currentPage 
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700 border-indigo-600' 
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50 border-transparent bg-transparent'
                }
              `}
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}
        
        {currentPage < totalPages && (
          <PaginationItem>
            <PaginationNext
              onClick={handleNextClick}
              className="w-8 h-8 rounded-full text-gray-500 hover:text-gray-700 hover:bg-gray-50 border-transparent bg-transparent cursor-pointer transition-all duration-200"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </PaginationNext>
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  )
}

export default CustomPagination
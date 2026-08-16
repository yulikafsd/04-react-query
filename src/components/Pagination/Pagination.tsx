/* Libs */
import ReactPaginateModule from 'react-paginate';

/* Types and services */
import type { ReactPaginateProps } from 'react-paginate';
import type { ComponentType } from 'react';

/* Styles */
import css from './Pagination.module.css';

type ModuleWithDefault<T> = { default: T };

const ReactPaginate = (
    ReactPaginateModule as unknown as ModuleWithDefault<
        ComponentType<ReactPaginateProps>
    >
).default;

interface PaginationProps {
    totalPages: number;
    currentPage: number;
    onPageChange: (nextPage: number) => void;
}

export default function Pagination({
    totalPages,
    currentPage,
    onPageChange,
}: PaginationProps) {
    const maxPages = Math.min(totalPages, 500);

    return (
        <ReactPaginate
            pageCount={maxPages}
            pageRangeDisplayed={5}
            marginPagesDisplayed={1}
            onPageChange={({ selected }) => onPageChange(selected + 1)}
            forcePage={currentPage - 1}
            containerClassName={css.pagination}
            activeClassName={css.active}
            nextLabel="→"
            previousLabel="←"
        />
    );
}

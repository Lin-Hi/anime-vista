import React from 'react';
import styles from './SearchView.module.css';
import Filters from './components/Filters';
import Tags from './components/Tags';
import Results from './components/Results';
import SearchInput from './components/SearchInput';
import Pagination from '../../components/Pagination';

const SearchView = ({ presenter }) => {
  const {
    filters,
    results,
    loading,
    error,
    currentPage,
    totalPages,
    onFilterChange,
    onClearFilters,
    onPageChange
  } = presenter;

  return (
    <div className={styles.container}>
      {/* 搜索 + 筛选容器 */}
      <div className={styles.searchHeader}>
        {/* 搜索框样式结构和 filterGroup 一致 */}
        <div className={styles.filterGroup}>
          <label>Search</label>
          <SearchInput
            value={filters.search}
            onChange={(value) => onFilterChange('search', value)}
          />
        </div>

        <Filters
          filters={filters}
          onFilterChange={onFilterChange}
        />
      </div>

      {/* 已选标签 */}
      <Tags
        filters={filters}
        onClear={onClearFilters}
        onRemoveFilter={onFilterChange}
      />

      {/* 结果列表 */}
      <Results
        results={results}
        loading={loading}
        error={error}
      />

      {/* 分页 */}
      {!loading && results.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
};

export default SearchView;
"use client";

import { FormEvent } from "react";
import styles from "./Dashboard.module.scss";

export default function FilterForm() {
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <form className={styles.filterPanel} onSubmit={onSubmit}>
      <div className="row g-2 align-items-end">
        <div className="col-12 col-md-3">
          <label className={styles.formLabel} htmlFor="rateType">
            Type
          </label>
          <select id="rateType" className={`form-select ${styles.formControl}`} defaultValue="22kT Gold Rate">
            <option>22kT Gold Rate</option>
            <option>24k Gold Rate</option>
            <option>Silver Rate</option>
          </select>
        </div>

        <div className="col-12 col-md-3">
          <label className={styles.formLabel} htmlFor="fromDate">
            From
          </label>
          <input id="fromDate" type="date" className={`form-control ${styles.formControl}`} />
        </div>

        <div className="col-12 col-md-3">
          <label className={styles.formLabel} htmlFor="toDate">
            To
          </label>
          <input id="toDate" type="date" className={`form-control ${styles.formControl}`} />
        </div>

        <div className="col-12 col-md-3">
          <button type="submit" className={styles.searchButton}>
            Search
          </button>
        </div>
      </div>

      <div className={styles.quickFilters}>
        <span>Quick Select:</span>
        <div className={styles.quickActions}>
          <button type="button" className={styles.quickButton}>
            Last 12 Days
          </button>
          <button type="button" className={styles.quickButton}>
            This Month
          </button>
          <button type="button" className={styles.quickButton}>
            Last Month
          </button>
        </div>
      </div>
    </form>
  );
}

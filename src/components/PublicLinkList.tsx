import React from "react";
import { gotoLink } from "../api/links";
import type { ShortLink } from "../types";
import styles from "./PublicLinkList.module.css";

const shortUrlOf = (slug: string) =>
  typeof window !== "undefined"
    ? `${window.location.origin}/${slug}`
    : `/${slug}`;

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

interface Props {
  links: ShortLink[];
}

const PublicLinkList: React.FC<Props> = ({ links }) => {
  if (links.length === 0) {
    return <p className={styles.empty}>No links yet — check back soon!</p>;
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.header}>Short link</th>
            <th className={styles.header}>Destination</th>
            <th className={styles.header}>Created</th>
            <th className={`${styles.header} ${styles.right}`}>Clicks</th>
            <th className={styles.header}></th>
          </tr>
        </thead>
        <tbody>
          {links.map((link) => (
            <tr key={link.slug} className={styles.row}>
              <td className={`${styles.cell} ${styles.slug}`}>
                {shortUrlOf(link.slug)}
              </td>
              <td className={`${styles.cell} ${styles.url}`}>
                <a href={link.url} target="_blank" rel="noreferrer">
                  {link.url}
                </a>
              </td>
              <td className={`${styles.cell} ${styles.date}`}>
                {formatDate(link.createDate)}
              </td>
              <td className={`${styles.cell} ${styles.clicks} ${styles.right}`}>
                {link.clicks}
              </td>
              <td className={`${styles.cell} ${styles.right}`}>
                <button
                  className={styles.button}
                  onClick={() => gotoLink(link.slug)}
                >
                  Visit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PublicLinkList;

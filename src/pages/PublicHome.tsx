import React, { useEffect, useState } from "react";
import { fetchLinks } from "../api/links";
import type { ShortLink } from "../types";
import PublicLinkList from "../components/PublicLinkList";
import styles from "./PublicHome.module.css";

const PublicHome: React.FC = () => {
  const [links, setLinks] = useState<ShortLink[]>([]);

  useEffect(() => {
    const loadLinks = async () => {
      const data = (await fetchLinks()) as ShortLink[];
      setLinks(data);
    };
    loadLinks();
  }, []);

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.brand}>
          <span className={styles.dot} />
          d3y.link
        </div>
        <h1 className={styles.headline}>Short links, tracked clicks.</h1>
        <p className={styles.subline}>
          Every link below is shareable and click-counted automatically.
        </p>
      </header>

      <p className={styles.count}>
        {links.length === 0
          ? "No links yet"
          : `${links.length} link${links.length === 1 ? "" : "s"}`}
      </p>

      <PublicLinkList links={links} />
    </div>
  );
};

export default PublicHome;

import { useEffect, useMemo, useState, type CSSProperties } from "react";

import { type BlogPost, fallbackBlogPosts, fetchBlogPosts } from "../lib/blogPosts";
import { isVideoMedia } from "../lib/media";
import { siteHref } from "../lib/routing";

type CategoryStyle = CSSProperties & {
  "--category-color": string;
};

function getCategoryStyle(color: string): CategoryStyle {
  return { "--category-color": color };
}

function CategoryBadge({ post }: { post: BlogPost }) {
  return (
    <span className="behind-lens-category" style={getCategoryStyle(post.category_color)}>
      {post.category}
    </span>
  );
}

function VideoFrame({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <div className={featured ? "behind-lens-video behind-lens-video-featured" : "behind-lens-video"}>
      {isVideoMedia(post.media_url) ? (
        <video aria-label={post.title} autoPlay loop muted playsInline preload="metadata" src={post.media_url} />
      ) : (
        <img alt={post.title} loading={featured ? "eager" : "lazy"} src={post.media_url} />
      )}
      <span aria-hidden="true" className="behind-lens-overlay" />
      <span aria-hidden="true" className="behind-lens-plus">
        +
      </span>
      <span aria-hidden="true" className="behind-lens-corner behind-lens-corner-tl" />
      <span aria-hidden="true" className="behind-lens-corner behind-lens-corner-tr" />
      <span aria-hidden="true" className="behind-lens-corner behind-lens-corner-bl" />
      <span aria-hidden="true" className="behind-lens-corner behind-lens-corner-br" />
    </div>
  );
}

export function BehindLensBlogSection() {
  const [posts, setPosts] = useState<BlogPost[]>(fallbackBlogPosts);

  useEffect(() => {
    let isMounted = true;

    fetchBlogPosts().then((nextPosts) => {
      if (isMounted) {
        setPosts(nextPosts);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const orderedPosts = useMemo(() => [...posts].sort((a, b) => a.display_order - b.display_order), [posts]);
  const featuredPost = orderedPosts.find((post) => post.type === "featured") ?? orderedPosts[0];
  const gridPosts = orderedPosts.filter((post) => post !== featuredPost).slice(0, 3);

  if (!featuredPost) {
    return null;
  }

  return (
    <section className="behind-lens-section" id="fotoecke-ratgeber">
      <div className="behind-lens-shell">
        <header className="behind-lens-header">
          <span className="behind-lens-badge">Ratgeber</span>
          <h2>Aus der Fotoecke</h2>
          <div className="behind-lens-header-bottom">
            <p>Kurze Hinweise zu Passfotos, Bewerbungen und Portraits. So wissen Sie vor dem Besuch, worauf es ankommt.</p>
            <a className="behind-lens-button" href={siteHref("/preise/")}>
              Preise ansehen
            </a>
          </div>
        </header>

        <article className="behind-lens-featured-card">
          <VideoFrame featured post={featuredPost} />
          <div className="behind-lens-featured-content">
            <span className="behind-lens-must-read">{featuredPost.badge ?? "Empfohlen"}</span>
            <h3>{featuredPost.title}</h3>
            {featuredPost.description ? <p>{featuredPost.description}</p> : null}
            <footer className="behind-lens-featured-footer">
              <span>{featuredPost.author}</span>
              <CategoryBadge post={featuredPost} />
            </footer>
          </div>
        </article>

        <div className="behind-lens-grid" id="fotoecke-ratgeber-themen">
          {gridPosts.map((post) => (
            <article className="behind-lens-card" key={`${post.display_order}-${post.title}`}>
              <VideoFrame post={post} />
              <div className="behind-lens-card-footer">
                <h3>{post.title}</h3>
                <CategoryBadge post={post} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

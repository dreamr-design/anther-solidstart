export default function PostList(props) {
  return (
<main id="main">
    <section class="pagehead wrap" aria-labelledby="page-title">
      <div class="runhead"><span>Anther Weekly, No. 39</span><span>The journal</span><span>p. 26</span></div>
      <div class="pagehead__grid">
        <div>
          <p class="kicker">The journal</p>
          <h1 id="page-title">Notes from the <em>cutting room.</em></h1>
        </div>
        <p class="lede">The longer reads behind the market report: the Monday farm run, how to keep a stem alive, what we use instead of foam, and what the weather is doing to next month's flowers.</p>
      </div>
    </section>

    <section class="section section--flush" aria-labelledby="posts-title">
      <div class="wrap">
        <h2 class="visually-hidden" id="posts-title">Latest posts</h2>
        <div class="posts">
          {props.posts.map((post) => (
            <article class="post-card">
              <figure class="post-card__photo"><img src={post.cover} alt={post.alt} width="400" height="500" loading="lazy" /></figure>
              <p class="post-card__meta"><span class="post-card__dept">From the cutting room</span><span>{post.date}</span></p>
              <h3 class="post-card__title"><a href={post.url}>{post.title}</a></h3>
              <p class="post-card__excerpt">{post.description}</p>
            </article>
          ))}
        </div>

        <nav class="pagination" aria-label="Blog pages">
          {props.paginator.prev && (<><a class="pagination__edge" href={props.paginator.prev}><span aria-hidden="true">&larr;</span> Newer notes</a></>)}{' '}
          {props.paginator.next && (<><a class="pagination__edge pagination__edge--older" href={props.paginator.next}>Older notes <span aria-hidden="true">&rarr;</span></a></>)}
        </nav>
      </div>
    </section>

    <section class="section band-delph cta" aria-labelledby="cta-title">
      <div class="wrap cta__in">
        <div>
          <h2 id="cta-title">The flowers in these notes <em>arrive Wednesday.</em></h2>
          <p>Subscribe by Sunday night and the week's market report comes with your first box.</p>
          <div class="btn-row">
            <a class="btn btn--pollen" href="/pricing/">Start a subscription <span class="arrow" aria-hidden="true">&rarr;</span></a>{' '}
            <a class="btn btn--ghost-light" href="/contact/">Write to the studio</a>
          </div>
        </div>
        <img class="cta__art" src="/assets/img/dahlia.svg" alt="" width="220" height="330" />
      </div>
    </section>
  </main>
  );
}

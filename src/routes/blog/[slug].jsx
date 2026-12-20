import { Meta, Title } from '@solidjs/meta';
import { useParams } from '@solidjs/router';
import { getPost } from '~/lib/posts';

export default function Post() {
  const params = useParams();
  const post = getPost(params.slug);
  return (
    <>
      <Title>{post.title}</Title>
      <Meta name="description" content={post.description} />
<main id="main">
    <article class="post" aria-labelledby="page-title">
      <header class="pagehead wrap post__head">
        <div class="runhead"><span>Anther Weekly, No. 39</span><span>The journal</span><span>p. 27</span></div>
        <p class="kicker">From the cutting room</p>
        <h1 id="page-title">{post.title}</h1>
        <p class="lede post__deck">{post.description}</p>
        <p class="post__meta"><span>Anther Weekly</span><span>{post.date}</span><span>Coral Street, Kensington</span></p>
      </header>

      <figure class="post__lead wrap">
        <img src={post.cover} alt={post.alt} width="400" height="500" />
      </figure>

      <div class="wrap">
        <div class="post-body" innerHTML={post.content} />

        <p class="post__back"><a class="textlink" href="/blog/"><span aria-hidden="true">&larr;</span> Back to the journal</a></p>
      </div>
    </article>

    <section class="section band-delph cta" aria-labelledby="cta-title">
      <div class="wrap cta__in">
        <div>
          <h2 id="cta-title">The flowers in these notes <em>arrive Wednesday.</em></h2>
          <p>Every box arrives in paper with a water pouch we take back. Skip any week before Sunday night.</p>
          <div class="btn-row">
            <a class="btn btn--pollen" href="/pricing/">Start a subscription <span class="arrow" aria-hidden="true">&rarr;</span></a>{' '}
            <a class="btn btn--ghost-light" href="/contact/">Write to the studio</a>
          </div>
        </div>
        <img class="cta__art" src="/assets/img/dahlia.svg" alt="" width="220" height="330" />
      </div>
    </section>
  </main>
    </>
  );
}

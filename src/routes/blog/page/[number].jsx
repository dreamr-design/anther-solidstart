import { Meta, Title } from '@solidjs/meta';
import { useParams } from '@solidjs/router';
import PostList from '~/components/PostList';
import { listPage } from '~/lib/posts';

export default function BlogPage() {
  const params = useParams();
  return (
    <>
      <Title>{"The journal: notes from Anther Flower Studio"}</Title>
      <Meta name="description" content={"Notes from the cutting room at Anther in Kensington, Philadelphia: the Monday farm run, flower care, foam-free mechanics, weddings in a frost, and what is coming into season."} />
      <PostList {...listPage(Number(params.number))} />
    </>
  );
}

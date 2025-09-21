import EditAuthorForm from './_components/EditAuthorForm';

interface EditAuthorPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditAuthorPage({ params }: EditAuthorPageProps) {
  const { id } = await params;
  return <EditAuthorForm authorId={id} />;
}
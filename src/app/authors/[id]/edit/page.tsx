import EditAuthorForm from './_components/EditAuthorForm';

interface EditAuthorPageProps {
  params: {
    id: string;
  };
}

export default function EditAuthorPage({ params }: EditAuthorPageProps) {
  return <EditAuthorForm authorId={params.id} />;
}
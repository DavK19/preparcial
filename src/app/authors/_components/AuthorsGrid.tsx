'use client'

import { useEffect, useState } from "react"
import { Author } from "../model/Author";



export const AuthorsGrid = () => {

    const [authors, setAuthors] = useState<Author[]>([]);

    useEffect(() => {
        fetch('/api/authors')
            .then(res => res.json())
            .then(data => setAuthors(data))
            .catch(err => console.error('Error fetching authors:', err));
    }, []);

    const deleteAuthor = async (id: number) => {
    try {
        const response = await fetch(`/api/authors?id=${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('Error deleting author');
        }
        setAuthors(authors.filter(author => author.id !== id));
    } catch (error) {
        console.error('Error deleting author:', error);
    }
} 

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">AuthorsGrid</h1>
      <div className="grid grid-cols-3 gap-4 md:grid-cols-4 lg:grid-cols-5">
        {authors.map(author => (
          <div key={author.id} className="bg-gray-200 p-4 rounded shadow hover:bg-cyan-200 transition">
            <h3 className="text-gray-600 font-bold">{author.name}</h3>
            <p className="text-sm text-gray-600">{author.country}</p>
            <p className="text-sm text-gray-600">{author.birthyear}</p>
            <button className="mt-2 bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition"  onClick={() => deleteAuthor(author.id)}>Delete</button>
            <button className="mt-2 bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600 transition"  onClick={() => window.location.href = `/authors/${author.id}/edit`}>Edit</button>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition" onClick={() => window.location.href = '/authors/crear'}>
          Crear Nuevo Author
        </button>
      </div>
    </div>
  )
}




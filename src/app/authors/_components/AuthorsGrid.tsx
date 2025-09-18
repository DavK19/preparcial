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

  return (
    <div className = "p-4">
      <h1 className="text-2xl font-bold mb-4">AuthorsGrid</h1>
      <div className = "grid grid-cols-3 gap-4 md:grid-cols-4 lg:grid-cols-5">
        {authors.map(author => (
          <div key={author.id} className = "bg-gray-200 p-4 rounded shadow hover:bg-cyan-200 transition">
            <h3 className = "text-gray-600 font-bold">{author.name}</h3>
            <p className = "text-sm text-gray-600">{author.country}</p>
            <p className = "text-sm text-gray-600">{author.birthyear}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

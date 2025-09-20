import { NextResponse } from "next/server";

const AUTHORS = [
    { id: 1, name: "Gabriel García Márquez", country: "Colombia", birthyear: 1927 },
    { id: 2, name: "Isabel Allende", country: "Chile", birthyear: 1942 },
    { id: 3, name: "Mario Vargas Llosa", country: "Peru", birthyear: 1936 },
    { id: 4, name: "Jorge Luis Borges", country: "Argentina", birthyear: 1899 },
    { id: 5, name: "Carlos Fuentes", country: "Mexico", birthyear: 1928 },
    { id: 6, name: "Laura Esquivel", country: "Mexico", birthyear: 1950 },
    { id: 7, name: "Julio Cortázar", country: "Argentina", birthyear: 1914 },
    { id: 8, name: "Juan Rulfo", country: "Mexico", birthyear: 1917 },
    { id: 9, name: "Rosario Castellanos", country: "Mexico", birthyear: 1925 },
    { id: 10, name: "Pablo Neruda", country: "Chile", birthyear: 1904 }
];

export function GET(request: Request){
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (id) {
        const author = AUTHORS.find(author => author.id === parseInt(id, 10));
        if (author) {
            return NextResponse.json(author);
        }
        return NextResponse.json({ message: 'Author not found' }, { status: 404 });
    }
    
    return NextResponse.json(AUTHORS);
}

export function POST(request: Request){
    return request.json().then((newAuthor) => {
        const id = AUTHORS.length ? AUTHORS[AUTHORS.length - 1].id + 1 : 1;
        const author = { id, ...newAuthor };
        AUTHORS.push(author);
        return NextResponse.json(author, { status: 201 });
    });
}

export function DELETE(request: Request){
    const { searchParams } = new URL(request.url);
    const id = parseInt(searchParams.get('id') || '0', 10);
    const index = AUTHORS.findIndex(author => author.id === id);
    if (index !== -1) {
        AUTHORS.splice(index, 1);
        return NextResponse.json({ message: 'Author deleted' }, { status: 200 });
    }
    return NextResponse.json({ message: 'Author not found' }, { status: 404 });
}

export function PUT(request: Request){
    const { searchParams } = new URL(request.url);
    const id = parseInt(searchParams.get('id') || '0', 10);
    return request.json().then((updatedAuthor) => {
        const index = AUTHORS.findIndex(author => author.id === id);
        if (index !== -1) {
            AUTHORS[index] = { id, ...updatedAuthor };
            return NextResponse.json(AUTHORS[index], { status: 200 });
        }
        return NextResponse.json({ message: 'Author not found' }, { status: 404 });
    });
}
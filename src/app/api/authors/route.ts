import { NextResponse } from "next/server";

const AUTHORS = [
    { id: 1, name: "Gabriel García Márquez", country: "Colombia", birthYear: 1927 },
    { id: 2, name: "Isabel Allende", country: "Chile", birthYear: 1942 },
    { id: 3, name: "Mario Vargas Llosa", country: "Peru", birthYear: 1936 },
    { id: 4, name: "Jorge Luis Borges", country: "Argentina", birthYear: 1899 },
    { id: 5, name: "Carlos Fuentes", country: "Mexico", birthYear: 1928 },
    { id: 6, name: "Laura Esquivel", country: "Mexico", birthYear: 1950 },
    { id: 7, name: "Julio Cortázar", country: "Argentina", birthYear: 1914 },
    { id: 8, name: "Juan Rulfo", country: "Mexico", birthYear: 1917 },
    { id: 9, name: "Rosario Castellanos", country: "Mexico", birthYear: 1925 },
    { id: 10, name: "Pablo Neruda", country: "Chile", birthYear: 1904 }
];

export function GET(){
    return NextResponse.json(AUTHORS);
}
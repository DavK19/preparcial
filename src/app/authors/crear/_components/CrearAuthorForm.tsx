'use client'

import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import z from 'zod';
import { required } from 'zod/v4-mini';
import { useState, useEffect } from 'react';

const schema = z.object({
  name: z.string().min(2).max(100),
  country: z.string().min(3).max(30),
  birthyear: z.number().min(1800).max(new Date().getFullYear())
});

type FormFields = z.infer<typeof schema>;

const initialValues: FormFields = {
  name: '',
  country: '',
  birthyear: new Date().getFullYear()
};

export default function CrearAuthorForm() {

    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const {register, handleSubmit, setError, reset, formState: {errors, isSubmitting}} = useForm<FormFields>({
        defaultValues: initialValues,
        resolver: zodResolver(schema)
    });

    // Limpiar el mensaje de éxito después de 3 segundos
    useEffect(() => {
        if (successMessage) {
            const timer = setTimeout(() => {
                setSuccessMessage(null);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [successMessage]);


    const onSubmit: SubmitHandler<FormFields> = async (data) => {
      try {
        const response = await fetch('/api/authors', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          throw new Error('Error submitting form');
        }

        console.log('Form submitted:', data);
        // Limpiar el formulario después de crear exitosamente
        reset();
        // Mostrar mensaje de éxito
        setSuccessMessage(`¡Autor "${data.name}" creado exitosamente!`);
      } catch (error) {
        setError('name', { message: 'Error submitting form' });
        console.error('Submission error:', error);
      }
    }
    
        

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Crear Author Form</h1>
      
      {/* Notificación de éxito */}
      {successMessage && (
        <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg shadow-md">
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="font-medium">{successMessage}</span>
          </div>
        </div>
      )}

        <form className="w-2/3 p-5 flex flex-col gap-4 bg-gray-100 rounded shadow text-black" onSubmit={handleSubmit(onSubmit)}>  
            <h3 className="text-lg font-bold">Nombre</h3>
            <input 
                {...register('name', {required: "Campo requerido"})}
                placeholder="Nombre del Author"
                className="border p-2 rounded"
            />
            {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
            
            <h3 className="text-lg font-bold">País</h3>
            <input 
                {...register('country', {required: "Campo requerido"})}
                placeholder="País del Author"
                className="border p-2 rounded"
            />
            {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}

            <h3 className="text-lg font-bold">Año de Nacimiento</h3>
            <input 
                {...register('birthyear', { valueAsNumber: true, required: "Campo requerido" })}
                placeholder="Año de Nacimiento"
                className="border p-2 rounded"
            />
            {errors.birthyear && <span className="text-red-500 text-sm">{errors.birthyear.message}</span>}


            <button type="submit" className="bg-cyan-400 text-gray-500 p-2 rounded" disabled={isSubmitting}>
                {isSubmitting ? 'Creando...' : 'Crear Author'}
            </button>
        </form>

        <div className="mt-4">
        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition" onClick={() => window.location.href = '/authors'}>
          Volver a Authors
        </button>
      </div>
    </div>
  );
}